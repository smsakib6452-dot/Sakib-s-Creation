'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectRatio?: string;
  badgeText?: string;
  speed?: number;
  cursorText?: string;
  onClick?: () => void;
}

export default function ParallaxImage({
  src,
  alt,
  className = '',
  aspectRatio = 'aspect-[16/10]',
  badgeText,
  speed = 0.15,
  cursorText = 'PARALLAX',
  onClick,
}: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const img = imageRef.current;
    if (!container || !img) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Image scroll parallax
    gsap.fromTo(
      img,
      { yPercent: -speed * 100, scale: 1.15 },
      {
        yPercent: speed * 100,
        ease: 'none',
        scrollTrigger: {
          trigger: container,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      }
    );

    // Foreground badge moves at different speed (0.9x)
    if (badgeRef.current) {
      gsap.fromTo(
        badgeRef.current,
        { yPercent: speed * 50 },
        {
          yPercent: -speed * 50,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        }
      );
    }
  }, [speed]);

  return (
    <div
      ref={containerRef}
      onClick={onClick}
      data-cursor-text={cursorText}
      className={`relative w-full ${aspectRatio} overflow-hidden rounded-sm bg-[#13131a] select-none ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imageRef}
        src={src}
        alt={alt}
        className="w-full h-[125%] -top-[12%] absolute object-cover will-change-transform"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

      {badgeText && (
        <div
          ref={badgeRef}
          className="absolute bottom-4 left-4 z-10 font-mono-meta text-[10px] tracking-widest text-[#f26522] bg-black/70 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 uppercase"
        >
          {badgeText}
        </div>
      )}
    </div>
  );
}
