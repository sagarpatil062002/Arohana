import React from 'react';
import { clsx } from 'clsx';

interface SectionHeadingProps {
  number?: string;
  tag?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  number,
  tag,
  title,
  subtitle,
  align = 'left',
  className,
}: SectionHeadingProps) {
  const isCentered = align === 'center';

  return (
    <div
      className={clsx(
        'mb-12 md:mb-16',
        isCentered ? 'text-center max-w-3xl mx-auto' : 'max-w-3xl',
        className
      )}
    >
      {(number || tag) && (
        <div className="inline-flex items-center gap-3 mb-4 text-xs font-semibold tracking-widest uppercase text-terracotta">
          {number && <span className="font-mono">{number}</span>}
          {number && tag && <span className="text-borderWarm">/</span>}
          {tag && <span>{tag}</span>}
        </div>
      )}

      <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal tracking-tight leading-editorial mb-4 text-charcoal editorial-serif">
        {title}
      </h2>

      {subtitle && (
        <p className="text-base md:text-lg font-light leading-relaxed text-neutralGrey">
          {subtitle}
        </p>
      )}
    </div>
  );
}
