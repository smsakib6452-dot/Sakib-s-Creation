'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { X, ArrowUpRight, Mail, Sparkles, Send } from 'lucide-react';
import { SITE_SETTINGS } from '@/data/content';
import BrandSymbol from './BrandSymbol';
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

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      const tl = gsap.timeline();

      tl.to(overlayRef.current, {
        clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
        duration: 0.65,
        ease: 'power4.inOut',
      });

      tl.fromTo(
        linksRef.current?.children || [],
        { y: 45, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.04,
          ease: 'power3.out',
        },
        '-=0.25'
      );

      tl.fromTo(
        infoRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' },
        '-=0.2'
      );
    } else {
      document.body.style.overflow = '';
      gsap.to(overlayRef.current, {
        clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)',
        duration: 0.45,
        ease: 'power4.inOut',
      });
    }
  }, [isOpen]);

  const navLinks = [
    { label: 'About & Philosophy', href: '#about', num: '01' },
    { label: 'Skills & Capabilities', href: '#skills', num: '02' },
    { label: 'Selected Work', href: '#work', num: '03' },
    { label: 'Services', href: '#services', num: '04' },
    { label: 'Creative Process', href: '#process', num: '05' },
    { label: 'AI + Creative Hub', href: '#ai-creative', num: '06' },
    { label: 'Creative Playground', href: '#playground', num: '07' },
    { label: 'Tools Matrix', href: '#tools', num: '08' },
    { label: 'Learning Roadmap', href: '#journey', num: '09' },
    { label: 'Contact & Inquire', href: '#contact', num: '10' },
  ];

  const handleLinkClick = (href: string) => {
    onClose();
    const lenis = (window as any).__lenis;
    if (lenis) {
      setTimeout(() => {
        lenis.scrollTo(href, { duration: 1.4 });
      }, 250);
    } else {
      const el = document.querySelector(href);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 250);
      }
    }
  };

  return (
    <div
      ref={overlayRef}
      style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)' }}
      className="fixed inset-0 z-[9999] bg-[#08080a] text-white flex flex-col justify-between p-6 sm:p-10 overflow-y-auto"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-white/10 pb-5">
        <div className="flex items-center space-x-3">
          <BrandSymbol size={32} />
          <div>
            <div className="font-display tracking-[0.16em] text-xs uppercase font-bold text-white">
              {SITE_SETTINGS.brandName}
            </div>
            <div className="text-[9px] font-mono-meta tracking-wider text-[#f26522] uppercase font-medium">
              {SITE_SETTINGS.tagline}
            </div>
          </div>
        </div>

        <button
          onClick={onClose}
          data-cursor-text="CLOSE"
          className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:border-[#f26522] transition-colors bg-[#13131a]"
          aria-label="Close mobile menu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Navigation Links */}
      <div className="my-auto py-6">
        <nav ref={linksRef} className="space-y-3 sm:space-y-4">
          {navLinks.map((item) => (
            <div key={item.num} className="overflow-hidden group">
              <button
                onClick={() => handleLinkClick(item.href)}
                className="w-full flex items-baseline justify-between text-left group-hover:text-[#f26522] transition-colors duration-300"
              >
                <div className="flex items-baseline space-x-3">
                  <span className="font-mono-meta text-xs tracking-widest text-white/30 group-hover:text-[#f26522]">
                    {item.num}
                  </span>
                  <span className="font-display text-xl sm:text-3xl font-bold tracking-tight uppercase">
                    {item.label}
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-white/20 group-hover:text-[#f26522] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
              </button>
            </div>
          ))}
        </nav>
      </div>

      {/* Footer Info & Social Links */}
      <div ref={infoRef} className="border-t border-white/10 pt-6 space-y-5">
        {/* Social Links Row */}
        <div className="flex flex-wrap gap-2">
          {SITE_SETTINGS.socials.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1 rounded-full bg-white/[0.03] border border-white/10 text-[11px] font-mono-meta text-white/70 hover:text-[#f26522] hover:border-[#f26522]/40 transition-colors"
            >
              {social.name}
            </a>
          ))}
        </div>

        {/* Contact & CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <a
            href={`mailto:${SITE_SETTINGS.email}`}
            className="text-xs font-mono-meta text-white/60 hover:text-[#f26522] transition-colors flex items-center space-x-2"
          >
            <Mail className="w-3.5 h-3.5 text-[#f26522]" />
            <span>{SITE_SETTINGS.email}</span>
          </a>

          <MagneticButton
            onClick={() => {
              onClose();
              onOpenInquiry();
            }}
            cursorText="START"
            className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#f26522] text-white font-display text-xs uppercase tracking-widest font-bold hover:bg-white hover:text-[#08080a] transition-colors duration-300 flex items-center justify-center space-x-2"
          >
            <span>Let&apos;s Work Together</span>
            <Send className="w-3.5 h-3.5" />
          </MagneticButton>
        </div>
      </div>
    </div>
  );
}
