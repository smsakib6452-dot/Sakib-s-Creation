'use client';

import React from 'react';
import BrandSymbol from './BrandSymbol';

interface BrandLogoProps {
  className?: string;
  symbolSize?: number;
  showTagline?: boolean;
  variant?: 'dark' | 'light';
}

export default function BrandLogo({
  className = '',
  symbolSize = 36,
  showTagline: _showTagline = false,
  variant = 'dark',
}: BrandLogoProps) {
  void _showTagline;
  const textColor = variant === 'light' ? 'text-paper' : 'text-ink';

  return (
    <div
      className={`flex items-center gap-2 sm:gap-2.5 min-w-0 select-none group cursor-pointer justify-start ${className}`}
    >
      <BrandSymbol size={symbolSize} variant={variant} />

      <span
        className={`font-wordmark text-[13px] min-[360px]:text-[14px] sm:text-base tracking-normal leading-none whitespace-nowrap truncate ${textColor}`}
      >
        SAKIB&apos;S CREATION
      </span>
    </div>
  );
}
