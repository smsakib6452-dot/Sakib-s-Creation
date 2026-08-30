'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, Sparkles, Layers, Code, Palette, Smartphone, Bot, Compass, Send, Crosshair } from 'lucide-react';
import MagneticButton from '../common/MagneticButton';
import BrandSymbol from '../common/BrandSymbol';
import { SITE_SETTINGS } from '@/data/content';

interface HeroProps {
  onOpenInquiry: () => void;
}

export default function Hero({ onOpenInquiry }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgImageRef = useRef<HTMLDivElement>(null);
  const symbolContainerRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const line3Ref = useRef<HTMLSpanElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const floatingGroupRef = useRef<HTMLDivElement>(null);
  const vectorGuidesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.15 });

    // Background scale & lighting
    tl.fromTo(
      bgImageRef.current,
      { scale: 1.15, filter: 'brightness(0.25)' },
      { scale: 1.05, filter: 'brightness(0.48)', duration: 1.8, ease: 'power3.out' }
    );

    // Step 1: Small orange geometric control points appear
    if (vectorGuidesRef.current) {
      tl.fromTo(
        vectorGuidesRef.current.querySelectorAll('.guide-node'),
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.5, stagger: 0.05, ease: 'back.out(2)' },
        '-=1.4'
      );
    }

    // Step 2 & 3: S/C symbol & Eyebrow assemble with controlled precision
    tl.fromTo(
      symbolContainerRef.current,
      { scale: 0.7, opacity: 0, rotate: -8 },
      { scale: 1, opacity: 1, rotate: 0, duration: 0.8, ease: 'back.out(1.6)' },
      '-=1.0'
    );

    tl.fromTo(
      eyebrowRef.current,
      { y: 15, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
      '-=0.7'
    );

    // Step 4 & 5: Brand headline lines mask reveal
    tl.fromTo(
      [line1Ref.current, line2Ref.current, line3Ref.current],
      { yPercent: 120 },
      {
        yPercent: 0,
        duration: 1.1,
        stagger: 0.1,
        ease: 'power4.out',
      },
      '-=0.7'
    );

    // Step 6: Floating precision badges entrance
    if (floatingGroupRef.current) {
      tl.fromTo(
        floatingGroupRef.current.children,
        { scale: 0.85, opacity: 0, y: 25 },
        { scale: 1, opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out' },
        '-=0.8'
      );
    }

    // Step 7: Subtitle copy & CTAs
    tl.fromTo(
      copyRef.current,
      { y: 25, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
      '-=0.6'
    );

    tl.fromTo(
      ctaRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
      '-=0.4'
    );

    tl.fromTo(
      metaRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.7, ease: 'power2.out' },
      '-=0.3'
    );

    // Scroll parallax & zoom on scroll
    if (containerRef.current && bgImageRef.current) {
      gsap.to(bgImageRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
        scale: 1.25,
        yPercent: 15,
        opacity: 0.2,
        ease: 'none',
      });

      gsap.to(
        [line1Ref.current, line2Ref.current, line3Ref.current, copyRef.current, ctaRef.current, symbolContainerRef.current],
        {
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
          y: -70,
          opacity: 0,
          ease: 'none',
        }
      );
    }

    // Step 8: Mouse move parallax for background & floating nodes (Signature 1 Interaction)
    const handleMouseMove = (e: MouseEvent) => {
      if (window.innerWidth < 1024) return;
      const { clientX, clientY } = e;
      const xRatio = clientX / window.innerWidth - 0.5;
      const yRatio = clientY / window.innerHeight - 0.5;

      gsap.to(bgImageRef.current, {
        x: xRatio * 20,
        y: yRatio * 20,
        duration: 1.4,
        ease: 'power2.out',
      });

      if (floatingGroupRef.current) {
        const items = floatingGroupRef.current.children;
        Array.from(items).forEach((item, index) => {
          const depth = (index + 1) * 10;
          gsap.to(item, {
            x: xRatio * depth,
            y: yRatio * depth,
            duration: 1.2 + index * 0.15,
            ease: 'power2.out',
          });
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  const scrollToSection = (id: string) => {
    const lenis = (window as any).__lenis;
    if (lenis) {
      lenis.scrollTo(`#${id}`, { duration: 1.4 });
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-screen flex flex-col justify-between pt-28 sm:pt-32 pb-10 px-5 sm:px-8 lg:px-16 overflow-hidden select-none bg-[#08080a]"
    >
      {/* Background Layer with Parallax */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div
          ref={bgImageRef}
          className="absolute -inset-10 bg-cover bg-center will-change-transform"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=2000&q=85')`,
          }}
        />
        {/* Gradients and Ambient Lighting */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#08080a] via-[#08080a]/60 to-[#08080a]/80" />
        <div className="absolute inset-0 bg-radial from-transparent via-[#08080a]/40 to-[#08080a]/95" />
      </div>

      {/* Vector Construction Grid & Precision Guides (Logo Motif) */}
      <div
        ref={vectorGuidesRef}
        className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-35"
        aria-hidden="true"
      >
        {/* Horizontal grid guide lines */}
        <div className="absolute top-1/4 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="absolute top-3/4 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#f26522]/20 to-transparent" />
        {/* Vertical precision axis */}
        <div className="absolute top-0 left-1/4 w-[1px] h-full bg-gradient-to-b from-transparent via-white/5 to-transparent" />
        <div className="absolute top-0 right-1/4 w-[1px] h-full bg-gradient-to-b from-transparent via-[#f26522]/15 to-transparent" />

        {/* Orange Anchor Control Nodes */}
        <div className="guide-node absolute top-1/4 left-1/4 -translate-x-1 -translate-y-1 w-2 h-2 bg-[#f26522]" />
        <div className="guide-node absolute top-1/4 right-1/4 -translate-x-1 -translate-y-1 w-2 h-2 bg-[#f26522]" />
        <div className="guide-node absolute top-3/4 left-1/4 -translate-x-1 -translate-y-1 w-2 h-2 bg-[#f26522]" />
        <div className="guide-node absolute top-3/4 right-1/4 -translate-x-1 -translate-y-1 w-2 h-2 bg-[#f26522]" />
      </div>

      {/* Top Eyebrow Meta */}
      <div ref={eyebrowRef} className="relative z-10 max-w-7xl mx-auto w-full flex items-center justify-between">
        <div className="inline-flex items-center space-x-3 px-3.5 py-1.5 rounded-full border border-white/10 bg-[#13131a]/80 backdrop-blur-md shadow-lg shadow-black/40">
          <span className="w-2 h-2 rounded-sm bg-[#f26522] beacon-pulse" />
          <span className="font-mono-meta text-[10px] tracking-widest uppercase text-white/90 font-medium">
            {SITE_SETTINGS.brandName} // {SITE_SETTINGS.tagline}
          </span>
        </div>

        <div className="hidden md:flex items-center space-x-6 text-[10px] font-mono-meta tracking-widest text-white/50 uppercase">
          <span>{SITE_SETTINGS.location}</span>
          <span className="w-1 h-1 rounded-full bg-white/20" />
          <span className="text-[#f26522] font-semibold">{SITE_SETTINGS.availability}</span>
        </div>
      </div>

      {/* Main Monumental Headline & Interactive Canvas */}
      <div className="relative z-10 max-w-7xl mx-auto w-full my-auto py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Headlines & Story */}
          <div className="lg:col-span-8 space-y-3">
            {/* Assembled Brand Monogram in Hero */}
            <div ref={symbolContainerRef} className="flex items-center space-x-4 mb-3">
              <div className="relative p-2.5 rounded-2xl bg-[#13131a]/90 border border-[#f26522]/40 shadow-xl shadow-[#f26522]/15">
                <BrandSymbol size={44} />
                <div className="absolute -top-1 -left-1 w-2 h-2 bg-[#f26522]" />
                <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-[#f26522]" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-mono-meta tracking-[0.25em] text-[#f26522] uppercase font-bold">
                  PRECISION BRAND IDENTITY
                </span>
                <span className="font-display text-sm font-bold uppercase tracking-wider text-white">
                  DESIGN • BUILD • EXPERIMENT • CREATE
                </span>
              </div>
            </div>

            {/* Line 1 */}
            <div className="text-mask">
              <span
                ref={line1Ref}
                className="text-mask-inner font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold uppercase tracking-tight text-[#f4f4f7] leading-[0.95]"
              >
                DESIGNING
              </span>
            </div>

            {/* Line 2 with Serif Accent */}
            <div className="text-mask">
              <span
                ref={line2Ref}
                className="text-mask-inner font-serif-accent italic text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-normal tracking-tight text-[#f26522] leading-[0.95]"
              >
                Ideas & Experiences
              </span>
            </div>

            {/* Line 3 */}
            <div className="text-mask">
              <span
                ref={line3Ref}
                className="text-mask-inner font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold uppercase tracking-tight text-white/90 leading-[0.95]"
              >
                CREATING WHAT&apos;S NEXT.
              </span>
            </div>
          </div>

          {/* Right Column: Signature 1 Floating Creative Objects & UI Nodes */}
          <div
            ref={floatingGroupRef}
            className="lg:col-span-4 hidden lg:flex flex-col space-y-3.5 relative"
            data-cursor-text="EXPLORE"
          >
            {/* Node 1: Graphic Design */}
            <div className="p-4 rounded-2xl bg-[#13131a]/85 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/70 hover:border-[#f26522]/60 transition-all group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-2 h-2 bg-[#f26522]" />
              <div className="flex items-center space-x-3 mb-1.5">
                <div className="w-7 h-7 rounded-lg bg-[#f26522]/15 flex items-center justify-center text-[#f26522]">
                  <Palette className="w-3.5 h-3.5" />
                </div>
                <span className="font-mono-meta text-[10px] tracking-wider uppercase text-[#f26522] font-semibold">
                  Graphic & Visual Identity
                </span>
              </div>
              <p className="text-xs font-body text-white/80">
                Vector brand systems, typography hierarchy & visual storytelling.
              </p>
            </div>

            {/* Node 2: AI Web Building */}
            <div className="p-4 rounded-2xl bg-[#13131a]/85 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/70 hover:border-white/40 transition-all group translate-x-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-2 h-2 bg-white/60" />
              <div className="flex items-center space-x-3 mb-1.5">
                <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center text-white">
                  <Bot className="w-3.5 h-3.5" />
                </div>
                <span className="font-mono-meta text-[10px] tracking-wider uppercase text-white font-semibold">
                  AI-Driven Web Creation
                </span>
              </div>
              <p className="text-xs font-body text-white/80">
                Prompt-to-code velocity with Next.js & fluid GSAP animations.
              </p>
            </div>

            {/* Node 3: UI/UX & Apps */}
            <div className="p-4 rounded-2xl bg-[#13131a]/85 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/70 hover:border-[#f26522]/60 transition-all group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-2 h-2 bg-[#f26522]" />
              <div className="flex items-center space-x-3 mb-1.5">
                <div className="w-7 h-7 rounded-lg bg-[#f26522]/15 flex items-center justify-center text-[#f26522]">
                  <Smartphone className="w-3.5 h-3.5" />
                </div>
                <span className="font-mono-meta text-[10px] tracking-wider uppercase text-[#f26522] font-semibold">
                  UI/UX & App Concepts
                </span>
              </div>
              <p className="text-xs font-body text-white/80">
                User-centered flows, Figma prototypes & gestural interfaces.
              </p>
            </div>
          </div>
        </div>

        {/* Subtitle & Actions Grid */}
        <div className="mt-8 sm:mt-12 pt-8 border-t border-white/10 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-end">
          <div ref={copyRef} className="md:col-span-7 space-y-2">
            <div className="flex flex-wrap gap-2 text-[11px] font-mono-meta text-[#f26522] tracking-wider uppercase font-semibold">
              <span>Graphic Design</span>
              <span className="text-white/20">•</span>
              <span>AI Website Building</span>
              <span className="text-white/20">•</span>
              <span>App Building</span>
              <span className="text-white/20">•</span>
              <span>UI/UX</span>
              <span className="text-white/20">•</span>
              <span>Digital Experiences</span>
            </div>
            <p className="text-sm sm:text-base text-white/75 font-body leading-relaxed max-w-2xl">
              {SITE_SETTINGS.heroDescription}
            </p>
          </div>

          <div ref={ctaRef} className="md:col-span-5 flex flex-wrap items-center gap-3 sm:gap-4 sm:justify-end">
            <MagneticButton
              onClick={() => scrollToSection('work')}
              cursorText="EXPLORE"
              className="px-7 py-3.5 rounded-full bg-[#f26522] text-white font-display text-xs uppercase tracking-widest font-bold hover:bg-white hover:text-[#08080a] transition-colors duration-300 shadow-lg shadow-[#f26522]/25"
            >
              {SITE_SETTINGS.primaryCta}
            </MagneticButton>

            <MagneticButton
              onClick={onOpenInquiry}
              cursorText="CREATE"
              className="px-7 py-3.5 rounded-full border border-white/20 bg-white/5 hover:border-[#f26522] text-white hover:text-[#f26522] font-display text-xs uppercase tracking-widest font-semibold backdrop-blur-md transition-all duration-300"
            >
              {SITE_SETTINGS.secondaryCta}
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Bottom Discover Indicator & Pillars */}
      <div
        ref={metaRef}
        className="relative z-10 max-w-7xl mx-auto w-full flex items-center justify-between border-t border-white/5 pt-6 text-xs font-mono-meta text-white/40"
      >
        <button
          onClick={() => scrollToSection('about')}
          data-cursor-text="SCROLL"
          className="group flex items-center space-x-3 text-white/60 hover:text-[#f26522] transition-colors"
        >
          <div className="w-8 h-8 rounded-full border border-white/15 group-hover:border-[#f26522] flex items-center justify-center transition-colors">
            <ArrowDown className="w-3.5 h-3.5 animate-bounce text-[#f26522]" />
          </div>
          <span className="text-[10px] tracking-widest uppercase">DISCOVER THE PORTFOLIO</span>
        </button>

        <div className="hidden sm:flex items-center space-x-6">
          <div className="flex items-center space-x-2 text-[#f26522]">
            <Sparkles className="w-3.5 h-3.5" />
            <span className="text-[10px] tracking-widest uppercase font-semibold">WHERE CREATIVITY MEETS PRECISION</span>
          </div>
        </div>
      </div>
    </section>
  );
}
