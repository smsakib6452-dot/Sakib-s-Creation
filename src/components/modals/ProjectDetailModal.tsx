'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { X, Check, ArrowUpRight } from 'lucide-react';
import { Project } from '@/types';
import { FEATURED_PROJECTS } from '@/data/content';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
  onOpenInquiry: () => void;
  onSelectNextProject?: (project: Project) => void;
}

const TRANSITION_MS = 250;

export default function ProjectDetailModal({
  project,
  onClose,
  onOpenInquiry,
  onSelectNextProject,
}: ProjectDetailModalProps) {
  const [displayedProject, setDisplayedProject] = useState<Project | null>(project);
  const [isVisible, setIsVisible] = useState(false);

  if (project && project.id !== displayedProject?.id) {
    setDisplayedProject(project);
  }

  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isClosingRef = useRef(false);
  const scrollLockRef = useRef<{
    locked: boolean;
    htmlOverflow: string;
    htmlPaddingRight: string;
  } | null>(null);

  const unlockScroll = useCallback(() => {
    const saved = scrollLockRef.current;
    if (!saved || !saved.locked) return;
    document.documentElement.style.overflow = saved.htmlOverflow;
    document.documentElement.style.paddingRight = saved.htmlPaddingRight;
    scrollLockRef.current = null;
  }, []);

  const lockScroll = useCallback(() => {
    if (scrollLockRef.current?.locked) return;
    const html = document.documentElement;
    const scrollbarWidth = Math.max(0, window.innerWidth - html.clientWidth);

    const savedHtmlOverflow = html.style.overflow;
    const savedHtmlPaddingRight = html.style.paddingRight;

    scrollLockRef.current = {
      locked: true,
      htmlOverflow: savedHtmlOverflow,
      htmlPaddingRight: savedHtmlPaddingRight,
    };

    if (scrollbarWidth > 0) {
      const currentHtmlPad = parseFloat(getComputedStyle(html).paddingRight) || 0;
      html.style.paddingRight = `${currentHtmlPad + scrollbarWidth}px`;
    }
    html.style.overflow = 'hidden';
  }, []);

  const finishClose = useCallback(
    (afterClose?: () => void) => {
      setDisplayedProject(null);
      setIsVisible(false);
      isClosingRef.current = false;
      unlockScroll();

      const trigger = previousFocusRef.current;
      previousFocusRef.current = null;

      onClose();

      if (afterClose) {
        afterClose();
      } else if (trigger && typeof trigger.focus === 'function') {
        requestAnimationFrame(() => {
          trigger.focus();
        });
      }
    },
    [onClose, unlockScroll]
  );

  const requestClose = useCallback(
    (afterClose?: () => void) => {
      if (isClosingRef.current || !displayedProject) return;
      isClosingRef.current = true;

      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (prefersReducedMotion) {
        finishClose(afterClose);
        return;
      }

      setIsVisible(false);
      closeTimerRef.current = setTimeout(() => {
        closeTimerRef.current = null;
        finishClose(afterClose);
      }, TRANSITION_MS);
    },
    [displayedProject, finishClose]
  );

  // Open / switch project lifecycle
  useEffect(() => {
    if (project) {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
      isClosingRef.current = false;

      if (!scrollLockRef.current?.locked) {
        previousFocusRef.current = document.activeElement as HTMLElement | null;
        lockScroll();
      }

      const raf1 = requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsVisible(true);
        });
      });
      return () => cancelAnimationFrame(raf1);
    }

    if (displayedProject && !isClosingRef.current) {
      const raf = requestAnimationFrame(() => {
        finishClose();
      });
      return () => cancelAnimationFrame(raf);
    }
  }, [project, displayedProject, lockScroll, finishClose]);

  // Reset scroll and move focus to close button whenever displayedProject changes
  useEffect(() => {
    if (!displayedProject) return;

    if (panelRef.current) {
      panelRef.current.scrollTop = 0;
    }

    const focusTimer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    return () => clearTimeout(focusTimer);
  }, [displayedProject?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  // Keyboard Escape + Focus Trap while drawer is mounted
  useEffect(() => {
    if (!displayedProject) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        requestClose();
        return;
      }

      if (e.key === 'Tab' && panelRef.current) {
        const focusableElements = panelRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement || !panelRef.current.contains(document.activeElement)) {
            e.preventDefault();
            lastElement.focus();
          }
        } else if (document.activeElement === lastElement || !panelRef.current.contains(document.activeElement)) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [displayedProject, requestClose]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      unlockScroll();
    };
  }, [unlockScroll]);

  if (!displayedProject) return null;

  const currentIndex = FEATURED_PROJECTS.findIndex((p) => p.id === displayedProject.id);
  const nextProject =
    currentIndex >= 0 && currentIndex < FEATURED_PROJECTS.length - 1
      ? FEATURED_PROJECTS[currentIndex + 1]
      : FEATURED_PROJECTS[0];

  const metaLine = [
    displayedProject.projectType,
    displayedProject.category,
    displayedProject.year,
  ]
    .filter(Boolean)
    .join(' · ');

  const hasLiveUrl =
    Boolean(displayedProject.liveDemoUrl) && displayedProject.liveDemoUrl !== '#';

  const handleNextClick = () => {
    if (onSelectNextProject) {
      onSelectNextProject(nextProject);
    }
  };

  return (
    <div
      className={`fixed inset-0 z-[100000] flex items-end md:items-stretch md:justify-end bg-ink/40 transition-opacity duration-[250ms] ease-out motion-reduce:transition-none motion-reduce:opacity-100 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
      onClick={() => requestClose()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-drawer-title"
    >
      <div
        ref={panelRef}
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full md:w-[560px] max-w-full max-h-[90vh] [@supports(height:90dvh)]:max-h-[90dvh] md:max-h-none md:h-full bg-paper border-t md:border-t-0 md:border-l border-line rounded-t-[16px] md:rounded-none flex flex-col overflow-y-auto transition-[translate,transform] duration-[250ms] ease-out motion-reduce:transition-none motion-reduce:translate-x-0 motion-reduce:translate-y-0 ${
          isVisible
            ? 'translate-y-0 md:translate-x-0'
            : 'translate-y-full md:translate-y-0 md:translate-x-full'
        }`}
      >
        {/* Decorative Grab Bar (Mobile Only) */}
        <div className="md:hidden flex justify-center pt-3 pb-1 shrink-0" aria-hidden="true">
          <div className="w-10 h-1 rounded-full bg-line" />
        </div>

        {/* Sticky Header Row */}
        <div className="sticky top-0 z-10 bg-paper border-b border-line px-5 sm:px-7 py-3.5 flex items-center justify-between gap-4 shrink-0">
          <p className="font-body text-xs text-ink-3 truncate">{metaLine}</p>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => requestClose()}
            aria-label="Close project details"
            className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full border border-line hover:border-ink flex items-center justify-center text-ink-2 hover:text-ink transition-colors bg-card cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="px-5 sm:px-7 py-6 space-y-6 flex-1">
          {/* Screenshot */}
          <Image
            src={displayedProject.image}
            alt={`Homepage of ${displayedProject.title}`}
            width={1280}
            height={800}
            sizes="(min-width: 768px) 520px, 100vw"
            className="w-full aspect-[16/10] object-cover object-top rounded-[8px] border border-line bg-paper-2"
          />

          {/* Title & Tagline */}
          <div className="space-y-2">
            <h2
              id="project-drawer-title"
              className="font-display font-normal text-[30px] md:text-[36px] leading-[1.08] tracking-[-0.01em] text-ink"
            >
              {displayedProject.title}
            </h2>
            <p className="font-body text-base text-ink-2 leading-relaxed">
              {displayedProject.tagline}
            </p>
          </div>

          {/* Description */}
          <p className="font-body text-sm sm:text-base text-ink-2 leading-relaxed">
            {displayedProject.description}
          </p>

          {/* My role */}
          <div className="space-y-1.5 pt-2 border-t border-line">
            <h3 className="font-body text-sm font-semibold text-ink">My role</h3>
            <p className="font-body text-sm text-ink-2">{displayedProject.role}</p>
          </div>

          {/* What it includes */}
          {displayedProject.deliverables.length > 0 && (
            <div className="space-y-2.5 pt-2 border-t border-line">
              <h3 className="font-body text-sm font-semibold text-ink">What it includes</h3>
              <ul className="space-y-2">
                {displayedProject.deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm font-body text-ink-2">
                    <Check
                      className="w-4 h-4 text-orange-text shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Built with */}
          {displayedProject.tools.length > 0 && (
            <div className="space-y-1.5 pt-2 border-t border-line">
              <h3 className="font-body text-sm font-semibold text-ink">Built with</h3>
              <p className="font-body text-sm text-ink-2">
                {displayedProject.tools.join(' · ')}
              </p>
            </div>
          )}

          {/* Action Row */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            {hasLiveUrl && (
              <a
                href={displayedProject.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-5 py-2.5 rounded-full bg-ink hover:bg-orange text-paper hover:text-on-orange font-body text-sm font-semibold transition-colors inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text"
              >
                <span>Visit live site</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            )}

            <button
              type="button"
              onClick={() => requestClose(onOpenInquiry)}
              className="min-h-[44px] inline-flex items-center font-body text-sm font-medium text-ink-2 hover:text-orange-text underline underline-offset-4 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text rounded-md px-1"
            >
              Start a project like this
            </button>
          </div>

          {/* Footer: Next Project */}
          <div className="pt-5 border-t border-line">
            <button
              type="button"
              onClick={handleNextClick}
              className="min-h-[44px] inline-flex items-center font-body text-sm font-medium text-ink hover:text-orange-text transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text rounded-md"
            >
              Next project: {nextProject.title} &rarr;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
