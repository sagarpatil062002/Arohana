'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { EASE_PREMIUM } from '@/lib/motion';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

export type RollingTextDirection = 'down' | 'up';

export interface RollingTextButtonProps {
  children: string;
  href?: string;
  external?: boolean;
  direction?: RollingTextDirection;
  staggerCharacters?: boolean;
  staggerMultiplier?: number;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  onClick?: React.MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  'aria-label'?: string;
  className?: string;
  variant?: 'red' | 'white' | 'dark' | 'ghost' | 'nav';
  size?: 'sm' | 'md' | 'lg';
  icon?: 'arrow' | 'upRight' | 'dot' | 'none';
}

/**
 * RollingTextButton — Motion UI (@motion/button-rolling-text-stagger)
 * Duplicates button label, splits into characters and rolls into place with a staggered wave on hover or keyboard focus.
 * https://motion.dev/ui/buttons
 */
export function RollingTextButton({
  children,
  href,
  external = false,
  direction = 'down',
  staggerCharacters = true,
  staggerMultiplier = 1,
  type = 'button',
  disabled = false,
  onClick,
  'aria-label': ariaLabel,
  className = '',
  variant = 'red',
  size = 'md',
  icon = 'arrow',
}: RollingTextButtonProps) {
  const [isHovered, setIsHovered] = useState(false);
  const prefersReduced = usePrefersReducedMotion();

  const variantStyles = {
    red: 'bg-[#DE322D] hover:bg-[#C5221E] text-white shadow-glow border border-[#DE322D]/30',
    white: 'bg-white text-[#0A0A0A] hover:bg-neutral-100 border border-white/20 font-semibold shadow-sm',
    dark: 'bg-[#0A0A0A] border border-white/15 text-white hover:border-[#DE322D] hover:bg-[#161616] shadow-sm',
    ghost: 'bg-transparent border border-white/15 text-white hover:bg-white/5 hover:border-[#DE322D]',
    nav: 'bg-white border border-white/20 text-[#0A0A0A] hover:border-[#DE322D] hover:bg-neutral-50 shadow-sm',
  };

  const sizeStyles = {
    sm: 'h-9 px-4 text-xs',
    md: 'h-11 px-5 text-xs sm:text-sm',
    lg: 'h-13 px-7 py-3.5 text-sm sm:text-base font-medium',
  };

  // Split label into characters
  const characters = children.split('');

  // Slower, editorial-grade duration and stagger
  const transition = (i: number) => ({
    duration: 0.38,
    ease: EASE_PREMIUM,
    delay: prefersReduced ? 0 : i * 0.018 * staggerMultiplier,
  });

  const isIncomingFromTop = direction === 'down';

  const renderRollingContent = () => {
    if (prefersReduced || !staggerCharacters) {
      return (
        <span className="relative inline-block overflow-hidden">
          <motion.span
            className="inline-block"
            animate={{
              y: isHovered ? (isIncomingFromTop ? '100%' : '-100%') : '0%',
            }}
            transition={{ duration: 0.3, ease: EASE_PREMIUM }}
          >
            {children}
          </motion.span>
          <motion.span
            className="absolute inset-0 inline-block"
            initial={{ y: isIncomingFromTop ? '-100%' : '100%' }}
            animate={{
              y: isHovered ? '0%' : isIncomingFromTop ? '-100%' : '100%',
            }}
            transition={{ duration: 0.3, ease: EASE_PREMIUM }}
            aria-hidden="true"
          >
            {children}
          </motion.span>
        </span>
      );
    }

    return (
      <span className="relative inline-flex items-center overflow-hidden py-0.5 leading-none" aria-hidden="true">
        {/* Primary Stack */}
        <span className="inline-flex">
          {characters.map((char, i) => (
            <motion.span
              key={`curr-${i}`}
              className="inline-block whitespace-pre"
              animate={{
                y: isHovered ? (isIncomingFromTop ? '100%' : '-100%') : '0%',
              }}
              transition={transition(i)}
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </span>

        {/* Incoming Duplicate Stack */}
        <span className="absolute inset-0 inline-flex" aria-hidden="true">
          {characters.map((char, i) => (
            <motion.span
              key={`inc-${i}`}
              className="inline-block whitespace-pre"
              initial={{ y: isIncomingFromTop ? '-100%' : '100%' }}
              animate={{
                y: isHovered ? '0%' : isIncomingFromTop ? '-100%' : '100%',
              }}
              transition={transition(i)}
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </span>
      </span>
    );
  };

  const content = (
    <span className="flex items-center gap-2.5 font-medium tracking-tight whitespace-nowrap">
      {icon === 'dot' && (
        <span className="w-2 h-2 rounded-full bg-[#DE322D] animate-pulse flex-shrink-0" />
      )}

      {renderRollingContent()}

      {icon === 'arrow' && (
        <motion.span
          animate={{ x: isHovered ? 4 : 0 }}
          transition={{ duration: 0.3, ease: EASE_PREMIUM }}
          className="inline-flex items-center"
        >
          <ArrowRight className="w-3.5 h-3.5 flex-shrink-0" />
        </motion.span>
      )}

      {icon === 'upRight' && (
        <motion.span
          animate={{
            x: isHovered ? 2 : 0,
            y: isHovered ? -2 : 0,
          }}
          transition={{ duration: 0.3, ease: EASE_PREMIUM }}
          className="inline-flex items-center"
        >
          <ArrowUpRight className="w-3.5 h-3.5 flex-shrink-0" />
        </motion.span>
      )}
    </span>
  );

  const baseClasses = `group relative inline-flex items-center justify-center rounded-full hover:rounded-2xl transition-all duration-300 ease-editorial active:scale-[0.98] font-sans cursor-pointer select-none overflow-hidden ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel || children}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocus={() => setIsHovered(true)}
          onBlur={() => setIsHovered(false)}
          onClick={onClick}
          className={baseClasses}
        >
          {content}
        </a>
      );
    }
    return (
      <Link
        href={href}
        aria-label={ariaLabel || children}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => setIsHovered(true)}
        onBlur={() => setIsHovered(false)}
        onClick={onClick}
        className={baseClasses}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel || children}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      className={`${baseClasses} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      {content}
    </button>
  );
}
