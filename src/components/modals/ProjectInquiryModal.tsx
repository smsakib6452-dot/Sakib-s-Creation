'use client';

import React, { useState, useEffect, useRef } from 'react';
import { X, Check, Send, Copy, Mail, MessageSquare } from 'lucide-react';
import confetti from 'canvas-confetti';
import { SITE_SETTINGS } from '@/data/content';

const SERVICES_LIST = [
  'Brand & Logo Design',
  'Social Media Design',
  'Website Design & Development',
  'Something else / General question',
];

const DEFAULT_SERVICE = 'Website Design & Development';

interface ProjectInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
}

export default function ProjectInquiryModal({
  isOpen,
  onClose,
  initialService,
}: ProjectInquiryModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const [selectedServices, setSelectedServices] = useState<string[]>(() => [
    initialService && SERVICES_LIST.includes(initialService)
      ? initialService
      : DEFAULT_SERVICE,
  ]);
  const [selectedBudget, setSelectedBudget] = useState<string>('$500 – $1,500');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [projectBrief, setProjectBrief] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [copied, setCopied] = useState(false);

  const servicesList = SERVICES_LIST;

  const budgetTiers = [
    'Under $500',
    '$500 – $1,500',
    '$1,500 – $3,000+',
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
    if (!isOpen) return;

    // Capture triggering element to restore focus on modal dismiss
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';

    // Move initial focus predictably to close button
    const timer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      // Focus trapping inside dialog
      if (e.key === 'Tab' && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);

      // Restore focus to original trigger element
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, onClose]);

  const generateMailtoLink = () => {
    const subject = encodeURIComponent(`Project Inquiry from ${name || 'Client'} — SAKIB'S CREATION`);
    const body = encodeURIComponent(
      `Hi Sakib,\n\nI would like to discuss a project with SAKIB'S CREATION.\n\n` +
      `CLIENT DETAILS:\n` +
      `Name: ${name || 'N/A'}\n` +
      `Email: ${email || 'N/A'}\n` +
      `Phone/WhatsApp: ${phone || 'N/A'}\n\n` +
      `PROJECT SCOPE:\n` +
      `Services: ${selectedServices.join(', ') || 'General Inquiry'}\n` +
      `Estimated Budget: ${selectedBudget}\n\n` +
      `PROJECT BRIEF & GOALS:\n` +
      `${projectBrief || 'N/A'}\n\n` +
      `Looking forward to collaborating!`
    );
    return `mailto:${SITE_SETTINGS.email}?subject=${subject}&body=${body}`;
  };

  const generateWhatsAppLink = () => {
    const text = encodeURIComponent(
      `Hello Sakib! I'm interested in collaborating with SAKIB'S CREATION.\n\n` +
      `Name: ${name || 'Client'}\n` +
      `Services: ${selectedServices.join(', ')}\n` +
      `Budget: ${selectedBudget}\n` +
      `Brief: ${projectBrief || 'Let\'s discuss requirements'}`
    );
    return `https://wa.me/${SITE_SETTINGS.whatsapp}?text=${text}`;
  };

  const handleCopyBrief = () => {
    const briefText = 
      `PROJECT INQUIRY FOR SAKIB'S CREATION\n` +
      `Client: ${name || 'N/A'} (${email || 'N/A'})\n` +
      `Phone: ${phone || 'N/A'}\n` +
      `Services: ${selectedServices.join(', ')}\n` +
      `Budget: ${selectedBudget}\n` +
      `Brief: ${projectBrief || 'N/A'}`;

    navigator.clipboard.writeText(briefText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);

      try {
        confetti({
          particleCount: 75,
          spread: 65,
          origin: { y: 0.6 },
          colors: ['#f26522', '#ffffff', '#ff7d3b', '#64d2ff'],
        });
      } catch {
        // Confetti fallback
      }

      const mailtoUrl = generateMailtoLink();
      window.open(mailtoUrl, '_blank');
    }, 400);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100000] bg-black/85 backdrop-blur-md flex justify-end animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-title"
    >
      <div
        ref={modalRef}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl h-full bg-[#0d0d12] border-l border-white/15 p-6 sm:p-10 lg:p-12 overflow-y-auto flex flex-col justify-between shadow-2xl shadow-black animate-slide-in-right"
      >
        {/* Top Bar */}
        <div>
          <div className="flex items-center justify-between pb-6 border-b border-white/10">
            <div className="flex items-center space-x-2.5">
              <span className="w-2 h-2 rounded-full bg-[#f26522]" />
              <span className="font-mono-meta text-xs tracking-widest text-[#f26522] uppercase font-semibold">
                START A PROJECT // {SITE_SETTINGS.brandName}
              </span>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              data-cursor-text="CLOSE"
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:border-[#f26522] transition-colors bg-[#13131a] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f26522]"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form Content */}
          <div className="py-6 sm:py-8">
            {isSuccess ? (
              <div className="py-8 text-center space-y-6 animate-fade-in">
                <div className="w-14 h-14 rounded-full bg-[#f26522]/20 border border-[#f26522] flex items-center justify-center mx-auto text-[#f26522] shadow-xl shadow-[#f26522]/25">
                  <Check className="w-7 h-7" />
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white">
                    Inquiry Prepared!
                  </h3>
                  <p className="text-xs sm:text-sm font-body text-white/75 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-white">{name}</strong>. Your project details are ready to send directly.
                  </p>
                </div>

                {/* Direct Actions */}
                <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3 text-left max-w-md mx-auto">
                  <span className="text-[10px] font-mono-meta text-[#f26522] uppercase tracking-widest block font-semibold">
                    TRANSMISSION OPTIONS
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <a
                      href={generateMailtoLink()}
                      className="p-3 rounded-xl bg-[#f26522] hover:bg-white text-white hover:text-[#08080a] font-display text-xs uppercase tracking-wider font-bold transition-all flex items-center justify-center space-x-2 text-center shadow-md shadow-[#f26522]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Open in Email</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="p-3 rounded-xl bg-white/[0.05] border border-white/15 hover:border-[#f26522] text-white hover:text-[#f26522] font-mono-meta text-xs uppercase tracking-wider transition-all flex items-center justify-center space-x-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f26522]"
                    >
                      {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                      <span>{copied ? 'Copied Details!' : 'Copy Details'}</span>
                    </button>
                  </div>

                  <a
                    href={generateWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full p-3 rounded-xl bg-[#25D366]/15 border border-[#25D366]/40 hover:bg-[#25D366]/25 text-[#25D366] font-mono-meta text-xs uppercase tracking-wider transition-all flex items-center justify-center space-x-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Send on WhatsApp</span>
                  </a>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsSuccess(false);
                      setName('');
                      setEmail('');
                      setPhone('');
                      setProjectBrief('');
                    }}
                    className="text-xs font-mono-meta text-white/50 hover:text-[#f26522] uppercase tracking-wider transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f26522] rounded-md px-2 py-1"
                  >
                    Start Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-7">
                <div className="space-y-1.5">
                  <h2 id="inquiry-title" className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white">
                    Let&apos;s Work Together
                  </h2>
                  <p className="text-xs sm:text-sm font-body text-white/70">
                    Select your project requirements and share details about your vision.
                  </p>
                </div>

                {/* Service Selection Chips */}
                <div className="space-y-2.5">
                  <span className="text-[10px] font-mono-meta tracking-widest uppercase text-[#f26522] block font-semibold">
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
                          className={`px-3.5 py-2 rounded-xl text-xs font-mono-meta tracking-wider transition-all duration-200 flex items-center space-x-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f26522] ${
                            isSelected
                              ? 'bg-[#f26522] text-white font-bold shadow-md shadow-[#f26522]/20'
                              : 'bg-white/[0.04] border border-white/10 text-white/80 hover:border-white/30 hover:bg-white/[0.08]'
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
                <div className="space-y-2.5">
                  <span className="text-[10px] font-mono-meta tracking-widest uppercase text-[#f26522] block font-semibold">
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
                          className={`p-3 rounded-xl border text-xs font-mono-meta text-center transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f26522] ${
                            isSelected
                              ? 'border-[#f26522] bg-[#f26522]/20 text-[#f26522] font-bold shadow-sm shadow-[#f26522]/20'
                              : 'border-white/10 bg-white/[0.02] text-white/70 hover:border-white/25 hover:bg-white/[0.05]'
                          }`}
                        >
                          {tier}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Contact Fields */}
                <div className="space-y-3.5">
                  <span className="text-[10px] font-mono-meta tracking-widest uppercase text-[#f26522] block font-semibold">
                    03 // YOUR INFORMATION
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="space-y-1">
                      <label className="block text-[10px] font-mono-meta uppercase tracking-wider text-white/70">
                        Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your Name"
                        className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/15 text-white text-xs font-body focus:outline-none focus:border-[#f26522] transition-colors focus-visible:ring-1 focus-visible:ring-[#f26522]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-[10px] font-mono-meta uppercase tracking-wider text-white/70">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@domain.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/15 text-white text-xs font-body focus:outline-none focus:border-[#f26522] transition-colors focus-visible:ring-1 focus-visible:ring-[#f26522]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10px] font-mono-meta uppercase tracking-wider text-white/70">
                      WhatsApp / Phone (Optional)
                    </label>
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+880 / WhatsApp number"
                      className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/15 text-white text-xs font-body focus:outline-none focus:border-[#f26522] transition-colors focus-visible:ring-1 focus-visible:ring-[#f26522]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10px] font-mono-meta uppercase tracking-wider text-white/70">
                      Project Details &amp; Goals
                    </label>
                    <textarea
                      rows={3}
                      value={projectBrief}
                      onChange={(e) => setProjectBrief(e.target.value)}
                      placeholder="Share your goals, brand requirements, timeline expectations..."
                      className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/15 text-white text-xs font-body focus:outline-none focus:border-[#f26522] transition-colors resize-none focus-visible:ring-1 focus-visible:ring-[#f26522]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  data-cursor-text="SUBMIT"
                  className="w-full py-3.5 rounded-xl bg-[#f26522] hover:bg-white text-white hover:text-[#08080a] font-display text-xs uppercase tracking-widest font-bold transition-all duration-300 flex items-center justify-center space-x-2 shadow-xl shadow-[#f26522]/25 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  {isSubmitting ? (
                    <span>Processing Details...</span>
                  ) : (
                    <>
                      <span>Send Project Inquiry</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Drawer Footer */}
        <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono-meta text-white/50">
          <a
            href={`mailto:${SITE_SETTINGS.email}`}
            className="text-white/70 hover:text-[#f26522] transition-colors flex items-center space-x-1.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#f26522] rounded px-1"
          >
            <Mail className="w-3.5 h-3.5 text-[#f26522]" />
            <span>{SITE_SETTINGS.email}</span>
          </a>
          <span className="text-[#f26522] font-semibold">Direct Response &bull; 24-48 Hours</span>
        </div>
      </div>
    </div>
  );
}
