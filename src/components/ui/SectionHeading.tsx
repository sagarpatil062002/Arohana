import React from 'react';
import { TagPill } from './TagPill';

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
        <div className="max-w-3xl space-y-4">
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
        </div>
        {rightElement && <div className="flex-shrink-0">{rightElement}</div>}
      </div>
    );
  }

  if (align === 'center') {
    return (
      <div className={`text-center max-w-3xl mx-auto space-y-5 mb-16 md:mb-20 ${className}`}>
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
          <p className="text-base sm:text-lg text-stodio-muted font-normal leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className={`space-y-4 max-w-3xl mb-14 md:mb-16 ${className}`}>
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
    </div>
  );
}
