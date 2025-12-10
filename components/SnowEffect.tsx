
import React, { useEffect, useState } from 'react';

const SnowEffect: React.FC = () => {
  const [snowflakes, setSnowflakes] = useState<any[]>([]);

  useEffect(() => {
    // Generate snowflakes
    const flakes = Array.from({ length: 60 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100, // Random horizontal position
      animationDuration: Math.random() * 5 + 8 + 's', // Slower speed between 8-13s
      animationDelay: Math.random() * 5 + 's', // Random delay
      opacity: Math.random() * 0.7 + 0.3, // Random opacity
      size: Math.random() * 4 + 3 + 'px', // Slightly larger
      blur: Math.random() * 2 + 'px' // Random blur for depth
    }));
    setSnowflakes(flakes);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {snowflakes.map((flake) => (
        <div
          key={flake.id}
          className="absolute top-[-10px] rounded-full bg-white dark:bg-white shadow-[0_0_5px_rgba(255,255,255,0.8)]"
          style={{
            left: `${flake.left}%`,
            width: flake.size,
            height: flake.size,
            opacity: flake.opacity,
            filter: `blur(${flake.blur})`,
            animation: `fall ${flake.animationDuration} linear infinite`,
            animationDelay: flake.animationDelay,
          }}
        />
      ))}
      <style>{`
        @keyframes fall {
          0% {
            transform: translateY(-10vh) translateX(0px) rotate(0deg);
          }
          50% {
            transform: translateY(50vh) translateX(20px) rotate(180deg);
          }
          100% {
            transform: translateY(110vh) translateX(-20px) rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
};

export default SnowEffect;
