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
      className={`relative w-full max-w-[285px] xs:max-w-[295px] sm:max-w-sm lg:max-w-[370px] xl:max-w-[400px] mx-auto aspect-[4/5] rounded-3xl overflow-hidden bg-gradient-to-b from-[#14141c] via-[#0d0d14] to-[#08080a] border border-white/12 shadow-[0_20px_50px_rgba(0,0,0,0.75)] group select-none ${className}`}
    >
      {/* Precision Editorial Corner Accents in Brand Orange (#f26522) */}
      <div className="absolute top-0 left-0 w-2 h-2 bg-[#f26522] z-20" aria-hidden="true" />
      <div className="absolute top-0 right-0 w-2 h-2 bg-[#f26522] z-20" aria-hidden="true" />
      <div className="absolute bottom-0 left-0 w-2 h-2 bg-[#f26522] z-20" aria-hidden="true" />
      <div className="absolute bottom-0 right-0 w-2 h-2 bg-[#f26522] z-20" aria-hidden="true" />

      {/* Subtle Studio Spotlight Behind Head (Soft Dark Cinematic Depth) */}
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(255,255,255,0.07)_0%,transparent_65%)] pointer-events-none z-0"
        aria-hidden="true"
      />

      {/* Very Subtle Ambient Orange Radial Accents in Background */}
      <div
        className="absolute -top-12 -right-12 w-48 h-48 bg-[#f26522]/[0.05] rounded-full blur-3xl pointer-events-none z-0"
        aria-hidden="true"
      />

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
          {/* Subtle Bottom Vignette to Blend Torso with Card Base */}
          <div
            className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#08080a] via-[#08080a]/60 to-transparent pointer-events-none z-10"
            aria-hidden="true"
          />
        </div>
      ) : (
        /* Graceful Fallback Frame */
        <div className="w-full h-full flex flex-col items-center justify-between p-6 sm:p-8 text-center bg-gradient-to-b from-[#13131a] via-[#0d0d12] to-[#08080a] relative z-10">
          <div className="w-full flex items-center justify-between text-[11px] sm:text-[10px] font-mono-meta tracking-widest text-white/40 uppercase">
            <span>EDITORIAL PORTRAIT</span>
            <span className="text-[#f26522] font-semibold">SAKIB&apos;S CREATION</span>
          </div>

          <div className="my-auto flex flex-col items-center space-y-3">
            <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-2xl bg-black/60 border border-white/10 flex items-center justify-center p-3 shadow-xl shadow-[#f26522]/15">
              <BrandSymbol size={70} />
            </div>
            <div className="space-y-1">
              <span className="font-display font-bold text-base sm:text-xl text-white uppercase tracking-tight block">
                Sakib
              </span>
              <span className="text-xs font-mono-meta text-[#f26522] uppercase tracking-wider block font-semibold">
                Designer &amp; Web Developer
              </span>
            </div>
          </div>

          <div className="w-full p-2.5 rounded-xl bg-white/[0.02] border border-white/10 text-[11px] sm:text-[10px] font-mono-meta text-white/50 leading-relaxed">
            <span>Ready for portrait image: </span>
            <span className="text-white/80 font-mono">/public/images/sakib-portrait.webp</span>
          </div>
        </div>
      )}

      {/* Floating Editorial Bottom Badge */}
      <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 z-20 flex items-center justify-between px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl bg-[#08080a]/85 backdrop-blur-md border border-white/10 text-white select-none shadow-lg">
        <div className="flex items-center space-x-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#f26522]" />
          <span className="font-display text-xs uppercase font-bold tracking-wider text-white">
            Sakib
          </span>
        </div>
        <span className="text-[11px] sm:text-[10px] font-mono-meta text-white/60 uppercase tracking-widest">
          Chattogram &bull; Worldwide
        </span>
      </div>
    </div>
  );
}
