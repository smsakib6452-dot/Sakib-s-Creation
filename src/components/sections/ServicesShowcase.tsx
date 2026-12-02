'use client';

import React, { useEffect, useRef, useState } from 'react';
import { SERVICES } from '@/data/content';
import { Check, ChevronDown } from 'lucide-react';
import Container from '../common/Container';

interface ServicesShowcaseProps {
  onOpenInquiry: (serviceTitle?: string) => void;
}

export default function ServicesShowcase({ onOpenInquiry }: ServicesShowcaseProps) {
  const [activeService, setActiveService] = useState<number | null>(0);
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

  const handleToggle = (idx: number) => {
    setActiveService((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative w-full scroll-mt-24 py-[72px] md:py-32 bg-paper border-t border-line"
      aria-label="Services"
    >
      <Container>
        <div
          className={`space-y-12 md:space-y-16 transition-[opacity,transform] duration-[400ms] ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
          }`}
        >
        {/* Left-Aligned Section Heading */}
        <h2 className="font-display font-extrabold text-[36px] md:text-[64px] leading-none tracking-[-0.03em] text-ink">
          What I can do <span className="text-orange-text whitespace-nowrap">for you</span>
        </h2>

        {/* Divided Services List Rows */}
        <div className="border-y border-line divide-y divide-line">
          {SERVICES.map((service, idx) => {
            const isOpen = activeService === idx;
            const buttonId = `service-toggle-${service.id}`;
            const panelId = `service-panel-${service.id}`;

            return (
              <div key={service.id} className="py-7 md:py-9">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start">
                  {/* Numeral + Title */}
                  <div className="md:col-span-5 flex items-baseline gap-4 md:gap-5">
                    <span className="font-display font-extrabold text-[32px] md:text-[44px] leading-none tracking-[-0.03em] text-ink-4 shrink-0">
                      {service.number}
                    </span>
                    <h3 className="font-display font-extrabold text-[28px] md:text-[36px] leading-none tracking-[-0.03em] text-ink">
                      {service.title}
                    </h3>
                  </div>

                  {/* One-Line Summary + Toggle */}
                  <div className="md:col-span-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="font-body text-base text-ink-2 leading-[1.6] max-w-[460px]">
                      {service.tagline}
                    </p>

                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => handleToggle(idx)}
                      className="min-h-[44px] inline-flex items-center gap-1.5 font-body text-sm font-semibold text-ink hover:text-orange-text transition-colors cursor-pointer shrink-0 self-start sm:self-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text rounded-md px-1"
                    >
                      <span>What you get</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 motion-reduce:transition-none ${
                          isOpen ? 'rotate-180' : 'rotate-0'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>

                {/* Expandable Details */}
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="mt-6 pt-5 border-t border-line/60 md:pl-[calc(41.6667%+1.333rem)] space-y-4"
                  >
                    <ul className="space-y-2.5">
                      {service.deliverables.map((del, dIdx) => (
                        <li
                          key={dIdx}
                          className="flex items-start gap-2.5 font-body text-sm sm:text-base text-ink-2"
                        >
                          <Check
                            className="w-4 h-4 text-orange-text shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="font-body text-sm text-ink-3 max-w-[680px]">
                      How it goes: {service.processSnippet}
                    </p>

                    {(service.id === 'srv-01' || service.id === 'srv-02') && (
                      <div className="pt-1">
                        <a
                          href="#design"
                          className="min-h-[44px] inline-flex items-center font-body text-sm font-semibold text-ink hover:text-orange-text hover:underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text rounded-md"
                        >
                          See design work &rarr;
                        </a>
                      </div>
                    )}

                    {service.id === 'srv-03' && (
                      <div className="pt-1">
                        <a
                          href="#work"
                          className="min-h-[44px] inline-flex items-center font-body text-sm font-semibold text-ink hover:text-orange-text hover:underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text rounded-md"
                        >
                          See websites I built &rarr;
                        </a>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Single Outline Pill CTA */}
        <div>
          <button
            type="button"
            onClick={() => onOpenInquiry()}
            className="h-[52px] px-[26px] rounded-full border border-ink bg-transparent hover:bg-paper-2 text-ink font-body text-[15px] font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text"
          >
            Ask about a project
          </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
