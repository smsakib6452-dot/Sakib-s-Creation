'use client';

import React from 'react';
import { SITE_SETTINGS } from '@/data/content';
import { ArrowUp } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'Home', href: '#' },
    { label: 'About', href: '#about' },
    { label: 'Work', href: '#work' },
    { label: 'Services', href: '#services' },
    { label: 'Process', href: '#process' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="relative w-full py-14 sm:py-20 px-5 sm:px-8 lg:px-16 bg-[#08080a] border-t border-white/10 select-none">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Top Row: Brand Signature & Back to Top */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-white/10">
          <BrandLogo symbolSize={40} />

          <div className="flex items-center space-x-6">
            <button
              onClick={scrollToTop}
              data-cursor-text="TOP"
              className="flex items-center space-x-2.5 px-4 py-2 rounded-full border border-white/15 bg-white/[0.03] hover:border-[#f26522] hover:bg-[#f26522]/10 text-white/80 hover:text-[#f26522] text-xs font-mono-meta tracking-wider uppercase transition-all duration-250 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f26522]"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Navigation Grid */}
        <div className="flex flex-wrap gap-x-8 gap-y-3 text-xs font-mono-meta">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-white/70 hover:text-[#f26522] uppercase tracking-wider transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Bottom Legal & Brand Statement */}
        <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono-meta text-white/50">
          <div>
            <span>&copy; {new Date().getFullYear()} {SITE_SETTINGS.brandName}. All rights reserved.</span>
          </div>

          <div className="text-[#f26522] font-semibold tracking-wider uppercase">
            <span>WHERE CREATIVITY MEETS PRECISION</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
