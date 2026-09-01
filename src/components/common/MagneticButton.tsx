'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  asLink?: boolean;
  href?: string;
  cursorText?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
}

export default function MagneticButton({
  children,
  className = '',
  strength = 0.35,
  asLink = false,
  href = '#',
  cursorText,
  onClick,
  ...props
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const anchorRef = useRef<HTMLAnchorElement | null>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  const isCoarsePointer = () => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(pointer: coarse)').matches;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (isCoarsePointer()) return;
    const target = asLink ? anchorRef.current : buttonRef.current;
    if (!target) return;

    const rect = target.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const deltaX = (e.clientX - centerX) * strength;
    const deltaY = (e.clientY - centerY) * strength;

    gsap.to(target, {
      x: deltaX,
      y: deltaY,
      duration: 0.3,
      ease: 'power2.out',
    });

    if (textRef.current) {
      gsap.to(textRef.current, {
        x: deltaX * 0.4,
        y: deltaY * 0.4,
        duration: 0.3,
        ease: 'power2.out',
      });
    }
  };

  const handleMouseLeave = () => {
    if (isCoarsePointer()) return;
    const target = asLink ? anchorRef.current : buttonRef.current;
    if (!target) return;

    gsap.to(target, {
      x: 0,
      y: 0,
      duration: 0.7,
      ease: 'elastic.out(1, 0.4)',
    });

    if (textRef.current) {
      gsap.to(textRef.current, {
        x: 0,
        y: 0,
        duration: 0.7,
        ease: 'elastic.out(1, 0.4)',
      });
    }
  };

  if (asLink) {
    return (
      <a
        ref={anchorRef}
        href={href}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={onClick}
        className={`relative inline-flex items-center justify-center select-none overflow-hidden ${className}`}
        data-cursor-text={cursorText}
      >
        <span ref={textRef} className="relative z-10 flex items-center justify-center w-full h-full">
          {children}
        </span>
      </a>
    );
  }

  return (
    <button
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`relative inline-flex items-center justify-center select-none overflow-hidden ${className}`}
      data-cursor-text={cursorText}
      {...props}
    >
      <span ref={textRef} className="relative z-10 flex items-center justify-center w-full h-full">
        {children}
      </span>
    </button>
  );
}
