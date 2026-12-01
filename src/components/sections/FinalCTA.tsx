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
      className="relative w-full py-24 sm:py-32 lg:py-36 px-5 sm:px-8 lg:px-16 bg-ink text-paper border-t border-paper/10 select-none"
      aria-label="Contact Section"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 border-b border-paper/15 gap-6">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <span className="font-mono-meta text-xs text-orange-on-dark font-semibold tracking-widest">
                06 // GET IN TOUCH
              </span>
              <span className="text-paper/30 text-xs">/</span>
              <span className="font-mono-meta text-xs tracking-widest uppercase text-paper/60">
                LET&apos;S WORK TOGETHER
              </span>
            </div>
            <RevealText
              as="h2"
              className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-paper"
            >
              Have a Project in Mind?
            </RevealText>
          </div>

          <div className="flex items-center space-x-2.5 text-xs font-mono-meta text-orange-on-dark uppercase font-semibold">
            <span className="w-2 h-2 rounded-full bg-orange-on-dark" />
            <span>{SITE_SETTINGS.availability}</span>
          </div>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Direct Info & Socials */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-4">
              <p className="text-sm sm:text-base font-body text-paper/80 leading-relaxed">
                Whether you need a brand identity, a responsive modern website, or a user-friendly UI/UX prototype — feel free to send a message.
              </p>

              <div className="space-y-3 pt-2">
                <a
                  href={`mailto:${SITE_SETTINGS.email}`}
                  data-cursor-text="EMAIL"
                  className="flex items-center space-x-3 text-paper/80 hover:text-orange-on-dark transition-colors group p-4 rounded-2xl bg-paper/[0.04] border border-paper/15 hover:border-orange-on-dark/50"
                >
                  <div className="w-10 h-10 rounded-xl bg-orange-on-dark/15 flex items-center justify-center text-orange-on-dark shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] sm:text-[10px] font-mono-meta text-paper/60 uppercase tracking-widest block font-medium">
                      EMAIL INBOX
                    </span>
                    <span className="font-display text-sm sm:text-base font-bold text-paper group-hover:text-orange-on-dark">
                      {SITE_SETTINGS.email}
                    </span>
                  </div>
                </a>

                <div className="flex items-center space-x-3 text-paper/75 p-4 rounded-2xl bg-paper/[0.04] border border-paper/15">
                  <div className="w-10 h-10 rounded-xl bg-paper/[0.06] flex items-center justify-center text-paper/70 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] sm:text-[10px] font-mono-meta text-paper/60 uppercase tracking-widest block font-medium">
                      LOCATION
                    </span>
                    <span className="font-display text-xs sm:text-sm font-semibold text-paper">
                      {SITE_SETTINGS.location}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Channels */}
            <div className="space-y-3 pt-4 border-t border-paper/15">
              <span className="text-[11px] sm:text-[10px] font-mono-meta text-orange-on-dark uppercase tracking-widest block font-semibold">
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
                      className="min-h-[44px] p-3 rounded-xl bg-paper/[0.04] border border-paper/15 hover:border-orange-on-dark/50 hover:bg-paper/[0.08] transition-colors flex items-center justify-between group"
                    >
                      <span className="text-xs font-mono-meta text-paper/80 group-hover:text-paper">
                        {s.name}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-paper/40 group-hover:text-orange-on-dark group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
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
                  className="text-xs font-mono-meta text-orange-on-dark hover:text-paper uppercase tracking-wider flex items-center space-x-1.5 transition-colors cursor-pointer"
                >
                  <span>Prefer guided project scope builder?</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Friendly Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-5 sm:p-9 rounded-3xl bg-paper/[0.04] border border-paper/15 space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-3 h-3 bg-orange" />

              {isSubmitted ? (
                <div className="text-center py-8 space-y-5 animate-fade-in">
                  <div className="w-14 h-14 rounded-full bg-orange-on-dark/20 border border-orange-on-dark flex items-center justify-center text-orange-on-dark mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-paper">
                      Message Prepared!
                    </h3>
                    <p className="text-xs sm:text-sm font-body text-paper/80 max-w-md mx-auto leading-relaxed">
                      Thank you, <strong className="text-paper">{formData.name}</strong>. Your project brief is ready to send.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={generateMailtoUrl()}
                      className="px-5 py-2.5 rounded-full bg-orange text-on-orange hover:bg-paper hover:text-ink font-display text-xs uppercase tracking-wider font-bold transition-colors flex items-center space-x-2"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Open in Email App</span>
                    </a>

                    <a
                      href={generateWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 rounded-full bg-whatsapp/20 border border-whatsapp/40 hover:bg-whatsapp/30 text-whatsapp font-mono-meta text-xs uppercase tracking-wider transition-colors flex items-center space-x-2"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Send on WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="px-4 py-2.5 rounded-full bg-paper/[0.06] border border-paper/20 hover:border-orange-on-dark text-paper hover:text-orange-on-dark font-mono-meta text-xs uppercase tracking-wider transition-colors flex items-center space-x-2 cursor-pointer"
                    >
                      {copied ? <Check className="w-4 h-4 text-success" /> : <Copy className="w-4 h-4" />}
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
                      className="text-xs font-mono-meta text-paper/60 hover:text-orange-on-dark uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] sm:text-[10px] font-mono-meta uppercase tracking-widest text-paper/70">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-paper/[0.05] border border-paper/15 focus:border-orange-on-dark focus:outline-none text-paper text-sm font-body transition-colors focus-visible:ring-1 focus-visible:ring-orange-on-dark"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] sm:text-[10px] font-mono-meta uppercase tracking-widest text-paper/70">
                        Email or WhatsApp *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="you@email.com or +880..."
                        value={formData.emailOrWhatsApp}
                        onChange={(e) => setFormData({ ...formData, emailOrWhatsApp: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-paper/[0.05] border border-paper/15 focus:border-orange-on-dark focus:outline-none text-paper text-sm font-body transition-colors focus-visible:ring-1 focus-visible:ring-orange-on-dark"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] sm:text-[10px] font-mono-meta uppercase tracking-widest text-paper/70">
                      What do you need?
                    </label>
                    <select
                      value={formData.serviceNeed}
                      onChange={(e) => setFormData({ ...formData, serviceNeed: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-ink border border-paper/15 focus:border-orange-on-dark focus:outline-none text-paper text-sm font-body transition-colors focus-visible:ring-1 focus-visible:ring-orange-on-dark"
                    >
                      <option value="Brand & Logo Design">Brand &amp; Logo Design</option>
                      <option value="Social Media Design">Social Media Design</option>
                      <option value="Website Design & Development">Website Design &amp; Development</option>
                      <option value="Something else / General question">Something else / General question</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] sm:text-[10px] font-mono-meta uppercase tracking-widest text-paper/70">
                      Tell me about your project
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Share your goals, requirements, or timeline..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-paper/[0.05] border border-paper/15 focus:border-orange-on-dark focus:outline-none text-paper text-sm font-body transition-colors resize-none focus-visible:ring-1 focus-visible:ring-orange-on-dark"
                    />
                  </div>

                  <MagneticButton
                    type="submit"
                    cursorText="SEND"
                    className="w-full py-4 rounded-xl bg-orange hover:bg-paper text-on-orange hover:text-ink font-display text-xs uppercase tracking-widest font-bold transition-colors duration-300 flex items-center justify-center space-x-2 cursor-pointer"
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
