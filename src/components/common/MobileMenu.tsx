'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { X, ArrowUpRight, Mail, Send } from 'lucide-react';
import { SITE_SETTINGS } from '@/data/content';
import BrandLogo from './BrandLogo';
import MagneticButton from './MagneticButton';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenInquiry: () => void;
}

export default function MobileMenu({ isOpen, onClose, onOpenInquiry }: MobileMenuProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      const prevHtmlOverflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = 'hidden';

      const tl = gsap.timeline();

      tl.to(overlayRef.current, {
        clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
        duration: 0.5,
        ease: 'power3.inOut',
      });

      tl.fromTo(
        linksRef.current?.children || [],
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.35,
          stagger: 0.05,
          ease: 'power3.out',
        },
        '-=0.2'
      );

      tl.fromTo(
        infoRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' },
        '-=0.15'
      );

      const focusTimer = setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 60);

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

    gsap.to(overlayRef.current, {
      clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)',
      duration: 0.35,
      ease: 'power3.inOut',
    });

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      const trigger = previousFocusRef.current;
      previousFocusRef.current = null;
      if (trigger && typeof trigger.focus === 'function') {
        requestAnimationFrame(() => trigger.focus());
      }
    }
  }, [isOpen, onClose]);

  const navLinks = [
    { label: 'Home', href: '#', num: '01' },
    { label: 'About', href: '#about', num: '02' },
    { label: 'Selected Work', href: '#work', num: '03' },
    { label: 'Services', href: '#services', num: '04' },
    { label: 'Creative Process', href: '#process', num: '05' },
    { label: 'Contact', href: '#contact', num: '06' },
  ];

  const handleLinkClick = (href: string) => {
    onClose();
    setTimeout(() => {
      if (href === '#') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.querySelector(href);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 250);
  };

  return (
    <div
      ref={overlayRef}
      style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)' }}
      className="fixed inset-0 z-[9999] bg-paper text-ink flex flex-col justify-between p-6 sm:p-10 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation Menu"
      aria-hidden={!isOpen}
      inert={!isOpen}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-line pb-5">
        <BrandLogo symbolSize={34} />

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          className="w-11 h-11 rounded-full border border-line flex items-center justify-center text-ink-2 hover:text-ink hover:border-ink transition-colors bg-card cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text"
          aria-label="Close mobile navigation menu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Navigation Links */}
      <div className="my-auto py-6">
        <nav ref={linksRef} className="space-y-3 sm:space-y-4" aria-label="Mobile Menu Links">
          {navLinks.map((item) => (
            <div key={item.num} className="overflow-hidden group">
              <button
                onClick={() => handleLinkClick(item.href)}
                className="w-full min-h-[48px] py-2 flex items-center justify-between text-left group-hover:text-orange-text transition-colors duration-250 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text rounded-lg px-2"
              >
                <div className="flex items-baseline space-x-3">
                  <span className="font-mono-meta text-xs tracking-widest text-ink-3 group-hover:text-orange-text">
                    {item.num}
                  </span>
                  <span className="font-display text-2xl sm:text-3xl font-normal tracking-normal">
                    {item.label}
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-ink-3 group-hover:text-orange-text group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-250" />
              </button>
            </div>
          ))}
        </nav>
      </div>

      {/* Footer Info & Social Links */}
      <div ref={infoRef} className="border-t border-line pt-6 space-y-5">
        {/* Social Links Row */}
        <div className="flex flex-wrap gap-2">
          {SITE_SETTINGS.socials.map((social) => {
            const isExternal = social.url.startsWith('https://');
            return (
              <a
                key={social.name}
                href={social.url}
                {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="min-h-[44px] inline-flex items-center px-3.5 py-2 rounded-full bg-card border border-line text-[11px] font-mono-meta text-ink-2 hover:text-orange-text hover:border-ink transition-colors"
              >
                {social.name}
              </a>
            );
          })}
        </div>

        {/* Contact & CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <a
            href={`mailto:${SITE_SETTINGS.email}`}
            className="text-xs font-mono-meta text-ink-2 hover:text-orange-text transition-colors flex items-center space-x-2"
          >
            <Mail className="w-3.5 h-3.5 text-orange-text" />
            <span>{SITE_SETTINGS.email}</span>
          </a>

          <MagneticButton
            onClick={() => {
              onClose();
              onOpenInquiry();
            }}
            cursorText="START"
            className="w-full sm:w-auto px-6 py-3 rounded-full bg-orange text-on-orange font-body text-xs font-semibold hover:bg-ink hover:text-paper transition-colors duration-300 flex items-center justify-center space-x-2"
          >
            <span>Let&apos;s Work Together</span>
            <Send className="w-3.5 h-3.5" />
          </MagneticButton>
        </div>
      </div>
    </div>
  );
}
