'use client';

import React, { useState } from 'react';
import { PLAYGROUND_EXPERIMENTS } from '@/data/content';
import { Sparkles, ArrowUpRight, FlaskConical, Play, Layers } from 'lucide-react';
import RevealText from '../common/RevealText';

export default function PlaygroundSection() {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Motion Study', 'AI Prototype', 'UI Experiment', 'App Concept'];

  const filteredExperiments =
    activeCategory === 'All'
      ? PLAYGROUND_EXPERIMENTS
      : PLAYGROUND_EXPERIMENTS.filter((exp) => exp.category === activeCategory);

  return (
    <section
      id="playground"
      className="relative w-full py-24 sm:py-32 lg:py-40 px-5 sm:px-8 lg:px-16 bg-[#08080a] border-t border-white/5 select-none"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-16 border-b border-white/10 gap-6">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <span className="font-mono-meta text-xs text-[#f26522] font-semibold tracking-widest">
                07 // DIGITAL LABORATORY
              </span>
              <span className="text-white/20 text-xs">/</span>
              <span className="font-mono-meta text-xs tracking-widest uppercase text-white/50">
                CURIOSITY & PROTOTYPES
              </span>
            </div>
            <RevealText
              as="h2"
              className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white"
            >
              Creative Playground
            </RevealText>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                data-cursor-text="FILTER"
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono-meta tracking-wider uppercase transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-[#f26522] text-white font-bold shadow-md shadow-[#f26522]/25'
                    : 'bg-white/[0.03] border border-white/10 text-white/60 hover:text-white hover:border-white/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Experiments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredExperiments.map((exp) => (
            <div
              key={exp.id}
              data-cursor-text="PLAY"
              className="p-6 sm:p-8 rounded-3xl bg-[#13131a] border border-white/10 hover:border-[#f26522]/50 transition-all duration-400 group space-y-6 flex flex-col justify-between relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-[#f26522]" />

              {/* Media Staging */}
              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-black/50 border border-white/5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={exp.image}
                  alt={exp.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-[#f26522]/40 text-[#f26522] text-[10px] font-mono-meta uppercase tracking-wider font-semibold">
                    {exp.category}
                  </span>
                </div>

                <div className="absolute bottom-4 right-4 text-[10px] font-mono-meta text-white/50">
                  {exp.date}
                </div>
              </div>

              {/* Title & Narrative */}
              <div className="space-y-2">
                <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-white group-hover:text-[#f26522] transition-colors">
                  {exp.title}
                </h3>
                <p className="text-xs sm:text-sm font-body text-white/70 leading-relaxed">
                  {exp.description}
                </p>
              </div>

              {/* Interactive Note */}
              {exp.interactiveNote && (
                <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-start space-x-2 text-xs font-mono-meta text-white/75">
                  <Sparkles className="w-3.5 h-3.5 text-[#f26522] flex-shrink-0 mt-0.5" />
                  <span>{exp.interactiveNote}</span>
                </div>
              )}

              {/* Tools tags */}
              <div className="pt-2 flex items-center justify-between border-t border-white/5">
                <div className="flex flex-wrap gap-1.5">
                  {exp.tools.map((tool, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-0.5 rounded-md bg-white/[0.04] text-[10px] font-mono-meta text-white/60"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <div className="text-xs font-mono-meta text-[#f26522] group-hover:translate-x-1 transition-transform flex items-center space-x-1 font-semibold">
                  <span>Experiment</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
