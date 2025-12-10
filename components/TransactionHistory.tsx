
import React, { useEffect, useState } from 'react';
import { Transaction } from '../types';
import { getHistory } from '../services/sheetService';

const TransactionHistory: React.FC = () => {
  const [history, setHistory] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const currentMonth = new Date().getMonth() + 1;

  useEffect(() => {
    const fetchData = async () => {
        try {
            const data = await getHistory();
            setHistory(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };
    fetchData();
  }, []);

  return (
    <section id="history" className="py-12 relative">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
            <div>
                 <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 drop-shadow-md">
                    Lịch Sử Giao Dịch Tháng {currentMonth}
                </h2>
                <p className="text-slate-500 dark:text-slate-400 text-sm">Các lệnh đã chốt lời/cắt lỗ gần nhất</p>
            </div>
             <button className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300 flex items-center gap-1 transition-colors">
                Xem toàn bộ
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </button>
        </div>

        <div className="bg-white/10 dark:bg-black/20 backdrop-blur-2xl rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.1)] border border-white/20 dark:border-white/5 overflow-hidden min-h-[200px] transition-all duration-300">
          {loading ? (
             <div className="flex items-center justify-center h-[200px] text-slate-500 gap-3">
                <div className="w-6 h-6 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
                <span className="font-medium">Loading history...</span>
            </div>
          ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  <th className="p-5 pl-6 text-left w-16">STT</th>
                  <th className="p-5 text-left">Mã CP</th>
                  <th className="p-5 text-left">Thời Gian</th>
                  <th className="p-5 text-right">Tỷ Trọng Bán</th>
                  <th className="p-5 text-right">Giá Mua</th>
                  <th className="p-5 text-right">Giá Bán</th>
                  <th className="p-5 pr-6 text-right">Lợi Nhuận</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {history.map((item, index) => (
                  <tr key={item.id} className="hover:bg-white/10 dark:hover:bg-white/5 transition-all duration-300 group">
                    <td className="p-5 pl-6 text-slate-600 dark:text-slate-400 font-mono text-sm font-medium">{index + 1}</td>
                     <td className="p-5">
                        <div className="flex items-center gap-3 relative">
                            {/* Animated Indicator Bar */}
                            <div className={`w-1 h-8 rounded-full transition-all duration-300 ease-out transform group-hover:scale-y-110 group-hover:w-1.5 ${
                                item.return >= 0 
                                ? 'bg-gradient-to-b from-emerald-400 to-emerald-600 shadow-[0_0_8px_rgba(16,185,129,0.4)]' 
                                : 'bg-gradient-to-b from-rose-400 to-rose-600 shadow-[0_0_8px_rgba(244,63,94,0.4)]'
                            }`}></div>
                            
                            {/* Symbol Text */}
                            <span className={`font-bold text-base tracking-tight transition-colors duration-300 drop-shadow-sm ${
                                item.return >= 0 
                                ? 'text-slate-800 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-300' 
                                : 'text-slate-800 dark:text-white group-hover:text-rose-600 dark:group-hover:text-rose-300'
                            }`}>
                                {item.symbol}
                            </span>
                        </div>
                    </td>
                    <td className="p-5 text-slate-500 dark:text-slate-400 text-sm">
                        <div className="flex flex-col gap-1">
                            <div className="flex items-center gap-2">
                                <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-bold w-8 text-right">Mua</span>
                                <span className="font-mono text-slate-700 dark:text-slate-300 text-xs">{item.buyDate}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-bold w-8 text-right">Bán</span>
                                <span className="font-mono text-slate-700 dark:text-slate-300 text-xs">{item.sellDate}</span>
                            </div>
                        </div>
                    </td>
                    <td className="p-5 text-right">
                         <span className="text-slate-700 dark:text-slate-300 font-mono text-sm font-medium bg-white/20 dark:bg-white/5 px-2 py-1 rounded border border-transparent group-hover:border-white/20 transition-colors backdrop-blur-sm">
                            {item.allocation}%
                         </span>
                    </td>
                    <td className="p-5 text-right text-slate-600 dark:text-slate-400 font-mono text-sm">{item.buyPrice?.toLocaleString()}</td>
                    <td className="p-5 text-right text-slate-800 dark:text-slate-300 font-mono text-sm font-medium group-hover:text-slate-900 dark:group-hover:text-white transition-colors">{item.sellPrice?.toLocaleString()}</td>
                     <td className="p-5 pr-6 text-right">
                        <span className={`inline-flex items-center gap-1 font-bold font-mono text-sm drop-shadow-[0_0_5px_currentColor] ${
                            item.return >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                        }`}>
                            {item.return > 0 ? '+' : ''}{item.return?.toFixed(2)}%
                        </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default TransactionHistory;
