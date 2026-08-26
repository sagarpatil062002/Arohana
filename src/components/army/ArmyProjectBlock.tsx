import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ShieldCheck, Lock } from 'lucide-react';
import { ArmyProject } from '@/types';
import { Button } from '@/components/ui/Button';
import { ScrollReveal } from '@/components/motion/ScrollReveal';

interface ArmyProjectBlockProps {
  project: ArmyProject | any;
  index: number;
}

export function ArmyProjectBlock({ project, index }: ArmyProjectBlockProps) {
  return (
    <ScrollReveal variant="slide-up" duration={700}>
      <article
        id={project.id}
        className="p-8 sm:p-10 md:p-12 rounded-3xl bg-stodio-card border border-stodio-border hover:border-stodio-red/50 hover:shadow-card transition-all duration-400 ease-editorial relative shadow-sm space-y-8"
      >
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-stodio-border">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-stodio-red font-semibold px-2.5 py-1 bg-stodio-surface rounded-full border border-stodio-border">
              {(index + 1).toString().padStart(2, '0')}
            </span>
            {project.unitOrContext && (
              <span className="text-xs font-medium uppercase tracking-wider text-stodio-white font-mono">
                {project.unitOrContext}
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {(project.tags || []).map((tag: string, idx: number) => (
              <span
                key={idx}
                className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-stodio-surface text-stodio-muted border border-stodio-border group-hover:border-stodio-red/30 transition-colors"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className={project.textOnly ? 'lg:col-span-12' : 'lg:col-span-6'}>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-stodio-white tracking-tight leading-snug mb-4">
              {project.title}
            </h3>

            <p className="text-sm md:text-base text-stodio-muted leading-relaxed mb-6 font-normal">
              {project.description || project.summary || ''}
            </p>

            {project.textOnly && project.confidentialNotice && (
              <div className="p-4 rounded-2xl bg-stodio-surface border border-stodio-dashed border-stodio-border flex items-start gap-3 mt-4">
                <Lock className="w-4 h-4 text-stodio-red flex-shrink-0 mt-0.5" />
                <p className="text-xs text-stodio-muted leading-relaxed">
                  {project.confidentialNotice}
                </p>
              </div>
            )}

            {project.linkToCaseStudy && (
              <div className="mt-6">
                <Button href={project.linkToCaseStudy} variant="red" size="sm" icon="arrow">
                  View Full Case Study & Narrative
                </Button>
              </div>
            )}
          </div>

          {/* Visual Showcase (if not text-only) */}
          {!project.textOnly && project.images && project.images.length > 0 && (
            <div className="lg:col-span-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.images.map((img: any, idx: number) => (
                  <div key={idx} className="group/img flex flex-col rounded-2xl overflow-hidden bg-stodio-surface border border-stodio-border shadow-sm hover:border-stodio-red/40 transition-colors duration-300">
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <Image
                        src={img.image || img.src}
                        alt={img.caption || project.title}
                        fill
                        className="object-cover transition-transform duration-600 ease-editorial group-hover/img:scale-105"
                        sizes="(max-width: 768px) 100vw, 25vw"
                      />
                    </div>
                    <p className="p-3 text-[11px] text-stodio-muted leading-tight">
                      {img.caption}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    </ScrollReveal>
  );
}
