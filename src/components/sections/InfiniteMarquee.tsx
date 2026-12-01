'use client';

import React from 'react';

export default function InfiniteMarquee() {
  const marqueeItems = [
    'BRAND DESIGN',
    'SOCIAL MEDIA DESIGN',
    'WEBSITE DESIGN',
    'WEB DEVELOPMENT',
    'WHERE CREATIVITY MEETS PRECISION',
  ];

  return (
    <div className="relative w-full py-6 bg-paper-2 border-y border-line overflow-hidden select-none">
      <div className="animate-marquee flex items-center space-x-8 whitespace-nowrap">
        {/* Render twice for seamless loop */}
        {[...marqueeItems, ...marqueeItems].map((item, idx) => (
          <div key={idx} className="flex items-center space-x-8">
            <span className="font-body text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase text-ink-2 hover:text-orange-text transition-colors">
              {item}
            </span>
            <div className="w-1.5 h-1.5 bg-orange rotate-45 flex-shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
