'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ArrowDown,
  Sparkles,
  Palette,
  Bot,
  Code2,
  Smartphone,
  Send,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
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
  const title1Ref = useRef<HTMLDivElement>(null);
  const title2Ref = useRef<HTMLDivElement>(null);
  const title3Ref = useRef<HTMLDivElement>(null);
  const title4Ref = useRef<HTMLDivElement>(null);
  const orangeLineRef = useRef<HTMLSpanElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const ctaGroupRef = useRef<HTMLDivElement>(null);
  const visualStageRef = useRef<HTMLDivElement>(null);
  const stageLogoRef = useRef<HTMLDivElement>(null);
  const stageMetaRef = useRef<HTMLDivElement>(null);
  const stageBoxesRef = useRef<HTMLDivElement>(null);
  const metricCardsRef = useRef<HTMLDivElement>(null);
  const bottomBarRef = useRef<HTMLDivElement>(null);

  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<number>(0);

  const capabilities = [
    {
      id: 'cap-1',
      num: '01',
      title: 'Graphic & Visual Identity',
      tag: 'Brand Systems',
      icon: Palette,
      desc: 'Vector typography, logo design & brand visual guidelines with mathematical precision.',
    },
    {
      id: 'cap-2',
      num: '02',
      title: 'AI Website Building',
      tag: 'Velocity & Scale',
      icon: Bot,
      desc: 'Harnessing generative AI tools for rapid UI prototyping & scalable modern workflows.',
    },
    {
      id: 'cap-3',
      num: '03',
      title: 'Next.js & Web Architecture',
      tag: 'Modern Stack',
      icon: Code2,
      desc: 'Production Next.js architectures with fluid GSAP choreography & micro-interactions.',
    },
    {
      id: 'cap-4',
      num: '04',
      title: 'UI/UX & App Concepts',
      tag: 'Digital Products',
      icon: Smartphone,
      desc: 'User journeys, interactive Figma prototypes & responsive touch-screen interfaces.',
    },
  ];

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      // Instant reveal if reduced motion preferred
      gsap.set(
        [
          title1Ref.current,
          title2Ref.current,
          title3Ref.current,
          title4Ref.current,
          descRef.current,
          ctaGroupRef.current,
          visualStageRef.current,
          metricCardsRef.current,
          bottomBarRef.current,
        ],
        { opacity: 1, y: 0, scale: 1 }
      );
      return;
    }

    const tl = gsap.timeline({ delay: 0.15 });

    // 1. Headline Sequence: DESIGNING -> Ideas & Scale -> CREATING -> NEXT.
    tl.fromTo(
      title1Ref.current,
      { y: 32, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }
    );

    tl.fromTo(
      title2Ref.current,
      { y: 26, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.65, ease: 'power3.out' },
      '-=0.52'
    );

    if (orangeLineRef.current) {
      tl.fromTo(
        orangeLineRef.current,
        { scaleX: 0.1, opacity: 0, transformOrigin: 'left center' },
        { scaleX: 1, opacity: 1, duration: 0.6, ease: 'power2.out' },
        '-=0.45'
      );
    }

    tl.fromTo(
      title3Ref.current,
      { y: 26, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.65, ease: 'power3.out' },
      '-=0.48'
    );

    tl.fromTo(
      title4Ref.current,
      { y: 22, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
      '-=0.46'
    );

    // 2. Description Paragraph Reveal
    tl.fromTo(
      descRef.current,
      { y: 14, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out' },
      '-=0.35'
    );

    // 3. CTA Buttons Stagger
    tl.fromTo(
      ctaGroupRef.current?.children || [],
      { y: 12, opacity: 0, scale: 0.98 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.45,
        stagger: 0.08,
        ease: 'power2.out',
      },
      '-=0.25'
    );

    // 4. Right-side System Card & Internal Elements
    tl.fromTo(
      visualStageRef.current,
      { opacity: 0, y: 24, scale: 0.97 },
      { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: 'power3.out' },
      '-=0.45'
    );

    if (stageLogoRef.current) {
      tl.fromTo(
        stageLogoRef.current,
        { opacity: 0, scale: 0.92 },
        { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.2)' },
        '-=0.4'
      );
    }

    if (stageMetaRef.current) {
      tl.fromTo(
        stageMetaRef.current,
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' },
        '-=0.3'
      );
    }

    if (stageBoxesRef.current) {
      tl.fromTo(
        stageBoxesRef.current.children,
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.06, ease: 'power2.out' },
        '-=0.25'
      );
    }

    // 5. Four Capability Cards Sequential Left-to-Right Reveal
    if (metricCardsRef.current) {
      tl.fromTo(
        metricCardsRef.current.children,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.1,
          ease: 'power3.out',
        },
        '-=0.2'
      );
    }

    // 6. Bottom Explorer Bar
    if (bottomBarRef.current) {
      tl.fromTo(
        bottomBarRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.5, ease: 'power2.out' },
        '-=0.25'
      );
    }

    // Gentle Parallax Tracking on Desktop
    let mouseMoveHandler: ((e: MouseEvent) => void) | null = null;
    if (!prefersReducedMotion) {
      mouseMoveHandler = (e: MouseEvent) => {
        if (window.innerWidth < 1024) return;
        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;

        if (visualStageRef.current) {
          gsap.to(visualStageRef.current, {
            x: x * 6,
            y: y * 4,
            duration: 1.4,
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
      className="relative w-full min-h-screen flex flex-col justify-between pt-24 sm:pt-28 pb-10 bg-[#08080a] text-white overflow-hidden select-none"
    >
      {/* Ambient Lighting & Geometric Grid */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {/* Soft Breathing Radial Halos */}
        <div className="absolute top-[-5%] left-1/2 -translate-x-1/2 w-[720px] h-[380px] bg-[#f26522]/[0.09] rounded-full blur-[130px] animate-[pulse_8s_ease-in-out_infinite]" />
        <div className="absolute top-1/2 right-[-5%] w-[420px] h-[420px] bg-[#f26522]/[0.06] rounded-full blur-[150px]" />
        <div className="absolute bottom-5 left-[-5%] w-[480px] h-[280px] bg-white/[0.02] rounded-full blur-[100px]" />
        <div className="absolute inset-0 opacity-[0.14] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:32px_32px]" />

        {/* Vector Precision Tangents */}
        <div className="absolute top-1/3 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#f26522]/15 to-transparent" />
        <div className="absolute top-2/3 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
        <div className="absolute top-0 left-1/4 w-[1px] h-full bg-gradient-to-b from-transparent via-white/[0.04] to-transparent" />
        <div className="absolute top-0 right-1/4 w-[1px] h-full bg-gradient-to-b from-transparent via-[#f26522]/10 to-transparent" />

        {/* Subtle Anchor Nodes */}
        <div className="absolute top-1/3 left-1/4 -translate-x-0.5 -translate-y-0.5 w-1.5 h-1.5 bg-[#f26522]/70 rounded-xs" />
        <div className="absolute top-1/3 right-1/4 -translate-x-0.5 -translate-y-0.5 w-1.5 h-1.5 bg-[#f26522]/70 rounded-xs" />
        <div className="absolute top-2/3 left-1/4 -translate-x-0.5 -translate-y-0.5 w-1.5 h-1.5 bg-[#f26522]/70 rounded-xs" />
        <div className="absolute top-2/3 right-1/4 -translate-x-0.5 -translate-y-0.5 w-1.5 h-1.5 bg-[#f26522]/70 rounded-xs" />
      </div>

      {/* Main Hero Grid Content */}
      <div ref={heroContentRef} className="relative z-10 max-w-7xl mx-auto w-full my-auto py-6 sm:py-8 px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Monumental Brand Narrative */}
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-1">
              {/* Line 1: DESIGNING */}
              <div className="overflow-hidden">
                <div ref={title1Ref}>
                  <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[2.75rem] xl:text-[3.4rem] font-black uppercase tracking-tight text-[#f4f4f7] leading-[1.08]">
                    DESIGNING
                  </h1>
                </div>
              </div>

              {/* Line 2: Ideas & Scale + Line */}
              <div className="overflow-hidden">
                <div ref={title2Ref}>
                  <h2 className="font-serif-accent italic text-3xl sm:text-4xl md:text-5xl lg:text-[2.75rem] xl:text-[3.4rem] font-normal text-[#f26522] tracking-tight leading-[1.08] flex items-baseline space-x-3 sm:space-x-4">
                    <span>Ideas &amp; Scale</span>
                    <span
                      ref={orangeLineRef}
                      className="inline-block w-8 sm:w-16 h-[2px] bg-gradient-to-r from-[#f26522] to-[#ff8a4c] shadow-[0_0_8px_rgba(242,101,34,0.5)] self-center"
                    />
                  </h2>
                </div>
              </div>

              {/* Line 3 & 4: CREATING NEXT. */}
              <div className="overflow-hidden">
                <div ref={title3Ref}>
                  <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[2.75rem] xl:text-[3.4rem] font-black uppercase tracking-tight text-white/90 leading-[1.08]">
                    CREATING <span ref={title4Ref} className="inline-block text-[#f4f4f7]">NEXT.</span>
                  </h2>
                </div>
              </div>
            </div>

            {/* Description Text */}
            <p
              ref={descRef}
              className="text-xs sm:text-sm md:text-base font-body text-white/75 leading-relaxed max-w-xl"
            >
              {SITE_SETTINGS.heroDescription}
            </p>

            {/* CTA Action Row */}
            <div
              ref={ctaGroupRef}
              className="pt-3 flex flex-wrap items-center gap-4 sm:gap-5"
            >
              {/* Primary CTA */}
              <MagneticButton
                onClick={() => scrollToSection('work')}
                cursorText="WORK"
                strength={0.25}
                className="group px-7 py-3.5 rounded-full bg-[#f26522] hover:bg-white text-white hover:text-[#08080a] font-display text-xs uppercase tracking-widest font-bold transition-all duration-300 shadow-[0_4px_20px_rgba(242,101,34,0.3)] hover:shadow-[0_6px_28px_rgba(242,101,34,0.45)] hover:-translate-y-0.5 flex items-center space-x-2 cursor-pointer"
              >
                <span>{SITE_SETTINGS.primaryCta}</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform duration-200" />
              </MagneticButton>

              {/* Secondary CTA */}
              <MagneticButton
                onClick={onOpenInquiry}
                cursorText="START"
                strength={0.25}
                className="group px-7 py-3.5 rounded-full border border-white/20 hover:border-[#f26522] bg-white/[0.03] hover:bg-[#f26522]/10 text-white hover:text-[#f26522] font-display text-xs uppercase tracking-widest font-bold backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 flex items-center space-x-2 cursor-pointer"
              >
                <span>{SITE_SETTINGS.secondaryCta}</span>
                <Send className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-200" />
              </MagneticButton>

              {/* Email Chip */}
              <button
                type="button"
                onClick={handleCopyEmail}
                data-cursor-text="COPY"
                className="px-4 py-2.5 rounded-full bg-white/[0.03] border border-white/10 hover:border-[#f26522]/50 text-[11px] font-mono-meta text-white/70 hover:text-white transition-all duration-200 flex items-center space-x-2 cursor-pointer group"
                title="Click to copy email address"
              >
                <Mail className="w-3.5 h-3.5 text-[#f26522] group-hover:scale-110 transition-transform duration-200" />
                <span>{SITE_SETTINGS.email}</span>
                {copied ? (
                  <Check className="w-3 h-3 text-emerald-400" />
                ) : (
                  <Copy className="w-3 h-3 text-white/30 group-hover:text-white transition-colors" />
                )}
              </button>
            </div>
          </div>

          {/* Right Column: 3D Precision Brand Monogram Stage */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div
              ref={visualStageRef}
              className="w-full max-w-sm sm:max-w-md p-6 sm:p-8 rounded-3xl bg-[#13131a]/85 backdrop-blur-2xl border border-white/12 shadow-[0_20px_50px_rgba(0,0,0,0.65)] relative overflow-hidden group animate-[floatSubtle_6s_ease-in-out_infinite]"
            >
              {/* Corner Precision Accents */}
              <div className="absolute top-0 left-0 w-2.5 h-2.5 bg-[#f26522]" />
              <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-[#f26522]" />
              <div className="absolute bottom-0 left-0 w-2.5 h-2.5 bg-[#f26522]" />
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#f26522]" />
              <div className="absolute inset-0 bg-radial from-[#f26522]/12 via-transparent to-transparent pointer-events-none" />
              
              <div className="relative flex flex-col items-center justify-center text-center space-y-4 py-2">
                {/* Logo Frame */}
                <div
                  ref={stageLogoRef}
                  className="relative w-36 h-36 sm:w-44 sm:h-44 flex items-center justify-center p-3 rounded-2xl bg-black/60 border border-white/10 shadow-2xl shadow-[#f26522]/20 group-hover:border-[#f26522]/50 transition-colors duration-500"
                >
                  <div className="absolute inset-0 border border-[#f26522]/30 rounded-2xl animate-[ping_3.5s_cubic-bezier(0,0,0.2,1)_infinite] pointer-events-none" />
                  <div className="relative w-28 h-28 sm:w-36 sm:h-36 flex items-center justify-center">
                    <BrandSymbol size={110} />
                  </div>
                </div>

                {/* System Meta Titles */}
                <div ref={stageMetaRef} className="space-y-1">
                  <div className="inline-flex items-center space-x-1.5 px-3 py-0.5 rounded-full bg-[#f26522]/10 border border-[#f26522]/30 text-[9px] font-mono-meta text-[#f26522] tracking-wider uppercase font-semibold">
                    <span>✦ SYSTEM EMBLEM // SC-01</span>
                  </div>
                  <div className="font-display font-black text-base sm:text-lg tracking-[0.16em] uppercase text-white">
                    VISUALS &bull; CODE &bull; MOTION
                  </div>
                  <div className="text-[10px] font-mono-meta tracking-[0.18em] text-white/60 uppercase font-medium">
                    AI WEB ARCHITECT &bull; BRAND SYSTEMS
                  </div>
                </div>

                {/* Bottom Two Capability Info Boxes */}
                <div ref={stageBoxesRef} className="w-full pt-3 border-t border-white/10 grid grid-cols-2 gap-2.5 text-left">
                  <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-0.5 hover:border-white/15 transition-colors">
                    <span className="text-[9px] font-mono-meta text-[#f26522] uppercase tracking-wider block font-semibold">
                      01 // VISUAL DESIGN
                    </span>
                    <span className="text-xs font-display font-bold text-white block">
                      Brand Systems
                    </span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-0.5 hover:border-white/15 transition-colors">
                    <span className="text-[9px] font-mono-meta text-white/50 uppercase tracking-wider block font-semibold">
                      02 // ENGINEERING
                    </span>
                    <span className="text-xs font-display font-bold text-white block">
                      Next.js &amp; AI Web
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Capabilities Showcase Matrix */}
      <div className="relative z-10 max-w-7xl mx-auto w-full pt-6 border-t border-white/10 px-5 sm:px-8 lg:px-12">
        <div
          ref={metricCardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          {capabilities.map((cap, idx) => {
            const Icon = cap.icon;
            const isSelected = activeTab === idx;

            return (
              <div
                key={cap.id}
                onClick={() => setActiveTab(idx)}
                data-cursor-text="INSPECT"
                className={`p-4 rounded-2xl border transition-all duration-200 cursor-pointer relative overflow-hidden group ${
                  isSelected
                    ? 'bg-[#13131a] border-[#f26522] shadow-[0_6px_24px_rgba(242,101,34,0.18)] -translate-y-1'
                    : 'bg-white/[0.02] border-white/10 hover:border-white/25 hover:bg-white/[0.04] hover:-translate-y-0.5'
                }`}
              >
                {isSelected && (
                  <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-[#f26522]" />
                )}
                <div className="flex items-center justify-between mb-2">
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center transition-colors ${
                      isSelected
                        ? 'bg-[#f26522] text-white'
                        : 'bg-white/[0.04] border border-white/10 text-[#f26522] group-hover:text-white group-hover:bg-[#f26522]/30'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="font-mono-meta text-xs tracking-widest text-white/40 font-bold">
                    {cap.num}
                  </span>
                </div>
                <div className="space-y-0.5">
                  <span className="text-[9px] font-mono-meta uppercase tracking-wider text-[#f26522] block font-semibold">
                    {cap.tag}
                  </span>
                  <h3 className="font-display text-xs sm:text-sm font-bold uppercase text-white tracking-tight">
                    {cap.title}
                  </h3>
                </div>
                <p className="text-[11px] font-body text-white/65 mt-1.5 line-clamp-2 leading-relaxed">
                  {cap.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Scroll / Explorer Indicator */}
        <div ref={bottomBarRef} className="mt-6 flex items-center justify-between text-xs font-mono-meta text-white/40 pt-3">
          <button
            onClick={() => scrollToSection('about')}
            data-cursor-text="SCROLL"
            className="group flex items-center space-x-2.5 text-white/60 hover:text-[#f26522] transition-colors cursor-pointer"
          >
            <div className="w-6 h-6 rounded-full border border-white/20 group-hover:border-[#f26522] flex items-center justify-center transition-colors">
              <ArrowDown className="w-3 h-3 animate-bounce text-[#f26522]" />
            </div>
            <span className="text-[9px] sm:text-[10px] tracking-widest uppercase font-semibold">EXPLORE PORTFOLIO</span>
          </button>
          <div className="flex items-center space-x-2 text-[#f26522]">
            <Sparkles className="w-3 h-3" />
            <span className="text-[9px] sm:text-[10px] tracking-widest uppercase font-semibold">WHERE CREATIVITY MEETS PRECISION</span>
          </div>
        </div>
      </div>
    </section>
  );
}

