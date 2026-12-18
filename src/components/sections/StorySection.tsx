'use client';

import React, { useEffect, useRef, useState } from 'react';
import Container from '../common/Container';

interface StoryEntry {
  id: string;
  period: React.ReactNode;
  periodLabel: string;
  title: string;
  organisation: string;
  bullets: React.ReactNode[];
  bigLabel: string;
}

const STORY_ENTRIES: StoryEntry[] = [
  {
    id: 'story-now',
    period: 'Now',
    periodLabel: 'Now',
    title: 'Web & graphic designer',
    organisation: "Sakib's Creation",
    bullets: [
      'Websites, logos, social posts and print for businesses and organisations in Chattogram.',
    ],
    bigLabel: 'Now',
  },
  {
    id: 'story-2026-ai',
    period: <span className="whitespace-nowrap">August — September 2026</span>,
    periodLabel: 'August — September 2026',
    title: 'AI training course (2 months)',
    organisation: 'Department of Youth Development, Government of Bangladesh',
    bullets: [
      'Selected for the first batch of a 2-month course.',
    ],
    bigLabel: '2026',
  },
  {
    id: 'story-2024',
    period: '2024',
    periodLabel: '2024',
    title: 'First business client',
    organisation: "Akhi's Makeover, Chattogram",
    bullets: ['Designed the logo for a beauty salon.'],
    bigLabel: '2024',
  },
  {
    id: 'story-2023',
    period: '2023',
    periodLabel: '2023',
    title: 'M.Sc in Botany',
    organisation: 'National University · B.Sc in Botany, 2022',
    bullets: ['Studied botany while designing for Infinity Bangladesh.'],
    bigLabel: '2023',
  },
  {
    id: 'story-2020',
    period: <span className="whitespace-nowrap">June — December 2020</span>,
    periodLabel: 'June — December 2020',
    title: 'Graphic design course',
    organisation: 'Arafat IT Institute, Chattogram',
    bullets: ['Formal training in graphic design, alongside my design work for Infinity Bangladesh.'],
    bigLabel: '2020',
  },
  {
    id: 'story-2019',
    period: <span className="whitespace-nowrap">2019 — Now</span>,
    periodLabel: '2019 — Now',
    title: 'Designer',
    organisation: 'Infinity Bangladesh',
    bullets: [
      'Posts, banners, print and Ramadan calendars for the team since 2019.',
      "Built and launched Infinity's website in 2026.",
    ],
    bigLabel: '2019',
  },
  {
    id: 'story-2015',
    period: <span className="whitespace-nowrap">2015 — Now</span>,
    periodLabel: '2015 — Now',
    title: 'From volunteer to president',
    organisation: 'Infinity Bangladesh',
    bullets: [
      <React.Fragment key="roles">
        Joined as a volunteer in 2015, then Educational Secretary (
        <span className="whitespace-nowrap">2018 — 2020</span>), Organising Secretary (
        <span className="whitespace-nowrap">2020 — 2022</span>), General Secretary (
        <span className="whitespace-nowrap">2023 — 2025</span>), and President since 2026.
      </React.Fragment>,
      'During COVID-19, the Infinity team set up hand-wash points at almost every mosque along the main road from Hathazari to Oxygen, and shared masks and Ramadan food support.',
    ],
    bigLabel: '2015',
  },
];

