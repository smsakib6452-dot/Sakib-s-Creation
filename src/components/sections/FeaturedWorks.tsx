'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { FEATURED_PROJECTS } from '@/data/content';
import { ArrowUpRight } from 'lucide-react';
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

  const categories = ['All', 'Website', 'Experimental'];

  const filteredProjects =
    activeCategory === 'All'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.category === activeCategory);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.featured-work-card');
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [filteredProjects]);

  const getStatusBadgeStyle = (status: Project['projectType']) => {
    switch (status) {
      case 'Live Project':
      case 'Client Project':
        return 'bg-ink/90 text-emerald-400 border-white/10';
      case 'Experimental Project':
        return 'bg-ink/90 text-purple-300 border-white/10';
      case 'Personal Project':
        return 'bg-ink/90 text-blue-300 border-white/10';
      case 'Concept Project':
      default:
        return 'bg-ink/90 text-orange-on-dark border-white/10';
    }
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative w-full py-24 sm:py-32 lg:py-36 px-5 sm:px-8 lg:px-16 bg-paper border-t border-line select-none"
      aria-label="Selected Work"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 border-b border-line gap-6">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <span className="font-mono-meta text-xs text-orange-text font-semibold tracking-widest">
                03 // CURATED WORK
              </span>
              <span className="text-ink-3 text-xs">/</span>
              <span className="font-mono-meta text-xs tracking-widest uppercase text-ink-3">
                SELECTED CASE STUDIES
              </span>
            </div>
            <RevealText
              as="h2"
              className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-ink"
            >
              Selected Work
            </RevealText>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                data-cursor-text="FILTER"
                className={`min-h-[44px] inline-flex items-center px-4 py-2 rounded-full text-xs font-mono-meta tracking-wider uppercase transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text ${
                  activeCategory === cat
                    ? 'bg-orange text-on-orange font-bold'
                    : 'bg-card border border-line text-ink-2 hover:text-ink hover:border-ink'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Projects List */}
        <div className="space-y-20 sm:space-y-28">
          {filteredProjects.map((project, idx) => {
            const isEven = idx % 2 === 1;
            const isDimmed = hoveredProjectId !== null && hoveredProjectId !== project.id;

            return (
              <div
                key={project.id}
                onMouseEnter={() => setHoveredProjectId(project.id)}
                onMouseLeave={() => setHoveredProjectId(null)}
                className={`featured-work-card grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-14 items-center group transition-opacity duration-300 ${
                  isDimmed ? 'opacity-40' : 'opacity-100'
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
                  <div className="relative aspect-[16/10] sm:aspect-[16/9] overflow-hidden rounded-3xl bg-card border border-line group-hover:border-ink transition-all duration-400">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 58vw"
                      className="object-cover group-hover:scale-[1.03] transition-transform duration-500 will-change-transform"
                      loading="lazy"
                    />

                    {/* Corner Anchor Node */}
                    <div className="absolute top-0 right-0 w-3 h-3 bg-orange z-10" aria-hidden="true" />

                    {/* Floating Corner Meta */}
                    <div className="absolute top-4 left-4 z-10 flex items-center space-x-2">
                      <span className={`px-3 py-1 rounded-full border text-[11px] sm:text-[10px] font-mono-meta tracking-wider uppercase font-semibold inline-flex items-center space-x-1.5 ${getStatusBadgeStyle(project.projectType)}`}>
                        <span className="w-1.5 h-1.5 rounded-full bg-current" aria-hidden="true" />
                        <span>{project.projectType}</span>
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-ink/90 border border-white/10 text-[11px] sm:text-[10px] font-mono-meta text-paper font-medium">
                        {project.category}
                      </span>
                    </div>

                    {/* Bottom Action Arrow */}
                    <div className="absolute bottom-5 right-5 z-10 flex items-end justify-end">
                      <div className="w-10 h-10 rounded-full bg-orange text-on-orange flex items-center justify-center transform group-hover:scale-110 transition-transform duration-250 shrink-0">
                        <ArrowUpRight className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Project Narrative & Meta Panel */}
                <div
                  className={`lg:col-span-5 space-y-5 ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-xs font-mono-meta text-orange-text font-semibold tracking-widest uppercase">
                      <span>PROJECT 0{idx + 1}</span>
                      <span className="text-ink-3">•</span>
                      <span className="text-ink-3">{project.year}</span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-ink group-hover:text-orange-text transition-colors">
                      {project.title}
                    </h3>

                    <p className="font-serif-accent italic text-base sm:text-lg text-ink-2">
                      &ldquo;{project.tagline}&rdquo;
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-ink-2 font-body leading-relaxed">
                    {project.description}
                  </p>

                  {/* My Role / Contribution */}
                  <div className="p-3.5 rounded-xl bg-card border border-line space-y-1">
                    <span className="text-[11px] sm:text-[10px] font-mono-meta text-orange-text uppercase tracking-widest block font-semibold">
                      MY CONTRIBUTION &amp; ROLE
                    </span>
                    <p className="text-xs font-mono-meta text-ink">
                      {project.role}
                    </p>
                  </div>

                  {/* Tools Used */}
                  {project.tools.length > 0 && (
                    <div className="space-y-2">
                      <span className="text-[11px] sm:text-[10px] font-mono-meta text-ink-3 uppercase tracking-widest block font-semibold">
                        RELEVANT TOOLS
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {project.tools.map((tool, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2.5 py-1 rounded-full bg-paper-2 border border-line text-[11px] sm:text-[10px] font-mono-meta text-ink-2"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Case Study CTA & Live Site Link */}
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <MagneticButton
                      onClick={() => onSelectProject(project)}
                      cursorText="CASE STUDY"
                      className="px-6 py-3 rounded-full bg-orange hover:bg-ink text-on-orange hover:text-paper border border-orange hover:border-ink font-display text-xs uppercase tracking-wider font-bold transition-colors duration-250 inline-flex items-center space-x-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text"
                    >
                      <span>View Case Study</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </MagneticButton>

                    {project.liveDemoUrl && project.liveDemoUrl !== '#' && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor-text="LIVE"
                        className="px-5 py-3 rounded-full bg-ink hover:bg-orange text-paper hover:text-on-orange border border-ink hover:border-orange font-mono-meta text-xs uppercase tracking-wider font-semibold transition-colors inline-flex items-center space-x-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text"
                      >
                        <span>Visit live site</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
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
