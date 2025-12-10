
import React, { useEffect, useState, useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from 'recharts';
import { Stock } from '../types';
import { getHoldings } from '../services/sheetService';

interface StockTableProps {
    theme?: 'light' | 'dark';
}

const CHART_COLORS = ['#10b981', '#3b82f6', '#8b5cf6', '#f43f5e', '#f59e0b', '#06b6d4', '#ec4899', '#6366f1'];
const CASH_COLOR_DARK = '#334155'; // Slate-700
const CASH_COLOR_LIGHT = '#cbd5e1'; // Slate-300

const StockTable: React.FC<StockTableProps> = ({ theme = 'dark' }) => {
  const [holdings, setHoldings] = useState<Stock[]>([]);
  const [loading, setLoading] = useState(true);
  const currentMonth = new Date().getMonth() + 1;

  useEffect(() => {
    const fetchData = async () => {
        try {
            const data = await getHoldings();
            setHoldings(data);
        } catch (error) {
            console.error("Failed to load holdings", error);
        } finally {
            setLoading(false);
        }
    };
    fetchData();
  }, []);

  // Calculate Chart Data: Stocks + Remaining Cash
  const chartData = useMemo(() => {
    const totalAlloc = holdings.reduce((sum, item) => sum + (item.allocation || 0), 0);
    const cash = Math.max(0, 100 - totalAlloc);
    
    // Map stocks to chart format
    const data = holdings.map((h, i) => ({
        name: h.symbol,
        value: h.allocation,
        color: CHART_COLORS[i % CHART_COLORS.length]
    }));

    // Append Cash if exists
    if (cash > 0.01) {
        data.push({
            name: "Tiền mặt",
            value: parseFloat(cash.toFixed(2)),
            color: theme === 'dark' ? CASH_COLOR_DARK : CASH_COLOR_LIGHT
        });
    }
    return data;
  }, [holdings, theme]);

  // Calculate Total Weighted Return
  const totalWeightedReturn = useMemo(() => {
      if (holdings.length === 0) return 0;
      const total = holdings.reduce((sum, stock) => {
          return sum + ((stock.return || 0) * (stock.allocation || 0) / 100);
      }, 0);
      return parseFloat(total.toFixed(2));
  }, [holdings]);

  // Custom Legend for Pie Chart
  const renderLegend = (props: any) => {
    const { payload } = props;
    return (
      <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs mt-4 px-2">
        {payload.map((entry: any, index: number) => (
          <li key={`item-${index}`} className="flex items-center justify-between group">
            <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full shadow-[0_0_5px_currentColor]" style={{ backgroundColor: entry.color, color: entry.color }} />
                <span className={`font-medium truncate max-w-[80px] ${entry.payload.name === 'Tiền mặt' ? 'text-slate-400 dark:text-slate-500 italic' : 'text-slate-700 dark:text-slate-300'}`}>
                    {entry.payload.name}
                </span>
            </div>
            <span className="font-mono text-slate-500 dark:text-slate-400 group-hover:text-emerald-500 dark:group-hover:text-emerald-400 transition-colors">
                {entry.payload.value}%
            </span>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <section id="portfolio" className="py-20 relative">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2 drop-shadow-md">
              Danh Mục Tháng {currentMonth}
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm">Cập nhật realtime theo diễn biến thị trường</p>
          </div>
          <div className="flex gap-2">
             <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold flex items-center gap-2 backdrop-blur-md">
                <span className={`w-1.5 h-1.5 rounded-full bg-emerald-500 ${!loading && 'animate-pulse'}`}></span>
                {loading ? 'Updating...' : 'Live Market'}
             </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Table Section (Glassmorphism) */}
            <div className="lg:col-span-2 bg-white/10 dark:bg-black/20 backdrop-blur-2xl rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.1)] border border-white/20 dark:border-white/5 overflow-hidden min-h-[400px] flex flex-col transition-all duration-300">
            {loading ? (
                <div className="flex flex-col items-center justify-center h-[400px] text-slate-500 gap-4">
                    <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-sm font-medium">Đang đồng bộ dữ liệu...</p>
                </div>
            ) : (
            <>
                <div className="overflow-x-auto flex-1">
                    <table className="w-full border-collapse">
                    <thead>
                        <tr className="border-b border-white/10 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                            <th className="p-5 pl-6 text-left w-16">STT</th>
                            <th className="p-5 text-left">Mã CP</th>
                            <th className="p-5 text-left">Ngày Mua</th>
                            <th className="p-5 text-right">Tỷ Trọng</th>
                            <th className="p-5 text-right">Giá Vốn</th>
                            <th className="p-5 text-right">Thị Giá</th>
                            <th className="p-5 text-right pr-6">Hiệu Quả</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                        {holdings.map((stock, index) => (
                        <tr key={stock.id} className="hover:bg-white/10 dark:hover:bg-white/5 transition-all duration-300 group cursor-pointer">
                            <td className="p-5 pl-6 text-slate-600 dark:text-slate-400 font-mono text-sm font-medium">
                                {index + 1}
                            </td>
                            <td className="p-5">
                                <div className="flex items-center gap-4 relative">
                                    {/* Animated Indicator Bar */}
                                    <div className={`w-1.5 h-8 rounded-full transition-all duration-300 ease-out transform group-hover:scale-y-110 group-hover:w-2 ${
                                        stock.return >= 0 
                                        ? 'bg-gradient-to-b from-emerald-400 to-emerald-600 shadow-[0_0_12px_rgba(16,185,129,0.4)] group-hover:shadow-[0_0_20px_rgba(16,185,129,0.8)]' 
                                        : 'bg-gradient-to-b from-rose-400 to-rose-600 shadow-[0_0_12px_rgba(244,63,94,0.4)] group-hover:shadow-[0_0_20px_rgba(244,63,94,0.8)]'
                                    }`}></div>
                                    
                                    {/* Symbol Text with Slide Effect */}
                                    <span className={`font-black text-lg tracking-tight transition-all duration-300 transform group-hover:translate-x-1 drop-shadow-sm ${
                                        stock.return >= 0 
                                        ? 'text-slate-800 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-300' 
                                        : 'text-slate-800 dark:text-white group-hover:text-rose-600 dark:group-hover:text-rose-300'
                                    }`}>
                                        {stock.symbol}
                                    </span>
                                </div>
                            </td>
                            <td className="p-5 text-slate-600 dark:text-slate-400 text-sm font-medium">{stock.buyDate}</td>
                            <td className="p-5 text-right">
                                <span className="text-slate-800 dark:text-slate-200 font-mono text-sm font-bold bg-white/20 dark:bg-white/5 px-2 py-1 rounded border border-transparent group-hover:border-white/20 transition-colors backdrop-blur-sm">{stock.allocation?.toFixed(1)}%</span>
                            </td>
                            <td className="p-5 text-right text-slate-600 dark:text-slate-400 font-mono text-sm">{stock.entryPrice?.toLocaleString()}</td>
                            <td className="p-5 text-right text-slate-900 dark:text-white font-mono text-sm font-medium group-hover:text-emerald-700 dark:group-hover:text-emerald-100 transition-colors drop-shadow-sm">{stock.currentPrice?.toLocaleString()}</td>
                            <td className="p-5 text-right pr-6">
                                <div className={`inline-flex items-center gap-1 ${stock.return >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                                    <span className="font-bold font-mono text-base group-hover:scale-105 transition-transform duration-300 drop-shadow-[0_0_8px_currentColor]">
                                        {stock.return > 0 ? '+' : ''}{stock.return}%
                                    </span>
                                    {stock.return >= 0 ? (
                                        <svg className="w-3 h-3 group-hover:-translate-y-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
                                    ) : (
                                        <svg className="w-3 h-3 group-hover:translate-y-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
                                    )}
                                </div>
                            </td>
                        </tr>
                        ))}
                        {/* Total Row */}
                        <tr className="bg-white/20 dark:bg-white/5 border-t-2 border-white/10">
                            <td colSpan={6} className="p-5 text-right text-slate-700 dark:text-slate-300 font-bold uppercase tracking-wider text-sm">
                                Tổng Tăng Trưởng Danh Mục (Tháng {currentMonth})
                            </td>
                            <td className="p-5 text-right pr-6">
                                <div className={`inline-flex items-center justify-end w-full gap-1 ${totalWeightedReturn >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                                    <span className="font-black font-mono text-xl drop-shadow-[0_0_10px_currentColor]">
                                        {totalWeightedReturn > 0 ? '+' : ''}{totalWeightedReturn.toFixed(2)}%
                                    </span>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                    </table>
                </div>
                {/* Footer of table */}
                <div className="p-4 bg-white/5 dark:bg-black/20 border-t border-white/10 text-center md:text-right text-xs text-slate-500 font-medium">
                    * Số liệu được làm tròn và cập nhật tự động
                </div>
            </>
            )}
            </div>

            {/* Chart Section (Glassmorphism) */}
            <div className="lg:col-span-1 bg-white/10 dark:bg-black/20 backdrop-blur-2xl rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.1)] border border-white/20 dark:border-white/5 p-6 flex flex-col h-full transition-all duration-300">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                    <span className="p-1.5 bg-emerald-500/10 rounded-lg text-emerald-600 dark:text-emerald-500 border border-emerald-500/20">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" /></svg>
                    </span>
                    Cơ Cấu Danh Mục
                </h3>
                
                <div className="flex-1 w-full min-h-[320px] relative">
                    {!loading && chartData.length > 0 && (
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={chartData}
                                    cx="50%"
                                    cy="45%" 
                                    innerRadius="55%"
                                    outerRadius="80%" 
                                    paddingAngle={4}
                                    dataKey="value"
                                    nameKey="name"
                                    stroke="none"
                                    cornerRadius={4}
                                >
                                    {chartData.map((entry, index) => (
                                        <Cell 
                                            key={`cell-${index}`} 
                                            fill={entry.color} 
                                            stroke={entry.name === 'Tiền mặt' ? (theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)') : 'none'} 
                                            strokeWidth={entry.name === 'Tiền mặt' ? 2 : 0} 
                                            style={{ filter: `drop-shadow(0 0 4px ${entry.color}40)` }}
                                        />
                                    ))}
                                </Pie>
                                <RechartsTooltip 
                                    contentStyle={{ 
                                        backgroundColor: theme === 'dark' ? 'rgba(15, 23, 42, 0.8)' : 'rgba(255, 255, 255, 0.8)', 
                                        borderColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
                                        backdropFilter: 'blur(8px)',
                                        borderRadius: '12px', 
                                        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.2)',
                                        color: theme === 'dark' ? '#fff' : '#0f172a'
                                    }}
                                    itemStyle={{ color: theme === 'dark' ? '#fff' : '#0f172a', fontSize: '13px', fontWeight: 600, fontFamily: 'monospace' }}
                                    formatter={(value: number) => [`${value}%`, 'Tỷ trọng']}
                                />
                                <Legend content={renderLegend} verticalAlign="bottom" height={100}/>
                            </PieChart>
                        </ResponsiveContainer>
                    )}
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default StockTable;
