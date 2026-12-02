'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ABOUT_ME } from '@/data/content';
import Container from '../common/Container';

export default function Introduction() {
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
      id="about"
      ref={sectionRef}
      className="relative w-full scroll-mt-24 py-[72px] md:py-32 bg-paper border-t border-line"
      aria-label="About Sakib"
    >
      <Container>
        <div
          className={`transition-[opacity,transform] duration-[400ms] ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
          }`}
        >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column (5 cols): Editorial Heading */}
          <div className="lg:col-span-5">
            <h2 className="font-display font-extrabold text-[36px] md:text-[64px] leading-none tracking-[-0.03em] text-ink">
              One person, from <span className="text-orange-text whitespace-nowrap">sketch to launch</span>
            </h2>
          </div>

          {/* Right Column (7 cols): Story, Expectations, Link */}
          <div className="lg:col-span-7 space-y-8">
            {/* Bio Paragraphs */}
            <div className="space-y-4 font-body text-[18px] sm:text-[20px] leading-[1.55] text-ink-2 max-w-[680px]">
              {ABOUT_ME.bio.map((para, idx) => (
                <p key={idx}>
                  {idx === 0 ? "I'm Md Shahidul Alam Sakib, Sakib to most people. " : ''}
                  {para}
                </p>
              ))}
            </div>

            {/* What you can expect */}
            <div className="space-y-4 pt-2">
              <h3 className="font-body text-sm font-semibold text-ink">
                What you can expect
              </h3>

              <div className="border-y border-line divide-y divide-line">
                {ABOUT_ME.values.map((val, vIdx) => (
                  <div
                    key={vIdx}
                    className="py-4 md:py-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline"
                  >
                    <span className="md:col-span-5 font-display font-extrabold text-[22px] leading-[1.15] tracking-[-0.02em] text-ink">
                      {val.title}
                    </span>
                    <p className="md:col-span-7 font-body text-base text-ink-2 leading-[1.6]">
                      {val.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Text Link to Contact */}
            <div className="pt-1">
              <a
                href="#contact"
                className="min-h-[44px] inline-flex items-center font-body text-base font-semibold text-ink hover:text-orange-text hover:underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text rounded-md"
              >
                Start a project &rarr;
              </a>
            </div>
          </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
