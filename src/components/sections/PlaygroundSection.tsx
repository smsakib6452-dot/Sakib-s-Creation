'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { PLAYGROUND_EXPERIMENTS, AI_CREATIVE_NODES } from '@/data/content';
import { Sparkles, ArrowUpRight, Eye, Zap, Crosshair } from 'lucide-react';
import RevealText from '../common/RevealText';

export default function PlaygroundSection() {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Motion Study', 'AI Prototype', 'UI Experiment', 'App Concept'];

  const filteredExperiments =
    activeCategory === 'All'
      ? PLAYGROUND_EXPERIMENTS
      : PLAYGROUND_EXPERIMENTS.filter((exp) => exp.category === activeCategory);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Eye':
        return <Eye className="w-5 h-5" />;
      case 'Zap':
        return <Zap className="w-5 h-5" />;
      default:
        return <Sparkles className="w-5 h-5" />;
    }
  };

  return (
    <section
      id="playground"
      className="relative w-full py-24 sm:py-32 lg:py-36 px-5 sm:px-8 lg:px-16 bg-[#08080a] border-t border-white/5 select-none"
      aria-label="Experimental Lab"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 border-b border-white/10 gap-6">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <span className="font-mono-meta text-xs text-[#f26522] font-semibold tracking-widest">
                06 // EXPERIMENTS &amp; R&amp;D
              </span>
              <span className="text-white/20 text-xs">/</span>
              <span className="font-mono-meta text-xs tracking-widest uppercase text-white/50">
                CREATIVE EXPERIMENTS
              </span>
            </div>
            <RevealText
              as="h2"
              className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white"
            >
              Experimental Lab
            </RevealText>
          </div>

          <p className="text-xs font-mono-meta text-white/60 uppercase tracking-wider max-w-sm">
            A collection of personal experiments exploring animation, AI, interaction and emerging web technologies.
          </p>
        </div>

        {/* AI Creative Philosophy Card */}
        <div className="space-y-6">
          <div className="p-7 sm:p-9 rounded-3xl bg-[#13131a] border border-[#f26522]/30 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-3 h-3 bg-[#f26522]" aria-hidden="true" />

            <div className="max-w-3xl space-y-2.5 relative z-10">
              <span className="text-[11px] font-mono-meta text-[#f26522] uppercase tracking-widest block font-semibold flex items-center space-x-2">
                <Crosshair className="w-3.5 h-3.5" />
                <span>AI &amp; CREATIVE WORKFLOWS</span>
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-white">
                Human Taste Accelerated by Modern Tools
              </h3>
              <p className="text-xs sm:text-sm font-body text-white/80 leading-relaxed">
                I leverage modern AI tools not to replace creative taste, but to explore layout variations quickly, scaffold clean code architectures, and prototype new digital concepts.
              </p>
            </div>
          </div>

          {/* 3-Node Architecture Pipeline */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {AI_CREATIVE_NODES.map((node, idx) => (
              <div
                key={node.id}
                data-cursor-text="PIPELINE"
                className="p-6 rounded-2xl bg-[#13131a] border border-white/10 hover:border-[#f26522]/40 transition-all duration-250 space-y-3 relative group"
              >
                <div className="absolute top-0 right-0 w-2 h-2 bg-[#f26522]" aria-hidden="true" />

                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#f26522]">
                    {getIcon(node.icon)}
                  </div>
                  <span className="font-mono-meta text-[10px] tracking-widest uppercase text-white/40 font-medium">
                    STAGE 0{idx + 1}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] font-mono-meta tracking-widest uppercase block text-[#f26522] font-semibold">
                    {node.category}
                  </span>
                  <h4 className="font-display text-base font-bold uppercase text-white tracking-tight mt-0.5">
                    {node.title}
                  </h4>
                </div>

                <p className="text-xs font-body text-white/70 leading-relaxed">
                  {node.description}
                </p>

                <div className="pt-2 border-t border-white/5 flex flex-wrap gap-1.5">
                  {node.tools.map((tool, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-0.5 rounded-md bg-white/[0.04] text-[10px] font-mono-meta text-white/75"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Experiments Filter & Grid */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
            <span className="font-mono-meta text-xs uppercase tracking-widest text-white/60 font-semibold">
              FEATURED LAB STUDIES
            </span>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  data-cursor-text="FILTER"
                  className={`px-3 py-1.5 rounded-full text-xs font-mono-meta tracking-wider uppercase transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f26522] ${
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredExperiments.map((exp) => (
              <div
                key={exp.id}
                data-cursor-text="EXP"
                className="p-6 sm:p-7 rounded-3xl bg-[#13131a] border border-white/10 hover:border-[#f26522]/40 transition-all duration-300 group space-y-5 flex flex-col justify-between relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-[#f26522]" aria-hidden="true" />

                {/* Media Stage */}
                <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-black/50 border border-white/5">
                  <Image
                    src={exp.image}
                    alt={exp.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

                  <div className="absolute top-3.5 left-3.5 z-10">
                    <span className="px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-[#f26522]/40 text-[#f26522] text-[10px] font-mono-meta uppercase tracking-wider font-semibold">
                      {exp.category}
                    </span>
                  </div>

                  <div className="absolute bottom-3.5 right-3.5 z-10 text-[10px] font-mono-meta text-white/50">
                    {exp.date}
                  </div>
                </div>

                {/* Title & Narrative */}
                <div className="space-y-1.5">
                  <h3 className="font-display text-lg sm:text-xl font-bold uppercase tracking-tight text-white group-hover:text-[#f26522] transition-colors">
                    {exp.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-body text-white/70 leading-relaxed">
                    {exp.description}
                  </p>
                </div>

                {/* Interactive Note */}
                {exp.interactiveNote && (
                  <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex items-start space-x-2 text-xs font-mono-meta text-white/75">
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

                  <div className="text-xs font-mono-meta text-[#f26522] flex items-center space-x-1 font-semibold">
                    <span>Personal Experiment</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
