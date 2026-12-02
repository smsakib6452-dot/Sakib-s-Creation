'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ABOUT_ME } from '@/data/content';
import Container from '../common/Container';

const TIMELINE_ITEMS = [
  { year: '2015', text: 'Joined Infinity Bangladesh as a volunteer' },
  { year: '2018', text: 'Educational Secretary, Infinity Bangladesh', range: '(2018–2020)' },
  { year: '2019', text: 'Started designing posts and print for Infinity' },
  { year: '2020', text: 'Organising Secretary', range: '(2020–2022)' },
  { year: '2023', text: 'General Secretary', range: '(2023–2025)' },
  { year: '2024', text: "First business client: logo for Akhi's Makeover" },
  { year: '2026', text: 'President of Infinity Bangladesh · started building websites' },
] as const;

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

            {/* Timeline */}
            <div className="space-y-4 pt-2">
              <h3 className="font-body text-sm font-semibold text-ink">
                Timeline
              </h3>

              <ol className="border-y border-line divide-y divide-line">
                {TIMELINE_ITEMS.map((item) => (
                  <li
                    key={item.year}
                    className="py-3.5 flex items-baseline gap-4"
                  >
                    <span className="w-[72px] shrink-0 font-display font-extrabold text-[20px] leading-none tracking-[-0.02em] text-ink-4">
                      {item.year}
                    </span>
                    <span className="font-body text-base text-ink-2 leading-[1.55] min-w-0">
                      {item.text}
                      {'range' in item && item.range && (
                        <>
                          {' '}
                          <span className="whitespace-nowrap">{item.range}</span>
                        </>
                      )}
                    </span>
                  </li>
                ))}
              </ol>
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
