import Papa from 'papaparse';
import { Stock, Transaction, PerformanceData, PortfolioSummary } from '../types';
import { MOCK_HOLDINGS, MOCK_HISTORY, MOCK_PERFORMANCE, STATS, SHEET_URLS } from '../constants';

/**
 * Fetch CSV Text using multi-proxy strategy
 */
const fetchCsv = async (url: string): Promise<string | null> => {
    const timestamp = Date.now();
    try {
        const response = await fetch(url, { signal: AbortSignal.timeout(5000) });
        if (response.ok) return await response.text();
    } catch (e) {}

    try {
        const proxyUrl = `https://corsproxy.io/?${encodeURIComponent(url)}`;
        const response = await fetch(proxyUrl, { cache: 'no-store', signal: AbortSignal.timeout(8000) });
        if (response.ok) return await response.text();
    } catch (e) {}
        
    try {
        const proxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`;
        const response = await fetch(`${proxyUrl}&t=${timestamp}`, { cache: 'no-store', signal: AbortSignal.timeout(8000) });
        if (response.ok) return await response.text();
    } catch (e) {}

    try {
        const proxyUrl = `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(url)}`;
        const response = await fetch(proxyUrl, { cache: 'no-store', signal: AbortSignal.timeout(10000) });
        if (response.ok) return await response.text();
    } catch (e) {
        console.error("All fetch strategies failed.", e);
    }
    return null;
}

/**
 * Robust Number Parser for Vietnamese Currency
 */
const parseNumber = (val: any, isPrice: boolean = false): number => {
    if (typeof val === 'number') return val;
    if (!val) return 0;
    
    let str = String(val).trim();
    // Remove invisible chars and currency symbols
    str = str.replace(/[\u00A0\u200B\u2060\uFEFF]/g, '').replace(/[^\d.,-]/g, '');

    if (!str) return 0;

    const hasDot = str.includes('.');
    const hasComma = str.includes(',');
    let result = 0;

    // Scenario 1: Vietnamese Price -> 22.450 -> 22450
    if (isPrice && hasDot && !hasComma) {
        const parts = str.split('.');
        if (parts[parts.length - 1].length === 3) {
            result = parseFloat(str.replace(/\./g, ''));
        } else {
            result = parseFloat(str);
        }
    } 
    // Scenario 2: Mixed 1.000,00
    else if (hasDot && hasComma) {
        if (str.lastIndexOf(',') > str.lastIndexOf('.')) {
             result = parseFloat(str.replace(/\./g, '').replace(',', '.'));
        } else {
             result = parseFloat(str.replace(/,/g, ''));
        }
    } 
    // Scenario 3: Comma as decimal -> 2,5% -> 2.5
    else if (hasComma && !hasDot) {
        const parts = str.split(',');
        if (isPrice && parts[parts.length - 1].length === 3) {
             result = parseFloat(str.replace(/,/g, ''));
        } else {
             result = parseFloat(str.replace(',', '.'));
        }
    } else {
        result = parseFloat(str);
    }

    // Heuristic: If price is suspiciously small (e.g. 23.5 meaning 23,500), scale it up.
    // Most VN stocks are > 1000 VND. Threshold 500 is safe.
    if (isPrice && Math.abs(result) < 500 && result !== 0) {
        result *= 1000;
    }

    return result;
};

// Helper to format values like 0.05 -> +5.00% or 90 -> +90%
const formatPercent = (val: string): string => {
    if (!val) return '';
    if (val.includes('%')) return val; // Already has %

    const num = parseFloat(val.replace(',', '.'));
    if (isNaN(num)) return val;

    let p = num;
    // Logic: if < 10 (e.g. 0.9, 5.3), treat as decimal percentage (0.9 = 90% or 0.05 = 5%?)
    // Usually Google Sheets exports 5% as 0.05.
    // However, if the user typed "5", it might mean 5%.
    // Heuristic: If abs(num) <= 1, it's likely a decimal (0.5 = 50%). 
    // If abs(num) > 1, it's likely a raw number (5 = 5%).
    // BUT safe bet for financial summary:
    if (Math.abs(num) <= 1.0) {
        p = num * 100;
    }
    
    // Format to 2 decimal places
    let str = p.toFixed(2);
    if (str.endsWith('.00')) str = str.replace('.00', '');
    
    return (p > 0 ? '+' : '') + str + '%';
};

// Clean string helper
const cleanStr = (val: any) => String(val || '').trim();

async function fetchSheetData<T>(url: string, mockData: T[], type: 'HOLDINGS' | 'HISTORY' | 'PERFORMANCE' | 'SUMMARY'): Promise<T[]> {
  if (!url || url.includes('example_') || url.trim() === '') return mockData;

  const rawCsvText = await fetchCsv(url);
  if (!rawCsvText) return mockData;

  return new Promise((resolve) => {
      Papa.parse(rawCsvText, {
        header: false, 
        skipEmptyLines: true,
        complete: (results) => {
            const rows = results.data as any[][];
            if (rows.length === 0) { resolve(mockData); return; }

            // --- 1. HANDLE SUMMARY (PERMISSIVE MODE) ---
            if (type === 'SUMMARY') {
                const summaryObj: any = { month: '', year: '', history: '' };
                const foundValues: string[] = [];

                // Flatten all cells and look for potential values
                rows.forEach(row => {
                    row.forEach(cell => {
                        const s = String(cell).trim();
                        if (!s) return;
                        
                        // Ignore labels like "Tháng", "Năm 2024"
                        const isLabel = /tháng|năm|year|month|lịch sử|history|stt|nav/i.test(s);
                        // Check if it's a value (has % or is a number)
                        const isValue = s.includes('%') || (!isNaN(parseFloat(s.replace(',','.'))) && /\d/.test(s));

                        if (!isLabel && isValue) {
                            foundValues.push(s);
                        }
                    });
                });

                // Assign found values in order: Month -> Year -> History
                if (foundValues.length > 0) summaryObj.month = formatPercent(foundValues[0]);
                if (foundValues.length > 1) summaryObj.year = formatPercent(foundValues[1]);
                if (foundValues.length > 2) summaryObj.history = formatPercent(foundValues[2]);

                // Fallback: If logic above failed, maybe check for row headers strictly
                if (!summaryObj.month) {
                     rows.forEach(row => {
                        const str = row.join(' ').toLowerCase();
                        const val = row.find((c:any) => String(c).includes('%') || (!isNaN(parseFloat(String(c))) && String(c).trim() !== ''));
                        if(val) {
                            if (str.includes('tháng') || str.includes('month')) summaryObj.month = formatPercent(String(val));
                            else if (str.includes('năm') || str.includes('year')) summaryObj.year = formatPercent(String(val));
                            else if (str.includes('lịch sử') || str.includes('history')) summaryObj.history = formatPercent(String(val));
                        }
                     });
                }

                resolve([summaryObj] as unknown as T[]);
                return;
            }

            // --- 2. LOCATE DATA START ROW (SKIP HEADERS) ---
            let startIndex = 0;
            for (let i = 0; i < Math.min(rows.length, 10); i++) {
                const row = rows[i];
                const isHeader = row.some((cell: any) => 
                    String(cell).toLowerCase().includes('mã') || 
                    String(cell).toLowerCase().includes('symbol') ||
                    String(cell).toLowerCase().includes('stt') ||
                    String(cell).toLowerCase().includes('ngày')
                );
                if (isHeader) {
                    startIndex = i + 1;
                    break;
                }
            }

            const dataRows = rows.slice(startIndex);
            const mappedData: any[] = [];

            dataRows.forEach((row, idx) => {
                if (row.length < 2 || !row[1]) return; 

                // --- INDEX BASED MAPPING ---
                
                if (type === 'HOLDINGS') {
                    // STT(0) | Symbol(1) | Date(2) | Alloc(3) | EntryPrice(4) | CurrentPrice(5) | Return(6)
                    const entryPrice = parseNumber(row[4], true);
                    const currentPrice = parseNumber(row[5], true);
                    let ret = parseNumber(row[6]);

                    if (ret === 0 && entryPrice > 0 && currentPrice > 0) {
                        ret = ((currentPrice - entryPrice) / entryPrice) * 100;
                    }

                    mappedData.push({
                        id: idx + 1,
                        symbol: cleanStr(row[1]),
                        buyDate: cleanStr(row[2]),
                        allocation: parseNumber(row[3]),
                        entryPrice: entryPrice,
                        currentPrice: currentPrice,
                        return: parseFloat(ret.toFixed(2))
                    });
                }

                if (type === 'HISTORY') {
                    // STT(0) | Symbol(1) | BuyDate(2) | SellDate(3) | Alloc(4) | BuyPrice(5) | SellPrice(6) | Return(7)
                    
                    const buyPrice = parseNumber(row[5], true);
                    const sellPrice = parseNumber(row[6], true);
                    
                    // Auto calculate return if missing or 0
                    let ret = 0;
                    if (buyPrice > 0 && sellPrice > 0) {
                        ret = ((sellPrice - buyPrice) / buyPrice) * 100;
                    } else {
                        // Fallback to sheet value if calculation impossible
                        ret = parseNumber(row[7]);
                    }

                    mappedData.push({
                        id: idx + 1,
                        symbol: cleanStr(row[1]),
                        buyDate: cleanStr(row[2]),
                        sellDate: cleanStr(row[3]),
                        allocation: parseNumber(row[4]),
                        buyPrice: buyPrice,
                        sellPrice: sellPrice,
                        return: parseFloat(ret.toFixed(2))
                    });
                }

                if (type === 'PERFORMANCE') {
                    // Month(0) | Portfolio(1) | VNIndex(2)
                    mappedData.push({
                        month: cleanStr(row[0]),
                        portfolio: parseNumber(row[1]),
                        vnindex: parseNumber(row[2])
                    });
                }
            });

            resolve(mappedData as T[]);
        },
        error: () => resolve(mockData)
      });
  });
}

export const getHoldings = async (): Promise<Stock[]> => {
    return fetchSheetData<Stock>(SHEET_URLS.HOLDINGS, MOCK_HOLDINGS, 'HOLDINGS');
};

export const getHistory = async (): Promise<Transaction[]> => {
    return fetchSheetData<Transaction>(SHEET_URLS.HISTORY, MOCK_HISTORY, 'HISTORY');
};

export const getPerformance = async (): Promise<PerformanceData[]> => {
    return fetchSheetData<PerformanceData>(SHEET_URLS.PERFORMANCE, MOCK_PERFORMANCE, 'PERFORMANCE');
};

export const getSummary = async (): Promise<PortfolioSummary> => {
    const data = await fetchSheetData<PortfolioSummary>(SHEET_URLS.SUMMARY, [STATS], 'SUMMARY');
    return data[0] || STATS;
};