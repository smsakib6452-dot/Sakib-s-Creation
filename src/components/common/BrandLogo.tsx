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
  symbolSize = 34,
  showTagline = true,
}: BrandLogoProps) {
  return (
    <div className={`flex items-center space-x-2 xs:space-x-2.5 sm:space-x-3 select-none group cursor-pointer justify-start shrink-0 ${className}`}>
      {/* Authentic SAKIB'S CREATION Monogram */}
      <BrandSymbol size={symbolSize} />

      {/* Official Typography Lockup */}
      <div className="flex flex-col justify-center items-start">
        <div className="flex items-center space-x-1 xs:space-x-1.5 leading-none w-full justify-start whitespace-nowrap">
          <span className="font-display font-extrabold text-xs xs:text-sm sm:text-base tracking-[0.12em] xs:tracking-[0.14em] uppercase text-white group-hover:text-white transition-colors">
            SAKIB&apos;S
          </span>
          <span className="font-display font-extrabold text-xs xs:text-sm sm:text-base tracking-[0.12em] xs:tracking-[0.14em] uppercase text-[#f26522] group-hover:text-[#ff7d3b] transition-colors">
            CREATION
          </span>
        </div>
        {showTagline && (
          <span className="w-full text-left text-[7.5px] xs:text-[8.5px] sm:text-[9px] font-mono-meta tracking-[0.16em] text-white/50 group-hover:text-[#f26522] uppercase mt-1 leading-none font-medium transition-colors whitespace-nowrap">
            Where Creativity Meets Precision
          </span>
        )}
      </div>
    </div>
  );
}
