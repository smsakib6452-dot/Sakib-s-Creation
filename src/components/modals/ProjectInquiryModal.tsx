'use client';

import React, { useState, useEffect, useRef } from 'react';
import { X, Check, Sparkles, Send, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import MagneticButton from '../common/MagneticButton';
import { SITE_SETTINGS } from '@/data/content';
import gsap from 'gsap';

interface ProjectInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ProjectInquiryModal({ isOpen, onClose }: ProjectInquiryModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const [selectedServices, setSelectedServices] = useState<string[]>([
    'AI-Driven Website Building',
  ]);
  const [selectedBudget, setSelectedBudget] = useState<string>('$800 – $2,000');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectBrief, setProjectBrief] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const servicesList = [
    'Graphic Design & Branding',
    'AI-Driven Website Building',
    'Website Design & UI',
    'App Concepts & Prototyping',
    'UI/UX Design Systems',
    'Creative Digital Experiences & Motion',
  ];

  const budgetTiers = [
    '$300 – $800',
    '$800 – $2,000',
    '$2,000 – $5,000+',
    'Flexible / Open Discussion',
  ];

  const toggleService = (service: string) => {
    if (selectedServices.includes(service)) {
      setSelectedServices(selectedServices.filter((s) => s !== service));
    } else {
      setSelectedServices([...selectedServices, service]);
    }
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      gsap.to(modalRef.current, { opacity: 1, duration: 0.3 });
      gsap.fromTo(
        panelRef.current,
        { x: '100%' },
        { x: '0%', duration: 0.5, ease: 'power4.out' }
      );
    } else {
      document.body.style.overflow = '';
      if (panelRef.current && modalRef.current) {
        gsap.to(panelRef.current, {
          x: '100%',
          duration: 0.35,
          ease: 'power3.in',
          onComplete: () => {
            setIsSuccess(false);
          },
        });
        gsap.to(modalRef.current, { opacity: 0, duration: 0.35 });
      }
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);

      // Gold celebratory particles
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#f26522', '#64d2ff', '#ffffff', '#a78bfa'],
      });
    }, 900);
  };

  if (!isOpen) return null;

  return (
    <div
      ref={modalRef}
      className="fixed inset-0 z-[100000] bg-black/85 backdrop-blur-xl flex justify-end opacity-0 select-none"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl h-full bg-[#0d0d12] border-l border-white/15 p-6 sm:p-10 lg:p-12 overflow-y-auto flex flex-col justify-between shadow-2xl shadow-black"
      >
        {/* Top Bar */}
        <div>
          <div className="flex items-center justify-between pb-6 border-b border-white/10">
            <div className="flex items-center space-x-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#f26522] beacon-pulse" />
              <span className="font-mono-meta text-xs tracking-widest text-[#f26522] uppercase font-semibold">
                PROJECT INITIATION // {SITE_SETTINGS.brandName}
              </span>
            </div>

            <button
              onClick={onClose}
              data-cursor-text="CLOSE"
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:border-[#f26522] transition-colors bg-[#13131a]"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form Content */}
          <div className="py-8">
            {isSuccess ? (
              <div className="py-16 text-center space-y-6 animate-fade-in">
                <div className="w-16 h-16 rounded-full bg-[#f26522]/15 border border-[#f26522] flex items-center justify-center mx-auto text-[#f26522]">
                  <Check className="w-8 h-8" />
                </div>

                <div className="space-y-2">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white">
                    Inquiry Transmitted!
                  </h3>
                  <p className="text-sm font-body text-white/70 max-w-md mx-auto">
                    Thank you, {name}. Your creative inquiry has been received. I will review your requirements and reach out via email shortly.
                  </p>
                </div>

                <div className="pt-4">
                  <MagneticButton
                    onClick={onClose}
                    cursorText="CLOSE"
                    className="px-8 py-3 rounded-full bg-[#f26522] text-[#08080a] font-display text-xs uppercase tracking-widest font-bold hover:bg-white transition-colors"
                  >
                    Return to Portfolio
                  </MagneticButton>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="space-y-2">
                  <h2 className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-tight text-white">
                    Let&apos;s Build What&apos;s Next
                  </h2>
                  <p className="text-xs sm:text-sm font-body text-white/60">
                    Select your project scope and tell me about the vision you want to bring to life.
                  </p>
                </div>

                {/* Service Selection Chips */}
                <div className="space-y-3">
                  <span className="text-[10px] font-mono-meta tracking-widest uppercase text-white/40 block">
                    01 // REQUIRED SERVICES
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {servicesList.map((service) => {
                      const isSelected = selectedServices.includes(service);
                      return (
                        <button
                          key={service}
                          type="button"
                          onClick={() => toggleService(service)}
                          data-cursor-text="SELECT"
                          className={`px-3.5 py-2 rounded-xl text-xs font-mono-meta tracking-wider transition-all duration-300 flex items-center space-x-1.5 ${
                            isSelected
                              ? 'bg-[#f26522] text-[#08080a] font-bold shadow-md shadow-[#f26522]/20'
                              : 'bg-white/[0.03] border border-white/10 text-white/70 hover:border-white/30'
                          }`}
                        >
                          {isSelected && <Check className="w-3.5 h-3.5" />}
                          <span>{service}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Budget Selection */}
                <div className="space-y-3">
                  <span className="text-[10px] font-mono-meta tracking-widest uppercase text-white/40 block">
                    02 // ESTIMATED BUDGET SCOPE
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {budgetTiers.map((tier) => {
                      const isSelected = selectedBudget === tier;
                      return (
                        <button
                          key={tier}
                          type="button"
                          onClick={() => setSelectedBudget(tier)}
                          data-cursor-text="TIER"
                          className={`p-3 rounded-xl border text-xs font-mono-meta text-center transition-all ${
                            isSelected
                              ? 'border-[#f26522] bg-[#f26522]/15 text-[#f26522] font-bold'
                              : 'border-white/10 bg-white/[0.02] text-white/70 hover:border-white/20'
                          }`}
                        >
                          {tier}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Contact Fields */}
                <div className="space-y-4">
                  <span className="text-[10px] font-mono-meta tracking-widest uppercase text-white/40 block">
                    03 // YOUR INFORMATION
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-mono-meta uppercase tracking-wider text-white/60">
                        Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Jordan Lee"
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white text-xs font-body focus:outline-none focus:border-[#f26522] transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-mono-meta uppercase tracking-wider text-white/60">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="jordan@domain.com"
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white text-xs font-body focus:outline-none focus:border-[#f26522] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-mono-meta uppercase tracking-wider text-white/60">
                      Project Vision & Brief
                    </label>
                    <textarea
                      rows={4}
                      value={projectBrief}
                      onChange={(e) => setProjectBrief(e.target.value)}
                      placeholder="Share any key goals, inspirations, timeline expectations..."
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white text-xs font-body focus:outline-none focus:border-[#f26522] transition-colors resize-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  data-cursor-text="SUBMIT"
                  className="w-full py-4 rounded-xl bg-[#f26522] hover:bg-white text-[#08080a] font-display text-xs uppercase tracking-widest font-bold transition-all duration-300 flex items-center justify-center space-x-2 shadow-xl shadow-[#f26522]/20"
                >
                  {isSubmitting ? (
                    <span>Submitting Brief...</span>
                  ) : (
                    <>
                      <span>Transmit Project Inquiry</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Drawer Footer */}
        <div className="pt-6 border-t border-white/10 flex items-center justify-between text-[11px] font-mono-meta text-white/40">
          <span>{SITE_SETTINGS.location}</span>
          <span className="text-[#f26522]">Direct Response &bull; 24-48 Hours</span>
        </div>
      </div>
    </div>
  );
}
