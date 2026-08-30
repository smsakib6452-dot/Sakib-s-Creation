'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FEATURED_PROJECTS } from '@/data/content';
import { ArrowUpRight, Sparkles, Layers, Eye, Check } from 'lucide-react';
import MagneticButton from '../common/MagneticButton';
import RevealText from '../common/RevealText';
import { Project } from '@/types';

interface FeaturedWorksProps {
  onSelectProject: (project: Project) => void;
}

export default function FeaturedWorks({ onSelectProject }: FeaturedWorksProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);

  const categories = ['All', 'AI Website', 'Graphic Design', 'UI/UX', 'Experimental'];

  const filteredProjects =
    activeCategory === 'All'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.category === activeCategory);

  useEffect(() => {
    const cards = document.querySelectorAll('.featured-work-card');
    cards.forEach((card) => {
      gsap.fromTo(
        card,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
          },
        }
      );
    });
  }, [filteredProjects]);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative w-full py-24 sm:py-32 lg:py-40 px-5 sm:px-8 lg:px-16 bg-[#08080a] border-t border-white/5 select-none"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-16 border-b border-white/10 gap-6">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <span className="font-mono-meta text-xs text-[#f26522] font-semibold tracking-widest">
                03 // CURATED PORTFOLIO
              </span>
              <span className="text-white/20 text-xs">/</span>
              <span className="font-mono-meta text-xs tracking-widest uppercase text-white/50">
                SELECTED WORK & CASE STUDIES
              </span>
            </div>
            <RevealText
              as="h2"
              className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white"
            >
              Selected Work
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

        {/* Featured Projects Grid */}
        <div className="space-y-24 sm:space-y-36">
          {filteredProjects.map((project, idx) => {
            const isEven = idx % 2 === 1;
            const isDimmed = hoveredProjectId !== null && hoveredProjectId !== project.id;

            return (
              <div
                key={project.id}
                onMouseEnter={() => setHoveredProjectId(project.id)}
                onMouseLeave={() => setHoveredProjectId(null)}
                className={`featured-work-card grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center group transition-opacity duration-500 ${
                  isDimmed ? 'opacity-35' : 'opacity-100'
                }`}
              >
                {/* Image Showcase Panel */}
                <div
                  className={`lg:col-span-7 cursor-pointer ${
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  }`}
                  onClick={() => onSelectProject(project)}
                  data-cursor-text="VIEW"
                >
                  <div className="relative aspect-[16/10] sm:aspect-[16/9] overflow-hidden rounded-3xl bg-[#13131a] border border-white/10 shadow-2xl group-hover:border-[#f26522]/60 transition-all duration-500">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 will-change-transform"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

                    {/* Corner Anchor Node */}
                    <div className="absolute top-0 right-0 w-3 h-3 bg-[#f26522] z-10" />

                    {/* Floating Corner Meta */}
                    <div className="absolute top-5 left-5 z-10 flex items-center space-x-2">
                      <span className="px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/10 text-[10px] font-mono-meta tracking-wider uppercase text-white/90 font-medium">
                        {project.category}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-[#f26522]/40 text-[10px] font-mono-meta text-[#f26522] font-semibold">
                        {project.year}
                      </span>
                    </div>

                    {/* Bottom Title Bar */}
                    <div className="absolute bottom-5 left-5 right-5 z-10 flex items-end justify-between">
                      <div>
                        <span className="text-[10px] font-mono-meta text-[#f26522] uppercase tracking-widest block mb-0.5 font-semibold">
                          {project.clientOrContext}
                        </span>
                        <h3 className="font-display text-lg sm:text-2xl font-bold uppercase text-white tracking-tight">
                          {project.title}
                        </h3>
                      </div>

                      <div className="w-10 h-10 rounded-full bg-[#f26522] text-white flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-45 transition-all duration-300 shadow-lg shadow-[#f26522]/30">
                        <ArrowUpRight className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Project Narrative & Meta Panel */}
                <div
                  className={`lg:col-span-5 space-y-6 ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <span className="text-xs font-mono-meta text-[#f26522] font-bold tracking-widest uppercase">
                        CASE STUDY // 0{idx + 1}
                      </span>
                      <span className="text-white/20 text-xs">/</span>
                      <span className="text-xs font-mono-meta text-white/40 uppercase">
                        {project.role}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-tight text-white group-hover:text-[#f26522] transition-colors">
                      {project.title}
                    </h3>

                    <p className="font-serif-accent italic text-base sm:text-lg text-white/80">
                      &ldquo;{project.tagline}&rdquo;
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-white/70 font-body leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tools and Deliverables */}
                  <div className="space-y-3 pt-2">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tools.map((tool, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[10px] font-mono-meta text-white/80"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>

                    {project.metrics && (
                      <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/10">
                        {project.metrics.map((m, mIdx) => (
                          <div key={mIdx} className="bg-white/[0.02] p-3 rounded-xl border border-white/5">
                            <div className="text-sm font-display font-bold text-[#f26522]">
                              {m.value}
                            </div>
                            <div className="text-[10px] font-mono-meta text-white/50 uppercase font-medium">
                              {m.label}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Case Study CTA Button */}
                  <div className="pt-2">
                    <MagneticButton
                      onClick={() => onSelectProject(project)}
                      cursorText="CASE STUDY"
                      className="px-6 py-3 rounded-full bg-[#13131a] hover:bg-[#f26522] text-white hover:text-white border border-[#f26522]/40 font-display text-xs uppercase tracking-widest font-bold transition-all duration-300 inline-flex items-center space-x-2 shadow-lg shadow-black/40"
                    >
                      <span>Explore Case Study</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </MagneticButton>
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
