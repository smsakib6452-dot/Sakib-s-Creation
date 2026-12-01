'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ArrowDown,
  Sparkles,
  Palette,
  Layout,
  Code2,
  Image as ImageIcon,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Send,
} from 'lucide-react';
import MagneticButton from '../common/MagneticButton';
import BrandSymbol from '../common/BrandSymbol';
import { SITE_SETTINGS } from '@/data/content';

interface HeroProps {
  onOpenInquiry: () => void;
}

export default function Hero({ onOpenInquiry }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const brandTagRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const ctaGroupRef = useRef<HTMLDivElement>(null);
  const visualStageRef = useRef<HTMLDivElement>(null);
  const metricCardsRef = useRef<HTMLDivElement>(null);
  const bottomBarRef = useRef<HTMLDivElement>(null);

  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<number>(0);

  const capabilities = [
    {
      id: 'cap-1',
      num: '01',
      title: 'Brand & Logo Design',
      tag: 'Brand Identity',
      icon: Palette,
      desc: 'Logos, colours and fonts that make your business easy to recognise.',
    },
    {
      id: 'cap-2',
      num: '02',
      title: 'Social Media Design',
      tag: 'Social Media',
      icon: ImageIcon,
      desc: 'Posts, stories and campaign graphics that match your brand.',
    },
    {
      id: 'cap-3',
      num: '03',
      title: 'Website Design',
      tag: 'Design',
      icon: Layout,
      desc: 'Clear, mobile-first layouts that make visitors want to contact you.',
    },
    {
      id: 'cap-4',
      num: '04',
      title: 'Web Development',
      tag: 'Next.js & Code',
      icon: Code2,
      desc: 'Fast, reliable websites built and published by me.',
    },
  ];

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      gsap.set(
        [
          brandTagRef.current,
          headlineRef.current,
          subtitleRef.current,
          descRef.current,
          ctaGroupRef.current,
          ...(ctaGroupRef.current ? Array.from(ctaGroupRef.current.children) : []),
          visualStageRef.current,
          metricCardsRef.current,
          ...(metricCardsRef.current ? Array.from(metricCardsRef.current.children) : []),
          bottomBarRef.current,
        ],
        { opacity: 1, y: 0, scale: 1, clearProps: 'opacity,transform' }
      );
      return;
    }

    const tl = gsap.timeline();

    tl.fromTo(
      brandTagRef.current,
      { y: 12, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.3, ease: 'power2.out', clearProps: 'opacity,transform' },
      0
    );

    tl.fromTo(
      headlineRef.current,
      { y: 14 },
      { y: 0, duration: 0.35, ease: 'power3.out', clearProps: 'opacity,transform' },
      0
    );

    tl.fromTo(
      subtitleRef.current,
      { y: 12, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.3, ease: 'power2.out', clearProps: 'opacity,transform' },
      0.1
    );

    tl.fromTo(
      descRef.current,
      { y: 10, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.3, ease: 'power2.out', clearProps: 'opacity,transform' },
      0.15
    );

    tl.fromTo(
      ctaGroupRef.current?.children || [],
      { y: 10, scale: 0.98 },
      {
        y: 0,
        scale: 1,
        duration: 0.3,
        stagger: 0.04,
        ease: 'power2.out',
        clearProps: 'opacity,transform',
      },
      0.15
    );

    tl.fromTo(
      visualStageRef.current,
      { opacity: 0, y: 14, scale: 0.98 },
      { opacity: 1, y: 0, scale: 1, duration: 0.4, ease: 'power3.out', clearProps: 'opacity,transform' },
      0.15
    );

    if (metricCardsRef.current) {
      tl.fromTo(
        metricCardsRef.current.children,
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.32,
          stagger: 0.04,
          ease: 'power3.out',
          clearProps: 'opacity,transform',
        },
        0.32
      );
    }

    if (bottomBarRef.current) {
      tl.fromTo(
        bottomBarRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: 'power2.out', clearProps: 'opacity,transform' },
        0.48
      );
    }

    // Subtle Parallax on Desktop
    let mouseMoveHandler: ((e: MouseEvent) => void) | null = null;
    if (!prefersReducedMotion) {
      mouseMoveHandler = (e: MouseEvent) => {
        if (window.innerWidth < 1024) return;
        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;

        if (visualStageRef.current) {
          gsap.to(visualStageRef.current, {
            x: x * 5,
            y: y * 3,
            duration: 1.2,
            ease: 'power2.out',
            overwrite: 'auto',
          });
        }
      };

      window.addEventListener('mousemove', mouseMoveHandler, { passive: true });
    }

    return () => {
      tl.kill();
      if (mouseMoveHandler) {
        window.removeEventListener('mousemove', mouseMoveHandler);
      }
    };
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(SITE_SETTINGS.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-screen flex flex-col justify-between pt-24 sm:pt-28 pb-10 bg-paper text-ink overflow-hidden select-none"
      aria-label="Hero Section"
    >
      {/* Main Hero Content */}
      <div ref={heroContentRef} className="relative z-10 max-w-7xl mx-auto w-full my-auto py-6 sm:py-8 px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Brand, Headline, Subtitle, Copy, CTAs */}
          <div className="lg:col-span-7 space-y-5">
            
            {/* 1. Brand Tag */}
            <div ref={brandTagRef} className="flex items-center space-x-2.5">
              <span className="w-2 h-2 rounded-full bg-orange" />
              <span className="font-mono-meta text-xs tracking-[0.2em] uppercase text-orange-text font-semibold">
                SAKIB&apos;S CREATION
              </span>
              <span className="text-ink-3 text-xs">/</span>
              <span className="font-mono-meta text-[11px] tracking-wider uppercase text-ink-3">
                PORTFOLIO
              </span>
            </div>

            {/* 2. Primary Headline (What Sakib Does) */}
            <div>
              <h1
                ref={headlineRef}
                className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[2.65rem] xl:text-[3.2rem] font-bold uppercase tracking-tight text-ink leading-[1.12]"
              >
                {SITE_SETTINGS.heroHeadline}
              </h1>
            </div>

            {/* 3. Subtitle / Core Services */}
            <p
              ref={subtitleRef}
              className="text-xs sm:text-sm font-mono-meta text-orange-text tracking-wider uppercase font-semibold"
            >
              {SITE_SETTINGS.heroSubtitle}
            </p>

            {/* 4. Supporting Text */}
            <p
              ref={descRef}
              className="text-xs sm:text-sm md:text-base font-body text-ink-2 leading-relaxed max-w-xl"
            >
              {SITE_SETTINGS.heroDescription}
            </p>

            {/* 5. CTA Hierarchy */}
            <div
              ref={ctaGroupRef}
              className="pt-2 flex flex-wrap items-center gap-3.5 sm:gap-4"
            >
              {/* PRIMARY CTA: View My Work */}
              <MagneticButton
                onClick={() => scrollToSection('work')}
                cursorText="WORK"
                strength={0.2}
                className="group px-6 sm:px-7 py-3.5 rounded-full bg-orange hover:bg-ink text-on-orange hover:text-paper font-display text-xs uppercase tracking-wider font-bold transition-[color,background-color,border-color] duration-300 flex items-center space-x-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text"
              >
                <span>{SITE_SETTINGS.primaryCta}</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
              </MagneticButton>

              {/* SECONDARY CTA: Let's Work Together */}
              <MagneticButton
                onClick={onOpenInquiry}
                cursorText="START"
                strength={0.2}
                className="group px-6 sm:px-7 py-3.5 rounded-full border border-ink hover:bg-paper-2 bg-transparent text-ink font-display text-xs uppercase tracking-wider font-bold transition-[color,background-color,border-color] duration-300 flex items-center space-x-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text"
              >
                <span>{SITE_SETTINGS.secondaryCta}</span>
                <Send className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-200" />
              </MagneticButton>

              {/* Email Chip */}
              <button
                type="button"
                onClick={handleCopyEmail}
                data-cursor-text="COPY"
                className="min-h-[44px] px-4 py-2.5 rounded-full bg-card border border-line hover:border-ink text-[11px] font-mono-meta text-ink-2 hover:text-ink transition-[color,background-color,border-color] duration-200 flex items-center space-x-2 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text"
                title="Click to copy email address"
              >
                <Mail className="w-3.5 h-3.5 text-orange-text group-hover:scale-110 transition-transform duration-200" />
                <span>{SITE_SETTINGS.email}</span>
                {copied ? (
                  <Check className="w-3 h-3 text-success" />
                ) : (
                  <Copy className="w-3 h-3 text-ink-3 group-hover:text-ink transition-colors" />
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Clean Monogram Stage Card (Balances typography, no giant portrait) */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div
              ref={visualStageRef}
              className="w-full max-w-sm sm:max-w-md p-6 sm:p-8 rounded-3xl bg-card border border-line relative overflow-hidden group"
            >
              {/* Corner Precision Accents */}
              <div className="absolute top-0 left-0 w-2.5 h-2.5 bg-orange" />
              <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-orange" />
              <div className="absolute bottom-0 left-0 w-2.5 h-2.5 bg-orange" />
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-orange" />
              
              <div className="relative flex flex-col items-center justify-center text-center space-y-4 py-2">
                {/* Logo Frame */}
                <div className="relative w-32 h-32 sm:w-40 sm:h-40 flex items-center justify-center p-3 rounded-2xl bg-paper-2 border border-line group-hover:border-ink transition-colors duration-300">
                  <BrandSymbol size={96} />
                </div>

                {/* Brand Statement Lockup */}
                <div className="space-y-1">
                  <div className="inline-flex items-center space-x-1.5 px-3 py-0.5 rounded-full bg-paper-2 border border-line text-[11px] sm:text-[9px] font-mono-meta text-orange-text tracking-wider uppercase font-semibold">
                    <span>✦ OFFICIAL EMBLEM</span>
                  </div>
                  <div className="font-display font-bold text-base sm:text-lg tracking-[0.14em] uppercase text-ink">
                    {SITE_SETTINGS.brandName}
                  </div>
                  <div className="text-[11px] sm:text-[10px] font-mono-meta tracking-[0.16em] text-orange-text uppercase font-semibold">
                    {SITE_SETTINGS.tagline}
                  </div>
                </div>

                {/* Two Capability Badges */}
                <div className="w-full pt-3 border-t border-line grid grid-cols-2 gap-2 text-left">
                  <div className="p-2.5 rounded-xl bg-paper-2 border border-line space-y-0.5">
                    <span className="text-[11px] sm:text-[9px] font-mono-meta text-orange-text uppercase tracking-wider block font-semibold">
                      01 // DESIGN
                    </span>
                    <span className="text-xs font-display font-bold text-ink block">
                      Brand &amp; Social Media
                    </span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-paper-2 border border-line space-y-0.5">
                    <span className="text-[11px] sm:text-[9px] font-mono-meta text-ink-3 uppercase tracking-wider block font-semibold">
                      02 // CODE
                    </span>
                    <span className="text-xs font-display font-bold text-ink block">
                      Web Development
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Capabilities Showcase Matrix */}
      <div className="relative z-10 max-w-7xl mx-auto w-full pt-6 border-t border-line px-5 sm:px-8 lg:px-12">
        <div
          ref={metricCardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          {capabilities.map((cap, idx) => {
            const Icon = cap.icon;
            const isSelected = activeTab === idx;

            return (
              <button
                type="button"
                key={cap.id}
                onClick={() => setActiveTab(idx)}
                data-cursor-text="INSPECT"
                className={`p-4 rounded-2xl border text-left transition-[color,background-color,border-color] duration-200 cursor-pointer relative overflow-hidden group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text ${
                  isSelected
                    ? 'bg-card border-ink -translate-y-0.5'
                    : 'bg-paper-2 border-line hover:border-ink'
                }`}
              >
                {isSelected && (
                  <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-orange" />
                )}
                <div className="flex items-center justify-between mb-2">
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center transition-colors ${
                      isSelected
                        ? 'bg-orange text-on-orange'
                        : 'bg-card border border-line text-orange-text group-hover:text-on-orange group-hover:bg-orange'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="font-mono-meta text-xs tracking-widest text-ink-3 font-bold">
                    {cap.num}
                  </span>
                </div>
                <div className="space-y-0.5">
                  <span className="text-[11px] sm:text-[9px] font-mono-meta uppercase tracking-wider text-orange-text block font-semibold">
                    {cap.tag}
                  </span>
                  <h3 className="font-display text-xs sm:text-sm font-bold uppercase text-ink tracking-tight">
                    {cap.title}
                  </h3>
                </div>
                <p className="text-[11px] font-body text-ink-2 mt-1.5 line-clamp-2 leading-relaxed">
                  {cap.desc}
                </p>
              </button>
            );
          })}
        </div>

        {/* Scroll / Explorer Indicator */}
        <div ref={bottomBarRef} className="mt-6 flex items-center justify-between text-xs font-mono-meta text-ink-3 pt-3">
          <button
            onClick={() => scrollToSection('about')}
            data-cursor-text="SCROLL"
            className="group flex items-center space-x-2.5 text-ink-2 hover:text-orange-text transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text rounded-md px-1"
          >
            <div className="w-6 h-6 rounded-full border border-line group-hover:border-ink flex items-center justify-center transition-colors">
              <ArrowDown className="w-3 h-3 animate-bounce text-orange-text" />
            </div>
            <span className="text-[11px] sm:text-[10px] tracking-widest uppercase font-semibold">ABOUT SAKIB</span>
          </button>
          <div className="flex items-center space-x-2 text-orange-text">
            <Sparkles className="w-3 h-3" />
            <span className="text-[11px] sm:text-[10px] tracking-widest uppercase font-semibold">WHERE CREATIVITY MEETS PRECISION</span>
          </div>
        </div>
      </div>
    </section>
  );
}
