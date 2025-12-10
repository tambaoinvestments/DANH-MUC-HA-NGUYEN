
import React from 'react';
import { FEATURES } from '../constants';
import TiltCard from './TiltCard';

const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 relative overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent"></div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400 mb-6 drop-shadow-lg">
                GIÁ TRỊ CỐT LÕI
            </h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-emerald-500 to-teal-400 mx-auto rounded-full mb-6 shadow-[0_0_15px_#34d399]"></div>
            <p className="text-slate-600 dark:text-slate-400 max-w-5xl mx-auto text-lg leading-relaxed">
                Những trụ cột vững chắc tạo nên hiệu suất đầu tư vượt trội và bền vững tại <span className="text-emerald-600 dark:text-emerald-400 font-bold">SENAI PORTFOLIO</span>
            </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {FEATURES.map((feature, index) => (
            <TiltCard 
                key={index} 
                className="group relative p-8 md:p-10 rounded-[2.5rem] bg-white/10 dark:bg-black/20 backdrop-blur-2xl border border-white/20 dark:border-white/5 h-full flex flex-col shadow-[0_8px_32px_rgba(0,0,0,0.1)] transition-all duration-500 hover:shadow-2xl hover:border-emerald-500/30 overflow-hidden"
                glowColor="rgba(16, 185, 129, 0.2)"
            >
              {/* Decorative Number Background */}
              <div className="absolute -right-4 -top-4 text-9xl font-black text-slate-100/50 dark:text-white/5 opacity-50 z-0 pointer-events-none select-none transition-transform duration-700 group-hover:scale-110 group-hover:-translate-x-2 group-hover:translate-y-2">
                0{index + 1}
              </div>

              {/* Gradient Bottom Border */}
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 via-teal-400 to-indigo-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left shadow-[0_0_15px_currentColor]"></div>

              <div className="relative z-10">
                  {/* Icon Container */}
                  <div className="w-20 h-20 bg-gradient-to-br from-white/80 to-white/20 dark:from-white/10 dark:to-white/5 rounded-3xl flex items-center justify-center mb-8 text-emerald-500 dark:text-emerald-400 shadow-[0_8px_30px_rgba(0,0,0,0.1)] backdrop-blur-md border border-white/30 dark:border-white/10 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 group-hover:shadow-emerald-500/20">
                    <div className="w-10 h-10 transition-transform duration-500 group-hover:scale-110">
                        {feature.icon}
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors drop-shadow-sm">
                    {feature.title}
                  </h3>
                  
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-base font-medium">
                    {feature.description}
                  </p>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
