'use client';

import React, { useState, useEffect } from 'react';
import MagneticButton from './MagneticButton';
import AudioAmbience from './AudioAmbience';
import MobileMenu from './MobileMenu';
import BrandLogo from './BrandLogo';
import { Menu, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onOpenInquiry: () => void;
}

export default function Navbar({ onOpenInquiry }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '#' },
    { label: 'About', href: '#about' },
    { label: 'Work', href: '#work' },
    { label: 'Services', href: '#services' },
    { label: 'Process', href: '#process' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 select-none ${
          isScrolled
            ? 'py-2.5 sm:py-3 bg-[#08080a]/92 backdrop-blur-xl border-b border-white/[0.08] shadow-xl shadow-black/70'
            : 'py-3.5 sm:py-5 bg-transparent border-b border-transparent'
        }`}
      >
        {/* Subtle Ambient Glow Behind Header */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[520px] h-[100px] bg-[#f26522]/[0.04] rounded-full blur-[80px] pointer-events-none -z-10"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-3.5 xs:px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-3 sm:gap-6 lg:gap-10">
          {/* Brand Logo on the Left */}
          <a
            href="#"
            onClick={(e) => handleNavClick(e, '#')}
            data-cursor-text="HOME"
            className="flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f26522] rounded-lg"
            aria-label="Sakib's Creation — Home"
          >
            <BrandLogo symbolSize={34} />
          </a>

          {/* Clean Navigation Pill (Desktop) */}
          <nav
            aria-label="Main Navigation"
            className="hidden lg:flex items-center space-x-1 bg-[#0f0f14]/85 backdrop-blur-xl px-4 py-1.5 rounded-full border border-white/[0.08] shadow-[0_4px_24px_rgba(0,0,0,0.45)]"
          >
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={(e) => handleNavClick(e, item.href)}
                data-cursor-text={item.label.toUpperCase()}
                className="px-3.5 py-1 text-xs font-mono-meta tracking-[0.12em] text-white/70 hover:text-white uppercase transition-colors duration-200 relative group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f26522] rounded-md"
              >
                <span>{item.label}</span>
                <span className="absolute bottom-0 left-3.5 right-3.5 h-[1.5px] bg-[#f26522] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-center" />
              </button>
            ))}
          </nav>

          {/* Right Action Elements (Desktop): Ambient Sound & Primary CTA */}
          <div className="hidden lg:flex items-center space-x-3 flex-shrink-0">
            <AudioAmbience />

            <MagneticButton
              onClick={onOpenInquiry}
              cursorText="HIRE"
              strength={0.2}
              className="group px-4 py-2 rounded-full border border-[#f26522]/60 hover:border-[#f26522] bg-[#f26522]/[0.1] hover:bg-[#f26522] text-[#f26522] hover:text-white font-display text-xs uppercase tracking-[0.08em] font-bold transition-all duration-250 shadow-[0_0_14px_rgba(242,101,34,0.12)] hover:shadow-[0_0_24px_rgba(242,101,34,0.35)] flex items-center space-x-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f26522]"
            >
              <span>Let&apos;s Work Together</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-[2px] group-hover:-translate-y-[1px] transition-transform duration-200 shrink-0" />
            </MagneticButton>
          </div>

          {/* Mobile & Tablet Action Bar (Optimized for 320px–414px) */}
          <div className="flex items-center space-x-2 xs:space-x-3 lg:hidden shrink-0">
            <AudioAmbience />
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              data-cursor-text="MENU"
              className="w-11 h-11 min-h-[44px] min-w-[44px] rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:text-[#f26522] hover:border-[#f26522]/60 transition-colors bg-[#111116] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f26522]"
              aria-label="Open navigation menu"
              aria-expanded={isMobileMenuOpen}
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Menu Overlay */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        onOpenInquiry={onOpenInquiry}
      />
    </>
  );
}
