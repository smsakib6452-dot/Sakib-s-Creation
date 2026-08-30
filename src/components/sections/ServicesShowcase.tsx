'use client';

import React, { useState } from 'react';
import { SERVICES } from '@/data/content';
import { ArrowRight, Check, Sparkles, Clock, Layers, Send } from 'lucide-react';
import MagneticButton from '../common/MagneticButton';
import RevealText from '../common/RevealText';

interface ServicesShowcaseProps {
  onOpenInquiry: () => void;
}

export default function ServicesShowcase({ onOpenInquiry }: ServicesShowcaseProps) {
  const [activeService, setActiveService] = useState<number>(0);

  return (
    <section
      id="services"
      className="relative w-full py-24 sm:py-32 lg:py-40 px-5 sm:px-8 lg:px-16 bg-[#0d0d12] border-t border-white/5 select-none"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-8 mb-16 border-b border-white/10 gap-4">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <span className="font-mono-meta text-xs text-[#f26522] font-semibold tracking-widest">
                04 // SERVICES & EXPERTISE
              </span>
              <span className="text-white/20 text-xs">/</span>
              <span className="font-mono-meta text-xs tracking-widest uppercase text-white/50">
                WHAT I CAN CREATE FOR YOU
              </span>
            </div>
            <RevealText
              as="h2"
              className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white"
            >
              Creative Services
            </RevealText>
          </div>

          <p className="text-xs font-mono-meta text-white/50 uppercase tracking-widest">
            CLICK TO INSPECT SCOPE & DELIVERABLES
          </p>
        </div>

        {/* Services Accordion List */}
        <div className="space-y-4">
          {SERVICES.map((service, idx) => {
            const isActive = activeService === idx;

            return (
              <div
                key={service.id}
                onClick={() => setActiveService(idx)}
                data-cursor-text="SERVICE"
                className={`rounded-2xl border p-6 sm:p-8 lg:p-10 transition-all duration-300 cursor-pointer relative overflow-hidden ${
                  isActive
                    ? 'border-[#f26522] bg-[#13131a] shadow-2xl shadow-[#f26522]/10'
                    : 'border-white/10 bg-white/[0.02] hover:border-white/30 hover:bg-white/[0.04]'
                }`}
              >
                {isActive && (
                  <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-[#f26522]" />
                )}

                {/* Header Row */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex items-baseline space-x-6">
                    <span
                      className={`font-mono-meta text-base sm:text-xl font-bold transition-colors ${
                        isActive ? 'text-[#f26522]' : 'text-white/30'
                      }`}
                    >
                      0{idx + 1}
                    </span>

                    <div>
                      <span className="text-[10px] font-mono-meta tracking-widest uppercase text-[#f26522] block mb-1 font-semibold">
                        {service.category}
                      </span>
                      <h3 className="font-display text-xl sm:text-3xl font-bold uppercase tracking-tight text-white">
                        {service.title}
                      </h3>
                      <p className="text-xs text-white/50 font-body mt-0.5">
                        {service.tagline}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div
                      className={`w-9 h-9 rounded-full border flex items-center justify-center transition-transform duration-300 ${
                        isActive
                          ? 'border-[#f26522] bg-[#f26522] text-white rotate-90 shadow-md shadow-[#f26522]/30'
                          : 'border-white/20 text-white'
                      }`}
                    >
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                {/* Expanded Details */}
                {isActive && (
                  <div className="mt-8 pt-8 border-t border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in">
                    <div className="lg:col-span-6 space-y-4">
                      <p className="text-white/80 text-xs sm:text-sm font-body leading-relaxed">
                        {service.description}
                      </p>

                      <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-1.5">
                        <span className="text-[10px] font-mono-meta text-[#f26522] uppercase tracking-widest block font-semibold">
                          WORKFLOW BLUEPRINT
                        </span>
                        <p className="text-xs font-mono-meta text-white/70">
                          {service.processSnippet}
                        </p>
                      </div>

                      <div className="pt-2">
                        <MagneticButton
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenInquiry();
                          }}
                          cursorText="INQUIRE"
                          className="px-6 py-2.5 rounded-full bg-[#f26522] text-white font-display text-xs uppercase tracking-widest font-bold hover:bg-white hover:text-[#08080a] transition-colors flex items-center space-x-2 shadow-lg shadow-[#f26522]/20"
                        >
                          <span>Request This Service</span>
                          <Send className="w-3 h-3" />
                        </MagneticButton>
                      </div>
                    </div>

                    <div className="lg:col-span-6 space-y-3 bg-white/[0.02] p-6 rounded-2xl border border-white/5">
                      <span className="font-mono-meta text-[10px] text-[#f26522] tracking-widest uppercase block mb-1 font-semibold">
                        KEY DELIVERABLES INCLUDED
                      </span>
                      <div className="grid grid-cols-1 gap-2.5 text-xs font-mono-meta text-white/80">
                        {service.deliverables.map((del, dIdx) => (
                          <div key={dIdx} className="flex items-center space-x-2.5">
                            <Check className="w-4 h-4 text-[#f26522] flex-shrink-0" />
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
