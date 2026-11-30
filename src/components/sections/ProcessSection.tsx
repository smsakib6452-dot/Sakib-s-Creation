'use client';

import React, { useState } from 'react';
import { PROCESS_STEPS } from '@/data/content';
import { Check, ArrowRight } from 'lucide-react';
import RevealText from '../common/RevealText';

export default function ProcessSection() {
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <section
      id="process"
      className="relative w-full py-24 sm:py-32 lg:py-36 px-5 sm:px-8 lg:px-16 bg-[#08080a] border-t border-white/5 select-none"
      aria-label="Creative Process"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 border-b border-white/10 gap-6">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <span className="font-mono-meta text-xs text-[#f26522] font-semibold tracking-widest">
                05 // WORKFLOW
              </span>
              <span className="text-white/20 text-xs">/</span>
              <span className="font-mono-meta text-xs tracking-widest uppercase text-white/50">
                HOW WE WORK TOGETHER
              </span>
            </div>
            <RevealText
              as="h2"
              className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white"
            >
              How it works
            </RevealText>
          </div>

          <p className="text-xs font-mono-meta text-white/60 uppercase tracking-wider">
            Four simple steps from first message to final files.
          </p>
        </div>

        {/* Process Step Selector Tabs */}
        <div
          role="tablist"
          aria-label="Creative Process Phases"
          className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3"
        >
          {PROCESS_STEPS.map((step, idx) => {
            const isActive = activeStep === idx;
            return (
              <button
                key={step.number}
                type="button"
                role="tab"
                id={`process-tab-${step.number}`}
                aria-selected={isActive}
                aria-controls={`process-panel-${step.number}`}
                onClick={() => setActiveStep(idx)}
                data-cursor-text="STEP"
                className={`p-3 sm:p-4 rounded-2xl border text-left transition-all duration-200 cursor-pointer relative overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f26522] ${
                  isActive
                    ? 'bg-[#13131a] border-[#f26522] shadow-lg shadow-[#f26522]/15 -translate-y-0.5'
                    : 'bg-white/[0.02] border-white/10 hover:border-white/20 hover:bg-white/[0.04]'
                }`}
              >
                {isActive && (
                  <div className="absolute top-0 right-0 w-2 h-2 bg-[#f26522]" aria-hidden="true" />
                )}

                <span
                  className={`font-mono-meta text-xs font-bold block mb-1 ${
                    isActive ? 'text-[#f26522]' : 'text-white/30'
                  }`}
                >
                  {step.number}
                </span>
                <span
                  className={`font-display text-xs sm:text-sm font-bold uppercase tracking-wider block ${
                    isActive ? 'text-white' : 'text-white/60'
                  }`}
                >
                  {step.phaseName}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Step Deep-Dive Panel */}
        {PROCESS_STEPS[activeStep] && (
          <div
            role="tabpanel"
            id={`process-panel-${PROCESS_STEPS[activeStep].number}`}
            aria-labelledby={`process-tab-${PROCESS_STEPS[activeStep].number}`}
            className="p-5 sm:p-10 lg:p-14 rounded-3xl bg-[#13131a] border border-[#f26522]/30 shadow-2xl shadow-black/80 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-3 h-3 bg-[#f26522]" aria-hidden="true" />

            {/* Left Column: Narrative & Summary */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center space-x-2">
                <span className="px-3 py-1 rounded-full bg-[#f26522]/15 border border-[#f26522]/30 text-[#f26522] text-[11px] sm:text-[10px] font-mono-meta uppercase tracking-wider font-bold">
                  PHASE {PROCESS_STEPS[activeStep].number} &bull; {PROCESS_STEPS[activeStep].phaseName}
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-tight text-white">
                {PROCESS_STEPS[activeStep].title}
              </h3>

              <p className="text-xs sm:text-sm text-[#f26522] font-mono-meta uppercase tracking-wider font-semibold">
                {PROCESS_STEPS[activeStep].shortSummary}
              </p>

              <p className="text-sm font-body text-white/80 leading-relaxed">
                {PROCESS_STEPS[activeStep].description}
              </p>

              {/* Core activities */}
              <div className="space-y-2.5 pt-2">
                <span className="text-[11px] sm:text-[10px] font-mono-meta text-[#f26522] uppercase tracking-widest block font-semibold">
                  WHAT HAPPENS
                </span>
                <div className="grid grid-cols-1 gap-2 text-xs font-mono-meta text-white/85">
                  {PROCESS_STEPS[activeStep].activities.map((act, aIdx) => (
                    <div key={aIdx} className="flex items-center space-x-2">
                      <Check className="w-3.5 h-3.5 text-[#f26522] flex-shrink-0" />
                      <span>{act}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Deliverable & Tooling */}
            <div className="lg:col-span-5 space-y-5 bg-white/[0.02] p-6 sm:p-8 rounded-2xl border border-white/8">
              <div className="space-y-1.5">
                <span className="text-[11px] sm:text-[10px] font-mono-meta text-white/50 uppercase tracking-widest block font-medium">
                  RESULT
                </span>
                <div className="font-display text-base sm:text-lg font-bold text-[#f26522] uppercase">
                  {PROCESS_STEPS[activeStep].keyOutcome}
                </div>
              </div>

              {PROCESS_STEPS[activeStep].tools.length > 0 && (
                <div className="space-y-2 pt-3 border-t border-white/10">
                  <span className="text-[10px] font-mono-meta text-white/50 uppercase tracking-widest block font-medium">
                    TOOLS USED
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {PROCESS_STEPS[activeStep].tools.map((t, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono-meta text-white/85"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-2 flex justify-between items-center text-xs font-mono-meta text-white/50">
                <span>PHASE {activeStep + 1} OF {PROCESS_STEPS.length}</span>
                <button
                  type="button"
                  onClick={() => setActiveStep((prev) => (prev + 1) % PROCESS_STEPS.length)}
                  className="text-[#f26522] hover:underline flex items-center space-x-1 font-semibold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f26522] rounded px-1"
                >
                  <span>Next Phase</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
