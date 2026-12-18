'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';

const ANCHOR_POINTS = [
  { left: '0%', top: '59.21986%' }, // (0, 334)
  { left: '50.08606%', top: '0%' }, // (291, 0)
  { left: '100%', top: '18.43972%' }, // (581, 104)
] as const;

const BEZIER_HANDLES = [
  { left: '34.59552%', top: '-4.60993%' }, // (201, -26)
  { left: '65.57659%', top: '4.60993%' }, // (381, 26)
] as const;

const CORNER_HANDLES = [
  { left: '0%', top: '0%' },
  { left: '100%', top: '0%' },
  { left: '0%', top: '100%' },
  { left: '100%', top: '100%' },
] as const;

export default function HeroPortraitFrame() {
  const [started, setStarted] = useState(false);
  const [showHandles, setShowHandles] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const raf = requestAnimationFrame(() => {
        setStarted(true);
        setShowHandles(true);
      });
      return () => cancelAnimationFrame(raf);
    }

    const drawTimer = window.setTimeout(() => {
      setStarted(true);
    }, 200);

    const handlesTimer = window.setTimeout(() => {
      setShowHandles(true);
    }, 1300);

    return () => {
      window.clearTimeout(drawTimer);
      window.clearTimeout(handlesTimer);
    };
  }, []);

  return (
    <div
      className="relative w-full select-none"
      style={{ aspectRatio: '581 / 564' }}
    >
      {/* a) Soft Rounded Panel Behind Portrait */}
      <div
        aria-hidden="true"
        className="absolute pointer-events-none"
        style={{
          left: '3.78657%',
          top: '13.12057%',
          width: '93.63167%',
          height: '86.87943%',
          backgroundColor: '#EFE8DE',
          borderRadius: '24px 24px 0 0',
        }}
      />

      {/* b) Portrait Photo */}
      <div
        className="absolute pointer-events-none"
        style={{
          left: '0.68847%',
          top: '0.70922%',
          width: '96.38554%',
          height: '99.29078%',
        }}
      >
        <Image
          src="/images/sakib-portrait.webp"
          alt="Sakib, graphic designer and web developer in Chattogram"
          width={1612}
          height={1612}
          priority
          sizes="(min-width:1024px) 560px, 90vw"
          className="w-full h-full object-contain object-bottom"
        />
      </div>

      {/* c) Pen Path & Bezier Handle Lines */}
      <svg
        aria-hidden="true"
        viewBox="0 0 581 564"
        overflow="visible"
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        <g
          className={`transition-opacity duration-[250ms] ease-out motion-reduce:transition-none motion-reduce:opacity-100 ${
            showHandles ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <line
            x1={291}
            y1={0}
            x2={201}
            y2={-26}
            stroke="#1A1714"
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
          />
          <line
            x1={291}
            y1={0}
            x2={381}
            y2={26}
            stroke="#1A1714"
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
          />
        </g>

        <path
          d="M0 334 C 46 174, 201 -26, 291 0 C 381 26, 506 204, 581 104"
          stroke="#E8571A"
          strokeWidth={3}
          fill="none"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          pathLength={100}
          strokeDasharray={100}
          strokeDashoffset={started ? 0 : 100}
          className="motion-reduce:[stroke-dashoffset:0] motion-reduce:transition-none"
          style={{ transition: 'stroke-dashoffset 1.1s ease-out' }}
        />
      </svg>

      {/* d) Selection Box Frame */}
      <svg
        aria-hidden="true"
        viewBox="0 0 581 564"
        overflow="visible"
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        <rect
          x={0}
          y={0}
          width={581}
          height={564}
          fill="none"
          stroke="#1A1714"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* Fixed-Pixel Bezier Dots & Orange Anchor Squares */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 pointer-events-none transition-opacity duration-[250ms] ease-out motion-reduce:transition-none motion-reduce:opacity-100 ${
          showHandles ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {BEZIER_HANDLES.map((pos, idx) => (
          <span
            key={idx}
            className="absolute w-2 h-2 rounded-full bg-[#1A1714] -translate-x-1/2 -translate-y-1/2"
            style={{ left: pos.left, top: pos.top }}
          />
        ))}

        {ANCHOR_POINTS.map((pos, idx) => (
          <span
            key={idx}
            className="absolute w-[11px] h-[11px] bg-white border-[1.25px] border-[#E8571A] -translate-x-1/2 -translate-y-1/2"
            style={{ left: pos.left, top: pos.top }}
          />
        ))}
      </div>

      {/* Fixed-Pixel Corner Handles & Label */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        {CORNER_HANDLES.map((pos, idx) => (
          <span
            key={idx}
            className="absolute w-[9px] h-[9px] bg-white border-[1.25px] border-[#1A1714] -translate-x-1/2 -translate-y-1/2"
            style={{ left: pos.left, top: pos.top }}
          />
        ))}

        <span
          className="absolute left-0 font-body text-[12px] font-extrabold leading-none px-[7px] py-[3px] rounded-[3px]"
          style={{
            bottom: 'calc(100% + 4px)',
            backgroundColor: '#1A1714',
            color: '#F6F3EE',
          }}
        >
          Sakib.png
        </span>
      </div>
    </div>
  );
}
