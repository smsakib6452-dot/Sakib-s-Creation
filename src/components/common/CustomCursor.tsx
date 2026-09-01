'use client';

import React, { useEffect, useState, useRef, useSyncExternalStore } from 'react';

function subscribeToMedia(callback: () => void) {
  if (typeof window === 'undefined') return () => {};
  const m1 = window.matchMedia('(pointer: fine)');
  const m2 = window.matchMedia('(prefers-reduced-motion: reduce)');
  m1.addEventListener('change', callback);
  m2.addEventListener('change', callback);
  return () => {
    m1.removeEventListener('change', callback);
    m2.removeEventListener('change', callback);
  };
}

function getCursorSnapshot() {
  if (typeof window === 'undefined') return false;
  const isFinePointer = window.matchMedia('(pointer: fine)').matches && !('ontouchstart' in window);
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return isFinePointer && !prefersReducedMotion;
}

function getServerSnapshot() {
  return false;
}

export default function CustomCursor() {
  const isEnabled = useSyncExternalStore(subscribeToMedia, getCursorSnapshot, getServerSnapshot);
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [cursorText, setCursorText] = useState('');
  const [isClicking, setIsClicking] = useState(false);

  useEffect(() => {
    if (!isEnabled) return;
    document.body.classList.add('has-custom-cursor');

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let cursorX = mouseX;
    let cursorY = mouseY;
    let dotX = mouseX;
    let dotY = mouseY;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactiveEl = target.closest(
        'a, button, [role="button"], input, textarea, select, [data-cursor], [data-cursor-text]'
      ) as HTMLElement | null;

      if (interactiveEl) {
        setIsHovered(true);
        const text =
          interactiveEl.getAttribute('data-cursor-text') ||
          interactiveEl.getAttribute('data-cursor') ||
          '';
        setCursorText(text);
      } else {
        setIsHovered(false);
        setCursorText('');
      }
    };

    const onMouseDown = () => setIsClicking(true);
    const onMouseUp = () => setIsClicking(false);
    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    let animationFrameId: number;

    const render = () => {
      cursorX += (mouseX - cursorX) * 0.18;
      cursorY += (mouseY - cursorY) * 0.18;

      dotX += (mouseX - dotX) * 0.65;
      dotY += (mouseY - dotY) * 0.65;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`;
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dotX}px, ${dotY}px, 0)`;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      cancelAnimationFrame(animationFrameId);
      document.body.classList.remove('has-custom-cursor');
    };
  }, [isEnabled]);

  if (!isEnabled) return null;

  return (
    <div
      className={`fixed top-0 left-0 pointer-events-none z-[99999] transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
      aria-hidden="true"
    >
      {/* Outer Follower Ring */}
      <div
        ref={cursorRef}
        className={`absolute -top-6 -left-6 rounded-full flex items-center justify-center pointer-events-none transition-[width,height,background-color,border-color] duration-300 ease-out will-change-transform ${
          cursorText
            ? 'w-24 h-24 -top-12 -left-12 bg-[#f26522] text-white shadow-xl shadow-[#f26522]/30 backdrop-blur-sm'
            : isHovered
            ? 'w-14 h-14 -top-7 -left-7 border border-[#f26522] bg-[#f26522]/15 backdrop-blur-[2px] scale-110'
            : isClicking
            ? 'w-10 h-10 -top-5 -left-5 border border-[#f26522]/80 bg-transparent scale-90'
            : 'w-10 h-10 -top-5 -left-5 border border-white/30 bg-transparent'
        }`}
      >
        {cursorText && (
          <span className="text-[10px] font-mono-meta tracking-widest uppercase font-bold text-center px-2 select-none animate-fade-in">
            {cursorText}
          </span>
        )}
      </div>

      {/* Center Dot */}
      <div
        ref={dotRef}
        className={`absolute -top-1 -left-1 w-2 h-2 rounded-full pointer-events-none transition-transform duration-200 ease-out will-change-transform ${
          cursorText
            ? 'opacity-0 scale-0'
            : isHovered
            ? 'bg-[#f26522] scale-125'
            : isClicking
            ? 'bg-[#f26522] scale-150'
            : 'bg-[#f26522]'
        }`}
      />
    </div>
  );
}
