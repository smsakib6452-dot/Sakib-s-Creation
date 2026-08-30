'use client';

import React from 'react';
import { AI_CREATIVE_NODES } from '@/data/content';
import { Sparkles, Eye, Zap, Bot, ArrowRight, Code, Palette, Terminal, Cpu } from 'lucide-react';
import RevealText from '../common/RevealText';

export default function AICreativeSection() {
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
      id="ai-creative"
      className="relative w-full py-24 sm:py-32 lg:py-40 px-5 sm:px-8 lg:px-16 bg-[#0d0d12] border-t border-white/5 select-none"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-16 border-b border-white/10 gap-6">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <span className="font-mono-meta text-xs text-[#f26522] font-semibold tracking-widest">
                06 // AI + CREATIVE SYNERGY
              </span>
              <span className="text-white/20 text-xs">/</span>
              <span className="font-mono-meta text-xs tracking-widest uppercase text-white/50">
                AMPLIFYING HUMAN TASTE
              </span>
            </div>
            <RevealText
              as="h2"
              className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white"
            >
              Where Creativity Meets AI
            </RevealText>
          </div>

          <p className="text-xs font-mono-meta text-white/50 uppercase tracking-widest">
            HUMAN INTUITION × AI VELOCITY
          </p>
        </div>

        {/* Core Narrative Banner */}
        <div className="mb-14 p-8 sm:p-10 rounded-3xl bg-[#13131a] border border-[#f26522]/30 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#f26522]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute top-0 right-0 w-3 h-3 bg-[#f26522]" />

          <div className="max-w-3xl space-y-4 relative z-10">
            <span className="text-[11px] font-mono-meta text-[#f26522] uppercase tracking-widest block font-semibold">
              MY CREATIVE PHILOSOPHY
            </span>
            <h3 className="font-display text-xl sm:text-3xl font-bold uppercase tracking-tight text-white">
              AI is a precision brush in the hands of a designer.
            </h3>
            <p className="text-xs sm:text-sm font-body text-white/80 leading-relaxed">
              I don&apos;t use AI to replace thinking. I use AI to rapidly test ideas, explore expansive design directions, scaffold clean Next.js architectures, and compress weeks of mechanical boilerplate into hours of pure creative flow.
            </p>
          </div>
        </div>

        {/* Interactive 3-Node Architecture Pipeline */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {AI_CREATIVE_NODES.map((node, idx) => {
            const isFirst = idx === 0;
            const isSecond = idx === 1;
            const isThird = idx === 2;

            const accentColor = isFirst
              ? 'border-[#f26522]/40 hover:border-[#f26522] text-[#f26522]'
              : isSecond
              ? 'border-white/30 hover:border-white text-white'
              : 'border-[#f26522]/40 hover:border-[#f26522] text-[#f26522]';

            return (
              <div
                key={node.id}
                data-cursor-text="NODE"
                className={`p-6 sm:p-8 rounded-2xl bg-[#13131a] border transition-all duration-400 space-y-5 relative group overflow-hidden ${accentColor}`}
              >
                <div className="absolute top-0 right-0 w-2 h-2 bg-current opacity-70" />

                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center">
                    {getIcon(node.icon)}
                  </div>
                  <span className="font-mono-meta text-xs tracking-widest uppercase text-white/40 font-medium">
                    PHASE 0{idx + 1}
                  </span>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-mono-meta tracking-widest uppercase block text-white/50 font-medium">
                    {node.category}
                  </span>
                  <h4 className="font-display text-lg sm:text-xl font-bold uppercase text-white tracking-tight">
                    {node.title}
                  </h4>
                </div>

                <p className="text-xs font-body text-white/70 leading-relaxed">
                  {node.description}
                </p>

                <div className="space-y-2 pt-2 border-t border-white/5">
                  <span className="text-[10px] font-mono-meta uppercase tracking-wider text-white/40 block">
                    ROLE: {node.role}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {node.tools.map((tool, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/10 text-[10px] font-mono-meta text-white/80"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
