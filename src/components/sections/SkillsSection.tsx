'use client';

import React, { useState } from 'react';
import { SKILL_GROUPS } from '@/data/content';
import { Palette, Code2, Layout, Sparkles, Check } from 'lucide-react';
import RevealText from '../common/RevealText';

export default function SkillsSection() {
  const [activeTab, setActiveTab] = useState<number>(0);

  const getGroupIcon = (category: string) => {
    switch (category) {
      case 'DESIGN':
        return <Palette className="w-4 h-4" />;
      case 'WEB':
        return <Code2 className="w-4 h-4" />;
      case 'PRODUCT':
        return <Layout className="w-4 h-4" />;
      default:
        return <Sparkles className="w-4 h-4" />;
    }
  };

  const currentGroup = SKILL_GROUPS[activeTab] || SKILL_GROUPS[0];

  return (
    <section
      id="skills"
      className="relative w-full py-24 sm:py-32 lg:py-36 px-5 sm:px-8 lg:px-16 bg-[#0d0d12] border-t border-white/5 select-none"
      aria-label="What I Work With"
    >
      <div className="max-w-7xl mx-auto space-y-12 sm:space-y-16">
        {/* Header Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 border-b border-white/10 gap-6">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <span className="font-mono-meta text-xs text-[#f26522] font-semibold tracking-widest">
                02 // CAPABILITIES &amp; TOOLS
              </span>
              <span className="text-white/20 text-xs">/</span>
              <span className="font-mono-meta text-xs tracking-widest uppercase text-white/50">
                WHAT I WORK WITH
              </span>
            </div>
            <RevealText
              as="h2"
              className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white"
            >
              What I Work With
            </RevealText>
          </div>

          <p className="text-xs font-mono-meta text-white/60 uppercase tracking-wider max-w-xs">
            Disciplines, design tools, and development frameworks I use daily.
          </p>
        </div>

        {/* 4-Domain Selector Tabs */}
        <div
          role="tablist"
          aria-label="Skill Domains"
          className="grid grid-cols-2 sm:grid-cols-4 gap-3"
        >
          {SKILL_GROUPS.map((group, idx) => {
            const isActive = activeTab === idx;
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                id={`skills-tab-${group.id}`}
                aria-selected={isActive}
                aria-controls={`skills-panel-${group.id}`}
                onClick={() => setActiveTab(idx)}
                data-cursor-text="DOMAIN"
                className={`p-3 sm:p-5 rounded-2xl border text-left transition-all duration-250 cursor-pointer relative overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f26522] ${
                  isActive
                    ? 'bg-[#13131a] border-[#f26522] shadow-xl shadow-[#f26522]/15 -translate-y-0.5'
                    : 'bg-white/[0.02] border-white/10 hover:border-white/25 hover:bg-white/[0.04]'
                }`}
              >
                {isActive && (
                  <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-[#f26522]" aria-hidden="true" />
                )}

                <div className="flex items-center space-x-2 mb-2">
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                      isActive ? 'bg-[#f26522] text-white' : 'bg-white/[0.05] text-[#f26522]'
                    }`}
                    aria-hidden="true"
                  >
                    {getGroupIcon(group.category)}
                  </div>
                  <span className="font-mono-meta text-[10px] tracking-widest text-white/40 uppercase font-semibold">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="font-display text-xs sm:text-sm font-bold uppercase tracking-tight text-white">
                  {group.category}
                </h3>
              </button>
            );
          })}
        </div>

        {/* Active Domain Skills Grid Panel */}
        <div
          role="tabpanel"
          id={`skills-panel-${currentGroup.id}`}
          aria-labelledby={`skills-tab-${currentGroup.id}`}
          className="space-y-6"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono-meta text-[#f26522] uppercase tracking-widest font-semibold flex items-center space-x-2">
              <span>ACTIVE DOMAIN // {currentGroup.category}</span>
              <span className="text-white/30">•</span>
              <span className="text-white/70 font-normal">{currentGroup.tagline}</span>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {currentGroup.skills.map((skill, sIdx) => (
              <div
                key={sIdx}
                className="p-6 rounded-2xl bg-[#13131a] border border-white/10 hover:border-[#f26522]/50 transition-all duration-300 space-y-4 flex flex-col justify-between group"
              >
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-[#f26522] flex-shrink-0" />
                    <h4 className="font-display text-base font-bold text-white uppercase tracking-tight group-hover:text-[#f26522] transition-colors">
                      {skill.name}
                    </h4>
                  </div>
                  <p className="text-xs font-body text-white/70 leading-relaxed pl-6">
                    {skill.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/5 pl-6 flex flex-wrap gap-1.5">
                  {skill.tools.map((tool, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-0.5 rounded-md bg-white/[0.04] border border-white/8 text-[10px] font-mono-meta text-white/80"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
