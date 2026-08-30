'use client';

import React from 'react';

interface BrandSymbolProps {
  className?: string;
  size?: number;
  animated?: boolean;
}

export default function BrandSymbol({
  className = '',
  size = 48,
  animated = false,
}: BrandSymbolProps) {
  return (
    <div
      className={`relative flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        {/* Vector Construction Guide Lines */}
        <g opacity="0.45" stroke="#ffffff" strokeWidth="0.75">
          {/* Top tangent construction line */}
          <line x1="38" y1="18" x2="65" y2="18" />
          <circle cx="38" cy="18" r="1.5" fill="#ffffff" />
          <circle cx="65" cy="18" r="1.5" fill="#ffffff" />

          {/* Left vertical tangent line */}
          <line x1="34" y1="21" x2="34" y2="48" />
          <circle cx="34" cy="21" r="1.5" fill="#ffffff" />
          <circle cx="34" cy="48" r="1.5" fill="#ffffff" />

          {/* Bottom-left vertical guide */}
          <line x1="47" y1="56" x2="47" y2="83" />
          <circle cx="47" cy="56" r="1.5" fill="#ffffff" />
          <circle cx="47" cy="83" r="1.5" fill="#ffffff" />

          {/* Right diagonal construction handle */}
          <line x1="68" y1="41" x2="89" y2="50" />
          <circle cx="68" cy="41" r="1.5" fill="#ffffff" />
          <circle cx="89" cy="50" r="1.5" fill="#ffffff" />

          {/* Bottom diagonal guide */}
          <line x1="74" y1="54" x2="63" y2="76" />
          <circle cx="74" cy="54" r="1.5" fill="#ffffff" />

          {/* Bottom horizontal baseline guide */}
          <line x1="54" y1="92" x2="81" y2="92" />
          <circle cx="54" cy="92" r="1.5" fill="#ffffff" />
          <circle cx="81" cy="92" r="1.5" fill="#ffffff" />
        </g>

        {/* Orange Precision Arc Sector 1 (Top-Right Arc) */}
        <path
          d="M 67 44 A 24 24 0 0 1 88 56 L 81 60 A 16 16 0 0 0 67 52 Z"
          fill="#f26522"
          className={animated ? 'animate-pulse' : ''}
        />

        {/* Orange Precision Arc Sector 2 (Bottom-Left Arc) */}
        <path
          d="M 32 54 A 24 24 0 0 0 46 75 L 46 66 A 16 16 0 0 1 37 52 Z"
          fill="#f26522"
          className={animated ? 'animate-pulse' : ''}
        />

        {/* S Letterform Top Curve */}
        <path
          d="M 68 33 C 68 25 61 20 52 20 C 42 20 35 26 35 34 C 35 44 45 48 56 52 C 67 56 75 62 75 73 C 75 84 65 91 53 91 C 41 91 33 84 33 74 L 42 74 C 42 80 47 84 53 84 C 60 84 66 79 66 73 C 66 65 56 61 45 57 C 34 53 26 47 26 35 C 26 23 37 14 52 14 C 66 14 77 22 77 33 Z"
          fill="#f4f4f7"
        />

        {/* C Letterform Interlocking Lower Arc */}
        <path
          d="M 87 77 C 82 85 73 90 61 90 C 44 90 32 77 32 59 C 32 42 44 28 61 28 C 73 28 82 34 87 42 L 78 47 C 75 41 69 36 61 36 C 49 36 41 46 41 59 C 41 72 49 82 61 82 C 69 82 75 77 78 72 Z"
          fill="#f4f4f7"
          opacity="0.9"
        />

        {/* Orange Precision Square Control Handles (Signature Motif) */}
        {/* Top Handle */}
        <rect x="49" y="16" width="4.5" height="4.5" fill="#f26522" />
        {/* Left Upper Handle */}
        <rect x="32" y="32" width="4.5" height="4.5" fill="#f26522" />
        {/* Center-Left Handle */}
        <rect x="44" y="64" width="4.5" height="4.5" fill="#f26522" />
        {/* Right Center Handle */}
        <rect x="67" y="60" width="4.5" height="4.5" fill="#f26522" />
        {/* Bottom Handle */}
        <rect x="67" y="90" width="4.5" height="4.5" fill="#f26522" />
      </svg>
    </div>
  );
}
