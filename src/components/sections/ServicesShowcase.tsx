'use client';

import React, { useState } from 'react';
import { SERVICES } from '@/data/content';
import { ArrowRight, Check, Send } from 'lucide-react';
import MagneticButton from '../common/MagneticButton';
import RevealText from '../common/RevealText';

interface ServicesShowcaseProps {
  onOpenInquiry: (serviceTitle?: string) => void;
}

export default function ServicesShowcase({ onOpenInquiry }: ServicesShowcaseProps) {
  const [activeService, setActiveService] = useState<number>(0);

  return (
    <section
      id="services"
      className="relative w-full py-24 sm:py-32 lg:py-36 px-5 sm:px-8 lg:px-16 bg-paper border-t border-line select-none"
      aria-label="Services &amp; Scope"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-8 border-b border-line gap-4">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <span className="font-mono-meta text-xs text-orange-text font-semibold tracking-widest">
                04 // SERVICES
              </span>
              <span className="text-ink-3 text-xs">/</span>
              <span className="font-mono-meta text-xs tracking-widest uppercase text-ink-3">
                WHAT I CAN DO FOR YOU
              </span>
            </div>
            <RevealText
              as="h2"
              className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-ink"
            >
              Services
            </RevealText>
          </div>

          <p className="text-xs font-mono-meta text-ink-2 uppercase tracking-wider">
            Tap a service to see what&apos;s included.
          </p>
        </div>

        {/* Services Accordion List */}
        <div className="space-y-4">
          {SERVICES.map((service, idx) => {
            const isActive = activeService === idx;

            return (
              <div
                key={service.id}
                className={`rounded-2xl border p-6 sm:p-8 lg:p-9 transition-all duration-250 relative overflow-hidden ${
                  isActive
                    ? 'border-ink bg-card'
                    : 'border-line bg-paper-2 hover:border-ink'
                }`}
              >
                {isActive && (
                  <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-orange" aria-hidden="true" />
                )}

                {/* Interactive Accordion Trigger Button */}
                <button
                  type="button"
                  id={`service-header-${service.id}`}
                  aria-expanded={isActive}
                  aria-controls={`service-panel-${service.id}`}
                  onClick={() => setActiveService(isActive ? -1 : idx)}
                  data-cursor-text="SERVICE"
                  className="w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text rounded-xl flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="flex items-baseline space-x-5 sm:space-x-6">
                    <span
                      className={`font-mono-meta text-base sm:text-xl font-bold transition-colors ${
                        isActive ? 'text-orange-text' : 'text-ink-4'
                      }`}
                    >
                      {service.number}
                    </span>

                    <div className="space-y-1">
                      <span className="text-[11px] sm:text-[10px] font-mono-meta tracking-widest uppercase text-orange-text block font-semibold">
                        {service.category}
                      </span>
                      <h3 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold uppercase tracking-tight text-ink">
                        {service.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-ink-2 font-body">
                        {service.tagline}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div
                      className={`w-9 h-9 rounded-full border flex items-center justify-center transition-transform duration-250 ${
                        isActive
                          ? 'border-orange bg-orange text-on-orange rotate-90'
                          : 'border-line text-ink'
                      }`}
                      aria-hidden="true"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </button>

                {/* Expanded Details Panel */}
                {isActive && (
                  <div
                    id={`service-panel-${service.id}`}
                    role="region"
                    aria-labelledby={`service-header-${service.id}`}
                    className="mt-8 pt-8 border-t border-line grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in"
                  >
                    <div className="lg:col-span-6 space-y-5">
                      <p className="text-ink-2 text-xs sm:text-sm font-body leading-relaxed">
                        {service.description}
                      </p>

                      <div className="p-4 rounded-xl bg-paper-2 border border-line space-y-1">
                        <span className="text-[11px] sm:text-[10px] font-mono-meta text-orange-text uppercase tracking-widest block font-semibold">
                          TYPICAL WORKFLOW
                        </span>
                        <p className="text-xs font-mono-meta text-ink">
                          {service.processSnippet}
                        </p>
                      </div>

                      <div className="pt-2">
                        <MagneticButton
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenInquiry(service.title);
                          }}
                          cursorText="INQUIRE"
                          className="px-6 py-3 rounded-full bg-orange hover:bg-ink text-on-orange hover:text-paper font-display text-xs uppercase tracking-wider font-bold transition-colors flex items-center space-x-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text cursor-pointer"
                        >
                          <span>Request This Service</span>
                          <Send className="w-3.5 h-3.5" />
                        </MagneticButton>
                      </div>
                    </div>

                    <div className="lg:col-span-6 space-y-3 bg-paper-2 p-6 rounded-2xl border border-line">
                      <span className="font-mono-meta text-[11px] sm:text-[10px] text-orange-text tracking-widest uppercase block mb-1 font-semibold">
                        WHAT YOU GET
                      </span>
                      <div className="grid grid-cols-1 gap-2.5 text-xs font-mono-meta text-ink">
                        {service.deliverables.map((del, dIdx) => (
                          <div key={dIdx} className="flex items-center space-x-2.5">
                            <Check className="w-4 h-4 text-orange-text flex-shrink-0" />
                            <span>{del}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
