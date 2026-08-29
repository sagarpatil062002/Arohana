'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { WorkDirectoryItem, SectorType } from '@/types/cms';
import { SECTORS } from '@/data/projects';
import { ScrollDrift } from '@/components/motion/ScrollDrift';

interface ProjectDirectoryProps {
  projects: WorkDirectoryItem[];
}

export function ProjectDirectory({ projects }: ProjectDirectoryProps) {
  const [activeFilter, setActiveFilter] = useState<SectorType | 'all'>('all');
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);

  const filtered = activeFilter === 'all'
    ? projects
    : projects.filter((p) => p.sector === activeFilter);

  return (
    <section className="py-8 sm:py-10 md:py-12 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <ScrollDrift direction="up" distance={30} duration={1} delay={0.05}>
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-stodio-border">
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
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mt-5 no-scrollbar scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0">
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

        {/* Compact 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-5">
          {filtered.map((project, idx) => {
            const isHovered = hoveredProject === project.id;
            const link = project.caseStudyLink || null;

            return (
              <div
                key={project.id}
                className="group relative rounded-2xl border border-stodio-border bg-stodio-card hover:border-stodio-red/40 hover:bg-stodio-cardHover transition-all duration-300 ease-editorial p-4 sm:p-5"
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                {/* Number + Arrow */}
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span className="text-[10px] font-mono text-stodio-subtle pt-0.5">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  {link && (
                    <Link href={link} className="shrink-0">
                      <ArrowUpRight className="w-3.5 h-3.5 text-stodio-subtle group-hover:text-stodio-red transition-colors" />
                    </Link>
                  )}
                </div>

                {/* Title */}
                <h3 className={`text-sm font-semibold tracking-tight transition-colors duration-200 mb-1 leading-snug ${isHovered ? 'text-stodio-red' : 'text-stodio-white'}`}>
                  {project.projectTitle}
                </h3>

                {/* Sector */}
                <span className="text-[10px] font-mono text-stodio-subtle uppercase block mb-2">
                  {project.sector.replace(' & ', ' / ')}
                </span>

                {/* Description - compact */}
                <p className="text-[11px] text-stodio-muted leading-relaxed line-clamp-2 mb-3">
                  {project.shortDescription}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1">
                  {project.tags.slice(0, 2).map((tag: string, tIdx: number) => (
                    <span key={tIdx} className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-stodio-surface text-stodio-subtle border border-stodio-border/50">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Hover image preview - desktop only */}
                <AnimatePresence>
                  {isHovered && project.thumbnail && (
                    <motion.div
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.25 }}
                      className="absolute left-0 right-0 top-full mt-2 z-20 hidden lg:block"
                    >
                      <div className="relative w-full h-32 rounded-lg overflow-hidden bg-stodio-card border border-stodio-border shadow-lg">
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
      </div>
    </section>
  );
}
