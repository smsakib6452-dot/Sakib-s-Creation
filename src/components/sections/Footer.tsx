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
    <footer className="relative w-full py-14 sm:py-20 px-5 sm:px-8 lg:px-16 bg-ink text-paper border-t border-paper/15 select-none">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Top Row: Brand Signature & Back to Top */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-paper/15">
          <div className="[&_span]:!text-paper [&_span:nth-child(2)]:!text-orange-on-dark">
            <BrandLogo symbolSize={40} />
          </div>

          <div className="flex items-center space-x-6">
            <button
              onClick={scrollToTop}
              data-cursor-text="TOP"
              className="flex items-center space-x-2.5 px-4 py-2 rounded-full border border-paper/20 bg-paper/[0.04] hover:border-orange-on-dark hover:bg-orange-on-dark/15 text-paper/85 hover:text-orange-on-dark text-xs font-mono-meta tracking-wider uppercase transition-all duration-250 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-on-dark"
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
              className="text-paper/75 hover:text-orange-on-dark uppercase tracking-wider transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Bottom Legal & Brand Statement */}
        <div className="pt-6 border-t border-paper/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono-meta text-paper/60">
          <div>
            <span>&copy; {new Date().getFullYear()} {SITE_SETTINGS.brandName}. All rights reserved.</span>
          </div>

          <div className="text-orange-on-dark font-semibold tracking-wider uppercase">
            <span>WHERE CREATIVITY MEETS PRECISION</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
