'use client';

import React, { useEffect, useState } from 'react';
import {
  X,
  Check,
  ArrowRight,
  ExternalLink,
  Layers,
  Sparkles,
  ChevronRight,
  ChevronLeft,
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
  const [activeTab, setActiveTab] = useState<'case-study' | 'overview'>('case-study');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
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
      className="fixed inset-0 z-[100000] bg-black/92 backdrop-blur-2xl flex items-center justify-center p-3 sm:p-6 lg:p-10 overflow-y-auto animate-fade-in select-none"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl bg-[#0d0d12] border border-white/15 rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col justify-between"
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between p-5 sm:p-6 border-b border-white/10 bg-[#08080a]">
          <div className="flex items-center space-x-3">
            <span className="px-3 py-1 rounded-full bg-[#13131a] border border-[#f26522]/40 text-[#f26522] font-mono-meta text-[10px] uppercase tracking-wider font-bold">
              {project.category}
            </span>
            <span className="text-white/30 text-xs">|</span>
            <span className="font-mono-meta text-xs text-white/60">{project.year}</span>
          </div>

          <button
            onClick={onClose}
            data-cursor-text="CLOSE"
            className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:border-[#f26522] transition-colors bg-[#13131a]"
            aria-label="Close project modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body Content */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-10">
          {/* Hero Visual Staging */}
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-[#13131a] border border-white/10 shadow-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
              <div>
                <span className="font-mono-meta text-[10px] text-[#f26522] uppercase tracking-widest block mb-1">
                  CONTEXT & CLIENT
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
                  className="px-4 py-2 rounded-full bg-[#f26522] text-[#08080a] text-xs font-mono-meta uppercase tracking-wider font-bold hover:bg-white transition-colors flex items-center space-x-1.5 shadow-lg"
                >
                  <span>Live Preview</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>

          {/* Title & Tagline */}
          <div className="space-y-3">
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-white">
              {project.title}
            </h2>
            <p className="font-serif-accent italic text-xl sm:text-2xl text-[#f26522]">
              &ldquo;{project.tagline}&rdquo;
            </p>
          </div>

          {/* 8-Part Case Study Chapters */}
          {caseStudy && (
            <div className="space-y-8 border-t border-white/10 pt-8">
              <div className="flex items-center space-x-2 text-xs font-mono-meta text-[#f26522] uppercase tracking-widest">
                <Sparkles className="w-4 h-4" />
                <span>COMPREHENSIVE CASE STUDY // 8 STAGES</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* 01 Overview */}
                <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
                  <span className="font-mono-meta text-xs text-[#f26522] font-bold">01 — OVERVIEW</span>
                  <h4 className="font-display text-base font-bold text-white uppercase">Project Purpose</h4>
                  <p className="text-xs sm:text-sm text-white/75 font-body leading-relaxed">
                    {caseStudy.overview}
                  </p>
                </div>

                {/* 02 The Challenge */}
                <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
                  <span className="font-mono-meta text-xs text-[#f26522] font-bold">02 — THE CHALLENGE</span>
                  <h4 className="font-display text-base font-bold text-white uppercase">Friction & Goals</h4>
                  <p className="text-xs sm:text-sm text-white/75 font-body leading-relaxed">
                    {caseStudy.challenge}
                  </p>
                </div>

                {/* 03 Concept */}
                <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
                  <span className="font-mono-meta text-xs text-[#f26522] font-bold">03 — CONCEPT</span>
                  <h4 className="font-display text-base font-bold text-white uppercase">Creative Idea</h4>
                  <p className="text-xs sm:text-sm text-white/75 font-body leading-relaxed">
                    {caseStudy.concept}
                  </p>
                </div>

                {/* 04 Design Direction */}
                <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
                  <span className="font-mono-meta text-xs text-[#f26522] font-bold">04 — DESIGN DIRECTION</span>
                  <h4 className="font-display text-base font-bold text-white uppercase">Visual Language</h4>
                  <p className="text-xs sm:text-sm text-white/75 font-body leading-relaxed">
                    {caseStudy.designDirection}
                  </p>
                </div>

                {/* 05 Process */}
                <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
                  <span className="font-mono-meta text-xs text-[#f26522] font-bold">05 — PROCESS</span>
                  <h4 className="font-display text-base font-bold text-white uppercase">Iterative Execution</h4>
                  <p className="text-xs sm:text-sm text-white/75 font-body leading-relaxed whitespace-pre-line">
                    {caseStudy.process}
                  </p>
                </div>

                {/* 06 Development */}
                <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
                  <span className="font-mono-meta text-xs text-[#f26522] font-bold">06 — DEVELOPMENT</span>
                  <h4 className="font-display text-base font-bold text-white uppercase">Code & Technology</h4>
                  <p className="text-xs sm:text-sm text-white/75 font-body leading-relaxed">
                    {caseStudy.development}
                  </p>
                </div>

                {/* 07 Final Result */}
                <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
                  <span className="font-mono-meta text-xs text-[#f26522] font-bold">07 — FINAL RESULT</span>
                  <h4 className="font-display text-base font-bold text-white uppercase">Impact & Delivery</h4>
                  <p className="text-xs sm:text-sm text-white/75 font-body leading-relaxed">
                    {caseStudy.result}
                  </p>
                </div>

                {/* 08 Reflection */}
                <div className="p-6 rounded-2xl bg-white/[0.02] border border-[#f26522]/40 space-y-2">
                  <span className="font-mono-meta text-xs text-[#f26522] font-bold">08 — REFLECTION</span>
                  <h4 className="font-display text-base font-bold text-white uppercase">Key Learnings</h4>
                  <p className="text-xs sm:text-sm text-white/75 font-body leading-relaxed">
                    {caseStudy.reflection}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Tools & Deliverables */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-white/10 pt-6">
            <div className="space-y-3">
              <span className="font-mono-meta text-[10px] text-white/40 uppercase tracking-widest block">
                DELIVERABLES EXECUTED
              </span>
              <div className="space-y-1.5 text-xs font-mono-meta text-white/80">
                {project.deliverables.map((del, dIdx) => (
                  <div key={dIdx} className="flex items-center space-x-2">
                    <Check className="w-3.5 h-3.5 text-[#f26522]" />
                    <span>{del}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <span className="font-mono-meta text-[10px] text-white/40 uppercase tracking-widest block">
                TOOLCHAIN & STACK
              </span>
              <div className="flex flex-wrap gap-1.5">
                {project.tools.map((t, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono-meta text-white/80"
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
              onClick={handleNextClick}
              data-cursor-text="NEXT"
              className="group flex items-center space-x-3 text-left hover:text-[#f26522] transition-colors"
            >
              <div className="w-10 h-10 rounded-full border border-white/20 group-hover:border-[#f26522] flex items-center justify-center transition-colors">
                <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
              </div>
              <div>
                <span className="text-[10px] font-mono-meta text-white/40 uppercase tracking-widest block">
                  EXPLORE NEXT PROJECT
                </span>
                <span className="font-display text-base sm:text-lg font-bold text-white uppercase group-hover:text-[#f26522]">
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
              className="px-6 py-2.5 rounded-full bg-[#f26522] text-[#08080a] font-display text-xs uppercase tracking-widest font-bold hover:bg-white transition-colors"
            >
              Start a Project Like This
            </MagneticButton>
          </div>
        </div>
      </div>
    </div>
  );
}
