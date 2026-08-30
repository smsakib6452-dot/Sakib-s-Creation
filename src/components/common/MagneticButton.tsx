'use client';

import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  asLink?: boolean;
  href?: string;
  cursorText?: string;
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
  const buttonRef = useRef<HTMLButtonElement & HTMLAnchorElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    setIsTouch(window.matchMedia('(pointer: coarse)').matches);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isTouch || !buttonRef.current) return;

    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const deltaX = (e.clientX - centerX) * strength;
    const deltaY = (e.clientY - centerY) * strength;

    gsap.to(buttonRef.current, {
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
    if (isTouch || !buttonRef.current) return;

    gsap.to(buttonRef.current, {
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

  const commonProps = {
    ref: buttonRef as any,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    className: `relative inline-flex items-center justify-center select-none overflow-hidden ${className}`,
    'data-cursor-text': cursorText,
    onClick,
    ...props,
  };

  if (asLink) {
    return (
      <a href={href} {...(commonProps as any)}>
        <span ref={textRef} className="relative z-10 flex items-center justify-center w-full h-full">
          {children}
        </span>
      </a>
    );
  }

  return (
    <button {...commonProps}>
      <span ref={textRef} className="relative z-10 flex items-center justify-center w-full h-full">
        {children}
      </span>
    </button>
  );
}
