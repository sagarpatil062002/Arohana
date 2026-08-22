import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ShieldCheck, Lock } from 'lucide-react';
import { ArmyProject } from '@/types';
import { Button } from '@/components/ui/Button';

interface ArmyProjectBlockProps {
  project: ArmyProject;
  index: number;
}

export function ArmyProjectBlock({ project, index }: ArmyProjectBlockProps) {
  return (
    <article
      id={project.id}
      className="p-8 sm:p-10 md:p-12 bg-white hover:bg-peach border border-borderWarm hover:border-terracotta/40 transition-all duration-300 relative shadow-subtle"
    >
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-borderWarm mb-8">
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono text-terracotta font-semibold px-2.5 py-1 bg-cream border border-borderWarm">
            {(index + 1).toString().padStart(2, '0')}
          </span>
          {project.unitOrContext && (
            <span className="text-xs font-medium uppercase tracking-wider text-charcoal font-mono">
              {project.unitOrContext}
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] uppercase font-semibold tracking-wider px-2.5 py-0.5 bg-cream text-neutralGrey border border-borderWarm"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className={project.textOnly ? 'lg:col-span-12' : 'lg:col-span-6'}>
          <h3 className="text-xl sm:text-2xl md:text-3xl font-normal text-charcoal leading-snug mb-4 editorial-serif">
            {project.title}
          </h3>

          <p className="text-sm md:text-base text-neutralGrey leading-relaxed mb-6 font-light">
            {project.description}
          </p>

          {project.textOnly && project.confidentialNotice && (
            <div className="p-4 bg-cream border border-terracotta/40 rounded-sm flex items-start gap-3 mt-4">
              <Lock className="w-4 h-4 text-terracotta flex-shrink-0 mt-0.5" />
              <p className="text-xs text-charcoal leading-relaxed">
                {project.confidentialNotice}
              </p>
            </div>
          )}

          {project.linkToCaseStudy && (
            <div className="mt-6">
              <Button href={project.linkToCaseStudy} variant="editorial" size="sm">
                <span>View Full Case Study & Narrative</span>
              </Button>
            </div>
          )}
        </div>

        {/* Visual Showcase (if not text-only) */}
        {!project.textOnly && project.images && project.images.length > 0 && (
          <div className="lg:col-span-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.images.map((img, idx) => (
                <div key={idx} className="group/img flex flex-col">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-charcoal border border-borderWarm">
                    <Image
                      src={img.image}
                      alt={img.caption}
                      fill
                      className="object-cover transition-transform duration-500 group-hover/img:scale-105"
                      sizes="(max-width: 768px) 100vw, 25vw"
                    />
                  </div>
                  <p className="text-[11px] text-neutralGrey mt-2 leading-tight italic">
                    {img.caption}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
