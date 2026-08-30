'use client';

import React from 'react';
import { SITE_SETTINGS } from '@/data/content';
import { ArrowUp, Sparkles, Heart } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';

export default function Footer() {
  const scrollToTop = () => {
    const lenis = (window as any).__lenis;
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.6 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Work', href: '#work' },
    { label: 'Services', href: '#services' },
    { label: 'Process', href: '#process' },
    { label: 'AI + Creative', href: '#ai-creative' },
    { label: 'Playground', href: '#playground' },
    { label: 'Tools', href: '#tools' },
    { label: 'Journey', href: '#journey' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="relative w-full py-16 sm:py-24 px-5 sm:px-8 lg:px-16 bg-[#08080a] border-t border-white/10 select-none">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Top Row: Brand Signature & Back to Top */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-10 border-b border-white/10">
          <BrandLogo symbolSize={42} />

          <div className="flex items-center space-x-6">
            <button
              onClick={scrollToTop}
              data-cursor-text="TOP"
              className="flex items-center space-x-3 px-5 py-2.5 rounded-full border border-white/15 bg-white/[0.03] hover:border-[#f26522] hover:bg-[#f26522]/10 text-white/80 hover:text-[#f26522] text-xs font-mono-meta tracking-wider uppercase transition-all duration-300 group"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Middle Navigation Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 text-xs font-mono-meta">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-white/60 hover:text-[#f26522] uppercase tracking-wider transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Bottom Legal & Colophon */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono-meta text-white/40">
          <div className="flex items-center space-x-2">
            <span>&copy; {new Date().getFullYear()} {SITE_SETTINGS.brandName}. All rights reserved.</span>
          </div>

          <div className="flex items-center space-x-3 text-[#f26522] font-semibold">
            <span>WHERE CREATIVITY MEETS PRECISION</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
