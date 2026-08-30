'use client';

import React, { useState } from 'react';
import { SKILLS } from '@/data/content';
import {
  Palette,
  Bot,
  Code2,
  Layout,
  Smartphone,
  Sparkles,
  Cpu,
  Compass,
  Crosshair,
} from 'lucide-react';
import RevealText from '../common/RevealText';
import { Skill } from '@/types';

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedSkill, setSelectedSkill] = useState<Skill>(SKILLS[0]);

  const categories = [
    'All',
    'Graphic Design',
    'AI Website Building',
    'Web Development',
    'UI/UX Design',
    'App Building',
    'Creative & Motion',
    'AI Tools',
  ];

  const filteredSkills =
    activeCategory === 'All'
      ? SKILLS
      : SKILLS.filter((s) => s.category === activeCategory);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Palette':
        return <Palette className="w-5 h-5" />;
      case 'Bot':
        return <Bot className="w-5 h-5" />;
      case 'Code2':
        return <Code2 className="w-5 h-5" />;
      case 'Layout':
        return <Layout className="w-5 h-5" />;
      case 'Smartphone':
        return <Smartphone className="w-5 h-5" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5" />;
      case 'Cpu':
        return <Cpu className="w-5 h-5" />;
      default:
        return <Compass className="w-5 h-5" />;
    }
  };

  const getLevelBadgeColor = (level: Skill['level']) => {
    switch (level) {
      case 'Advanced':
        return 'bg-[#f26522]/15 text-[#f26522] border-[#f26522]/30';
      case 'Proficient':
        return 'bg-white/10 text-white border-white/20';
      case 'Practicing':
        return 'bg-[#ff7d3b]/15 text-[#ff7d3b] border-[#ff7d3b]/30';
      default:
        return 'bg-emerald-400/15 text-emerald-400 border-emerald-400/30';
    }
  };

  return (
    <section
      id="skills"
      className="relative w-full py-24 sm:py-32 lg:py-40 px-5 sm:px-8 lg:px-16 bg-[#0d0d12] border-t border-white/5 select-none"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-14 border-b border-white/10 gap-6">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <span className="font-mono-meta text-xs text-[#f26522] font-semibold tracking-widest">
                02 // SKILL MATRIX
              </span>
              <span className="text-white/20 text-xs">/</span>
              <span className="font-mono-meta text-xs tracking-widest uppercase text-white/50">
                DYNAMIC CAPABILITIES
              </span>
            </div>
            <RevealText
              as="h2"
              className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white"
            >
              Skills & Capabilities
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

        {/* Dynamic Interactive Grid & Detail Inspection Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Skills Cards Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredSkills.map((skill) => {
              const isSelected = selectedSkill.id === skill.id;
              return (
                <div
                  key={skill.id}
                  onClick={() => setSelectedSkill(skill)}
                  onMouseEnter={() => setSelectedSkill(skill)}
                  data-cursor-text="INSPECT"
                  className={`p-6 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col justify-between space-y-4 relative ${
                    isSelected
                      ? 'bg-[#13131a] border-[#f26522] shadow-xl shadow-[#f26522]/15 -translate-y-1'
                      : 'bg-white/[0.02] border-white/10 hover:border-white/20 hover:bg-white/[0.04]'
                  }`}
                >
                  {isSelected && (
                    <div className="absolute top-0 right-0 w-2 h-2 bg-[#f26522]" />
                  )}

                  <div className="flex items-center justify-between">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                        isSelected
                          ? 'bg-[#f26522] text-white'
                          : 'bg-white/[0.05] text-[#f26522] border border-white/10'
                      }`}
                    >
                      {getIcon(skill.icon)}
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full border text-[10px] font-mono-meta uppercase tracking-wider font-semibold ${getLevelBadgeColor(
                        skill.level
                      )}`}
                    >
                      {skill.level}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] font-mono-meta uppercase tracking-widest text-[#f26522] block mb-1 font-semibold">
                      {skill.category}
                    </span>
                    <h3 className="font-display text-lg font-bold text-white uppercase tracking-tight">
                      {skill.name}
                    </h3>
                  </div>

                  <p className="text-xs text-white/70 font-body line-clamp-2">
                    {skill.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/5">
                    {skill.tools.map((tool, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 rounded-md bg-white/[0.03] text-[10px] font-mono-meta text-white/60"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Selected Skill Deep-Dive Inspector */}
          <div className="lg:col-span-4 sticky top-28 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#13131a] border border-[#f26522]/40 shadow-2xl shadow-black/80 space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-[#f26522]" />

              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-[10px] font-mono-meta uppercase tracking-widest text-[#f26522] font-semibold flex items-center space-x-1.5">
                  <Crosshair className="w-3.5 h-3.5" />
                  <span>SKILL INSPECTOR</span>
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full border text-[10px] font-mono-meta uppercase tracking-wider font-semibold ${getLevelBadgeColor(
                    selectedSkill.level
                  )}`}
                >
                  {selectedSkill.level}
                </span>
              </div>

              <div className="space-y-2">
                <span className="text-[10px] font-mono-meta text-white/40 uppercase tracking-widest block font-medium">
                  CATEGORY // {selectedSkill.category}
                </span>
                <h4 className="font-display text-xl sm:text-2xl font-bold uppercase text-white">
                  {selectedSkill.name}
                </h4>
              </div>

              <p className="text-sm font-body text-white/80 leading-relaxed">
                {selectedSkill.description}
              </p>

              <div className="space-y-2 pt-2">
                <span className="text-[10px] font-mono-meta text-[#f26522] uppercase tracking-widest block font-semibold">
                  PRIMARY TOOLCHAIN
                </span>
                <div className="flex flex-wrap gap-2">
                  {selectedSkill.tools.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono-meta text-white/90"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono-meta text-white/40">
                <span>CMS DYNAMIC RECORD</span>
                <span className="text-[#f26522] font-semibold">READY FOR PRODUCTION</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