export default function StorySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [displayedIndex, setDisplayedIndex] = useState(0);
  const [isLabelVisible, setIsLabelVisible] = useState(true);

  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const startSentinelRef = useRef<HTMLDivElement>(null);
  const endSentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const itemObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.index);
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        }
      },
      {
        rootMargin: '-45% 0px -45% 0px',
        threshold: 0,
      }
    );

    itemRefs.current.forEach((el) => {
      if (el) itemObserver.observe(el);
    });

    const edgeObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          if (entry.target === startSentinelRef.current) {
            setActiveIndex(0);
          } else if (entry.target === endSentinelRef.current) {
            setActiveIndex(STORY_ENTRIES.length - 1);
          }
        }
      },
      {
        rootMargin: '-45% 0px 0px 0px',
        threshold: 0,
      }
    );

    if (startSentinelRef.current) edgeObserver.observe(startSentinelRef.current);
    if (endSentinelRef.current) edgeObserver.observe(endSentinelRef.current);

    return () => {
      itemObserver.disconnect();
      edgeObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    if (activeIndex === displayedIndex) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      const raf = requestAnimationFrame(() => {
        setDisplayedIndex(activeIndex);
        setIsLabelVisible(true);
      });
      return () => cancelAnimationFrame(raf);
    }

    const fadeOutRaf = requestAnimationFrame(() => {
      setIsLabelVisible(false);
    });
    const swapTimer = window.setTimeout(() => {
      setDisplayedIndex(activeIndex);
      setIsLabelVisible(true);
    }, 100);

    return () => {
      cancelAnimationFrame(fadeOutRaf);
      window.clearTimeout(swapTimer);
    };
  }, [activeIndex, displayedIndex]);

  const currentEntry = STORY_ENTRIES[displayedIndex] ?? STORY_ENTRIES[0];
  const progressPercent = ((activeIndex + 1) / STORY_ENTRIES.length) * 100;
  const formattedCounter = `0${activeIndex + 1} / 0${STORY_ENTRIES.length}`;

  return (
    <section
      id="story"
      className="relative w-full scroll-mt-24 py-[72px] md:py-32 bg-paper border-t border-line"
      aria-label="My story"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column (5 cols, sticky on desktop) */}
          <div className="lg:col-span-5 lg:sticky lg:top-[120px] space-y-6">
            <div className="space-y-4">
              <h2 className="font-display font-extrabold text-[36px] md:text-[64px] leading-none tracking-[-0.03em] text-ink">
                How I <span className="whitespace-nowrap">got here</span>
              </h2>
              <p className="font-body text-base sm:text-lg text-ink-2 leading-[1.55] max-w-[420px]">
                Infinity&apos;s work is team work. These are the roles I&apos;ve held, and the things we did together.
              </p>
            </div>

            {/* Desktop Sticky Big Active Label */}
            <div className="hidden lg:block pt-4 space-y-4" aria-hidden="true">
              <div
                className={`font-display font-extrabold text-[144px] leading-none tracking-[-0.04em] text-ink select-none transition-opacity duration-200 motion-reduce:transition-none ${
                  isLabelVisible ? 'opacity-100' : 'opacity-0'
                }`}
              >
                {currentEntry.bigLabel}
              </div>

              <div className="space-y-2.5 max-w-[300px]">
                <div className="flex items-center justify-between gap-4 font-body text-xs uppercase tracking-wide text-ink-3 font-medium">
                  <span>{currentEntry.periodLabel}</span>
                  <span className="shrink-0 tabular-nums">{formattedCounter}</span>
                </div>
                <div className="w-full h-[1px] bg-line relative overflow-hidden">
                  <div
                    className="absolute inset-y-0 left-0 bg-orange transition-[width] duration-200 motion-reduce:transition-none"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (7 cols): Vertical Timeline */}
          <div className="lg:col-span-7 relative">
            <div ref={startSentinelRef} className="h-px w-full" aria-hidden="true" />
            <ol className="relative border-l border-line pl-6 sm:pl-8 space-y-24 pb-12 lg:pb-28">
              {STORY_ENTRIES.map((entry, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <li
                    key={entry.id}
                    ref={(el) => {
                      itemRefs.current[idx] = el;
                    }}
                    data-index={idx}
                    className="relative"
                  >
                    {/* Timeline Dot */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[29px] sm:-left-[37px] top-[3px] w-2.5 h-2.5 rounded-full border transition-colors duration-200 motion-reduce:transition-none ${
                        isActive
                          ? 'bg-orange border-orange'
                          : 'bg-paper border-line'
                      }`}
                    />

                    <div className="space-y-2">
                      <p className="font-body text-xs uppercase tracking-wide text-ink-3 font-medium">
                        {entry.period}
                      </p>

                      <h3 className="font-display font-bold text-[24px] leading-snug tracking-[-0.02em] text-ink">
                        {entry.title}
                      </h3>

                      <p className="font-body text-base text-ink-3">
                        {entry.organisation}
                      </p>

                      <ul className="space-y-2 pt-2 font-body text-base text-ink-2 leading-[1.6] max-w-[620px]">
                        {entry.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-[10px] w-1.5 h-1.5 rounded-full bg-ink-4 shrink-0"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                );
              })}
            </ol>
            <div ref={endSentinelRef} className="h-px w-full" aria-hidden="true" />
          </div>
        </div>
      </Container>
    </section>
  );
}
