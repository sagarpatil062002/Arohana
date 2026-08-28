'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import { WorkDirectoryItem, SectorType } from '@/types/cms';
import { SECTORS } from '@/data/projects';
import { ScrollDrift } from '@/components/motion/ScrollDrift';

interface ProjectDirectoryProps {
  projects: WorkDirectoryItem[];
}

export function ProjectDirectory({ projects }: ProjectDirectoryProps) {
  const [activeFilter, setActiveFilter] = useState<SectorType | 'all'>('all');
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);
  const [expandedProject, setExpandedProject] = useState<string | null>(null);

  const filtered = activeFilter === 'all'
    ? projects
    : projects.filter((p) => p.sector === activeFilter);

  const desktopColumns: WorkDirectoryItem[][] = [];
  const mid = Math.ceil(filtered.length / 2);
  desktopColumns.push(filtered.slice(0, mid));
  desktopColumns.push(filtered.slice(mid));

  return (
    <section className="py-10 sm:py-14 md:py-18 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <ScrollDrift direction="up" distance={30} duration={1} delay={0.05}>
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-stodio-border">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-stodio-red font-semibold">[ 03 ]</span>
              <span className="text-xs font-mono text-stodio-muted uppercase tracking-wider">Project Directory</span>
            </div>
            <span className="text-[10px] font-mono text-stodio-subtle uppercase">
              {filtered.length}+ Projects
            </span>
          </div>
        </ScrollDrift>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mt-4 scrollbar-none">
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-mono font-medium whitespace-nowrap transition-all duration-300 ease-editorial cursor-pointer flex-shrink-0 ${
              activeFilter === 'all'
                ? 'bg-stodio-red text-white'
                : 'bg-transparent text-stodio-subtle hover:text-stodio-white border border-stodio-border'
            }`}
          >
            All
          </button>
          {SECTORS.map((sector) => (
            <button
              key={sector}
              onClick={() => setActiveFilter(sector)}
              className={`px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-mono font-medium whitespace-nowrap transition-all duration-300 ease-editorial cursor-pointer flex-shrink-0 ${
                activeFilter === sector
                  ? 'bg-stodio-red text-white'
                  : 'bg-transparent text-stodio-subtle hover:text-stodio-white border border-stodio-border'
              }`}
            >
              {sector.replace(' & ', ' / ')}
            </button>
          ))}
        </div>

        {/* Desktop: Two-column editorial index */}
        <div className="hidden md:grid md:grid-cols-2 gap-x-8 lg:gap-x-12 mt-6">
          {desktopColumns.map((column, colIdx) => (
            <div key={colIdx} className={`divide-y divide-stodio-border/40 ${colIdx === 0 ? 'border-r border-stodio-border/40 pr-8 lg:pr-12' : 'pl-8 lg:pl-12'}`}>
              {column.map((project) => {
                const isHovered = hoveredProject === project.id;
                const isExpanded = expandedProject === project.id;
                const link = project.caseStudyLink || null;

                return (
                  <div
                    key={project.id}
                    className="group relative py-4 transition-colors duration-200"
                    onMouseEnter={() => setHoveredProject(project.id)}
                    onMouseLeave={() => setHoveredProject(null)}
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-[10px] font-mono text-stodio-subtle pt-1.5 shrink-0 w-6">
                        {String(filtered.indexOf(project) + 1).padStart(2, '0')}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <span className={`text-sm font-semibold tracking-tight transition-colors duration-200 ${isHovered ? 'text-stodio-red' : 'text-stodio-white'}`}>
                            {project.projectTitle}
                          </span>
                          <span className="text-[10px] font-mono text-stodio-subtle uppercase">
                            {project.sector.replace(' & ', ' / ')}
                          </span>
                        </div>
                        <p className="text-xs text-stodio-muted mt-1 leading-relaxed line-clamp-2">
                          {project.shortDescription}
                        </p>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {project.tags.slice(0, 2).map((tag: string, tIdx: number) => (
                            <span key={tIdx} className="text-[9px] font-mono px-2 py-0.5 rounded bg-stodio-surface text-stodio-subtle border border-stodio-border/50">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      {link && (
                        <Link href={link} className="shrink-0 mt-1">
                          <ArrowUpRight className="w-3.5 h-3.5 text-stodio-subtle group-hover:text-stodio-red transition-colors" />
                        </Link>
                      )}
                    </div>

                    {/* Hover image preview */}
                    <AnimatePresence>
                      {isHovered && project.thumbnail && (
                        <motion.div
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 4 }}
                          transition={{ duration: 0.25 }}
                          className="absolute right-0 top-full mt-2 z-20 hidden lg:block"
                        >
                          <div className="relative w-48 h-32 rounded-lg overflow-hidden bg-stodio-card border border-stodio-border shadow-lg">
                            <Image
                              src={project.thumbnail}
                              alt={project.projectTitle}
                              fill
                              className="object-cover"
                            />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        {/* Mobile: Compact one-column list */}
        <div className="md:hidden mt-4 divide-y divide-stodio-border/40">
          {filtered.map((project, idx) => {
            const isExpanded = expandedProject === project.id;
            const link = project.caseStudyLink || null;

            return (
              <div key={project.id}>
                <button
                  onClick={() => setExpandedProject(isExpanded ? null : project.id)}
                  className="w-full text-left py-4 flex items-start gap-3"
                >
                  <span className="text-[10px] font-mono text-stodio-subtle pt-1 shrink-0 w-6">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="text-sm font-semibold text-stodio-white">
                        {project.projectTitle}
                      </span>
                      <span className="text-[10px] font-mono text-stodio-subtle uppercase">
                        {project.sector.replace(' & ', ' / ')}
                      </span>
                    </div>
                    <p className="text-xs text-stodio-muted mt-1 line-clamp-1">
                      {project.shortDescription}
                    </p>
                  </div>
                  <ChevronRight className={`w-4 h-4 text-stodio-subtle shrink-0 mt-1 transition-transform duration-200 ${isExpanded ? 'rotate-90' : ''}`} />
                </button>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pl-9 pr-4 pb-4 space-y-3">
                        <p className="text-xs text-stodio-muted leading-relaxed">
                          {project.shortDescription}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {project.tags.map((tag, tIdx) => (
                            <span key={tIdx} className="text-[9px] font-mono px-2 py-0.5 rounded bg-stodio-surface text-stodio-subtle border border-stodio-border/50">
                              {tag}
                            </span>
                          ))}
                        </div>
                        {link && (
                          <Link href={link} className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-stodio-red hover:text-white transition-colors uppercase">
                            <span>View Project</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </Link>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
