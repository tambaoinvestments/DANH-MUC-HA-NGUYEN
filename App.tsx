
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import PerformanceChart from './components/PerformanceChart';
import StockTable from './components/StockTable';
import TransactionHistory from './components/TransactionHistory';
import Features from './components/Features';
import Footer from './components/Footer';
import ZaloContact from './components/ZaloContact';
import SnowEffect from './components/SnowEffect';
import CustomCursor from './components/CustomCursor';

const App: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  useEffect(() => {
    // Check local storage or system preference
    const storedTheme = localStorage.getItem('theme');
    if (storedTheme === 'light' || storedTheme === 'dark') {
      setTheme(storedTheme);
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark');
    }
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <div className="min-h-screen font-sans selection:bg-emerald-500 selection:text-white cursor-none relative overflow-x-hidden">
      <CustomCursor />
      <SnowEffect />
      
      {/* --- WEB3 BACKGROUND LAYER --- */}
      <div className="fixed inset-0 z-[-1] transition-colors duration-500 bg-[#0f172a] dark:bg-[#020617]">
         {/* Noise Texture */}
         <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
         
         {/* Gradient Orbs */}
         <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-purple-600/20 rounded-full blur-[120px] mix-blend-screen animate-float-slow"></div>
         <div className="absolute top-[20%] right-[-10%] w-[40vw] h-[40vw] bg-emerald-500/10 rounded-full blur-[100px] mix-blend-screen animate-float-delayed"></div>
         <div className="absolute bottom-[-10%] left-[20%] w-[60vw] h-[60vw] bg-indigo-600/10 rounded-full blur-[150px] mix-blend-screen"></div>
      </div>

      <Header theme={theme} toggleTheme={toggleTheme} />
      
      <main className="relative z-10">
        <Hero />
        <PerformanceChart theme={theme} />
        <StockTable theme={theme} />
        <TransactionHistory />
        <Features />
        
        {/* Call to Action Section */}
        <section className="py-24 relative overflow-hidden">
          <div className="container mx-auto px-4 text-center relative z-10">
            <div className="max-w-4xl mx-auto bg-white/10 dark:bg-black/30 backdrop-blur-2xl border border-white/20 dark:border-white/10 rounded-[2.5rem] p-10 md:p-20 shadow-2xl relative overflow-hidden group transition-all duration-300">
              
              {/* Internal Glow */}
              <div className="absolute -top-24 -left-24 w-64 h-64 bg-emerald-500/20 rounded-full blur-[80px] group-hover:bg-emerald-500/30 transition-all duration-700"></div>
              <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-purple-500/20 rounded-full blur-[80px] group-hover:bg-purple-500/30 transition-all duration-700"></div>

              {/* Noel Decoration Badge */}
              <div className="absolute top-4 right-6 transform rotate-12 bg-rose-600/90 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg animate-bounce border border-rose-400">
                🎄 Merry Christmas
              </div>

              <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6 relative z-10 text-balance">
                Nâng Tầm Đầu Tư Cùng Chuyên Gia
              </h2>
              <p className="text-slate-600 dark:text-slate-300 text-lg mb-12 max-w-2xl mx-auto relative z-10 leading-relaxed font-light">
                Sẵn sàng tối ưu hóa lợi nhuận và giảm thiểu rủi ro? Khám phá các giải pháp đầu tư hàng đầu từ <span className="text-emerald-600 dark:text-emerald-400 font-semibold">SENAI PORTFOLIO</span> ngay hôm nay.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-5 justify-center items-center relative z-10">
                <a href="https://zalo.me/0986014386" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto bg-emerald-600/90 hover:bg-emerald-500 text-white font-bold py-4 px-10 rounded-2xl transition-all transform hover:-translate-y-1 shadow-[0_0_30px_rgba(16,185,129,0.3)] flex items-center justify-center gap-2 backdrop-blur-md">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                  </svg>
                  Đăng Ký Tư Vấn
                </a>
                <a 
                  href="https://zalo.me/0986014386" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto bg-white/10 dark:bg-white/5 hover:bg-white/20 text-slate-800 dark:text-white font-bold py-4 px-10 rounded-2xl border border-slate-200/50 dark:border-white/10 transition-all transform hover:-translate-y-1 shadow-lg flex items-center justify-center gap-2 backdrop-blur-md"
                >
                   <svg className="w-5 h-5 text-purple-500 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  Uỷ thác không lo lỗ
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <ZaloContact />
    </div>
  );
};

export default App;
