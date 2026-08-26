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
      <div className={`flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 md:mb-20 ${className}`}>
        <ScrollReveal variant="slide-up" duration={650} className="max-w-3xl space-y-4">
          <div className="flex items-center gap-3">
            {number && (
              <span className="text-xs font-mono text-stodio-red font-medium">
                [{number}]
              </span>
            )}
            {tag && <TagPill>{tag}</TagPill>}
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal tracking-tighter text-stodio-white leading-[1.08]">
            {title}
          </h2>
          {subtitle && (
            <p className="text-base sm:text-lg text-stodio-muted font-normal leading-relaxed max-w-2xl">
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

  if (align === 'center') {
    return (
      <ScrollReveal
        variant="slide-up"
        duration={650}
        className={`text-center space-y-4 max-w-3xl mx-auto mb-16 md:mb-20 ${className}`}
      >
        <div className="flex items-center justify-center gap-3">
          {number && (
            <span className="text-xs font-mono text-stodio-red font-medium">
              [{number}]
            </span>
          )}
          {tag && <TagPill>{tag}</TagPill>}
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal tracking-tighter text-stodio-white leading-[1.08]">
          {title}
        </h2>
        {subtitle && (
          <p className="text-base sm:text-lg text-stodio-muted font-normal leading-relaxed max-w-2xl mx-auto">
            {subtitle}
          </p>
        )}
      </ScrollReveal>
    );
  }

  return (
    <ScrollReveal
      variant="slide-up"
      duration={650}
      className={`space-y-4 max-w-3xl mb-14 md:mb-16 ${className}`}
    >
      <div className="flex items-center gap-3">
        {number && (
          <span className="text-xs font-mono text-stodio-red font-medium">
            [{number}]
          </span>
        )}
        {tag && <TagPill>{tag}</TagPill>}
      </div>
      <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal tracking-tighter text-stodio-white leading-[1.08]">
        {title}
      </h2>
      {subtitle && (
        <p className="text-base sm:text-lg text-stodio-muted font-normal leading-relaxed">
          {subtitle}
        </p>
      )}
    </ScrollReveal>
  );
}
