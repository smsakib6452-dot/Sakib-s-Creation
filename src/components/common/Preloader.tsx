'use client';

import React, { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';
import { SITE_SETTINGS } from '@/data/content';
import BrandSymbol from './BrandSymbol';

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const leftCurtainRef = useRef<HTMLDivElement>(null);
  const rightCurtainRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // If user prefers reduced motion, skip preloader immediately
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onComplete();
      return;
    }

    const progressObj = { value: 0 };

    const tl = gsap.timeline({
      onComplete: () => {
        const exitTl = gsap.timeline({
          onComplete: () => {
            onComplete();
          },
        });

        exitTl.to(contentRef.current, {
          opacity: 0,
          y: -20,
          duration: 0.35,
          ease: 'power3.in',
        });

        exitTl.to(
          leftCurtainRef.current,
          {
            xPercent: -100,
            duration: 0.7,
            ease: 'power4.inOut',
          },
          '-=0.1'
        );

        exitTl.to(
          rightCurtainRef.current,
          {
            xPercent: 100,
            duration: 0.7,
            ease: 'power4.inOut',
          },
          '<'
        );
      },
    });

    tl.to(progressObj, {
      value: 100,
      duration: 1.1,
      ease: 'power2.inOut',
      onUpdate: () => {
        setProgress(Math.round(progressObj.value));
      },
    });

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[10000] pointer-events-auto flex items-center justify-center overflow-hidden bg-black select-none"
      aria-label="Loading portfolio"
    >
      {/* Left Curtain */}
      <div
        ref={leftCurtainRef}
        className="absolute top-0 left-0 w-1/2 h-full bg-[#08080a] border-r border-white/5 z-0"
      />

      {/* Right Curtain */}
      <div
        ref={rightCurtainRef}
        className="absolute top-0 right-0 w-1/2 h-full bg-[#08080a] border-l border-white/5 z-0"
      />

      {/* Center Content */}
      <div
        ref={contentRef}
        className="relative z-10 flex flex-col items-center justify-center text-center px-6 max-w-lg"
      >
        {/* Monogram */}
        <div className="relative mb-5">
          <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-2xl bg-[#13131a] border border-[#f26522]/40 flex items-center justify-center shadow-2xl shadow-[#f26522]/20 relative overflow-hidden">
            <BrandSymbol size={56} animated />
            <div
              className="absolute inset-0 border border-[#f26522] rounded-2xl transition-all duration-150 pointer-events-none"
              style={{
                clipPath: `inset(${100 - progress}% 0 0 0)`,
              }}
            />
          </div>
        </div>

        {/* Brand Title */}
        <div className="overflow-hidden mb-1">
          <div className="font-display tracking-[0.2em] text-sm sm:text-base uppercase text-white font-bold">
            {SITE_SETTINGS.brandName}
          </div>
        </div>
        <p className="text-[10px] font-mono-meta tracking-[0.2em] text-[#f26522] uppercase mb-5 font-medium">
          {SITE_SETTINGS.tagline}
        </p>

        {/* Percentage Counter */}
        <div className="flex items-baseline space-x-1 font-display text-3xl sm:text-4xl font-bold tracking-tighter text-[#f4f4f7]">
          <span>{String(progress).padStart(3, '0')}</span>
          <span className="text-[#f26522] text-xs font-mono-meta font-normal">%</span>
        </div>

        {/* Progress Bar */}
        <div className="w-44 sm:w-56 h-[2px] bg-white/10 mt-4 relative overflow-hidden rounded-full">
          <div
            className="absolute top-0 left-0 h-full bg-[#f26522] transition-all duration-75 ease-out shadow-[0_0_8px_#f26522]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
