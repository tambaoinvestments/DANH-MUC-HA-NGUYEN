import React, { useRef, useState, MouseEvent } from 'react';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
}

const TiltCard: React.FC<TiltCardProps> = ({ children, className = '', glowColor = "rgba(16, 185, 129, 0.4)" }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState("perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)");
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50, opacity: 0 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Calculate mouse position relative to card center
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    // Calculate rotation (Max 10 degrees)
    const rotateY = xPct * 20; 
    const rotateX = -yPct * 20;

    setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`);
    
    // Calculate glow position
    setGlowPos({
        x: (mouseX / width) * 100,
        y: (mouseY / height) * 100,
        opacity: 1
    });
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    setTransform("perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)");
    setGlowPos(prev => ({ ...prev, opacity: 0 }));
  };

  const handleMouseEnter = () => {
    setIsHovering(true);
  };

  return (
    <div 
        ref={ref}
        className={`relative transition-all duration-200 ease-out transform-style-3d ${className}`}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={handleMouseEnter}
        style={{ transform }}
    >
      {/* Dynamic Glare/Glow Effect */}
      <div 
        className="absolute inset-0 pointer-events-none rounded-[inherit] z-20 mix-blend-overlay transition-opacity duration-300"
        style={{
            background: `radial-gradient(circle at ${glowPos.x}% ${glowPos.y}%, ${glowColor}, transparent 50%)`,
            opacity: isHovering ? 0.3 : 0,
        }}
      />
      
      {/* Content */}
      <div className="relative z-10 h-full">
        {children}
      </div>

      {/* Shadow layer for depth - Dark mode shadow vs Light mode shadow */}
      <div 
        className="absolute inset-0 rounded-[inherit] z-0 transition-opacity duration-300"
        style={{
            boxShadow: isHovering ? '0 20px 40px -10px rgba(0,0,0,0.3)' : 'none',
            opacity: isHovering ? 1 : 0
        }}
      />
    </div>
  );
};

export default TiltCard;