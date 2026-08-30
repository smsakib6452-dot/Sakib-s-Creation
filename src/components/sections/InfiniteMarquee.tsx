'use client';

import React from 'react';

export default function InfiniteMarquee() {
  const marqueeItems = [
    'GRAPHIC DESIGN',
    'AI WEBSITE BUILDING',
    'BRAND IDENTITY',
    'APP CONCEPTS',
    'UI/UX DESIGN',
    'INTERACTIVE EXPERIENCES',
    'KINETIC MOTION',
    'PRECISION ENGINEERING',
    'CONTINUOUS BUILDING',
  ];

  return (
    <div className="relative w-full py-6 bg-[#0d0d12] border-y border-white/10 overflow-hidden select-none">
      <div className="animate-marquee flex items-center space-x-8 whitespace-nowrap">
        {/* Render twice for seamless loop */}
        {[...marqueeItems, ...marqueeItems].map((item, idx) => (
          <div key={idx} className="flex items-center space-x-8">
            <span className="font-display text-xs sm:text-sm md:text-base font-bold tracking-[0.25em] uppercase text-white/75 hover:text-[#f26522] transition-colors">
              {item}
            </span>
            <div className="w-1.5 h-1.5 bg-[#f26522] rotate-45 flex-shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
