'use client';

import React, { useState, useEffect } from 'react';
import MagneticButton from './MagneticButton';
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
            ? 'py-2.5 sm:py-3 bg-paper border-b border-line'
            : 'py-3.5 sm:py-5 bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3.5 xs:px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-3 sm:gap-6 lg:gap-10">
          {/* Brand Logo on the Left */}
          <a
            href="#"
            onClick={(e) => handleNavClick(e, '#')}
            data-cursor-text="HOME"
            className="flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text rounded-lg"
            aria-label="Sakib's Creation — Home"
          >
            <BrandLogo symbolSize={34} />
          </a>

          {/* Clean Navigation Pill (Desktop) */}
          <nav
            aria-label="Main Navigation"
            className="hidden lg:flex items-center space-x-1 bg-card px-4 py-1.5 rounded-full border border-line"
          >
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={(e) => handleNavClick(e, item.href)}
                data-cursor-text={item.label.toUpperCase()}
                className="px-3.5 py-1 text-xs font-mono-meta tracking-[0.12em] text-ink-2 hover:text-ink uppercase transition-colors duration-200 relative group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text rounded-md"
              >
                <span>{item.label}</span>
                <span className="absolute bottom-0 left-3.5 right-3.5 h-[1.5px] bg-orange scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-center" />
              </button>
            ))}
          </nav>

          {/* Right Action Elements (Desktop): Primary CTA */}
          <div className="hidden lg:flex items-center space-x-3 flex-shrink-0">
            <MagneticButton
              onClick={onOpenInquiry}
              cursorText="HIRE"
              strength={0.2}
              className="group px-4 py-2 rounded-full border border-ink bg-ink hover:bg-orange hover:border-orange text-paper hover:text-on-orange font-display text-xs uppercase tracking-[0.08em] font-bold transition-[color,background-color,border-color] duration-250 flex items-center space-x-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text"
            >
              <span>Let&apos;s Work Together</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-[2px] group-hover:-translate-y-[1px] transition-transform duration-200 shrink-0" />
            </MagneticButton>
          </div>

          {/* Mobile & Tablet Action Bar (Optimized for 320px–414px) */}
          <div className="flex items-center space-x-2 xs:space-x-3 lg:hidden shrink-0">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              data-cursor-text="MENU"
              className="w-11 h-11 min-h-[44px] min-w-[44px] rounded-full border border-line flex items-center justify-center text-ink hover:text-orange-text hover:border-ink transition-colors bg-card cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text"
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
