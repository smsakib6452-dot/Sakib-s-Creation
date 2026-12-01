'use client';

import React from 'react';
import { ABOUT_ME } from '@/data/content';
import { Sparkles, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import PersonalPortrait from '../common/PersonalPortrait';
import MagneticButton from '../common/MagneticButton';

export default function Introduction() {
  return (
    <section
      id="about"
      className="relative w-full scroll-mt-20 sm:scroll-mt-28 py-20 sm:py-32 lg:py-36 px-4 xs:px-5 sm:px-8 lg:px-16 bg-paper border-t border-line overflow-hidden select-none"
      aria-label="About Sakib"
    >
      <div className="max-w-7xl mx-auto relative z-10 space-y-10 sm:space-y-16">
        {/* Section Header / Category Badges */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-5 sm:pb-6 border-b border-line gap-3">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <span className="font-mono-meta text-xs text-orange-text font-semibold tracking-widest">
              01 // ABOUT ME
            </span>
            <span className="text-ink-3 text-xs hidden xs:inline">/</span>
            <span className="font-mono-meta text-[11px] sm:text-xs tracking-widest uppercase text-ink-3">
              WHO I AM &amp; WHAT YOU CAN EXPECT
            </span>
          </div>

          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-card border border-line text-[11px] font-mono-meta text-orange-text uppercase font-semibold shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-orange" />
            <span>DESIGN &bull; SOCIAL MEDIA &bull; WEB</span>
          </div>
        </div>

        {/* Main 2-Column About Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Personal Editorial Portrait */}
          <div className="lg:col-span-5 flex justify-center w-full">
            <PersonalPortrait />
          </div>

          {/* Right Column: Personal Story & What I Care About */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-7">
            {/* Heading & Subtitle */}
            <div className="space-y-2">
              <span className="text-xs font-mono-meta text-orange-text uppercase tracking-widest font-semibold flex items-center space-x-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>INTRODUCTION</span>
              </span>
              <h2 className="font-display text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tight text-ink leading-tight">
                {ABOUT_ME.greeting}
              </h2>
              <p className="font-mono-meta text-xs sm:text-sm text-orange-text uppercase tracking-wider font-semibold">
                {ABOUT_ME.title}
              </p>
            </div>

            {/* Human Introduction Paragraphs with High Mobile Readability (15-16px, 1.68 line-height) */}
            <div className="space-y-4 text-[15px] sm:text-base font-body text-ink-2 leading-[1.68]">
              {ABOUT_ME.bio.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* What You Can Expect Grid */}
            <div className="pt-2 sm:pt-3 border-t border-line space-y-4">
              <span className="text-[11px] font-mono-meta text-orange-text uppercase tracking-widest block font-semibold">
                WHAT YOU CAN EXPECT
              </span>

              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-1 gap-3 sm:gap-3.5">
                {ABOUT_ME.values.map((val, vIdx) => (
                  <div
                    key={vIdx}
                    className="p-4 sm:p-4.5 rounded-2xl bg-card border border-line space-y-1.5 lg:space-y-0 lg:flex lg:items-center lg:gap-6 hover:border-ink transition-colors"
                  >
                    <div className="flex items-center space-x-2 lg:w-[42%] lg:shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5 text-orange-text flex-shrink-0" />
                      <h3 className="font-display text-xs sm:text-sm font-bold uppercase text-ink tracking-wide">
                        {val.title}
                      </h3>
                    </div>
                    <p className="text-[13px] sm:text-sm font-body text-ink-2 leading-[1.6] pl-5.5 lg:pl-0 lg:flex-1">
                      {val.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct Action Link (Min 46-48px touch target for mobile comfort) */}
            <div className="pt-2 flex items-center">
              <MagneticButton
                asLink
                href="#work"
                cursorText="WORK"
                className="min-h-[46px] sm:min-h-[48px] px-6 sm:px-7 py-3 rounded-full bg-ink hover:bg-orange text-paper hover:text-on-orange border border-ink hover:border-orange font-display text-xs uppercase tracking-wider font-bold transition-colors duration-300 inline-flex items-center space-x-2"
              >
                <span>View Selected Work</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
