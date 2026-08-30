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
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Work', href: '#work' },
    { label: 'Services', href: '#services' },
    { label: 'Playground', href: '#playground' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    const lenis = (window as any).__lenis;
    if (lenis) {
      lenis.scrollTo(href, { duration: 1.4 });
    } else {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 select-none ${
          isScrolled
            ? 'py-2.5 sm:py-3 bg-[#08080a]/90 backdrop-blur-xl border-b border-white/[0.06] shadow-xl shadow-black/70'
            : 'py-4 sm:py-5 bg-transparent border-b border-transparent'
        }`}
      >
        {/* Subtle Ambient Radial Glow Behind Header */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[520px] h-[120px] bg-[#f26522]/[0.045] rounded-full blur-[90px] pointer-events-none -z-10"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-6 lg:gap-10">
          {/* Official Brand Logo on the Left */}
          <a
            href="#"
            onClick={(e) => handleNavClick(e, '#')}
            data-cursor-text="HOME"
            className="flex-shrink-0"
          >
            <BrandLogo symbolSize={36} />
          </a>

          {/* Compact, Refined Navigation Pill (Desktop) with Generous Breathing Room */}
          <nav className="hidden lg:flex items-center space-x-1 bg-[#0f0f14]/80 backdrop-blur-xl px-3 py-1 rounded-full border border-white/[0.08] shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={(e) => handleNavClick(e, item.href)}
                data-cursor-text={item.label.toUpperCase()}
                className="px-3 py-1 text-[11px] font-mono-meta tracking-[0.12em] text-white/60 hover:text-white uppercase transition-colors duration-200 relative group cursor-pointer"
              >
                <span>{item.label}</span>
                <span className="absolute bottom-0.5 left-3 right-3 h-[1px] bg-[#f26522] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-center" />
              </button>
            ))}
          </nav>

          {/* Right Action Elements: Desktop Audio & Elegant Fitted CTA */}
          <div className="hidden lg:flex items-center space-x-3 flex-shrink-0">
            <AudioAmbience />

            <MagneticButton
              onClick={onOpenInquiry}
              cursorText="HIRE"
              strength={0.2}
              className="group px-3.5 py-1.5 rounded-full border border-[#f26522]/50 hover:border-[#f26522] bg-[#f26522]/[0.08] hover:bg-[#f26522]/20 text-[#f26522] hover:text-white font-display text-[10.5px] uppercase tracking-[0.08em] font-bold transition-all duration-250 shadow-[0_0_12px_rgba(242,101,34,0.1)] hover:shadow-[0_0_20px_rgba(242,101,34,0.3)] flex items-center space-x-1.5 cursor-pointer"
            >
              <span>Let&apos;s Work Together</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-[3px] group-hover:-translate-y-[1px] transition-transform duration-250 shrink-0" />
            </MagneticButton>
          </div>

          {/* Mobile & Tablet Bar */}
          <div className="flex items-center space-x-3 lg:hidden">
            <AudioAmbience />
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              data-cursor-text="MENU"
              className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/80 hover:text-[#f26522] hover:border-[#f26522]/60 transition-colors bg-[#111116] cursor-pointer"
              aria-label="Open navigation menu"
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

