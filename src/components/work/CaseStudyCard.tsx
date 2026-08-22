import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { CaseStudy } from '@/types';

interface CaseStudyCardProps {
  caseStudy: CaseStudy;
  index?: number;
  featured?: boolean;
}

export function CaseStudyCard({ caseStudy, index, featured = false }: CaseStudyCardProps) {
  return (
    <article className="group flex flex-col bg-white hover:bg-peach border border-borderWarm hover:border-terracotta/50 transition-all duration-500 overflow-hidden shadow-subtle hover:shadow-hover">
      {/* Image Container */}
      <Link
        href={`/work/${caseStudy.slug}`}
        className="relative block aspect-[16/10] overflow-hidden bg-charcoal-dark"
      >
        <Image
          src={caseStudy.heroImage}
          alt={caseStudy.title}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-500" />
        
        {index !== undefined && (
          <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3 py-1 border border-borderWarm text-[11px] font-mono font-medium text-terracotta">
            {(index + 1).toString().padStart(2, '0')}
          </div>
        )}

        <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md p-2 border border-borderWarm text-charcoal group-hover:text-terracotta group-hover:border-terracotta/50 transition-all duration-300">
          <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
        </div>
      </Link>

      {/* Content Container */}
      <div className="p-6 sm:p-8 flex flex-col flex-grow justify-between">
        <div>
          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {caseStudy.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-[10px] uppercase font-semibold tracking-wider px-2.5 py-1 bg-cream text-neutralGrey border border-borderWarm"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Client Name */}
          <span className="text-xs font-mono text-terracotta uppercase tracking-widest block mb-2 font-medium">
            {caseStudy.title}
          </span>

          {/* Business Shift Headline */}
          <h3 className="text-lg sm:text-xl font-normal text-charcoal leading-snug mb-3 group-hover:text-terracotta-dark transition-colors editorial-serif">
            <Link href={`/work/${caseStudy.slug}`}>{caseStudy.subtitle}</Link>
          </h3>

          {/* Short Description */}
          <p className="text-xs sm:text-sm text-neutralGrey line-clamp-2 leading-relaxed mb-6">
            {caseStudy.situation[0]}
          </p>
        </div>

        {/* Action Link */}
        <div className="pt-4 border-t border-borderWarm flex items-center justify-between">
          <Link
            href={`/work/${caseStudy.slug}`}
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-charcoal group-hover:text-terracotta transition-colors"
          >
            <span>View Case Study</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-terracotta" />
          </Link>
          <span className="text-[11px] text-neutralGrey font-mono">{caseStudy.snapshot.location}</span>
        </div>
      </div>
    </article>
  );
}
