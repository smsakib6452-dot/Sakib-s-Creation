'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FOCUS_PILLARS, SITE_SETTINGS } from '@/data/content';
import { ArrowUpRight, Sparkles, CheckCircle2, Flame, Crosshair } from 'lucide-react';
import MagneticButton from '../common/MagneticButton';

export default function Introduction() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const [activePillar, setActivePillar] = useState<number>(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Word by word reveal on scroll
    const words = headlineRef.current?.querySelectorAll('.reveal-word');
    if (words && words.length > 0) {
      gsap.fromTo(
        words,
        { opacity: 0.18, y: 10 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.04,
          scrollTrigger: {
            trigger: headlineRef.current,
            start: 'top 80%',
            end: 'bottom 50%',
            scrub: 0.8,
          },
        }
      );
    }
  }, []);

  const manifestoText =
    'I STARTED WITH CREATIVE INTUITION AND GRAPHIC DESIGN, EXPANDED INTO AI-ACCELERATED WEBSITE CREATION, AND AM NOW EVOLVING DEEPER INTO UI/UX AND APP DEVELOPMENT. CONTINUOUSLY LEARNING. CONTINUOUSLY BUILDING.';

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full py-24 sm:py-32 lg:py-40 px-5 sm:px-8 lg:px-16 bg-[#08080a] border-t border-white/5 overflow-hidden select-none"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header Tag */}
        <div className="flex items-center justify-between pb-6 mb-12 border-b border-white/10">
          <div className="flex items-center space-x-3">
            <span className="font-mono-meta text-xs text-[#f26522] font-semibold tracking-widest">
              01 // ABOUT & IDENTITY
            </span>
            <span className="text-white/20 text-xs">/</span>
            <span className="font-mono-meta text-xs tracking-widest uppercase text-white/50">
              PHILOSOPHY & EVOLUTION
            </span>
          </div>

          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#13131a] border border-[#f26522]/30 text-[10px] font-mono-meta text-[#f26522] uppercase">
            <span className="w-1.5 h-1.5 rounded-sm bg-[#f26522]" />
            <span>CONTINUOUS GROWTH MINDSET</span>
          </div>
        </div>

        {/* Big Editorial Headline */}
        <div className="mb-14">
          <div className="flex items-center space-x-2 text-xs font-mono-meta text-[#f26522] uppercase tracking-widest mb-3 font-semibold">
            <Crosshair className="w-3.5 h-3.5" />
            <span>MORE THAN ONE SKILL. ONE CREATIVE MIND.</span>
          </div>
          <h2
            ref={headlineRef}
            className="font-display text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white leading-[1.2] max-w-5xl"
          >
            {manifestoText.split(' ').map((word, i) => (
              <span key={i} className="reveal-word inline-block mr-[0.28em] transition-colors">
                {word}
              </span>
            ))}
          </h2>
        </div>

        {/* Narrative & Interactive Focus Pillars Tabs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start mt-12">
          {/* Left Column: Interactive Focus Pillar Accordion */}
          <div className="lg:col-span-6 space-y-3">
            <span className="font-mono-meta text-[11px] text-white/40 uppercase tracking-widest block mb-2 font-medium">
              CORE CREATIVE DOMAINS
            </span>

            {FOCUS_PILLARS.map((pillar, idx) => {
              const isActive = activePillar === idx;
              return (
                <div
                  key={pillar.id}
                  onClick={() => setActivePillar(idx)}
                  data-cursor-text="INSPECT"
                  className={`p-5 sm:p-6 rounded-2xl border transition-all duration-300 cursor-pointer relative ${
                    isActive
                      ? 'bg-[#13131a] border-[#f26522] shadow-xl shadow-[#f26522]/10'
                      : 'bg-white/[0.02] border-white/10 hover:border-white/20 hover:bg-white/[0.04]'
                  }`}
                >
                  {isActive && (
                    <div className="absolute top-0 right-0 w-2 h-2 bg-[#f26522]" />
                  )}

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <span
                        className={`font-mono-meta text-xs font-bold ${
                          isActive ? 'text-[#f26522]' : 'text-white/40'
                        }`}
                      >
                        {pillar.number}
                      </span>
                      <h3 className="font-display text-base sm:text-lg font-bold uppercase tracking-tight text-white">
                        {pillar.title}
                      </h3>
                    </div>
                    <span className="text-xs font-mono-meta text-[#f26522]">
                      {isActive ? 'Active' : 'Inspect'}
                    </span>
                  </div>

                  {isActive && (
                    <div className="mt-4 pt-4 border-t border-white/10 space-y-3 animate-fade-in">
                      <p className="text-xs sm:text-sm text-white/80 font-body leading-relaxed">
                        {pillar.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {pillar.skills.map((s, sIdx) => (
                          <span
                            key={sIdx}
                            className="px-2.5 py-0.5 rounded-md bg-white/[0.04] border border-white/10 text-[10px] font-mono-meta text-white/75"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Column: Visual Stage of Active Pillar */}
          <div className="lg:col-span-6 space-y-6">
            <div
              className="relative aspect-[16/11] rounded-2xl overflow-hidden bg-[#13131a] border border-white/10 shadow-2xl group"
              data-cursor-text="EXPLORE"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={FOCUS_PILLARS[activePillar].image}
                alt={FOCUS_PILLARS[activePillar].title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

              <div className="absolute top-4 right-4">
                <span className="w-2 h-2 bg-[#f26522] block" />
              </div>

              <div className="absolute bottom-6 left-6 right-6 z-10 space-y-2">
                <span className="text-[10px] font-mono-meta tracking-widest text-[#f26522] uppercase block font-semibold">
                  PILLAR // {FOCUS_PILLARS[activePillar].number}
                </span>
                <h4 className="font-display text-lg sm:text-xl font-bold text-white uppercase tracking-tight">
                  {FOCUS_PILLARS[activePillar].tagline}
                </h4>
              </div>
            </div>

            {/* Quick Summary Highlights */}
            <div className="p-6 rounded-2xl bg-[#13131a] border border-white/10 space-y-3.5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-2 h-2 bg-[#f26522]" />
              <div className="flex items-center space-x-2 text-xs font-mono-meta text-[#f26522] uppercase tracking-wider font-semibold">
                <Flame className="w-3.5 h-3.5" />
                <span>MY WORKING PHILOSOPHY</span>
              </div>
              <p className="text-xs sm:text-sm font-body text-white/75 leading-relaxed">
                Rather than being locked into a single rigid discipline, I believe modern creators should be fluent across the entire spectrum: from vector branding in Illustrator to high-fidelity UI in Figma, and AI-accelerated code execution in Next.js.
              </p>
              <div className="pt-2">
                <MagneticButton
                  asLink
                  href="#skills"
                  cursorText="SKILLS"
                  className="inline-flex items-center space-x-2 text-xs font-mono-meta uppercase tracking-widest text-[#f26522] hover:text-white transition-colors font-semibold"
                >
                  <span>Explore All Skills & Capabilities</span>
                  <ArrowUpRight className="w-4 h-4" />
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
