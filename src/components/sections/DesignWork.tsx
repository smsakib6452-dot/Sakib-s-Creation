'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import Container from '../common/Container';
import { DESIGN_WORK } from '@/data/content';
import { DesignWorkItem } from '@/types';

interface LightboxState {
  itemIndex: number;
  imageIndex: number;
}

export default function DesignWork() {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);

  const infinityItems = DESIGN_WORK.filter((item) => item.group === 'infinity');
  const logoItems = DESIGN_WORK.filter((item) => item.group === 'logos');

  const openLightbox = (item: DesignWorkItem, triggerEl: HTMLElement | null) => {
    const itemIndex = DESIGN_WORK.findIndex((entry) => entry.id === item.id);
    if (itemIndex === -1) return;
    previousFocusRef.current = triggerEl;
    setLightbox({ itemIndex, imageIndex: 0 });
  };

  const closeLightbox = () => {
    setLightbox(null);
  };

  const goNext = () => {
    setLightbox((prev) => {
      if (!prev) return null;
      const currentItem = DESIGN_WORK[prev.itemIndex];
      if (prev.imageIndex + 1 < currentItem.images.length) {
        return { itemIndex: prev.itemIndex, imageIndex: prev.imageIndex + 1 };
      }
      const nextItemIndex = (prev.itemIndex + 1) % DESIGN_WORK.length;
      return { itemIndex: nextItemIndex, imageIndex: 0 };
    });
  };

  const goPrev = () => {
    setLightbox((prev) => {
      if (!prev) return null;
      if (prev.imageIndex > 0) {
        return { itemIndex: prev.itemIndex, imageIndex: prev.imageIndex - 1 };
      }
      const prevItemIndex = (prev.itemIndex - 1 + DESIGN_WORK.length) % DESIGN_WORK.length;
      const prevItem = DESIGN_WORK[prevItemIndex];
      return { itemIndex: prevItemIndex, imageIndex: prevItem.images.length - 1 };
    });
  };

  const isOpen = lightbox !== null;

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      const html = document.documentElement;
      const prevOverflow = html.style.overflow;
      html.style.setProperty('overflow', 'hidden');

      const focusTimer = window.setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 20);

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          setLightbox(null);
          return;
        }

        if (e.key === 'ArrowRight') {
          e.preventDefault();
          goNext();
          return;
        }

        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          goPrev();
          return;
        }

        if (e.key === 'Tab' && dialogRef.current) {
          const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
          );
          if (focusable.length === 0) return;
          const first = focusable[0];
          const last = focusable[focusable.length - 1];

          if (e.shiftKey) {
            if (document.activeElement === first || !dialogRef.current.contains(document.activeElement)) {
              e.preventDefault();
              last.focus();
            }
          } else if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      };

      window.addEventListener('keydown', handleKeyDown);
      return () => {
        window.clearTimeout(focusTimer);
        window.removeEventListener('keydown', handleKeyDown);
        if (prevOverflow) {
          html.style.setProperty('overflow', prevOverflow);
        } else {
          html.style.removeProperty('overflow');
        }
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      const trigger = previousFocusRef.current;
      previousFocusRef.current = null;
      if (trigger && typeof trigger.focus === 'function') {
        requestAnimationFrame(() => trigger.focus());
      }
    }
  }, [isOpen]);

  const activeItem = lightbox ? DESIGN_WORK[lightbox.itemIndex] : null;
  const activeImage = activeItem && lightbox ? activeItem.images[lightbox.imageIndex] : null;

  return (
    <section
      id="design"
      className="relative w-full scroll-mt-24 py-[72px] md:py-32 bg-paper border-t border-line"
      aria-label="Design work"
    >
      <Container className="space-y-12 md:space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-6 sm:pb-8 border-b border-line gap-4">
          <h2 className="font-display font-extrabold text-[36px] md:text-[64px] leading-none tracking-[-0.03em] text-ink">
            Design <span className="text-orange-text whitespace-nowrap">work</span>
          </h2>

          <p className="font-body text-sm sm:text-base text-ink-2">
            Posters, print and logos for organisations and businesses in Chattogram.
          </p>
        </div>

        {/* Group 1: Infinity Bangladesh */}
        <div className="space-y-6">
          <div className="space-y-1.5">
            <h3 className="font-display font-bold text-[20px] leading-snug text-ink">
              Infinity Bangladesh
            </h3>
            <p className="font-body text-base text-ink-2 max-w-[680px]">
              A youth-led volunteer organisation in Chattogram. I&apos;ve been part of it since 2015, designed for it since 2019, and now serve as its president.
            </p>
          </div>

          <div className="columns-2 lg:columns-3 gap-4">
            {infinityItems.map((item) => {
              const primaryImage = item.images[0];
              return (
                <div key={item.id} className="break-inside-avoid mb-4">
                  <button
                    type="button"
                    onClick={(e) => openLightbox(item, e.currentTarget)}
                    className="w-full text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text rounded-[8px]"
                  >
                    <div className="rounded-[8px] overflow-hidden border border-line group-hover:border-ink group-focus-visible:border-ink transition-colors bg-card">
                      <Image
                        src={primaryImage.gridSrc}
                        alt={primaryImage.alt}
                        width={primaryImage.width}
                        height={primaryImage.height}
                        sizes="(min-width: 1024px) 380px, 50vw"
                        loading="lazy"
                        className="w-full h-auto block"
                      />
                    </div>
                    <p className="font-body font-semibold text-base text-ink mt-2.5 leading-snug">
                      {item.title}
                    </p>
                    <p className="font-body text-sm text-ink-3 mt-0.5">
                      {item.type}
                    </p>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Group 2: Logos */}
        <div className="space-y-6">
          <div className="space-y-1.5">
            <h3 className="font-display font-bold text-[20px] leading-snug text-ink">
              Logos
            </h3>
            <p className="font-body text-base text-ink-2 max-w-[680px]">
              Brand marks for local businesses and my own studio.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {logoItems.map((item) => {
              const primaryImage = item.images[0];
              const isSvg = primaryImage.gridSrc.endsWith('.svg');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={(e) => openLightbox(item, e.currentTarget)}
                  className="w-full text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text rounded-[8px]"
                >
                  <div
                    className={`w-full aspect-[4/3] rounded-[8px] overflow-hidden border border-line group-hover:border-ink group-focus-visible:border-ink transition-colors ${
                      isSvg ? 'bg-white p-6 sm:p-10 flex items-center justify-center' : 'bg-card'
                    }`}
                  >
                    <Image
                      src={primaryImage.gridSrc}
                      alt={primaryImage.alt}
                      width={primaryImage.width}
                      height={primaryImage.height}
                      sizes="(min-width: 640px) 560px, 100vw"
                      loading="lazy"
                      className={
                        isSvg
                          ? 'max-w-full max-h-full w-auto h-auto object-contain'
                          : 'w-full h-full object-cover block'
                      }
                    />
                  </div>
                  <p className="font-body font-semibold text-base text-ink mt-2.5 leading-snug">
                    {item.title}
                  </p>
                  <p className="font-body text-sm text-ink-3 mt-0.5">
                    {item.client} &middot; {item.type}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </Container>

      {/* Lightbox Dialog */}
      {activeItem && activeImage && lightbox && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              closeLightbox();
            }
          }}
          className="fixed inset-0 z-[9999] bg-ink/90 flex flex-col items-center justify-center p-4 sm:p-8"
        >
          {/* Close Button */}
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeLightbox}
            aria-label="Close lightbox"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-paper text-ink hover:bg-orange hover:text-on-orange transition-colors flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-on-dark"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>

          {/* Main Stage + Prev/Next */}
          <div className="relative w-full max-w-5xl flex items-center justify-center gap-2 sm:gap-4">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous image"
              className="shrink-0 w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-paper/15 hover:bg-paper text-paper hover:text-ink transition-colors flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-on-dark"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="flex-1 flex items-center justify-center min-w-0">
              {activeItem.isLogoCard ? (
                <div className="bg-white rounded-[8px] border border-line p-6 sm:p-10 flex items-center justify-center max-h-[72vh] max-w-full">
                  <Image
                    src={activeImage.fullSrc}
                    alt={activeImage.alt}
                    width={activeImage.width}
                    height={activeImage.height}
                    sizes="90vw"
                    className="max-h-[60vh] max-w-full w-auto h-auto object-contain"
                  />
                </div>
              ) : (
                <Image
                  src={activeImage.fullSrc}
                  alt={activeImage.alt}
                  width={activeImage.width}
                  height={activeImage.height}
                  sizes="90vw"
                  className="max-h-[75vh] max-w-full w-auto h-auto object-contain rounded-[8px]"
                />
              )}
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next image"
              className="shrink-0 w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-paper/15 hover:bg-paper text-paper hover:text-ink transition-colors flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-on-dark"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Caption */}
          <div className="mt-4 text-center space-y-1 max-w-xl px-4">
            <p className="font-body font-semibold text-base sm:text-lg text-paper">
              {activeItem.title}
            </p>
            <p className="font-body text-sm text-paper/75">
              {activeItem.client} &middot; {activeItem.type}
              {activeItem.images.length > 1 &&
                ` · Image ${lightbox.imageIndex + 1} of ${activeItem.images.length}`}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
