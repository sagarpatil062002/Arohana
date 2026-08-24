import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ProjectDirectoryItem } from '@/types';

interface ProjectDirectoryCardProps {
  project: ProjectDirectoryItem;
}

export function ProjectDirectoryCard({ project }: ProjectDirectoryCardProps) {
  const cardContent = (
    <div className="group relative rounded-3xl bg-stodio-card border border-stodio-border hover:border-stodio-red/50 hover:bg-stodio-cardHover transition-all duration-300 overflow-hidden flex flex-col justify-between h-full shadow-sm">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-stodio-surface">
        <Image
          src={project.image}
          alt={project.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute top-3 right-3">
          <span className="text-[9px] font-mono text-stodio-white uppercase px-2 py-0.5 rounded-full bg-white/90 backdrop-blur-md border border-stodio-border shadow-sm">
            {project.sector}
          </span>
        </div>
      </div>

      <div className="p-6 flex flex-col justify-between flex-1 space-y-4">
        <div>
          <div className="flex flex-wrap gap-1 mb-2">
            {project.tags.map((tag, idx) => (
              <span key={idx} className="text-[9px] font-mono text-stodio-muted uppercase">
                #{tag}
              </span>
            ))}
          </div>
          <h4 className="text-lg font-medium text-stodio-white tracking-tight group-hover:text-stodio-red transition-colors">
            {project.name}
          </h4>
          <p className="text-xs text-stodio-muted font-normal leading-relaxed mt-1.5 line-clamp-3">
            {project.description}
          </p>
        </div>

        <div className="pt-3 border-t border-stodio-border flex items-center justify-between text-[11px] font-mono text-stodio-subtle">
          <span className="group-hover:text-stodio-white transition-colors">
            {project.caseStudySlug ? 'Read Full Story' : 'Project Details'}
          </span>
          <div className="w-6 h-6 rounded-full bg-stodio-surface border border-stodio-border flex items-center justify-center group-hover:bg-stodio-red group-hover:text-white transition-all">
            <ArrowUpRight className="w-3 h-3" />
          </div>
        </div>
      </div>
    </div>
  );

  if (project.caseStudySlug) {
    return (
      <Link href={`/work/${project.caseStudySlug}`} className="block h-full">
        {cardContent}
      </Link>
    );
  }

  return <div className="h-full">{cardContent}</div>;
}
