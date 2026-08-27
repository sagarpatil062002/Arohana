'use client';

import React from 'react';
import { TagPill } from './TagPill';
import { ScrollReveal } from '@/components/motion/ScrollReveal';

interface SectionHeadingProps {
  tag?: string;
  number?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'split';
  className?: string;
  rightElement?: React.ReactNode;
}

export function SectionHeading({
  tag,
  number,
  title,
  subtitle,
  align = 'left',
  className = '',
  rightElement,
}: SectionHeadingProps) {
  if (align === 'split') {
    return (
      <div className={`flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 md:mb-16 text-left w-full ${className}`}>
        <ScrollReveal variant="slide-up" duration={650} className="w-full space-y-4 text-left">
          <div className="flex items-center gap-3">
            {number && (
              <span className="text-xs font-mono text-stodio-red font-semibold">
                [{number}]
              </span>
            )}
            {tag && <TagPill>{tag}</TagPill>}
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stodio-white leading-tight w-full text-left">
            {title}
          </h2>
          {subtitle && (
            <p className="text-base sm:text-lg text-stodio-muted font-normal leading-relaxed w-full text-left">
              {subtitle}
            </p>
          )}
        </ScrollReveal>
        {rightElement && (
          <ScrollReveal variant="slide-up" delay={150} duration={650} className="flex-shrink-0">
            {rightElement}
          </ScrollReveal>
        )}
      </div>
    );
  }

  // Consistent left-aligned structure for standard and previously-centered sections
  return (
    <ScrollReveal
      variant="slide-up"
      duration={650}
      className={`space-y-4 w-full mb-12 md:mb-16 text-left ${className}`}
    >
      <div className="flex items-center gap-3">
        {number && (
          <span className="text-xs font-mono text-stodio-red font-semibold">
            [{number}]
          </span>
        )}
        {tag && <TagPill>{tag}</TagPill>}
      </div>
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stodio-white leading-tight w-full text-left">
        {title}
      </h2>
      {subtitle && (
        <p className="text-base sm:text-lg text-stodio-muted font-normal leading-relaxed w-full text-left">
          {subtitle}
        </p>
      )}
    </ScrollReveal>
  );
}
