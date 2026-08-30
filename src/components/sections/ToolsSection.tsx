'use client';

import React, { useState } from 'react';
import { TOOLS_MATRIX } from '@/data/content';
import { Wrench, Sparkles, Code, Palette, Bot, Smartphone, CheckCircle, Crosshair } from 'lucide-react';
import RevealText from '../common/RevealText';

export default function ToolsSection() {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Design', 'AI', 'Web', 'App & UI/UX'];

  const filteredTools =
    activeCategory === 'All'
      ? TOOLS_MATRIX
      : TOOLS_MATRIX.filter((t) => t.category === activeCategory);

  const getProficiencyBadge = (proficiency: string) => {
    switch (proficiency) {
      case 'Core Workflow':
        return 'bg-[#f26522]/15 text-[#f26522] border-[#f26522]/35 font-bold';
      case 'Daily Driver':
        return 'bg-white/10 text-white border-white/20 font-semibold';
      case 'Proficient':
        return 'bg-[#ff7d3b]/15 text-[#ff7d3b] border-[#ff7d3b]/30';
      default:
        return 'bg-emerald-400/15 text-emerald-400 border-emerald-400/30';
    }
  };

  return (
    <section
      id="tools"
      className="relative w-full py-24 sm:py-32 lg:py-40 px-5 sm:px-8 lg:px-16 bg-[#0d0d12] border-t border-white/5 select-none"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-16 border-b border-white/10 gap-6">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <span className="font-mono-meta text-xs text-[#f26522] font-semibold tracking-widest">
                08 // ARSENAL & TOOLCHAIN
              </span>
              <span className="text-white/20 text-xs">/</span>
              <span className="font-mono-meta text-xs tracking-widest uppercase text-white/50">
                DAILY DRIVERS & PRODUCTIVITY
              </span>
            </div>
            <RevealText
              as="h2"
              className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white"
            >
              Tools & Technology
            </RevealText>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                data-cursor-text="FILTER"
                className={`px-4 py-2 rounded-full text-xs font-mono-meta tracking-wider uppercase transition-all duration-300 ${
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

        {/* Tools Matrix Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTools.map((tool) => (
            <div
              key={tool.id}
              data-cursor-text="TOOL"
              className="p-5 sm:p-6 rounded-2xl bg-[#13131a] border border-white/10 hover:border-[#f26522]/50 hover:bg-[#161620] transition-all duration-300 space-y-3 flex flex-col justify-between relative overflow-hidden"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono-meta uppercase tracking-widest text-[#f26522] font-semibold">
                  {tool.category}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full border text-[10px] font-mono-meta uppercase tracking-wider ${getProficiencyBadge(
                    tool.proficiency
                  )}`}
                >
                  {tool.proficiency}
                </span>
              </div>

              <div>
                <h3 className="font-display text-lg font-bold text-white uppercase tracking-tight">
                  {tool.name}
                </h3>
                <p className="text-xs font-body text-white/70 mt-1 leading-relaxed">
                  {tool.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
