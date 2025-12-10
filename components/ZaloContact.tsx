import React from 'react';

const ZaloContact: React.FC = () => {
  return (
    <a 
      href="https://zalo.me/0896660061" 
      target="_blank" 
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 group"
    >
      <div className="relative flex items-center justify-center w-14 h-14 bg-blue-600 rounded-full shadow-[0_4px_20px_rgba(37,99,235,0.5)] hover:bg-blue-500 transition-all duration-300 hover:scale-110">
        {/* Pulse Effect */}
        <span className="absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-20 animate-ping"></span>
        
        {/* Zalo Icon Style */}
        <svg className="w-8 h-8 text-white" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M24 4C14 4 6 10 6 18C6 22 9 26 13 28L11 34L19 30C20.5 30.5 22 31 24 31C34 31 42 25 42 17C42 9 34 4 24 4Z" fill="currentColor"/>
            <path d="M20 12H27.5L20.5 22H28" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>

        {/* Notification Badge */}
        <div className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-slate-900">
            1
        </div>
      </div>
      
      {/* Tooltip */}
      <div className="absolute bottom-full right-0 mb-3 w-max bg-white text-slate-900 px-4 py-2 rounded-xl shadow-xl opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none transform translate-y-2 group-hover:translate-y-0 scale-95 group-hover:scale-100 origin-bottom-right">
         <span className="font-bold text-sm text-blue-700">Chat Zalo: 089.666.0061</span>
         <div className="absolute bottom-[-6px] right-6 w-3 h-3 bg-white transform rotate-45"></div>
      </div>
    </a>
  );
};

export default ZaloContact;