'use client';

import React, { useEffect, useRef, useState } from 'react';
import { PROCESS_STEPS } from '@/data/content';
import Container from '../common/Container';
import { Check } from 'lucide-react';

export default function ProcessSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      requestAnimationFrame(() => setIsVisible(true));
      return;
    }

    const fallbackTimer = window.setTimeout(() => {
      setIsVisible(true);
    }, 1500);

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          window.clearTimeout(fallbackTimer);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => {
      window.clearTimeout(fallbackTimer);
      observer.disconnect();
    };
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative w-full scroll-mt-24 py-[72px] md:py-32 bg-paper border-t border-line"
      aria-label="How we work together"
    >
      <Container>
        <div
          className={`transition-[opacity,transform] duration-[400ms] ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
          }`}
        >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column (5 cols, sticky on desktop) */}
          <div className="lg:col-span-5 lg:sticky lg:top-[120px] space-y-4">
            <h2 className="font-display font-extrabold text-[32px] md:text-[52px] leading-none tracking-[-0.03em] text-ink">
              How we <span className="text-orange-text whitespace-nowrap">work together</span>
            </h2>
            <p className="font-body text-base sm:text-lg text-ink-2 leading-[1.55] max-w-[420px]">
              Four simple steps, from the first message to the final files.
            </p>
          </div>

          {/* Right Column (7 cols): All 4 Steps Visible as Divided Rows */}
          <div className="lg:col-span-7 border-y border-line divide-y divide-line">
            {PROCESS_STEPS.map((step) => (
              <div key={step.number} className="py-7 md:py-9 space-y-3">
                <div className="flex items-baseline gap-4 md:gap-5">
                  <span className="font-display font-extrabold text-[32px] md:text-[44px] leading-none tracking-[-0.03em] text-ink-4 shrink-0">
                    {step.number}
                  </span>
                  <h3 className="font-display font-extrabold text-[28px] md:text-[36px] leading-none tracking-[-0.03em] text-ink">
                    {step.title}
                  </h3>
                </div>

                <p className="font-body text-base text-ink-2 leading-[1.6] max-w-[680px]">
                  {step.description}
                </p>

                {step.activities.length > 0 && (
                  <ul className="space-y-2 pt-1">
                    {step.activities.map((act, aIdx) => (
                      <li
                        key={aIdx}
                        className="flex items-start gap-2.5 font-body text-sm sm:text-base text-ink-2"
                      >
                        <Check
                          className="w-4 h-4 text-orange-text shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
