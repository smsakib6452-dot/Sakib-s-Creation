'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import BrandSymbol from './BrandSymbol';

interface PersonalPortraitProps {
  className?: string;
  imageSrc?: string;
  alt?: string;
}

export default function PersonalPortrait({
  className = '',
  imageSrc = '/images/sakib-portrait.webp',
  alt = 'Sakib — Designer and Web Developer',
}: PersonalPortraitProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <div
      className={`relative w-full max-w-[285px] xs:max-w-[295px] sm:max-w-sm lg:max-w-[370px] xl:max-w-[400px] mx-auto aspect-[4/5] rounded-3xl overflow-hidden bg-paper-2 border border-line group select-none ${className}`}
    >
      {/* Actual Portrait Image */}
      {!imageError ? (
        <div className="relative w-full h-full z-10">
          <Image
            src={imageSrc}
            alt={alt}
            fill
            sizes="(max-width: 640px) 290px, (max-width: 1024px) 370px, 400px"
            className="object-cover object-[center_top] motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.02] will-change-transform"
            onError={() => setImageError(true)}
            priority
          />
        </div>
      ) : (
        /* Graceful Fallback Frame */
        <div className="w-full h-full flex flex-col items-center justify-between p-6 sm:p-8 text-center bg-paper-2 relative z-10">
          <div className="w-full flex items-center justify-between text-[11px] sm:text-[10px] font-mono-meta tracking-widest text-ink-3 uppercase">
            <span>EDITORIAL PORTRAIT</span>
            <span className="text-orange-text font-semibold">SAKIB&apos;S CREATION</span>
          </div>

          <div className="my-auto flex flex-col items-center space-y-3">
            <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-2xl bg-card border border-line flex items-center justify-center p-3">
              <BrandSymbol size={70} />
            </div>
            <div className="space-y-1">
              <span className="font-display font-bold text-base sm:text-xl text-ink uppercase tracking-tight block">
                Sakib
              </span>
              <span className="text-xs font-mono-meta text-orange-text uppercase tracking-wider block font-semibold">
                Designer &amp; Web Developer
              </span>
            </div>
          </div>

          <div className="w-full p-2.5 rounded-xl bg-card border border-line text-[11px] sm:text-[10px] font-mono-meta text-ink-3 leading-relaxed">
            <span>Ready for portrait image: </span>
            <span className="text-ink font-mono">/public/images/sakib-portrait.webp</span>
          </div>
        </div>
      )}

      {/* Floating Editorial Bottom Badge */}
      <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 z-20 flex items-center justify-between px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl bg-card border border-line text-ink select-none">
        <div className="flex items-center space-x-2">
          <span className="w-1.5 h-1.5 rounded-full bg-success" />
          <span className="font-display text-xs uppercase font-bold tracking-wider text-ink">
            Sakib
          </span>
        </div>
        <span className="text-[11px] sm:text-[10px] font-mono-meta text-ink-3 uppercase tracking-widest">
          Chattogram &bull; Worldwide
        </span>
      </div>
    </div>
  );
}
