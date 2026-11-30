'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Crosshair } from 'lucide-react';
import BrandSymbol from '../common/BrandSymbol';

export default function CinematicStatement() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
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
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const statement = 'CLEAR DESIGN. FAST WEBSITES. HONEST WORK.';

  return (
    <section
      ref={containerRef}
      className="relative w-full py-28 sm:py-36 lg:py-44 px-5 sm:px-8 lg:px-16 bg-[#0d0d12] border-t border-white/5 flex items-center justify-center text-center overflow-hidden select-none"
      aria-label="Brand Statement"
    >
      <div className="max-w-5xl mx-auto space-y-7 relative z-10">
        {/* Monogram Emblem */}
        <div className="flex justify-center mb-2">
          <div className="p-3 rounded-2xl bg-[#13131a] border border-[#f26522]/40 shadow-xl shadow-[#f26522]/15">
            <BrandSymbol size={40} />
          </div>
        </div>

        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border border-[#f26522]/30 bg-[#f26522]/10 text-xs font-mono-meta text-[#f26522] uppercase font-semibold">
          <Crosshair className="w-3.5 h-3.5" />
          <span>BRAND STATEMENT</span>
        </div>

        <h2
          ref={textRef}
          aria-label={statement}
          className="font-display text-[clamp(1.25rem,5.5vw,1.75rem)] sm:text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white leading-[1.18]"
        >
          {['CLEAR DESIGN.', 'FAST WEBSITES.', 'HONEST WORK.'].map((sentence, sIdx, sArr) => (
            <React.Fragment key={sIdx}>
              <span aria-hidden="true" className="inline-block whitespace-nowrap">
                {sentence.split(' ').map((word, wIdx, wArr) => {
                  const isHighlight =
                    word === 'DESIGN.' ||
                    word === 'WEBSITES.' ||
                    word === 'WORK.';

                  return (
                    <React.Fragment key={wIdx}>
                      <span
                        className={`scrub-word inline-block mr-[0.05em] ${
                          isHighlight ? 'text-[#f26522]' : 'text-white'
                        }`}
                      >
                        {word}
                      </span>
                      {wIdx < wArr.length - 1 ? ' ' : ''}
                    </React.Fragment>
                  );
                })}
              </span>
              {sIdx < sArr.length - 1 ? ' ' : ''}
            </React.Fragment>
          ))}
        </h2>

        <p className="font-mono-meta text-xs sm:text-sm text-[#f26522] uppercase tracking-[0.2em] font-semibold">
          SAKIB&apos;S CREATION &bull; WHERE CREATIVITY MEETS PRECISION
        </p>
      </div>
    </section>
  );
}
