'use client';

import React, { useEffect, useState } from 'react';
import BrandLogo from '../common/BrandLogo';

const FOOTER_PAGES = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Process', href: '#process' },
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

export default function Footer() {
  const [chattogramTime, setChattogramTime] = useState<string | null>(null);

  useEffect(() => {
    const updateTime = () => {
      setChattogramTime(formatChattogramTime());
    };

    const raf = requestAnimationFrame(updateTime);
    const interval = setInterval(updateTime, 60000);
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(interval);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative w-full bg-ink text-paper border-t border-paper/15 py-14 md:py-20 px-5 sm:px-8 lg:px-10">
      <div className="max-w-[1240px] mx-auto space-y-12">
        {/* 3-Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-paper/15">
          {/* Column 1: Wordmark + Brand Line */}
          <div className="md:col-span-5 space-y-3">
            <div className="[&_span]:!text-paper [&_span:nth-child(2)]:!text-orange-on-dark">
              <BrandLogo symbolSize={36} showTagline={false} />
            </div>
            <p className="font-body text-sm text-paper/75">
              From sketch to launch.
            </p>
          </div>

          {/* Column 2: Pages */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-body text-sm font-semibold text-paper">Pages</h3>
            <ul className="space-y-2">
              {FOOTER_PAGES.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="inline-flex items-center min-h-[32px] font-body text-sm text-paper/75 hover:text-paper hover:underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-on-dark rounded-sm"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Status */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="font-body text-sm font-semibold text-paper">Status</h3>
            <div className="space-y-2 font-body text-sm text-paper/75">
              <div className="flex items-center gap-2 text-paper">
                <span className="w-2 h-2 rounded-full bg-success shrink-0" aria-hidden="true" />
                <span>Available for work</span>
              </div>
              <p>Remote, worldwide</p>
              {chattogramTime && (
                <p>Chattogram local time &middot; {chattogramTime}</p>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-body text-sm text-paper/75">
          <span>&copy; 2026 Sakib&apos;s Creation &middot; Md Shahidul Alam Sakib</span>

          <button
            type="button"
            onClick={scrollToTop}
            className="min-h-[44px] inline-flex items-center font-body text-sm text-paper/75 hover:text-paper hover:underline underline-offset-4 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-on-dark rounded-sm"
          >
            Back to top &uarr;
          </button>
        </div>
      </div>
    </footer>
  );
}
