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
        className="relative w-full max-w-5xl bg-[#0d0d12] border border-white/15 rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col justify-between"
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between p-5 sm:p-6 border-b border-white/10 bg-[#08080a]">
          <div className="flex items-center space-x-3">
            <span className="px-3 py-1 rounded-full bg-[#13131a] border border-[#f26522]/40 text-[#f26522] font-mono-meta text-[10px] uppercase tracking-wider font-bold">
              {project.projectType}
            </span>
            <span className="text-white/30 text-xs">|</span>
            <span className="font-mono-meta text-xs text-white/70">{project.category}</span>
            <span className="text-white/30 text-xs">|</span>
            <span className="font-mono-meta text-xs text-white/50">{project.year}</span>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            data-cursor-text="CLOSE"
            className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:border-[#f26522] transition-colors bg-[#13131a] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f26522]"
            aria-label="Close project modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body Content */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-10">
          {/* Visual Showcase */}
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-[#13131a] border border-white/10 shadow-2xl">
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 1024px) 95vw, 960px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
              <div>
                <span className="font-mono-meta text-[10px] text-[#f26522] uppercase tracking-widest block mb-1 font-semibold">
                  CONTEXT
                </span>
                <span className="font-display text-lg sm:text-2xl font-bold text-white uppercase tracking-tight">
                  {project.clientOrContext}
                </span>
              </div>

              {project.liveDemoUrl && project.liveDemoUrl !== '#' && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-[#f26522] text-[#08080a] text-xs font-mono-meta uppercase tracking-wider font-bold hover:bg-white transition-colors flex items-center space-x-1.5 shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Live Preview</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>

          {/* Title & Tagline */}
          <div className="space-y-2">
            <h2 id="case-study-title" className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-white">
              {project.title}
            </h2>
            <p id="case-study-tagline" className="font-serif-accent italic text-lg sm:text-xl text-[#f26522]">
              &ldquo;{project.tagline}&rdquo;
            </p>
          </div>

          {/* 5-Part Scannable Case Study Chapters */}
          {caseStudy && (
            <div className="space-y-6 border-t border-white/10 pt-8">
              <div className="flex items-center space-x-2 text-xs font-mono-meta text-[#f26522] uppercase tracking-widest font-semibold">
                <Sparkles className="w-4 h-4" />
                <span>CASE STUDY BREAKDOWN</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* 01 The Challenge */}
                <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/8 space-y-2">
                  <span className="font-mono-meta text-xs text-[#f26522] font-bold">01 — CHALLENGE</span>
                  <h3 className="font-display text-sm font-bold text-white uppercase">The Problem</h3>
                  <p className="text-xs sm:text-sm text-white/75 font-body leading-relaxed">
                    {caseStudy.challenge}
                  </p>
                </div>

                {/* 02 Approach */}
                <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/8 space-y-2">
                  <span className="font-mono-meta text-xs text-[#f26522] font-bold">02 — APPROACH</span>
                  <h3 className="font-display text-sm font-bold text-white uppercase">Strategic Concept</h3>
                  <p className="text-xs sm:text-sm text-white/75 font-body leading-relaxed">
                    {caseStudy.approach}
                  </p>
                </div>

                {/* 03 Design */}
                <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/8 space-y-2">
                  <span className="font-mono-meta text-xs text-[#f26522] font-bold">03 — DESIGN</span>
                  <h3 className="font-display text-sm font-bold text-white uppercase">Visual Execution</h3>
                  <p className="text-xs sm:text-sm text-white/75 font-body leading-relaxed">
                    {caseStudy.design}
                  </p>
                </div>

                {/* 04 Development */}
                <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/8 space-y-2">
                  <span className="font-mono-meta text-xs text-[#f26522] font-bold">04 — DEVELOPMENT</span>
                  <h3 className="font-display text-sm font-bold text-white uppercase">Code &amp; Technology</h3>
                  <p className="text-xs sm:text-sm text-white/75 font-body leading-relaxed">
                    {caseStudy.development}
                  </p>
                </div>

                {/* 05 Result */}
                <div className="p-6 rounded-2xl bg-white/[0.02] border border-[#f26522]/40 md:col-span-2 space-y-2">
                  <span className="font-mono-meta text-xs text-[#f26522] font-bold">05 — RESULT &amp; IMPACT</span>
                  <h3 className="font-display text-sm font-bold text-white uppercase">Deliverables &amp; Outcome</h3>
                  <p className="text-xs sm:text-sm text-white/85 font-body leading-relaxed">
                    {caseStudy.result}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Tools & Deliverables */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-white/10 pt-6">
            <div className="space-y-3">
              <span className="font-mono-meta text-[10px] text-white/50 uppercase tracking-widest block font-semibold">
                DELIVERABLES PRODUCED
              </span>
              <div className="space-y-1.5 text-xs font-mono-meta text-white/85">
                {project.deliverables.map((del, dIdx) => (
                  <div key={dIdx} className="flex items-center space-x-2">
                    <Check className="w-3.5 h-3.5 text-[#f26522] shrink-0" />
                    <span>{del}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <span className="font-mono-meta text-[10px] text-white/50 uppercase tracking-widest block font-semibold">
                TOOLS &amp; TECHNOLOGIES
              </span>
              <div className="flex flex-wrap gap-1.5">
                {project.tools.map((t, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono-meta text-white/85"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Next Project Footer Button */}
          <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              type="button"
              onClick={handleNextClick}
              data-cursor-text="NEXT"
              className="group flex items-center space-x-3 text-left hover:text-[#f26522] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f26522] rounded-xl p-1"
            >
              <div className="w-10 h-10 rounded-full border border-white/20 group-hover:border-[#f26522] flex items-center justify-center transition-colors">
                <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
              </div>
              <div>
                <span className="text-[10px] font-mono-meta text-white/40 uppercase tracking-widest block">
                  EXPLORE NEXT PROJECT
                </span>
                <span className="font-display text-base font-bold text-white uppercase group-hover:text-[#f26522]">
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
              className="px-6 py-2.5 rounded-full bg-[#f26522] text-[#08080a] font-display text-xs uppercase tracking-widest font-bold hover:bg-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Start a Project Like This
            </MagneticButton>
          </div>
        </div>
      </div>
    </div>
  );
}
