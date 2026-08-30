'use client';

import React from 'react';
import BrandSymbol from './BrandSymbol';

interface BrandLogoProps {
  className?: string;
  symbolSize?: number;
  showTagline?: boolean;
}

export default function BrandLogo({
  className = '',
  symbolSize = 38,
  showTagline = true,
}: BrandLogoProps) {
  return (
    <div className={`flex items-center space-x-3 select-none group cursor-pointer justify-start ${className}`}>
      {/* Authentic SAKIB'S CREATION Monogram */}
      <BrandSymbol size={symbolSize} />

      {/* Official Typography Lockup */}
      <div className="flex flex-col justify-center items-start">
        <div className="flex items-center space-x-1.5 leading-none w-full justify-start">
          <span className="font-display font-extrabold text-sm sm:text-base tracking-[0.14em] uppercase text-white group-hover:text-white transition-colors">
            SAKIB&apos;S
          </span>
          <span className="font-display font-extrabold text-sm sm:text-base tracking-[0.14em] uppercase text-[#f26522] group-hover:text-[#ff7d3b] transition-colors">
            CREATION
          </span>
        </div>
        {showTagline && (
          <span className="w-full text-center text-[8px] sm:text-[9px] font-mono-meta tracking-[0.18em] text-white/50 group-hover:text-[#f26522] uppercase mt-1 leading-none font-medium transition-colors">
            Where Creativity Meets Precision
          </span>
        )}
      </div>
    </div>
  );
}


