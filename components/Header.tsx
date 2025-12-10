
import React, { useState, useEffect } from 'react';

interface HeaderProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const Header: React.FC<HeaderProps> = ({ theme, toggleTheme }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isMarketOpen, setIsMarketOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => {
        window.removeEventListener('scroll', handleScroll);
        clearInterval(timer);
    }
  }, []);

  // Update Market Status Logic
  useEffect(() => {
    const checkMarketStatus = () => {
        const day = currentTime.getDay();
        const hours = currentTime.getHours();
        const minutes = currentTime.getMinutes();

        // Weekend Check (Sunday = 0, Saturday = 6)
        if (day === 0 || day === 6) {
            setIsMarketOpen(false);
            return;
        }

        // Morning Session: 09:00 - 11:30
        const isMorning = (hours === 9) || (hours === 10) || (hours === 11 && minutes <= 30);
        
        // Afternoon Session: 13:00 - 15:00
        const isAfternoon = (hours >= 13 && hours < 15);

        setIsMarketOpen(isMorning || isAfternoon);
    };
    checkMarketStatus();
  }, [currentTime]);

  return (
    <header 
        className={`fixed w-full z-50 transition-all duration-300 border-b ${
            scrolled 
            ? 'bg-white/10 dark:bg-black/20 backdrop-blur-md border-white/20 dark:border-white/5 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.1)]' 
            : 'bg-transparent border-transparent py-6'
        }`}
    >
      {/* --- ENHANCED CHRISTMAS LIGHTS DECORATION --- */}
      <div className="absolute top-0 left-0 w-full h-2 flex justify-center overflow-hidden z-[60] pointer-events-none">
           {Array.from({ length: 40 }).map((_, i) => (
             <div key={i} className={`w-2 h-2 rounded-full mx-2 md:mx-4 shadow-lg transform translate-y-[-50%] ${
               i % 4 === 0 ? 'bg-rose-500 shadow-[0_0_15px_#f43f5e] animate-ping-slow' :
               i % 4 === 1 ? 'bg-emerald-500 shadow-[0_0_15px_#10b981] animate-pulse' :
               i % 4 === 2 ? 'bg-amber-400 shadow-[0_0_15px_#fbbf24] animate-pulse delay-75' :
               'bg-blue-500 shadow-[0_0_15px_#3b82f6] animate-pulse delay-150'
             }`} style={{ animationDuration: `${2 + Math.random()}s` }}></div>
           ))}
      </div>

      <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Brand */}
          <div className="flex items-center gap-4 relative group cursor-pointer">
              {/* Santa Hat Decoration */}
              <div className="absolute -top-4 -left-3 w-10 h-10 z-20 pointer-events-none filter drop-shadow-md rotate-[-15deg] animate-float-slow group-hover:rotate-[-5deg] transition-transform">
                 <svg viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M418.3 358.3c-1.4-2.8-3.1-5.5-5.1-8-14.7-18.4-40.6-36.6-67-42.6-1.6-.4-3.3-.7-4.9-1-5.6-1-11.3-1.6-16.9-1.9-22.9-1.1-53 1.8-71.3 6.6-10.2 2.7-19.9 6.2-28.9 10.3-2.1 1-4.2 2-6.3 3.1-1.3.7-2.7 1.4-4 2.1-31.1 16.6-49.6 44-54.7 66.8-1 4.5-1.5 9.1-1.5 13.9 0 7.4 1.2 14.5 3.3 21.2 1 3.2 2.3 6.3 3.8 9.3 5.4 10.7 14.4 19.4 25.5 25.5 12.3 6.8 26.6 9.7 40.5 9.7 2.1 0 4.2-.1 6.3-.2 78.4-3.6 156.9-7.2 235.3-10.8 1.9-.1 3.7-.2 5.6-.2 15 0 29-5.1 40-14 10.6-8.5 17.5-20.9 19.3-34.9 1.9-14.2-2.3-28.5-9.8-40.4-3.6-5.8-8.2-10.9-13.3-15.3z" fill="#f43f5e"/>
                    <path d="M129.2 466.7c78.4-3.6 156.9-7.2 235.3-10.8 1.9-.1 3.7-.2 5.6-.2 15 0 29-5.1 40-14 10.6-8.5 17.5-20.9 19.3-34.9.4-2.7.5-5.3.5-8 0-4.6-.4-9.1-1.1-13.5-3.6-22.4-17.6-42-37.5-51.5-17.6-8.4-38-10.5-56.7-7.4-42.3 7-81 29.5-120.9 48.6-32.9 15.7-65.9 31.5-101.4 41.2-5.7 1.6-11.5 2.8-17.3 3.5 12.3 28.5 33.9 47 34.2 47z" fill="#f1f5f9"/>
                    <circle cx="420" cy="420" r="40" fill="white" />
                 </svg>
              </div>

              {/* Logo with Fallback Logic */}
              {!logoError ? (
                  <img 
                    src="/logo.png" 
                    alt="SENAI Logo" 
                    className="h-12 w-auto max-w-[150px] object-contain filter drop-shadow-sm"
                    onError={() => setLogoError(true)}
                  />
              ) : (
                  // Fallback SVG Logo if image fails
                  <div className="h-12 w-12 flex items-center justify-center bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl shadow-lg">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                  </div>
              )}

              <div className="flex flex-col">
                <span className="text-xl font-black text-slate-800 dark:text-white leading-none tracking-tight drop-shadow-md">SENAI</span>
                <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 tracking-[0.2em] leading-none mt-1 drop-shadow-sm">PORTFOLIO</span>
              </div>
          </div>
        </div>

        {/* Realtime Widget - Only Desktop */}
        <div className="hidden lg:flex items-center gap-6 px-6 py-2 bg-white/5 dark:bg-black/20 border border-white/20 dark:border-white/10 rounded-full backdrop-blur-md transition-colors shadow-lg group hover:border-emerald-500/30">
            <div className="flex items-center gap-2 border-r border-slate-300/30 dark:border-white/10 pr-6">
                <div className={`w-2 h-2 rounded-full shadow-[0_0_8px_currentColor] ${isMarketOpen ? 'bg-emerald-500 animate-pulse text-emerald-500' : 'bg-rose-500 dark:bg-slate-500 text-rose-500'}`}></div>
                <span className={`text-xs font-semibold ${isMarketOpen ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500 dark:text-slate-400'}`}>
                    {isMarketOpen ? 'Market Open' : 'Market Closed'}
                </span>
            </div>
            <div className="font-mono text-slate-600 dark:text-slate-300 font-medium text-sm">
                {currentTime.toLocaleTimeString('en-GB')}
            </div>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-1">
          {['Hiệu Suất', 'Danh Mục', 'Lịch Sử'].map((item) => (
             <a 
                key={item} 
                href={`#${item === 'Hiệu Suất' ? 'performance' : item === 'Danh Mục' ? 'portfolio' : 'history'}`} 
                className="px-5 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-white transition-colors relative group"
            >
                {item}
                <span className="absolute bottom-1 left-1/2 w-0 h-0.5 bg-emerald-500 transition-all duration-300 group-hover:w-1/2 group-hover:left-1/4"></span>
            </a>
          ))}
          
          {/* Theme Toggle */}
          <button 
            onClick={toggleTheme}
            className="p-2.5 mr-2 rounded-full text-slate-500 hover:bg-white/10 dark:text-slate-400 dark:hover:bg-white/10 transition-all backdrop-blur-sm"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
            ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
            )}
          </button>

          <div className="w-px h-5 bg-slate-300 dark:bg-white/20 mx-2"></div>
          {/* Highlighted Consult Button */}
          <a 
            href="https://zalo.me/0896660061" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-emerald-600/90 dark:bg-emerald-500/90 text-white px-5 py-2.5 rounded-full hover:bg-emerald-500 dark:hover:bg-emerald-400 transition-all text-sm font-bold shadow-[0_0_15px_rgba(16,185,129,0.3)] hover:shadow-[0_0_20px_rgba(16,185,129,0.5)] flex items-center gap-2 transform hover:scale-105 backdrop-blur-sm border border-emerald-400/30"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
            Tư Vấn Ngay
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 text-slate-600 dark:text-slate-300"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white/95 dark:bg-black/95 backdrop-blur-xl border-b border-slate-200 dark:border-white/10 p-6 flex flex-col gap-4 shadow-2xl transition-colors">
           <a href="#performance" className="text-lg font-medium text-slate-800 dark:text-slate-300" onClick={() => setIsMenuOpen(false)}>Hiệu Suất</a>
           <a href="#portfolio" className="text-lg font-medium text-slate-800 dark:text-slate-300" onClick={() => setIsMenuOpen(false)}>Danh Mục</a>
           <a href="#history" className="text-lg font-medium text-slate-800 dark:text-slate-300" onClick={() => setIsMenuOpen(false)}>Lịch Sử</a>
           
           <div className="flex items-center justify-between py-2 border-t border-b border-slate-200 dark:border-white/10">
             <span className="text-slate-600 dark:text-slate-400 font-medium">Giao diện</span>
             <button 
                onClick={toggleTheme}
                className="p-2 rounded-full bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300"
              >
                {theme === 'dark' ? 'Chế độ Tối 🌙' : 'Chế độ Sáng ☀️'}
              </button>
           </div>

           <a 
             href="https://zalo.me/0896660061" 
             target="_blank" 
             rel="noopener noreferrer"
             className="bg-emerald-600 dark:bg-emerald-500 text-white px-5 py-3 rounded-xl w-full font-bold shadow-lg shadow-emerald-500/20 text-center flex items-center justify-center gap-2"
            >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
            Đăng Ký Tư Vấn
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;
