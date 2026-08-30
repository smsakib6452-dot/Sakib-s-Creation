'use client';

import React, { useState, useEffect } from 'react';
import { SITE_SETTINGS } from '@/data/content';
import MagneticButton from './MagneticButton';
import AudioAmbience from './AudioAmbience';
import MobileMenu from './MobileMenu';
import BrandLogo from './BrandLogo';
import { Menu, Sparkles } from 'lucide-react';

interface NavbarProps {
  onOpenInquiry: () => void;
}

export default function Navbar({ onOpenInquiry }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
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
    { label: 'Process', href: '#process' },
    { label: 'AI + Creative', href: '#ai-creative' },
    { label: 'Playground', href: '#playground' },
    { label: 'Tools', href: '#tools' },
    { label: 'Journey', href: '#journey' },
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
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? 'py-3 bg-[#08080a]/90 backdrop-blur-xl border-b border-white/[0.08] shadow-2xl shadow-black/80'
            : 'py-5 bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between">
          {/* Official Brand Logo & Wordmark */}
          <a
            href="#"
            onClick={(e) => handleNavClick(e, '#')}
            data-cursor-text="HOME"
          >
            <BrandLogo symbolSize={38} />
          </a>

          {/* Desktop Navigation Links with Lenis smooth scroll */}
          <nav className="hidden lg:flex items-center space-x-1 bg-[#13131a]/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 shadow-lg shadow-black/40">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={(e) => handleNavClick(e, item.href)}
                data-cursor-text={item.label.toUpperCase()}
                className="px-3 py-1 text-[11px] font-mono-meta tracking-wider text-white/70 hover:text-white uppercase transition-colors relative group select-none"
              >
                <span>{item.label}</span>
                <span className="absolute bottom-0.5 left-3 right-3 h-[1.5px] bg-[#f26522] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </button>
            ))}
          </nav>

          {/* Right Action Elements: Sound Ambient & CTA */}
          <div className="hidden sm:flex items-center space-x-4">
            {/* Audio Toggle */}
            <AudioAmbience />

            {/* Let's Work Together CTA */}
            <MagneticButton
              onClick={onOpenInquiry}
              cursorText="HIRE"
              strength={0.3}
              className="px-5 py-2 rounded-full border border-[#f26522]/60 bg-[#f26522]/10 hover:bg-[#f26522] text-[#f26522] hover:text-white font-display text-xs uppercase tracking-widest font-bold transition-all duration-300 shadow-sm hover:shadow-lg hover:shadow-[#f26522]/30"
            >
              Let&apos;s Work Together
            </MagneticButton>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex items-center space-x-3 lg:hidden">
            <AudioAmbience />
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              data-cursor-text="MENU"
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:text-[#f26522] hover:border-[#f26522] transition-colors bg-[#13131a]"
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
