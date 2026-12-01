'use client';

import React from 'react';

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  asLink?: boolean;
  href?: string;
  target?: string;
  rel?: string;
  cursorText?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
}

export default function MagneticButton({
  children,
  className = '',
  strength: _strength,
  asLink = false,
  href = '#',
  cursorText: _cursorText,
  onClick,
  ...props
}: MagneticButtonProps) {
  void _strength;
  void _cursorText;

  if (asLink) {
    return (
      <a
        href={href}
        onClick={onClick}
        className={`relative inline-flex items-center justify-center select-none overflow-hidden ${className}`}
        {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        <span className="relative z-10 flex items-center justify-center w-full h-full">
          {children}
        </span>
      </a>
    );
  }

  return (
    <button
      type={props.type || 'button'}
      onClick={onClick}
      className={`relative inline-flex items-center justify-center select-none overflow-hidden ${className}`}
      {...props}
    >
      <span className="relative z-10 flex items-center justify-center w-full h-full">
        {children}
      </span>
    </button>
  );
}
