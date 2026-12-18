'use client';

import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { SITE_SETTINGS } from '@/data/content';
import BrandLogo from './BrandLogo';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenInquiry?: () => void;
}

const NAV_LINKS = [
  { label: 'Websites', href: '#work' },
  { label: 'Graphic design', href: '#design' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Story', href: '#story' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
] as const;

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

export default function MobileMenu({
  isOpen,
  onClose,
  onOpenInquiry: _onOpenInquiry,
}: MobileMenuProps) {
  void _onOpenInquiry;

  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      const prevHtmlOverflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = 'hidden';

      const focusTimer = setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 40);

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          onClose();
        }
      };

      window.addEventListener('keydown', handleKeyDown);

      return () => {
        clearTimeout(focusTimer);
        window.removeEventListener('keydown', handleKeyDown);
        document.documentElement.style.overflow = prevHtmlOverflow;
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
  }, [isOpen, onClose]);

  const handleLinkClick = (href: string) => {
    onClose();
    setTimeout(() => {
      const el = document.querySelector(href);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 150);
  };

  const socialLinks = SITE_SETTINGS.socials.filter((s) => s.name !== 'Email');
  const whatsappUrl = `https://wa.me/${SITE_SETTINGS.whatsapp}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation Menu"
      aria-hidden={!isOpen}
      inert={!isOpen}
      className={`fixed inset-0 z-[9999] bg-paper text-ink flex flex-col justify-between p-5 sm:p-8 overflow-y-auto transition-opacity duration-[250ms] ease-out motion-reduce:transition-none ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-line pb-4">
        <BrandLogo symbolSize={36} showTagline={false} />

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full border border-line hover:border-ink flex items-center justify-center text-ink-2 hover:text-ink transition-colors bg-card cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text"
          aria-label="Close mobile navigation menu"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* Main Navigation Links (32px Instrument Serif, divided by border-line) */}
      <nav aria-label="Mobile Menu Links" className="my-auto py-6">
        <div className="border-y border-line divide-y divide-line">
          {NAV_LINKS.map((item) => (
            <button
              key={item.href}
              type="button"
              onClick={() => handleLinkClick(item.href)}
              className="w-full min-h-[56px] py-3 flex items-center text-left font-display font-extrabold text-[28px] leading-[1.15] tracking-[-0.03em] text-ink hover:text-orange-text transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text rounded-md"
            >
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      {/* Bottom: Socials Row + Email Link + Primary WhatsApp Pill */}
      <div className="border-t border-line pt-5 space-y-4">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-body text-ink-2">
          {socialLinks.map((s, idx) => (
            <React.Fragment key={s.name}>
              {idx > 0 && (
                <span aria-hidden="true" className="text-ink-3">
                  &middot;
                </span>
              )}
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-2 hover:text-ink hover:underline underline-offset-4 transition-colors py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text rounded-sm"
              >
                {s.name}
              </a>
            </React.Fragment>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <a
            href={`mailto:${SITE_SETTINGS.email}`}
            className="min-h-[44px] inline-flex items-center font-body text-sm font-medium text-ink hover:text-orange-text underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text rounded-sm"
          >
            {SITE_SETTINGS.email}
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="h-[48px] px-6 rounded-full bg-orange hover:bg-ink text-on-orange hover:text-paper font-body text-sm font-semibold transition-colors inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text"
          >
            <WhatsAppIcon />
            <span>WhatsApp me</span>
          </a>
        </div>
      </div>
    </div>
  );
}
