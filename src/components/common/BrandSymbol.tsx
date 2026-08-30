'use client';

import React from 'react';
import Image from 'next/image';

interface BrandSymbolProps {
  className?: string;
  size?: number;
  animated?: boolean;
  variant?: 'dark' | 'light';
}

export default function BrandSymbol({
  className = '',
  size = 40,
  animated = false,
  variant = 'dark',
}: BrandSymbolProps) {
  const imageSrc = variant === 'light'
    ? '/brand/sakib-symbol-light.png'
    : '/brand/sakib-symbol-dark.png';

  return (
    <div
      className={`relative flex items-center justify-center select-none flex-shrink-0 transition-transform duration-300 group-hover:scale-105 ${
        animated ? 'animate-pulse' : ''
      } ${className}`}
      style={{ width: size, height: size }}
    >
      <Image
        src={imageSrc}
        alt="Sakib's Creation Official Symbol"
        width={160}
        height={210}
        className="w-full h-full object-contain drop-shadow-[0_2px_14px_rgba(242,101,34,0.25)]"
        priority
      />
    </div>
  );
}



