import React from 'react';
import { Sparkles } from 'lucide-react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

export default function Logo({ className = '', size = 'md', showText = true }: LogoProps) {
  const sizeClasses = {
    sm: 'h-8 px-3',
    md: 'h-10 px-4',
    lg: 'h-16 px-6'
  };

  const textSizes = {
    sm: { main: 'text-[10px]', sub: 'text-[6px]' },
    md: { main: 'text-[14px]', sub: 'text-[8px]' },
    lg: { main: 'text-[24px]', sub: 'text-[12px]' }
  };

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className={`relative bg-[#0056b3] rounded-lg ${sizeClasses[size]} flex items-center justify-center overflow-hidden border border-[#004a99] shadow-inner`}>
        {/* Orbital Ring */}
        <div className="absolute inset-0 border-[1.5px] border-white/40 rounded-full scale-[0.85] -rotate-[15deg]" />
        
        {/* The Text */}
        <div className="relative flex flex-col items-center justify-center leading-none z-10">
          <span className={`font-black tracking-tight text-white uppercase ${textSizes[size].main}`}>
            Platinum
          </span>
          <span className={`font-black tracking-tight text-white uppercase ${textSizes[size].main} -mt-0.5`}>
            Courier
          </span>
          <span className={`font-bold tracking-[0.3em] text-white/90 uppercase ${textSizes[size].sub} mt-0.5`}>
            Services
          </span>
        </div>

        {/* The Star/Sparkle */}
        <div className="absolute bottom-1 right-2 z-20 text-white">
          <Sparkles size={size === 'lg' ? 16 : 10} fill="currentColor" />
        </div>
        
        {/* Highlight effect */}
        <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/10 to-transparent" />
      </div>
      
      {showText && size === 'lg' && (
        <span className="text-2xl font-bold tracking-tighter text-[#1d1d1f]">
          PLATINUM <span className="text-[#0056b3]">COURIER</span>
        </span>
      )}
    </div>
  );
}
