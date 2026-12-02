'use client';

import React, { useEffect, useRef, useState } from 'react';
import { SITE_SETTINGS } from '@/data/content';
import Container from '../common/Container';
import { Send, Mail, Copy, Check } from 'lucide-react';

interface FinalCTAProps {
  onOpenInquiry?: () => void;
}

function WhatsAppIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.08c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.93-4.37-.15-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.78-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2.01.9 2.16.07.15.12.32.02.52-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.19-.29.39-.24.66-.15.27.1 1.7.8 1.99.95.29.15.48.22.55.34.07.12.07.7-.17 1.38z" />
    </svg>
  );
}

export default function FinalCTA({ onOpenInquiry: _onOpenInquiry }: FinalCTAProps = {}) {
  void _onOpenInquiry;

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    emailOrWhatsApp: '',
    serviceNeed: 'Website design & development',
    message: '',
  });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      requestAnimationFrame(() => setIsVisible(true));
      return;
    }

    const fallbackTimer = window.setTimeout(() => {
      setIsVisible(true);
    }, 1500);

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          window.clearTimeout(fallbackTimer);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => {
      window.clearTimeout(fallbackTimer);
      observer.disconnect();
    };
  }, []);

  const generateMailtoUrl = () => {
    const subject = encodeURIComponent(
      `Project Inquiry from ${formData.name} — ${formData.serviceNeed}`
    );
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
    window.open(generateMailtoUrl(), '_blank');
  };

  const socialLinks = SITE_SETTINGS.socials.filter((s) => s.name !== 'Email');
  const directWhatsAppUrl = `https://wa.me/${SITE_SETTINGS.whatsapp}`;

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full scroll-mt-24 py-[72px] md:py-32 bg-ink text-paper border-t border-paper/15"
      aria-label="Contact"
    >
      <Container>
        <div
          className={`transition-[opacity,transform] duration-[400ms] ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
          }`}
        >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column (6 cols): Direct Contact Details */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-display font-extrabold text-[36px] md:text-[64px] leading-none tracking-[-0.03em] text-paper">
              Have a project <span className="text-orange-on-dark whitespace-nowrap">in mind?</span>
            </h2>

            <p className="font-body text-base sm:text-lg text-paper/80 max-w-[480px] leading-[1.6]">
              Tell me what you need. I usually reply within 24 hours.
            </p>

            {/* Big Editorial Email Link */}
            <div className="pt-1">
              <a
                href={`mailto:${SITE_SETTINGS.email}`}
                className="font-display font-extrabold text-[26px] md:text-[40px] leading-[1.1] tracking-[-0.03em] text-paper underline decoration-orange-on-dark decoration-2 underline-offset-8 hover:text-orange-on-dark transition-colors break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-on-dark focus-visible:ring-offset-4 focus-visible:ring-offset-ink rounded-sm"
              >
                {SITE_SETTINGS.email}
              </a>
            </div>

            {/* Primary WhatsApp CTA */}
            <div className="pt-2">
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-[52px] px-[26px] rounded-full bg-orange hover:bg-paper text-on-orange hover:text-ink font-body text-[15px] font-semibold transition-colors inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-on-dark focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
              >
                <WhatsAppIcon />
                <span>WhatsApp me</span>
              </a>
            </div>

            {/* Plain Social Links Row */}
            <div className="pt-2 space-y-2">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-2 text-sm font-body text-paper/75">
                {socialLinks.map((s, idx) => (
                  <React.Fragment key={s.name}>
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-paper/45">
                        &middot;
                      </span>
                    )}
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-paper/75 hover:text-paper hover:underline underline-offset-4 transition-colors py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-on-dark rounded-sm"
                    >
                      {s.name}
                    </a>
                  </React.Fragment>
                ))}
              </div>

              <p className="font-body text-sm text-paper/75">
                Chattogram, Bangladesh &middot; working with clients worldwide
              </p>
            </div>
          </div>

          {/* Right Column (6 cols): Contact Form */}
          <div className="lg:col-span-6">
            {isSubmitted ? (
              <div className="p-6 sm:p-8 rounded-[12px] border border-paper/20 bg-paper/[0.04] text-center space-y-5">
                <div className="w-12 h-12 rounded-full bg-orange-on-dark/20 border border-orange-on-dark flex items-center justify-center text-orange-on-dark mx-auto">
                  <Send className="w-5 h-5" aria-hidden="true" />
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-display text-2xl sm:text-3xl font-normal text-paper">
                    One last step
                  </h3>
                  <p className="text-sm font-body text-paper/80 max-w-md mx-auto leading-relaxed">
                    Thanks, <strong className="text-paper">{formData.name}</strong>. Your message isn&apos;t sent yet &mdash; tap WhatsApp or Email below to send it to me.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                  <a
                    href={generateWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-[48px] px-6 rounded-full bg-orange hover:bg-paper text-on-orange hover:text-ink font-body text-sm font-semibold transition-colors inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-on-dark"
                  >
                    <WhatsAppIcon />
                    <span>Send on WhatsApp</span>
                  </a>

                  <a
                    href={generateMailtoUrl()}
                    className="h-[48px] px-5 rounded-full border border-paper/30 hover:border-paper text-paper font-body text-sm font-semibold transition-colors inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-on-dark"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Open in Email App</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="h-[48px] px-4 rounded-full border border-paper/25 hover:border-paper text-paper/85 hover:text-paper font-body text-sm transition-colors inline-flex items-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-on-dark"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-success" aria-hidden="true" />
                    ) : (
                      <Copy className="w-4 h-4" aria-hidden="true" />
                    )}
                    <span>{copied ? 'Copied Details!' : 'Copy Details'}</span>
                  </button>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({
                        name: '',
                        emailOrWhatsApp: '',
                        serviceNeed: 'Website design & development',
                        message: '',
                      });
                    }}
                    className="min-h-[44px] inline-flex items-center text-sm font-body text-paper/75 hover:text-paper underline underline-offset-4 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-on-dark rounded-sm px-2"
                  >
                    Send another message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-name"
                      className="block font-body text-sm font-medium text-paper"
                    >
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full h-[52px] px-4 rounded-[8px] bg-card border border-line text-ink text-base font-body placeholder:text-ink-3 focus:outline-none focus:border-ink focus-visible:ring-2 focus-visible:ring-orange-text transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-reply"
                      className="block font-body text-sm font-medium text-paper"
                    >
                      Email or WhatsApp
                    </label>
                    <input
                      id="contact-reply"
                      type="text"
                      required
                      placeholder="you@email.com or +880..."
                      value={formData.emailOrWhatsApp}
                      onChange={(e) =>
                        setFormData({ ...formData, emailOrWhatsApp: e.target.value })
                      }
                      className="w-full h-[52px] px-4 rounded-[8px] bg-card border border-line text-ink text-base font-body placeholder:text-ink-3 focus:outline-none focus:border-ink focus-visible:ring-2 focus-visible:ring-orange-text transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-service"
                    className="block font-body text-sm font-medium text-paper"
                  >
                    What do you need
                  </label>
                  <select
                    id="contact-service"
                    value={formData.serviceNeed}
                    onChange={(e) => setFormData({ ...formData, serviceNeed: e.target.value })}
                    className="w-full h-[52px] px-4 rounded-[8px] bg-card border border-line text-ink text-base font-body focus:outline-none focus:border-ink focus-visible:ring-2 focus-visible:ring-orange-text transition-colors"
                  >
                    <option value="Brand & logo design">Brand &amp; logo design</option>
                    <option value="Social media & print design">Social media &amp; print design</option>
                    <option value="Website design & development">Website design &amp; development</option>
                    <option value="Something else / General question">
                      Something else / General question
                    </option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-message"
                    className="block font-body text-sm font-medium text-paper"
                  >
                    Tell me about your project
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    placeholder="Share your goals, requirements, or timeline..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full min-h-[128px] p-4 rounded-[8px] bg-card border border-line text-ink text-base font-body placeholder:text-ink-3 focus:outline-none focus:border-ink focus-visible:ring-2 focus-visible:ring-orange-text transition-colors resize-y"
                  />
                </div>

                <button
                  type="submit"
                  className="h-[52px] px-[26px] rounded-full bg-orange hover:bg-paper text-on-orange hover:text-ink font-body text-[15px] font-semibold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-on-dark focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
                >
                  <span>Send message</span>
                </button>
              </form>
            )}
          </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
