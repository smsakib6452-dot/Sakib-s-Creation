'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import {
  X,
  Check,
  ExternalLink,
  Sparkles,
  ChevronRight,
} from 'lucide-react';
import { Project } from '@/types';
import { FEATURED_PROJECTS } from '@/data/content';
import MagneticButton from '../common/MagneticButton';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
  onOpenInquiry: () => void;
  onSelectNextProject?: (project: Project) => void;
}

export default function ProjectDetailModal({
  project,
  onClose,
  onOpenInquiry,
  onSelectNextProject,
}: ProjectDetailModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;

    // Capture triggering element to restore focus on modal dismiss
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';

    // Move initial focus predictably to close button
    const timer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      // Focus trapping inside dialog
      if (e.key === 'Tab' && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);

      // Restore focus to original trigger element
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
    };
  }, [project, onClose]);

  if (!project) return null;

  const currentIndex = FEATURED_PROJECTS.findIndex((p) => p.id === project.id);
  const nextProject =
    currentIndex >= 0 && currentIndex < FEATURED_PROJECTS.length - 1
      ? FEATURED_PROJECTS[currentIndex + 1]
      : FEATURED_PROJECTS[0];

  const handleNextClick = () => {
    if (onSelectNextProject) {
      onSelectNextProject(nextProject);
    }
  };

  const caseStudy = project.caseStudy;

  return (
    <div
      className="fixed inset-0 z-[100000] bg-black/90 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 lg:p-10 overflow-y-auto animate-fade-in select-none"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      aria-describedby="case-study-tagline"
    >
      <div
        ref={modalRef}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl bg-paper border border-line rounded-3xl overflow-hidden my-auto max-h-[92vh] flex flex-col justify-between"
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between p-5 sm:p-6 border-b border-line bg-paper-2">
          <div className="flex items-center space-x-3">
            <span className="px-3 py-1 rounded-full bg-card border border-line text-orange-text font-mono-meta text-[11px] sm:text-[10px] uppercase tracking-wider font-bold">
              {project.projectType}
            </span>
            <span className="text-ink-3 text-xs">|</span>
            <span className="font-mono-meta text-xs text-ink-2">{project.category}</span>
            <span className="text-ink-3 text-xs">|</span>
            <span className="font-mono-meta text-xs text-ink-3">{project.year}</span>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            data-cursor-text="CLOSE"
            className="w-10 h-10 rounded-full border border-line flex items-center justify-center text-ink-2 hover:text-ink hover:border-ink transition-colors bg-card cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text"
            aria-label="Close project modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body Content */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-10">
          {/* Visual Showcase */}
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-card border border-line">
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 1024px) 95vw, 960px"
              className="object-cover"
            />
            {project.liveDemoUrl && project.liveDemoUrl !== '#' && (
              <div className="absolute bottom-5 right-5 flex items-end justify-end">
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-orange text-on-orange text-xs font-mono-meta uppercase tracking-wider font-bold hover:bg-ink hover:text-paper transition-colors flex items-center space-x-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text"
                >
                  <span>Live Preview</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>

          {/* Title, Tagline & Description */}
          <div className="space-y-3">
            <h2 id="case-study-title" className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-ink">
              {project.title}
            </h2>
            <p id="case-study-tagline" className="font-serif-accent italic text-lg sm:text-xl text-orange-text">
              &ldquo;{project.tagline}&rdquo;
            </p>
            <p className="text-sm sm:text-base font-body text-ink-2 leading-relaxed pt-1">
              {project.description}
            </p>
          </div>

          {/* 5-Part Scannable Case Study Chapters */}
          {caseStudy && (
            <div className="space-y-6 border-t border-line pt-8">
              <div className="flex items-center space-x-2 text-xs font-mono-meta text-orange-text uppercase tracking-widest font-semibold">
                <Sparkles className="w-4 h-4" />
                <span>CASE STUDY BREAKDOWN</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* 01 The Challenge */}
                <div className="p-6 rounded-2xl bg-card border border-line space-y-2">
                  <span className="font-mono-meta text-xs text-orange-text font-bold">01 — CHALLENGE</span>
                  <h3 className="font-display text-sm font-bold text-ink uppercase">The Problem</h3>
                  <p className="text-xs sm:text-sm text-ink-2 font-body leading-relaxed">
                    {caseStudy.challenge}
                  </p>
                </div>

                {/* 02 Approach */}
                <div className="p-6 rounded-2xl bg-card border border-line space-y-2">
                  <span className="font-mono-meta text-xs text-orange-text font-bold">02 — APPROACH</span>
                  <h3 className="font-display text-sm font-bold text-ink uppercase">Strategic Concept</h3>
                  <p className="text-xs sm:text-sm text-ink-2 font-body leading-relaxed">
                    {caseStudy.approach}
                  </p>
                </div>

                {/* 03 Design */}
                <div className="p-6 rounded-2xl bg-card border border-line space-y-2">
                  <span className="font-mono-meta text-xs text-orange-text font-bold">03 — DESIGN</span>
                  <h3 className="font-display text-sm font-bold text-ink uppercase">Visual Execution</h3>
                  <p className="text-xs sm:text-sm text-ink-2 font-body leading-relaxed">
                    {caseStudy.design}
                  </p>
                </div>

                {/* 04 Development */}
                <div className="p-6 rounded-2xl bg-card border border-line space-y-2">
                  <span className="font-mono-meta text-xs text-orange-text font-bold">04 — DEVELOPMENT</span>
                  <h3 className="font-display text-sm font-bold text-ink uppercase">Code &amp; Technology</h3>
                  <p className="text-xs sm:text-sm text-ink-2 font-body leading-relaxed">
                    {caseStudy.development}
                  </p>
                </div>

                {/* 05 Result */}
                <div className="p-6 rounded-2xl bg-card border border-ink md:col-span-2 space-y-2">
                  <span className="font-mono-meta text-xs text-orange-text font-bold">05 — RESULT &amp; IMPACT</span>
                  <h3 className="font-display text-sm font-bold text-ink uppercase">Deliverables &amp; Outcome</h3>
                  <p className="text-xs sm:text-sm text-ink font-body leading-relaxed">
                    {caseStudy.result}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Tools & Deliverables */}
          <div className={`grid grid-cols-1 ${project.tools.length > 0 ? 'sm:grid-cols-2' : ''} gap-6 border-t border-line pt-6`}>
            <div className="space-y-3">
              <span className="font-mono-meta text-[11px] sm:text-[10px] text-ink-3 uppercase tracking-widest block font-semibold">
                KEY FEATURES
              </span>
              <div className="space-y-1.5 text-xs font-mono-meta text-ink">
                {project.deliverables.map((del, dIdx) => (
                  <div key={dIdx} className="flex items-center space-x-2">
                    <Check className="w-3.5 h-3.5 text-orange-text shrink-0" />
                    <span>{del}</span>
                  </div>
                ))}
              </div>
            </div>

            {project.tools.length > 0 && (
              <div className="space-y-3">
                <span className="font-mono-meta text-[11px] sm:text-[10px] text-ink-3 uppercase tracking-widest block font-semibold">
                  TOOLS &amp; TECHNOLOGIES
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {project.tools.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-full bg-paper-2 border border-line text-xs font-mono-meta text-ink"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Next Project Footer Button */}
          <div className="pt-8 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              type="button"
              onClick={handleNextClick}
              data-cursor-text="NEXT"
              className="group flex items-center space-x-3 text-left hover:text-orange-text transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text rounded-xl p-1"
            >
              <div className="w-10 h-10 rounded-full border border-line group-hover:border-ink flex items-center justify-center transition-colors">
                <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
              </div>
              <div>
                <span className="text-[11px] sm:text-[10px] font-mono-meta text-ink-3 uppercase tracking-widest block">
                  EXPLORE NEXT PROJECT
                </span>
                <span className="font-display text-base font-bold text-ink uppercase group-hover:text-orange-text">
                  {nextProject.title} &rarr;
                </span>
              </div>
            </button>

            <MagneticButton
              onClick={() => {
                onClose();
                onOpenInquiry();
              }}
              cursorText="CREATE"
              className="px-6 py-2.5 rounded-full bg-orange text-on-orange font-display text-xs uppercase tracking-widest font-bold hover:bg-ink hover:text-paper transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text"
            >
              Start a Project Like This
            </MagneticButton>
          </div>
        </div>
      </div>
    </div>
  );
}
