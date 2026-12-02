'use client';

import React from 'react';

interface BrandSymbolProps {
  className?: string;
  size?: number;
  animated?: boolean;
  variant?: 'dark' | 'light';
}

export default function BrandSymbol({
  className = '',
  size = 36,
  animated: _animated = false,
  variant = 'dark',
}: BrandSymbolProps) {
  void _animated;
  const imageSrc =
    variant === 'light' ? '/brand/symbol-light.svg' : '/brand/symbol-dark.svg';

  return (
    <span
      className={`relative inline-flex items-center justify-center shrink-0 ${className}`}
      style={{ height: size }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={imageSrc}
        alt="Sakib's Creation symbol"
        height={size}
        style={{ height: size, width: 'auto' }}
        className="block object-contain"
      />
    </span>
  );
}
