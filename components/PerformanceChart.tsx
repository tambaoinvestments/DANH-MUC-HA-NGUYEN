
import React, { useEffect, useState, useMemo } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import { PerformanceData } from '../types';
import { getPerformance } from '../services/sheetService';

interface PerformanceChartProps {
    theme?: 'light' | 'dark';
}

const CustomTooltip = ({ active, payload, label, theme }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className={`${theme === 'dark' ? 'bg-slate-900/80 border-white/10' : 'bg-white/80 border-slate-200'} backdrop-blur-md border p-4 rounded-xl shadow-2xl`}>
        <p className={`${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'} text-xs mb-2 font-medium uppercase tracking-wider`}>{label}</p>
        <div className="space-y-1">
            {payload.map((entry: any, index: number) => (
                <div key={index} className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-2 w-24">
                        <span className="w-2 h-2 rounded-full shadow-[0_0_5px_currentColor]" style={{backgroundColor: entry.color, color: entry.color}}></span>
                        <span className={`${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'} font-medium`}>{entry.name}</span>
                    </div>
                    <span className={`${theme === 'dark' ? 'text-white' : 'text-slate-900'} font-mono font-bold`}>{entry.value > 0 ? '+' : ''}{entry.value}%</span>
                </div>
            ))}
        </div>
      </div>
    );
  }
  return null;
};

const PerformanceChart: React.FC<PerformanceChartProps> = ({ theme = 'dark' }) => {
  const [rawData, setRawData] = useState<PerformanceData[]>([]);
  // Set default filter to '2025'
  const [filter, setFilter] = useState<string>('2025');

  useEffect(() => {
    const fetch = async () => {
        const perfData = await getPerformance();
        setRawData(perfData);
    }
    fetch();
  }, [])

  // Extract available years from data
  const availableYears = useMemo(() => {
    const years = new Set<string>();
    rawData.forEach(d => {
        // Assume format MM-YYYY or similar. Try to find 4 digits
        const match = d.month.match(/\d{4}/);
        if (match) years.add(match[0]);
    });
    return Array.from(years).sort().reverse();
  }, [rawData]);

  // Filter Logic
  const filteredData = useMemo(() => {
      if (filter === 'ALL') return rawData;
      return rawData.filter(d => d.month.includes(filter));
  }, [rawData, filter]);

  // Theme-based colors
  const axisColor = theme === 'dark' ? '#94a3b8' : '#64748b';
  const gridColor = theme === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)';

  return (
    <section id="performance" className="py-12 relative">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        
        <div className="bg-white/10 dark:bg-black/20 border border-white/20 dark:border-white/5 rounded-3xl p-6 md:p-8 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.1)] transition-colors duration-300">
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                <div>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2 drop-shadow-md">
                        <span className="w-1 h-6 bg-emerald-500 rounded-full shadow-[0_0_10px_#10b981]"></span>
                        So Sánh Tăng Trưởng SENAI và VNINDEX
                    </h2>
                    <p className="text-slate-500 dark:text-slate-400 text-xs mt-1 ml-3">Hiệu suất thực tế so với thị trường chung</p>
                </div>
                
                <div className="flex flex-wrap gap-2 bg-white/30 dark:bg-black/40 rounded-lg p-1 border border-white/20 dark:border-white/5 backdrop-blur-sm">
                     <button 
                        onClick={() => setFilter('ALL')}
                        className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${
                            filter === 'ALL' 
                            ? 'bg-emerald-600 text-white shadow-[0_0_10px_rgba(16,185,129,0.4)]' 
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                        }`}
                    >
                        Tất Cả
                    </button>
                    {availableYears.map(year => (
                        <button 
                            key={year}
                            onClick={() => setFilter(year)}
                            className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${
                                filter === year 
                                ? 'bg-white dark:bg-white/10 text-slate-900 dark:text-white shadow-sm border border-slate-200 dark:border-white/10' 
                                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                            }`}
                        >
                            {year}
                        </button>
                    ))}
                </div>
            </div>

          <div className="h-[450px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={filteredData}
                margin={{ top: 10, right: 0, left: -20, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="colorPortfolio" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorIndex" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis 
                    dataKey="month" 
                    stroke={axisColor} 
                    fontSize={11} 
                    tickLine={false} 
                    axisLine={false} 
                    dy={10}
                />
                <YAxis 
                    stroke={axisColor} 
                    fontSize={11} 
                    tickLine={false} 
                    axisLine={false} 
                    tickFormatter={(value) => `${value}%`} 
                />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                <Tooltip content={<CustomTooltip theme={theme} />} cursor={{ stroke: axisColor, strokeWidth: 1, strokeDasharray: '4 4' }} />
                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                <Area 
                  type="monotone" 
                  dataKey="portfolio" 
                  name="DANH MỤC" 
                  stroke="#a78bfa" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorPortfolio)" 
                  activeDot={{ r: 6, strokeWidth: 0 }}
                  style={{ filter: 'drop-shadow(0 0 6px rgba(139, 92, 246, 0.5))' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="vnindex" 
                  name="VN-INDEX" 
                  stroke="#10b981" 
                  strokeWidth={2}
                  strokeDasharray="4 4"
                  fillOpacity={1} 
                  fill="url(#colorIndex)" 
                  style={{ filter: 'drop-shadow(0 0 4px rgba(16, 185, 129, 0.3))' }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PerformanceChart;
