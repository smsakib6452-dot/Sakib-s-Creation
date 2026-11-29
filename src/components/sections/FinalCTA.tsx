'use client';

import React, { useState } from 'react';
import { SITE_SETTINGS } from '@/data/content';
import { Send, CheckCircle2, Mail, MapPin, ArrowUpRight, Copy, Check, MessageSquare } from 'lucide-react';
import confetti from 'canvas-confetti';
import MagneticButton from '../common/MagneticButton';
import RevealText from '../common/RevealText';

interface FinalCTAProps {
  onOpenInquiry?: () => void;
}

export default function FinalCTA({ onOpenInquiry }: FinalCTAProps = {}) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    emailOrWhatsApp: '',
    serviceNeed: 'Website Design & Development',
    message: '',
  });

  const generateMailtoUrl = () => {
    const subject = encodeURIComponent(`Project Inquiry from ${formData.name} — ${formData.serviceNeed}`);
    const body = encodeURIComponent(
      `Hi Sakib,\n\nI reached out via your portfolio website.\n\n` +
      `Name: ${formData.name}\n` +
      `Contact (Email/WhatsApp): ${formData.emailOrWhatsApp}\n` +
      `Service Needed: ${formData.serviceNeed}\n\n` +
      `Project Details:\n${formData.message}\n`
    );
    return `mailto:${SITE_SETTINGS.email}?subject=${subject}&body=${body}`;
  };

  const generateWhatsAppUrl = () => {
    const text = encodeURIComponent(
      `Hi Sakib! I reached out via your website.\n\n` +
      `Name: ${formData.name}\n` +
      `Service: ${formData.serviceNeed}\n` +
      `Project Details: ${formData.message}`
    );
    return `https://wa.me/${SITE_SETTINGS.whatsapp}?text=${text}`;
  };

  const handleCopyMessage = () => {
    const text = 
      `MESSAGE FOR SAKIB'S CREATION\n` +
      `From: ${formData.name} (${formData.emailOrWhatsApp})\n` +
      `Service: ${formData.serviceNeed}\n` +
      `Message: ${formData.message}`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.emailOrWhatsApp) return;

    setIsSubmitted(true);

    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#f26522', '#ffffff', '#ff7d3b', '#64d2ff'],
      });
    } catch {
      // Ignore if confetti not supported
    }

    window.open(generateMailtoUrl(), '_blank');
  };

  return (
    <section
      id="contact"
      className="relative w-full py-24 sm:py-32 lg:py-36 px-5 sm:px-8 lg:px-16 bg-[#08080a] border-t border-white/5 select-none"
      aria-label="Contact Section"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 border-b border-white/10 gap-6">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <span className="font-mono-meta text-xs text-[#f26522] font-semibold tracking-widest">
                08 // GET IN TOUCH
              </span>
              <span className="text-white/20 text-xs">/</span>
              <span className="font-mono-meta text-xs tracking-widest uppercase text-white/50">
                LET&apos;S WORK TOGETHER
              </span>
            </div>
            <RevealText
              as="h2"
              className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white"
            >
              Have a Project in Mind?
            </RevealText>
          </div>

          <div className="flex items-center space-x-2.5 text-xs font-mono-meta text-[#f26522] uppercase font-semibold">
            <span className="w-2 h-2 rounded-full bg-[#f26522]" />
            <span>{SITE_SETTINGS.availability}</span>
          </div>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Direct Info & Socials */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-4">
              <p className="text-sm sm:text-base font-body text-white/80 leading-relaxed">
                Whether you need a brand identity, a responsive modern website, or a user-friendly UI/UX prototype — feel free to send a message.
              </p>

              <div className="space-y-3 pt-2">
                <a
                  href={`mailto:${SITE_SETTINGS.email}`}
                  data-cursor-text="EMAIL"
                  className="flex items-center space-x-3 text-white/80 hover:text-[#f26522] transition-colors group p-4 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-[#f26522]/40"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#f26522]/15 flex items-center justify-center text-[#f26522] shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono-meta text-white/50 uppercase tracking-widest block font-medium">
                      EMAIL INBOX
                    </span>
                    <span className="font-display text-sm sm:text-base font-bold text-white group-hover:text-[#f26522]">
                      {SITE_SETTINGS.email}
                    </span>
                  </div>
                </a>

                <div className="flex items-center space-x-3 text-white/70 p-4 rounded-2xl bg-white/[0.02] border border-white/10">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.05] flex items-center justify-center text-white/60 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono-meta text-white/50 uppercase tracking-widest block font-medium">
                      LOCATION
                    </span>
                    <span className="font-display text-xs sm:text-sm font-semibold text-white">
                      {SITE_SETTINGS.location}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Channels */}
            <div className="space-y-3 pt-4 border-t border-white/10">
              <span className="text-[10px] font-mono-meta text-[#f26522] uppercase tracking-widest block font-semibold">
                SOCIAL &amp; PORTFOLIO LINKS
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                {SITE_SETTINGS.socials.map((s) => {
                  const isExternal = s.url.startsWith('https://');
                  return (
                    <a
                      key={s.name}
                      href={s.url}
                      {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      data-cursor-text="OPEN"
                      className="p-3 rounded-xl bg-white/[0.02] border border-white/10 hover:border-[#f26522]/50 hover:bg-white/[0.04] transition-all flex items-center justify-between group"
                    >
                      <span className="text-xs font-mono-meta text-white/75 group-hover:text-white">
                        {s.name}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-white/30 group-hover:text-[#f26522] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Guided Drawer Link */}
            {onOpenInquiry && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onOpenInquiry}
                  className="text-xs font-mono-meta text-[#f26522] hover:text-white uppercase tracking-wider flex items-center space-x-1.5 transition-colors cursor-pointer"
                >
                  <span>Prefer guided project scope builder?</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Friendly Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-5 sm:p-9 rounded-3xl bg-[#13131a] border border-white/10 shadow-2xl space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-3 h-3 bg-[#f26522]" />

              {isSubmitted ? (
                <div className="text-center py-8 space-y-5 animate-fade-in">
                  <div className="w-14 h-14 rounded-full bg-[#f26522]/20 border border-[#f26522] flex items-center justify-center text-[#f26522] mx-auto shadow-xl shadow-[#f26522]/25">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-white">
                      Message Prepared!
                    </h3>
                    <p className="text-xs sm:text-sm font-body text-white/75 max-w-md mx-auto leading-relaxed">
                      Thank you, <strong className="text-white">{formData.name}</strong>. Your project brief is ready to send.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={generateMailtoUrl()}
                      className="px-5 py-2.5 rounded-full bg-[#f26522] text-white hover:bg-white hover:text-[#08080a] font-display text-xs uppercase tracking-wider font-bold transition-all flex items-center space-x-2 shadow-md shadow-[#f26522]/20"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Open in Email App</span>
                    </a>

                    <a
                      href={generateWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 rounded-full bg-[#25D366]/20 border border-[#25D366]/40 hover:bg-[#25D366]/30 text-[#25D366] font-mono-meta text-xs uppercase tracking-wider transition-all flex items-center space-x-2"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Send on WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="px-4 py-2.5 rounded-full bg-white/[0.05] border border-white/20 hover:border-[#f26522] text-white hover:text-[#f26522] font-mono-meta text-xs uppercase tracking-wider transition-all flex items-center space-x-2 cursor-pointer"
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
                          emailOrWhatsApp: '',
                          serviceNeed: 'Website Design & Development',
                          message: '',
                        });
                      }}
                      className="text-xs font-mono-meta text-white/50 hover:text-[#f26522] uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono-meta uppercase tracking-widest text-white/60">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/12 focus:border-[#f26522] focus:outline-none text-white text-sm font-body transition-colors focus-visible:ring-1 focus-visible:ring-[#f26522]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono-meta uppercase tracking-widest text-white/60">
                        Email or WhatsApp *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="you@email.com or +880..."
                        value={formData.emailOrWhatsApp}
                        onChange={(e) => setFormData({ ...formData, emailOrWhatsApp: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/12 focus:border-[#f26522] focus:outline-none text-white text-sm font-body transition-colors focus-visible:ring-1 focus-visible:ring-[#f26522]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono-meta uppercase tracking-widest text-white/60">
                      What do you need?
                    </label>
                    <select
                      value={formData.serviceNeed}
                      onChange={(e) => setFormData({ ...formData, serviceNeed: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#13131a] border border-white/12 focus:border-[#f26522] focus:outline-none text-white text-sm font-body transition-colors focus-visible:ring-1 focus-visible:ring-[#f26522]"
                    >
                      <option value="Brand Design & Visual Identity">Brand Design & Visual Identity</option>
                      <option value="Website Design & Development">Website Design & Development</option>
                      <option value="UI/UX Prototyping & Flow">UI/UX Prototyping & Flow</option>
                      <option value="Creative Digital Experience">Creative Digital Experience</option>
                      <option value="General Collaboration / Question">General Collaboration / Question</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono-meta uppercase tracking-widest text-white/60">
                      Tell me about your project
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Share your goals, requirements, or timeline..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/12 focus:border-[#f26522] focus:outline-none text-white text-sm font-body transition-colors resize-none focus-visible:ring-1 focus-visible:ring-[#f26522]"
                    />
                  </div>

                  <MagneticButton
                    type="submit"
                    cursorText="SEND"
                    className="w-full py-4 rounded-xl bg-[#f26522] hover:bg-white text-white hover:text-[#08080a] font-display text-xs uppercase tracking-widest font-bold transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg shadow-[#f26522]/30 cursor-pointer"
                  >
                    <span>Send Message</span>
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
