
import React, { useState } from 'react';

const Footer: React.FC = () => {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="bg-white dark:bg-slate-950 text-slate-500 dark:text-slate-400 py-12 border-t border-slate-200 dark:border-slate-900 transition-colors duration-300 relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-32 bg-emerald-500/5 blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
             {!logoError ? (
                  <img 
                    src="/logo.png" 
                    alt="SENAI Logo" 
                    className="h-10 w-auto object-contain grayscale hover:grayscale-0 transition-all opacity-90"
                    onError={() => setLogoError(true)}
                  />
              ) : (
                  <div className="h-10 w-10 flex items-center justify-center bg-slate-200 dark:bg-slate-800 rounded-lg">
                      <svg className="w-6 h-6 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                  </div>
              )}
            <span className="text-lg font-bold text-slate-900 dark:text-white">SENAI PORTFOLIO</span>
          </div>
          
          <div className="text-sm text-slate-500 flex flex-col md:flex-row items-center gap-4">
            <span>Bản quyền thuộc về SENAI PORTFOLIO &copy; {new Date().getFullYear()}</span>
            <span className="hidden md:inline text-slate-300 dark:text-slate-700">|</span>
            <span className="flex items-center gap-1">
                Made with <span className="text-rose-500 animate-pulse">❤</span> for Investors
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
