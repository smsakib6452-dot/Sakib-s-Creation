'use client';

import React, { useState } from 'react';
import { SITE_SETTINGS } from '@/data/content';
import { Send, CheckCircle2, Sparkles, Mail, MapPin, ArrowUpRight, Copy, Check, MessageSquare } from 'lucide-react';
import confetti from 'canvas-confetti';
import MagneticButton from '../common/MagneticButton';
import RevealText from '../common/RevealText';

interface FinalCTAProps {
  onOpenInquiry?: () => void;
}

export default function FinalCTA({ onOpenInquiry }: FinalCTAProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'AI Website / Web App',
    message: '',
  });

  const generateMailtoUrl = () => {
    const subject = encodeURIComponent(`Message from ${formData.name} — ${formData.projectType}`);
    const body = encodeURIComponent(
      `Hi Sakib,\n\nI reached out via your portfolio website.\n\n` +
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Project Type: ${formData.projectType}\n\n` +
      `Message:\n${formData.message}\n`
    );
    return `mailto:${SITE_SETTINGS.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyMessage = () => {
    const text = 
      `MESSAGE FOR SAKIB'S CREATION\n` +
      `From: ${formData.name} (${formData.email})\n` +
      `Project Type: ${formData.projectType}\n` +
      `Message: ${formData.message}`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setIsSubmitted(true);

    try {
      confetti({
        particleCount: 75,
        spread: 65,
        origin: { y: 0.7 },
        colors: ['#f26522', '#ffffff', '#ff7d3b', '#64d2ff'],
      });
    } catch (err) {}

    window.open(generateMailtoUrl(), '_blank');
  };

  return (
    <section
      id="contact"
      className="relative w-full py-24 sm:py-32 lg:py-40 px-5 sm:px-8 lg:px-16 bg-[#08080a] border-t border-white/5 select-none"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-16 border-b border-white/10 gap-6">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <span className="font-mono-meta text-xs text-[#f26522] font-semibold tracking-widest">
                10 // INITIATE COLLABORATION
              </span>
              <span className="text-white/20 text-xs">/</span>
              <span className="font-mono-meta text-xs tracking-widest uppercase text-white/50">
                LET&apos;S WORK TOGETHER
              </span>
            </div>
            <RevealText
              as="h2"
              className="font-display text-3xl sm:text-5xl lg:text-7xl font-bold uppercase tracking-tight text-white"
            >
              Have an Idea? Let&apos;s Create It.
            </RevealText>
          </div>

          <div className="flex items-center space-x-3 text-xs font-mono-meta text-[#f26522] uppercase font-semibold">
            <span className="w-2 h-2 rounded-full bg-[#f26522] animate-ping" />
            <span>{SITE_SETTINGS.availability}</span>
          </div>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Outreach & Social Matrix */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="text-base sm:text-lg font-body text-white/80 leading-relaxed">
                Whether you need a full brand identity, an AI-powered website, a high-converting landing page, or a tailored UI/UX prototype — let&apos;s talk about your vision.
              </p>

              <div className="space-y-3 pt-2">
                <a
                  href={`mailto:${SITE_SETTINGS.email}`}
                  data-cursor-text="EMAIL"
                  className="flex items-center space-x-3 text-white/80 hover:text-[#f26522] transition-colors group p-3.5 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-[#f26522]/40"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#f26522]/15 flex items-center justify-center text-[#f26522]">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono-meta text-white/40 uppercase tracking-widest block font-medium">
                      DIRECT INBOX
                    </span>
                    <span className="font-display text-sm sm:text-base font-bold text-white group-hover:text-[#f26522]">
                      {SITE_SETTINGS.email}
                    </span>
                  </div>
                </a>

                <div className="flex items-center space-x-3 text-white/70 p-3.5 rounded-2xl bg-white/[0.02] border border-white/10">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.05] flex items-center justify-center text-white/60">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono-meta text-white/40 uppercase tracking-widest block font-medium">
                      LOCATION & TIMEZONE
                    </span>
                    <span className="font-display text-xs sm:text-sm font-semibold text-white">
                      {SITE_SETTINGS.location}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Grid */}
            <div className="space-y-3 pt-4 border-t border-white/10">
              <span className="text-[10px] font-mono-meta text-[#f26522] uppercase tracking-widest block font-semibold">
                DIRECT SOCIAL CHANNELS
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                {SITE_SETTINGS.socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-text="OPEN"
                    className="p-3 rounded-xl bg-white/[0.02] border border-white/10 hover:border-[#f26522]/50 hover:bg-white/[0.04] transition-all flex items-center justify-between group"
                  >
                    <span className="text-xs font-mono-meta text-white/70 group-hover:text-white">
                      {s.name}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-white/30 group-hover:text-[#f26522] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Quick Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-[#13131a] border border-white/10 shadow-2xl space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-3 h-3 bg-[#f26522]" />

              {isSubmitted ? (
                <div className="text-center py-10 space-y-5 animate-fade-in">
                  <div className="w-16 h-16 rounded-full bg-[#f26522]/20 border border-[#f26522] flex items-center justify-center text-[#f26522] mx-auto shadow-xl shadow-[#f26522]/30">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-white">
                      Message Prepared!
                    </h3>
                    <p className="text-sm font-body text-white/75 max-w-md mx-auto">
                      Thank you, <strong className="text-white">{formData.name}</strong>. Your message is ready to send.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={generateMailtoUrl()}
                      className="px-6 py-2.5 rounded-full bg-[#f26522] text-white hover:bg-white hover:text-[#08080a] font-display text-xs uppercase tracking-wider font-bold transition-all flex items-center space-x-2"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Open in Email App</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="px-5 py-2.5 rounded-full bg-white/[0.05] border border-white/20 hover:border-[#f26522] text-white hover:text-[#f26522] font-mono-meta text-xs uppercase tracking-wider transition-all flex items-center space-x-2"
                    >
                      {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                      <span>{copied ? 'Copied Details!' : 'Copy Details'}</span>
                    </button>
                  </div>

                  <div className="pt-3">
                    <button
                      type="button"
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          name: '',
                          email: '',
                          projectType: 'AI Website / Web App',
                          message: '',
                        });
                      }}
                      className="text-xs font-mono-meta text-white/50 hover:text-[#f26522] uppercase tracking-wider transition-colors"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono-meta uppercase tracking-widest text-white/50">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 focus:border-[#f26522] focus:outline-none text-white text-sm font-body transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono-meta uppercase tracking-widest text-white/50">
                        Your Email
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 focus:border-[#f26522] focus:outline-none text-white text-sm font-body transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono-meta uppercase tracking-widest text-white/50">
                      Project Type
                    </label>
                    <select
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#13131a] border border-white/10 focus:border-[#f26522] focus:outline-none text-white text-sm font-body transition-colors"
                    >
                      <option value="Graphic Design & Brand Identity">Graphic Design & Brand Identity</option>
                      <option value="AI Website / Web App">AI Website / Web App</option>
                      <option value="Landing Page & Next.js Build">Landing Page & Next.js Build</option>
                      <option value="UI/UX Prototyping & Flow">UI/UX Prototyping & Flow</option>
                      <option value="Creative Consultation / Collaboration">Creative Consultation / Collaboration</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono-meta uppercase tracking-widest text-white/50">
                      Tell Me About Your Project
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Share your goals, timeline, and any specific ideas..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 focus:border-[#f26522] focus:outline-none text-white text-sm font-body transition-colors resize-none"
                    />
                  </div>

                  <MagneticButton
                    type="submit"
                    cursorText="SEND"
                    className="w-full py-4 rounded-xl bg-[#f26522] hover:bg-white text-white hover:text-[#08080a] font-display text-xs uppercase tracking-widest font-bold transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg shadow-[#f26522]/30"
                  >
                    <span>Transmit Message</span>
                    <Send className="w-4 h-4" />
                  </MagneticButton>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
