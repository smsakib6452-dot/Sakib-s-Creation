'use client';

import React from 'react';
import { LEARNING_JOURNEY } from '@/data/content';
import { Compass, CheckCircle2, Clock, Sparkles, BookOpen, Layers, Flame } from 'lucide-react';
import RevealText from '../common/RevealText';

export default function LearningJourneySection() {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Building':
        return 'bg-[#f26522]/15 text-[#f26522] border-[#f26522]/35 font-bold';
      case 'Practicing':
        return 'bg-white/10 text-white border-white/20 font-semibold';
      case 'Learning':
        return 'bg-[#ff7d3b]/15 text-[#ff7d3b] border-[#ff7d3b]/30';
      default:
        return 'bg-emerald-400/15 text-emerald-400 border-emerald-400/30';
    }
  };

  return (
    <section
      id="journey"
      className="relative w-full py-24 sm:py-32 lg:py-40 px-5 sm:px-8 lg:px-16 bg-[#08080a] border-t border-white/5 select-none"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-16 border-b border-white/10 gap-6">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <span className="font-mono-meta text-xs text-[#f26522] font-semibold tracking-widest">
                09 // EVOLUTION ROADMAP
              </span>
              <span className="text-white/20 text-xs">/</span>
              <span className="font-mono-meta text-xs tracking-widest uppercase text-white/50">
                GROWTH TRAJECTORY
              </span>
            </div>
            <RevealText
              as="h2"
              className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white"
            >
              Still Learning. Still Building.
            </RevealText>
          </div>

          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#13131a] border border-[#f26522]/30 text-[10px] font-mono-meta text-[#f26522] uppercase">
            <Flame className="w-3.5 h-3.5" />
            <span>HONEST DIGITAL EVOLUTION</span>
          </div>
        </div>

        {/* Timeline Path */}
        <div className="relative border-l border-white/10 ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-12 sm:space-y-16">
          {LEARNING_JOURNEY.map((milestone) => (
            <div
              key={milestone.id}
              data-cursor-text="ROADMAP"
              className="relative group"
            >
              {/* Timeline Marker Dot */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-[#08080a] border-2 border-[#f26522] flex items-center justify-center group-hover:scale-125 transition-transform duration-300">
                <div className="w-1.5 h-1.5 rounded-full bg-[#f26522]" />
              </div>

              {/* Milestone Card */}
              <div className="p-6 sm:p-8 rounded-3xl bg-[#13131a] border border-white/10 hover:border-[#f26522]/50 transition-all duration-300 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center space-x-3">
                    <span className="text-xs font-mono-meta text-white/40 uppercase tracking-widest">
                      {milestone.date}
                    </span>
                    <span className="text-white/20">•</span>
                    <span className="text-xs font-mono-meta text-[#f26522] uppercase tracking-wider font-semibold">
                      {milestone.category}
                    </span>
                  </div>

                  <span
                    className={`px-3 py-1 rounded-full border text-[10px] font-mono-meta uppercase tracking-wider ${getStatusBadge(
                      milestone.status
                    )}`}
                  >
                    {milestone.status}
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-white group-hover:text-[#f26522] transition-colors">
                  {milestone.title}
                </h3>

                <p className="text-xs sm:text-sm font-body text-white/75 leading-relaxed">
                  {milestone.description}
                </p>

                <div className="pt-2 border-t border-white/5 space-y-1">
                  <span className="text-[10px] font-mono-meta text-[#f26522] uppercase tracking-widest block font-semibold">
                    CURRENT FOCUS AREA
                  </span>
                  <div className="inline-block px-3 py-1 rounded-md bg-white/[0.03] border border-white/10 text-xs font-mono-meta text-white/80">
                    {milestone.relatedFocus}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
