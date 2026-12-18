'use client';

import React, { useState, useEffect } from 'react';
import MobileMenu from './MobileMenu';
import BrandLogo from './BrandLogo';
import Container from './Container';
import { Menu } from 'lucide-react';

interface NavbarProps {
  onOpenInquiry: () => void;
}

const NAV_ITEMS = [
  { label: 'Websites', href: '#work' },
  { label: 'Graphic design', href: '#design' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
] as const;

function formatChattogramTime(): string {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Dhaka',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(new Date());
}

export default function Navbar({ onOpenInquiry }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [chattogramTime, setChattogramTime] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const updateTime = () => {
      setChattogramTime(formatChattogramTime());
    };

    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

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
          isScrolled ? 'pt-3' : 'pt-4 sm:pt-5'
        }`}
      >
        <Container className={isScrolled ? 'px-2 sm:px-8 lg:px-10' : ''}>
          <div
            className={`flex items-center justify-between gap-2 sm:gap-4 transition-all duration-300 ${
              isScrolled
                ? 'px-3 sm:px-6 py-2 rounded-full bg-paper/95 [@supports(backdrop-filter:blur(1px))]:bg-white/55 [@supports(-webkit-backdrop-filter:blur(1px))]:bg-white/55 backdrop-blur-[18px] backdrop-saturate-[1.6] border border-white/85 shadow-[0_8px_30px_rgba(60,40,20,0.08),inset_0_1px_0_rgba(255,255,255,0.9)]'
                : 'px-0 py-1.5 rounded-full bg-transparent border border-transparent'
            }`}
          >
          {/* Left: Wordmark (Sakib's Creation, no tagline) */}
          <a
            href="#"
            onClick={(e) => handleNavClick(e, '#')}
            className="min-w-0 shrink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text rounded-lg"
            aria-label="Sakib's Creation — Home"
          >
            <BrandLogo symbolSize={36} showTagline={false} />
          </a>

          {/* Center: Clean Sans Links + Live Chattogram Time Pill */}
          <div className="hidden md:flex items-center gap-5 lg:gap-7">
            <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-6">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="font-body text-sm font-medium text-ink-2 hover:text-ink transition-colors duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text rounded-md py-1"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {chattogramTime && (
              <div
                className="hidden xl:inline-flex items-center gap-2 px-3 py-1 rounded-full bg-paper-2 border border-line font-body text-xs text-ink-2 whitespace-nowrap"
                aria-label={`Local time in Chattogram: ${chattogramTime}`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-success shrink-0" aria-hidden="true" />
                <span>Chattogram &middot; {chattogramTime}</span>
              </div>
            )}
          </div>

          {/* Right: Dark Pill "Let's talk" (480px+) + Mobile Menu Trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenInquiry}
              className="hidden min-[480px]:inline-flex items-center justify-center h-10 px-5 rounded-full bg-ink hover:bg-orange text-paper hover:text-on-orange font-body text-xs font-semibold transition-colors duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text"
            >
              Let&apos;s talk
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              className="w-11 h-11 min-h-[44px] min-w-[44px] lg:hidden rounded-full border border-line flex items-center justify-center text-ink hover:border-ink transition-colors bg-card cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-text"
              aria-label="Open navigation menu"
              aria-expanded={isMobileMenuOpen}
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
          </div>
        </Container>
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
