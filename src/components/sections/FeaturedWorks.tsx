'use client';

import React from 'react';
import Image from 'next/image';
import { FEATURED_PROJECTS } from '@/data/content';
import { ArrowUpRight } from 'lucide-react';
import Container from '../common/Container';
import { Project } from '@/types';

interface FeaturedWorksProps {
  onSelectProject: (project: Project) => void;
}

export default function FeaturedWorks({ onSelectProject }: FeaturedWorksProps) {
  return (
    <section
      id="work"
      className="relative w-full scroll-mt-24 py-[72px] md:py-32 bg-paper border-t border-line"
      aria-label="Selected websites"
    >
      <Container className="space-y-12 sm:space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-6 sm:pb-8 border-b border-line gap-4">
          <h2 className="font-display font-extrabold text-[36px] md:text-[64px] leading-none tracking-[-0.03em] text-ink">
            Selected <span className="text-orange-text whitespace-nowrap">websites</span>
          </h2>

          <p className="font-body text-sm sm:text-base text-ink-2">
            Five real websites, all live.
          </p>
        </div>

        {/* Sticky Project Stack */}
        <div className="space-y-6 pb-8 sm:pb-12">
          {FEATURED_PROJECTS.map((project, idx) => {
            const metaLine = [project.projectType, project.category, project.year]
              .filter(Boolean)
              .join(' · ');

            const stackStyle = {
              '--stack-top-mobile': `${72 + idx * 10}px`,
              '--stack-top-desktop': `${96 + idx * 16}px`,
            } as React.CSSProperties;

            const isEvenCard = idx % 2 === 1;

            return (
              <div
                key={project.id}
                style={stackStyle}
                className="sticky top-[var(--stack-top-mobile)] md:top-[var(--stack-top-desktop)] motion-reduce:static"
              >
                <article className="project-stack-card bg-card border border-line rounded-[12px] p-4 sm:p-7">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-center">
                    {/* Screenshot (7 cols; left on odd cards, right on even cards at md+) */}
                    <div className={`md:col-span-7 ${isEvenCard ? 'md:order-2' : 'md:order-1'}`}>
                      <Image
                        src={project.image}
                        alt={project.title}
                        width={1280}
                        height={800}
                        sizes="(min-width: 1024px) 680px, 100vw"
                        loading="lazy"
                        className="w-full aspect-[16/10] object-cover object-top rounded-[6px] border border-line bg-paper-2"
                      />
                    </div>

                    {/* Text (5 cols; right on odd cards, left on even cards at md+) */}
                    <div className={`md:col-span-5 space-y-3 md:space-y-4 ${isEvenCard ? 'md:order-1' : 'md:order-2'}`}>
                      {/* Numeral + Title (inline on mobile to keep card <= 85vh, stacked on md+) */}
                      <div className="flex items-baseline gap-3 md:block md:space-y-2">
                        <span className="block font-display font-extrabold text-[32px] md:text-[44px] leading-none tracking-[-0.03em] text-orange-text shrink-0">
                          0{idx + 1}
                        </span>
                        <h3 className="font-display font-extrabold text-[28px] md:text-[36px] leading-none tracking-[-0.03em] text-ink">
                          {project.title}
                        </h3>
                      </div>

                      <p className="font-body text-sm sm:text-base text-ink-2 leading-relaxed line-clamp-3 md:line-clamp-none">
                        {project.description}
                      </p>

                      {metaLine && (
                        <p className="font-body text-xs uppercase tracking-wide text-ink-3 font-medium">
                          {metaLine}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center gap-4 pt-1">
                        {project.liveDemoUrl && project.liveDemoUrl !== '#' && (
                          <a
                            href={project.liveDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="min-h-[44px] px-5 py-2.5 rounded-full bg-ink hover:bg-orange text-paper hover:text-on-orange font-body text-xs sm:text-sm font-semibold transition-colors inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text"
                          >
                            <span>Visit live site</span>
                            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          </a>
                        )}

                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="min-h-[44px] inline-flex items-center font-body text-xs sm:text-sm font-medium text-ink-2 hover:text-orange-text underline underline-offset-4 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text rounded-md px-1"
                        >
                          View details
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
