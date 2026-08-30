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
  symbolSize = 36,
  showTagline = true,
}: BrandLogoProps) {
  return (
    <div className={`flex items-center space-x-3 select-none group ${className}`}>
      {/* Precision Brand Monogram */}
      <BrandSymbol size={symbolSize} />

      {/* Brand Typography Lockup */}
      <div className="flex flex-col">
        <span className="font-display font-black text-sm sm:text-base tracking-[0.16em] uppercase text-white group-hover:text-[#f26522] transition-colors leading-none">
          SAKIB&apos;S CREATION
        </span>
        {showTagline && (
          <span className="text-[9px] sm:text-[10px] font-mono-meta tracking-[0.22em] text-[#f26522] uppercase mt-1 leading-none font-medium">
            Where Creativity Meets Precision
          </span>
        )}
      </div>
    </div>
  );
}
