'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

interface RevealImageProps {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  aspectRatio?: string;
  direction?: 'vertical-up' | 'vertical-down' | 'horizontal-right' | 'horizontal-left' | 'curtain-center' | 'diagonal-wipe';
  cursorText?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

export default function RevealImage({
  src,
  alt,
  className = '',
  imageClassName = '',
  aspectRatio = 'aspect-[16/10]',
  direction = 'vertical-up',
  cursorText = 'VIEW',
  onClick,
  children,
}: RevealImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const img = imageRef.current;
    if (!container || !img) return;

    // Check reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      container.style.clipPath = 'none';
      return;
    }

    let initialClip = 'inset(100% 0% 0% 0%)';
    let finalClip = 'inset(0% 0% 0% 0%)';

    switch (direction) {
      case 'vertical-down':
        initialClip = 'inset(0% 0% 100% 0%)';
        finalClip = 'inset(0% 0% 0% 0%)';
        break;
      case 'horizontal-right':
        initialClip = 'inset(0% 100% 0% 0%)';
        finalClip = 'inset(0% 0% 0% 0%)';
        break;
      case 'horizontal-left':
        initialClip = 'inset(0% 0% 0% 100%)';
        finalClip = 'inset(0% 0% 0% 0%)';
        break;
      case 'curtain-center':
        initialClip = 'inset(50% 0% 50% 0%)';
        finalClip = 'inset(0% 0% 0% 0%)';
        break;
      case 'diagonal-wipe':
        initialClip = 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)';
        finalClip = 'polygon(0 0, 100% 0, 100% 100%, 0 100%)';
        break;
      case 'vertical-up':
      default:
        initialClip = 'inset(100% 0% 0% 0%)';
        finalClip = 'inset(0% 0% 0% 0%)';
        break;
    }

    gsap.fromTo(
      container,
      { clipPath: initialClip },
      {
        clipPath: finalClip,
        duration: 1.3,
        ease: 'power3.inOut',
        scrollTrigger: {
          trigger: container,
          start: 'top 85%',
        },
      }
    );

    gsap.fromTo(
      img,
      { scale: 1.16 },
      {
        scale: 1,
        duration: 1.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: container,
          start: 'top 85%',
        },
      }
    );
  }, [direction]);

  return (
    <div
      ref={containerRef}
      onClick={onClick}
      data-cursor-text={cursorText}
      className={`relative w-full ${aspectRatio} overflow-hidden rounded-sm bg-[#13131a] select-none ${className}`}
      style={{ willChange: 'clip-path' }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imageRef}
        src={src}
        alt={alt}
        className={`w-full h-full object-cover will-change-transform ${imageClassName}`}
      />
      {children}
    </div>
  );
}
