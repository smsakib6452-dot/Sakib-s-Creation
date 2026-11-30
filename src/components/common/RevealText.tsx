'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface RevealTextProps {
  children: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';
  className?: string;
  wordClassName?: string;
  stagger?: number;
  delay?: number;
  direction?: 'up' | 'down';
  accentWords?: string[];
  accentClassName?: string;
}

export default function RevealText({
  children,
  as: Component = 'h2',
  className = '',
  wordClassName = '',
  stagger = 0.04,
  delay = 0,
  direction = 'up',
  accentWords = [],
  accentClassName = 'text-[#f26522] font-serif-accent italic font-normal',
}: RevealTextProps) {
  const containerRef = useRef<HTMLHeadingElement | HTMLParagraphElement | HTMLSpanElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const words = container.querySelectorAll('.reveal-word-inner');
    if (!words || words.length === 0) return;

    const yStart = direction === 'up' ? 120 : -120;

    gsap.fromTo(
      words,
      { yPercent: yStart, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.8,
        stagger,
        delay,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: container,
          start: 'top 88%',
        },
      }
    );
  }, [stagger, delay, direction]);

  const words = children.split(' ');

  return (
    <Component
      ref={containerRef as React.Ref<HTMLHeadingElement & HTMLParagraphElement & HTMLSpanElement>}
      aria-label={children}
      className={`inline-block overflow-hidden ${className}`}
    >
      {words.map((word, i) => {
        const isAccent = accentWords.some(
          (acc) => word.toLowerCase().includes(acc.toLowerCase())
        );

        return (
          <React.Fragment key={i}>
            <span
              aria-hidden="true"
              className="inline-block overflow-hidden mr-[0.04em] align-top"
            >
              <span
                className={`reveal-word-inner inline-block will-change-transform ${
                  isAccent ? accentClassName : ''
                } ${wordClassName}`}
              >
                {word}
              </span>
            </span>
            {i < words.length - 1 ? ' ' : ''}
          </React.Fragment>
        );
      })}
    </Component>
  );
}
