
import React, { useEffect, useState, useRef } from 'react';

const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    // Check if device is touch-enabled (mobile/tablet), if so, do not render custom cursor
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const moveCursor = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      
      // Main dot moves instantly
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${clientX}px, ${clientY}px, 0)`;
      }

      // Follower ring moves with slight delay/easing handled by CSS transition or RAF
      if (followerRef.current) {
         // Using slight delay via direct DOM manipulation for performance
         followerRef.current.animate({
             transform: `translate3d(${clientX}px, ${clientY}px, 0)`
         }, {
             duration: 500,
             fill: "forwards"
         });
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Check if hovering over clickable elements
      if (
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.tagName === 'INPUT' ||
        target.classList.contains('cursor-pointer')
      ) {
        setHovered(true);
      } else {
        setHovered(false);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);

    // Add global style to hide default cursor
    document.body.style.cursor = 'none';

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
      document.body.style.cursor = 'auto';
    };
  }, []);

  // Don't render on mobile (handled by CSS media query usually, but safe check here)
  if (typeof window !== 'undefined' && window.matchMedia("(pointer: coarse)").matches) return null;

  return (
    <>
      {/* Main Dot */}
      <div 
        ref={cursorRef}
        className="fixed top-0 left-0 w-2 h-2 bg-emerald-500 rounded-full pointer-events-none z-[100] -ml-1 -mt-1 mix-blend-difference transition-transform duration-0"
      />
      
      {/* Follower Ring */}
      <div 
        ref={followerRef}
        className={`fixed top-0 left-0 border border-emerald-500 rounded-full pointer-events-none z-[100] transition-all duration-200 ease-out -ml-4 -mt-4 mix-blend-difference
          ${hovered ? 'w-12 h-12 bg-emerald-500/20 border-emerald-400 scale-150 -ml-6 -mt-6' : 'w-8 h-8 opacity-50'}
        `}
      />
    </>
  );
};

export default CustomCursor;
