
import React, { useEffect, useState } from 'react';
import { HERO_TITLE, HERO_DESC, STATS as FALLBACK_STATS } from '../constants';
import { getSummary } from '../services/sheetService';
import { PortfolioSummary } from '../types';
import TiltCard from './TiltCard';

const Hero: React.FC = () => {
  const [stats, setStats] = useState<PortfolioSummary>(FALLBACK_STATS);

  useEffect(() => {
    const fetchStats = async () => {
        try {
            const data = await getSummary();
            if (data && (data.month || data.year || data.history)) {
                setStats(data);
            }
        } catch (error) {
            console.error("Failed to load summary stats", error);
        }
    };
    fetchStats();
  }, []);

  return (
    <section className="relative pt-32 pb-16 md:pt-48 md:pb-32 overflow-hidden perspective-1000">
      {/* 3D Dynamic Grid Background (Enhanced) */}
      <div className="absolute inset-0 pointer-events-none transform-style-3d">
         {/* Cyber Grid Floor */}
         <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] 
            bg-[linear-gradient(to_right,#64748b_1px,transparent_1px),linear-gradient(to_bottom,#64748b_1px,transparent_1px)] 
            dark:bg-[linear-gradient(to_right,#334155_1px,transparent_1px),linear-gradient(to_bottom,#334155_1px,transparent_1px)] 
            bg-[size:40px_40px] [transform:rotateX(60deg)_translateZ(-200px)] opacity-10 dark:opacity-20 animate-grid-flow"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-5xl mx-auto text-center mb-20">
          
          <div className="flex justify-center gap-4 mb-8">
             {/* Original Performance Badge */}
             <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/20 dark:bg-white/5 border border-white/30 dark:border-white/10 backdrop-blur-md shadow-xl animate-fade-in group hover:border-emerald-500/30 transition-all cursor-default hover:scale-105 duration-300">
                <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-slate-700 dark:text-slate-300 text-xs font-semibold tracking-wide uppercase group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">Portfolio Performance 2025</span>
            </div>

            {/* Holiday Season Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/30 backdrop-blur-md shadow-xl animate-fade-in transition-all cursor-default hover:scale-105 duration-300 hover:bg-rose-500/20">
                <span className="text-sm">🎄</span>
                <span className="text-rose-600 dark:text-rose-400 text-xs font-bold tracking-wide uppercase">Holiday Season Special</span>
                <span className="text-sm">❄️</span>
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 dark:text-white leading-[1.1] mb-8 tracking-tight drop-shadow-2xl">
            <span className="block text-slate-600 dark:text-slate-400 text-3xl md:text-4xl font-light mb-2 tracking-normal opacity-90">Quản lý tài sản số với</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-500 to-indigo-600 dark:from-emerald-400 dark:via-teal-300 dark:to-indigo-400 drop-shadow-[0_0_30px_rgba(52,211,153,0.4)]">
              {HERO_TITLE}
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-10 leading-relaxed max-w-2xl mx-auto font-light">
            {HERO_DESC}
          </p>
        </div>

        {/* 3D Interactive Stats Cards (Transparent Glass) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 max-w-6xl mx-auto perspective-1000">
            {/* Widget 1 */}
            <TiltCard 
                className="bg-white/20 dark:bg-white/5 backdrop-blur-2xl border border-white/30 dark:border-white/10 rounded-3xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.1)]"
                glowColor="rgba(16, 185, 129, 0.4)"
            >
                <div className="flex flex-col items-center">
                    <div className="text-slate-600 dark:text-slate-400 text-xs font-bold uppercase tracking-widest mb-3">Tháng Hiện Tại</div>
                    <div className="text-5xl font-mono font-bold text-slate-800 dark:text-white tracking-tighter transition-colors drop-shadow-md">
                        {stats.month}
                    </div>
                     <div className="mt-3 text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 font-semibold border border-emerald-500/20 backdrop-blur-sm">
                        Đang tăng trưởng
                    </div>
                </div>
            </TiltCard>

            {/* Widget 2 - Highlighted */}
             <TiltCard 
                className="bg-gradient-to-b from-white/40 to-white/10 dark:from-white/10 dark:to-transparent backdrop-blur-2xl border border-emerald-500/30 rounded-3xl p-8 shadow-[0_0_40px_rgba(0,0,0,0.1)] dark:shadow-[0_0_50px_rgba(16,185,129,0.15)] md:-mt-6 relative overflow-hidden"
                glowColor="rgba(52, 211, 153, 0.5)"
            >
                {/* Neon Line */}
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_15px_#34d399]"></div>
                
                <div className="flex flex-col items-center relative z-10">
                    <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 text-sm font-bold uppercase tracking-widest mb-4">
                        <svg className="w-4 h-4 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                        Năm 2025
                    </div>
                    <div className="text-6xl font-mono font-black text-transparent bg-clip-text bg-gradient-to-b from-slate-900 to-slate-600 dark:from-white dark:to-emerald-200 tracking-tighter mb-2 drop-shadow-xl">
                        {stats.year}
                    </div>
                    <div className="text-slate-600 dark:text-slate-400 text-xs font-medium opacity-80">Hiệu suất vượt trội VN-INDEX</div>
                </div>
            </TiltCard>

            {/* Widget 3 */}
            <TiltCard 
                className="bg-white/20 dark:bg-white/5 backdrop-blur-2xl border border-white/30 dark:border-white/10 rounded-3xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.1)]"
                glowColor="rgba(99, 102, 241, 0.4)"
            >
                 <div className="flex flex-col items-center">
                    <div className="text-slate-600 dark:text-slate-400 text-xs font-bold uppercase tracking-widest mb-3">Lịch Sử 5 Năm</div>
                    <div className="text-5xl font-mono font-bold text-slate-800 dark:text-white tracking-tighter transition-colors drop-shadow-md">
                        {stats.history}
                    </div>
                    <div className="mt-3 text-[10px] px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-700 dark:text-indigo-400 font-semibold border border-indigo-500/20 backdrop-blur-sm">
                        Bền vững
                    </div>
                </div>
            </TiltCard>
        </div>
      </div>
    </section>
  );
};

export default Hero;
