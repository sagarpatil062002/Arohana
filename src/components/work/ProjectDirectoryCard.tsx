import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ProjectDirectoryItem } from '@/types';

interface ProjectDirectoryCardProps {
  project: ProjectDirectoryItem;
}

export function ProjectDirectoryCard({ project }: ProjectDirectoryCardProps) {
  return (
    <div className="group bg-white hover:bg-peach border border-borderWarm hover:border-terracotta/50 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-subtle">
      {/* Thumbnail */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-charcoal">
        <Image
          src={project.image}
          alt={project.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
        />
        <div className="absolute top-3 left-3 bg-white/95 px-2.5 py-0.5 border border-borderWarm text-[10px] font-mono text-terracotta uppercase tracking-wider font-semibold">
          {project.sector}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-grow justify-between">
        <div>
          <div className="flex items-start justify-between gap-2 mb-2">
            <h4 className="text-base font-medium text-charcoal group-hover:text-terracotta transition-colors editorial-serif">
              {project.name}
            </h4>
            {project.caseStudySlug && (
              <Link
                href={`/work/${project.caseStudySlug}`}
                className="text-neutralGrey group-hover:text-terracotta transition-colors p-1"
                title="View Full Case Study"
              >
                <ArrowUpRight className="w-4 h-4 text-terracotta" />
              </Link>
            )}
          </div>

          <p className="text-xs text-neutralGrey line-clamp-3 leading-relaxed mb-4 font-light">
            {project.description}
          </p>
        </div>

        <div>
          <div className="flex flex-wrap gap-1.5 pt-3 border-t border-borderWarm">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-[10px] text-neutralGrey tracking-wide uppercase px-2 py-0.5 bg-cream border border-borderWarm"
              >
                {tag}
              </span>
            ))}
          </div>

          {project.caseStudySlug && (
            <Link
              href={`/work/${project.caseStudySlug}`}
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-terracotta uppercase tracking-wider mt-3 hover:underline"
            >
              <span>Featured Case Study</span>
              <ArrowUpRight className="w-3 h-3" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
