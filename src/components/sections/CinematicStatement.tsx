'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, Crosshair } from 'lucide-react';
import BrandSymbol from '../common/BrandSymbol';

export default function CinematicStatement() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;

    const words = el.querySelectorAll('.scrub-word');

    gsap.fromTo(
      words,
      { opacity: 0.15, y: 15 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.05,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
          end: 'bottom 40%',
          scrub: 0.8,
        },
      }
    );
  }, []);

  const statement =
    'I TURN IDEAS INTO VISUALS, WEBSITES, INTERFACES AND DIGITAL EXPERIENCES.';

  return (
    <section
      ref={containerRef}
      className="relative w-full py-32 sm:py-44 lg:py-56 px-5 sm:px-8 lg:px-16 bg-[#0d0d12] border-t border-white/5 flex items-center justify-center text-center overflow-hidden select-none"
    >
      <div className="max-w-5xl mx-auto space-y-8 relative z-10">
        {/* Monogram Emblem */}
        <div className="flex justify-center mb-4">
          <div className="p-3 rounded-2xl bg-[#13131a] border border-[#f26522]/40 shadow-xl shadow-[#f26522]/15">
            <BrandSymbol size={40} />
          </div>
        </div>

        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border border-[#f26522]/30 bg-[#f26522]/10 text-xs font-mono-meta text-[#f26522] uppercase font-semibold">
          <Crosshair className="w-3.5 h-3.5" />
          <span>SIGNATURE CREATIVE STATEMENT</span>
        </div>

        <h2
          ref={textRef}
          className="font-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold uppercase tracking-tight text-white leading-[1.15]"
        >
          {statement.split(' ').map((word, i) => {
            const isHighlight =
              word === 'VISUALS,' ||
              word === 'WEBSITES,' ||
              word === 'INTERFACES' ||
              word === 'EXPERIENCES.';

            return (
              <span
                key={i}
                className={`scrub-word inline-block mr-[0.3em] ${
                  isHighlight ? 'text-[#f26522]' : 'text-white'
                }`}
              >
                {word}
              </span>
            );
          })}
        </h2>

        <p className="font-mono-meta text-xs sm:text-sm text-white/50 uppercase tracking-[0.2em]">
          SAKIB&apos;S CREATION // WHERE CREATIVITY MEETS PRECISION
        </p>
      </div>
    </section>
  );
}
