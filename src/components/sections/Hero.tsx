'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';
import MagneticButton from '../common/MagneticButton';
import { SITE_SETTINGS } from '@/data/content';

function WhatsAppIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.08c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.93-4.37-.15-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.78-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2.01.9 2.16.07.15.12.32.02.52-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.19-.29.39-.24.66-.15.27.1 1.7.8 1.99.95.29.15.48.22.55.34.07.12.07.7-.17 1.38z" />
    </svg>
  );
}

interface HeroProps {
  onOpenInquiry?: () => void;
}

const ROTATING_WORDS = ['brands', 'social posts', 'websites'] as const;

const META_ITEMS = [
  { label: 'BASED IN', value: 'Chattogram, Bangladesh' },
  { label: 'I MAKE', value: 'Logos, posts & websites' },
  { label: 'TOOLS', value: 'Illustrator, Photoshop, Next.js' },
  { label: 'CLIENTS', value: 'Bangladesh & worldwide' },
] as const;

export default function Hero({ onOpenInquiry: _onOpenInquiry }: HeroProps) {
  void _onOpenInquiry;

  const contentRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);

  const [wordIndex, setWordIndex] = useState(0);
  const [isWordVisible, setIsWordVisible] = useState(true);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let swapTimeout: ReturnType<typeof setTimeout> | null = null;
    const interval = setInterval(() => {
      setIsWordVisible(false);
      swapTimeout = setTimeout(() => {
        setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
        setIsWordVisible(true);
      }, 220);
    }, 2500);

    return () => {
      clearInterval(interval);
      if (swapTimeout) clearTimeout(swapTimeout);
    };
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const tl = gsap.timeline();

    // Keep headline & buttons immediately readable (no opacity: 0 start); gentle 12px rise <= 600ms total
    if (contentRef.current) {
      tl.fromTo(
        contentRef.current,
        { y: 12 },
        { y: 0, duration: 0.45, ease: 'power2.out', clearProps: 'transform' },
        0
      );
    }

    if (portraitRef.current) {
      tl.fromTo(
        portraitRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out', clearProps: 'opacity,transform' },
        0.08
      );
    }

    if (metaRef.current) {
      tl.fromTo(
        metaRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out', clearProps: 'opacity,transform' },
        0.12
      );
    }

    return () => {
      tl.kill();
    };
  }, []);

  const whatsappUrl = `https://wa.me/${SITE_SETTINGS.whatsapp}`;

  return (
    <section
      className="relative w-full pt-28 sm:pt-32 lg:pt-36 bg-paper text-ink overflow-x-clip"
      aria-label="Hero Section"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Main 12-Column Editorial Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          {/* Left Column (8 of 12): Availability, H1, Lead, CTAs */}
          <div
            ref={contentRef}
            className="lg:col-span-8 pb-2 sm:pb-4 lg:pb-14 space-y-6 sm:space-y-7"
          >
            {/* Availability Line */}
            <div className="inline-flex items-center gap-2.5 text-sm font-body text-ink-2">
              <span className="w-2 h-2 rounded-full bg-success shrink-0" aria-hidden="true" />
              <span>Available for new projects</span>
            </div>

            {/* Display H1 with Rotating Italic Orange Word */}
            <h1 className="font-display font-normal text-[52px] sm:text-7xl lg:text-[104px] leading-[0.98] tracking-[-0.02em] text-ink">
              <span className="sr-only">
                Hi, I&apos;m Sakib. I design brands, social posts and websites.
              </span>
              <span aria-hidden="true">
                Hi, I&apos;m Sakib.
                <br />
                I design{' '}
                <span
                  className={`inline-block italic text-orange transition-all duration-300 ease-out ${
                    isWordVisible
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-1.5'
                  }`}
                >
                  {ROTATING_WORDS[wordIndex]}
                </span>
              </span>
            </h1>

            {/* Lead Paragraph */}
            <p className="font-body text-lg sm:text-[20px] text-ink-2 max-w-[560px] leading-[1.55]">
              Logos, social media posts and fast websites for growing businesses, made by one person from first sketch to launch.
            </p>

            {/* Primary & Secondary Pill CTAs (52px height) */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <MagneticButton
                asLink
                href="#work"
                className="h-[52px] px-7 rounded-full bg-orange hover:bg-ink text-on-orange hover:text-paper font-body text-sm font-semibold transition-colors duration-200"
              >
                <span className="inline-flex items-center gap-2">
                  <span>See my work</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </span>
              </MagneticButton>

              <MagneticButton
                asLink
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-[52px] px-7 rounded-full border border-ink bg-transparent hover:bg-ink text-ink hover:text-paper font-body text-sm font-semibold transition-colors duration-200"
              >
                <span className="inline-flex items-center gap-2">
                  <WhatsAppIcon />
                  <span>WhatsApp me</span>
                </span>
              </MagneticButton>
            </div>
          </div>

          {/* Right Column (4 of 12): Transparent Cut-Out Portrait Flush to Meta Top Border */}
          <div
            ref={portraitRef}
            className="lg:col-span-4 flex items-end justify-center lg:justify-end self-end"
          >
            <Image
              src="/images/sakib-portrait.webp"
              alt="Sakib, graphic designer and web developer in Chattogram"
              width={1612}
              height={1612}
              priority
              sizes="(min-width: 1024px) 480px, 80vw"
              className="block w-full max-w-[300px] sm:max-w-[360px] lg:w-[480px] lg:max-w-none lg:ml-auto lg:-mr-6 xl:-mr-10 h-auto object-contain object-bottom"
            />
          </div>
        </div>

        {/* Meta Row Directly Beneath Hero (Flush with Portrait Bottom) */}
        <div
          ref={metaRef}
          className="border-y border-line grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-line"
        >
          {META_ITEMS.map((item, idx) => (
            <div
              key={item.label}
              className={`py-4 sm:py-5 ${
                idx % 2 === 0 ? 'pr-4' : 'pl-4 lg:pl-6'
              } ${idx > 0 ? 'lg:px-6' : 'lg:pr-6'} ${
                idx < 2 ? 'border-t-0' : ''
              }`}
            >
              <span className="block font-body text-xs uppercase tracking-wide text-ink-3 font-medium">
                {item.label}
              </span>
              <span className="block font-body text-base text-ink font-medium mt-1">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
