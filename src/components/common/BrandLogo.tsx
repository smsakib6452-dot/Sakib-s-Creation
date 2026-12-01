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
  showTagline: _showTagline = false,
}: BrandLogoProps) {
  void _showTagline;
  return (
    <div className={`flex items-center space-x-2 xs:space-x-2.5 sm:space-x-3 select-none group cursor-pointer justify-start shrink-0 ${className}`}>
      {/* Authentic SAKIB'S CREATION Monogram */}
      <BrandSymbol size={symbolSize} />

      {/* Official Typography Lockup */}
      <div className="flex flex-col justify-center items-start">
        <div className="flex items-center space-x-1 leading-none w-full justify-start whitespace-nowrap">
          <span className="font-display font-normal text-lg sm:text-xl tracking-normal text-ink group-hover:text-ink transition-colors">
            Sakib&apos;s
          </span>
          <span className="font-display italic font-normal text-lg sm:text-xl tracking-normal text-orange-text group-hover:text-orange-text transition-colors">
            Creation
          </span>
        </div>
      </div>
    </div>
  );
}
