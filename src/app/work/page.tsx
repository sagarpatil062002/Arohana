'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Filter } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { TagPill } from '@/components/ui/TagPill';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CaseStudyCard } from '@/components/work/CaseStudyCard';
import { ProjectDirectoryCard } from '@/components/work/ProjectDirectoryCard';
import { useCmsStore } from '@/lib/cmsStore';
import { SectorType } from '@/types/cms';
import { SEED_CASE_STUDIES, SEED_WORK_DIRECTORY } from '@/data/seed-cms';

const SECTOR_FILTERS: { label: string; value: 'all' | SectorType }[] = [
  { label: 'All Projects', value: 'all' },
  { label: 'Hospitality & F&B', value: 'Hospitality & F&B' },
  { label: 'Real Estate & Built Env.', value: 'Real Estate & Built Environment' },
  { label: 'Healthcare & Clinical', value: 'Healthcare' },
  { label: 'Lifestyle & Consumer', value: 'Lifestyle & Consumer' },
  { label: 'Entertainment & Media', value: 'Entertainment & Media' },
  { label: 'Travel & Tourism', value: 'Travel & Tourism' },
  { label: 'Institutional & Community', value: 'Institutional / Community' },
];

export default function WorkPage() {
  const { caseStudies, workDirectory } = useCmsStore();
  const [activeFilter, setActiveFilter] = useState<'all' | SectorType>('all');

  const listStudies = Array.isArray(caseStudies) && caseStudies.length > 0 ? caseStudies : SEED_CASE_STUDIES;
  const listDirectory = Array.isArray(workDirectory) && workDirectory.length > 0 ? workDirectory : SEED_WORK_DIRECTORY;

  const filteredProjects = activeFilter === 'all'
    ? listDirectory
    : listDirectory.filter((p) => p.sector === activeFilter);

  return (
    <div className="space-y-0 text-stodio-white">
      {/* 1. HERO SECTION */}
      <section className="pt-8 pb-20 md:pb-28 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-4xl space-y-6">
            <div className="flex items-center gap-3">
              <TagPill variant="red">Portfolio & Verified Work</TagPill>
              <span className="text-xs font-mono text-stodio-muted uppercase">
                {listStudies.length} Primary Case Studies · {listDirectory.length}+ Projects
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tighter text-stodio-white leading-[1.05]">
              The work is the proof.
            </h1>

            <p className="text-lg sm:text-xl md:text-2xl text-stodio-muted font-normal leading-relaxed max-w-3xl">
              From corporate brand architectures and high-altitude documentary productions to restaurant turnarounds and military publications — here is what we’ve built, fixed, and scaled.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Button href="/contact" variant="red" size="lg" icon="arrow">
                Start a Project
              </Button>
              <Button href="#project-directory" variant="dark" size="lg" icon="upRight">
                Explore Full Directory
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED CASE STUDIES */}
      <section className="py-24 md:py-36 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <SectionHeading
            number="01"
            tag="Primary Proof"
            title="Featured Case Studies"
            subtitle="Deep-dive stories highlighting the situation, real challenge, thinking, workstreams, and verified results."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {listStudies.map((study, index) => (
              <CaseStudyCard
                key={study.slug}
                study={study}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. PROJECT DIRECTORY / GRID (SECTOR FILTERING) */}
      <section id="project-directory" className="py-24 md:py-36 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <SectionHeading
            number="02"
            tag="Complete Archive"
            title="Project Directory by Sector"
            subtitle="Explore additional projects and consulting engagements across our seven practice areas."
          />

          {/* Sector Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 [mask-image:linear-gradient(to_right,black_85%,transparent)]">
            {SECTOR_FILTERS.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={`px-4 py-2.5 rounded-full text-xs font-mono uppercase tracking-wider whitespace-nowrap transition-all duration-300 cursor-pointer select-none ${
                  activeFilter === filter.value
                    ? 'bg-stodio-red text-white shadow-glow'
                    : 'bg-stodio-card border border-stodio-border text-stodio-muted hover:text-white hover:border-stodio-border/80'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <ProjectDirectoryCard
                key={project.id}
                project={{
                  id: project.id,
                  name: project.projectTitle,
                  sector: project.sector,
                  tags: project.tags,
                  description: project.shortDescription,
                  image: project.thumbnail,
                  caseStudySlug: project.caseStudyLink ? project.caseStudyLink.replace('/work/', '') : undefined,
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. CLOSING CTA */}
      <section className="py-24 md:py-36 bg-stodio-bg text-center">
        <div className="max-w-3xl mx-auto px-6 md:px-12 space-y-8">
          <TagPill variant="red">Have a Challenge?</TagPill>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tighter text-stodio-white leading-tight">
            Have a similar business challenge?
          </h2>
          <p className="text-base sm:text-lg text-stodio-muted">
            Let’s start with the context, not a template.
          </p>
          <div className="pt-4 flex items-center justify-center gap-4">
            <Button href="/contact" variant="red" size="lg" icon="arrow">
              Start a Conversation
            </Button>
            <Button href="/services" variant="dark" size="lg" icon="upRight">
              View All Services
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
