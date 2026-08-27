'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ArrowRight, Filter, ChevronRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { TagPill } from '@/components/ui/TagPill';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CaseStudyCard } from '@/components/work/CaseStudyCard';
import { ProjectDirectoryCard } from '@/components/work/ProjectDirectoryCard';
import { LogoStrip } from '@/components/ui/LogoStrip';
import { useCmsStore } from '@/lib/cmsStore';
import { SectorType } from '@/types/cms';
import { SEED_CASE_STUDIES, SEED_WORK_DIRECTORY } from '@/data/seed-cms';
import { CASE_STUDIES } from '@/data/case-studies';
import { ScrollDrift } from '@/components/motion/ScrollDrift';
import { StaggerDrift, StaggerDriftItem } from '@/components/motion/StaggerDrift';
import { AntigravityFloat } from '@/components/motion/AntigravityFloat';

const FEATURED_SLUGS_ORDER = [
  'raysons-group',
  'loom-crafts',
  'picturetime',
  'she',
  'misu',
  'rr-skins',
];

const SECTOR_FILTERS: { label: string; value: 'all' | SectorType }[] = [
  { label: 'All Projects', value: 'all' },
  { label: 'Hospitality & F&B', value: 'Hospitality & F&B' },
  { label: 'Real Estate & Built Environment', value: 'Real Estate & Built Environment' },
  { label: 'Healthcare', value: 'Healthcare' },
  { label: 'Lifestyle & Consumer', value: 'Lifestyle & Consumer' },
  { label: 'Entertainment & Media', value: 'Entertainment & Media' },
  { label: 'Travel & Tourism', value: 'Travel & Tourism' },
  { label: 'Institutional / Community', value: 'Institutional / Community' },
];

export default function WorkPage() {
  const { caseStudies, workDirectory } = useCmsStore();
  const [activeFilter, setActiveFilter] = useState<'all' | SectorType>('all');

  const allStudies = Array.isArray(caseStudies) && caseStudies.length > 0 ? caseStudies : SEED_CASE_STUDIES;
  const listDirectory = Array.isArray(workDirectory) && workDirectory.length > 0 ? workDirectory : SEED_WORK_DIRECTORY;

  const orderedStudies = FEATURED_SLUGS_ORDER.map((slug) => {
    const fromStatic = CASE_STUDIES.find((s) => s.slug === slug);
    const fromCms = allStudies.find((s) => s.slug === slug) || SEED_CASE_STUDIES.find((s) => s.slug === slug);
    if (fromCms) {
      return {
        ...fromCms,
        sector: fromStatic?.sector || fromCms.snapshot?.sector || 'Case Study',
        tags: (Array.isArray(fromCms.tags) && fromCms.tags.length > 0) ? fromCms.tags : (fromStatic?.tags || []),
      };
    }
    return fromStatic;
  }).filter(Boolean);

  const filteredProjects = activeFilter === 'all'
    ? listDirectory
    : listDirectory.filter((p) => p.sector === activeFilter);

  return (
    <div className="space-y-0 text-stodio-white text-left">
      {/* 1. HERO SECTION */}
      <section className="pt-8 sm:pt-10 pb-14 sm:pb-20 md:pb-28 border-b border-stodio-dashed border-stodio-border text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-left">
          <div className="w-full space-y-4 sm:space-y-6 text-left">
            <ScrollDrift direction="up" distance={25} duration={1} delay={0.05}>
              <div className="flex flex-wrap items-center justify-start gap-2 sm:gap-3">
                <span className="text-xs font-mono text-stodio-red font-semibold whitespace-nowrap shrink-0">[ 01 ]</span>
                <TagPill variant="red">Selected Proof & Case Studies</TagPill>
                <span className="text-xs font-mono text-stodio-muted uppercase hidden sm:inline whitespace-nowrap shrink-0">
                  06 Primary Cases · {listDirectory.length}+ Directory Projects
                </span>
              </div>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={45} duration={1.2} delay={0.15}>
              <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-[4.75rem] font-bold tracking-tighter text-stodio-white leading-[1.12] sm:leading-[1.06] text-balance text-left w-full break-words">
                The work is the proof.
              </h1>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={35} duration={1.2} delay={0.25}>
              <p className="text-base sm:text-xl md:text-2xl text-stodio-muted font-normal leading-relaxed w-full text-left break-words">
                A selection of businesses and projects that show how Ārohana thinks, creates and executes across very different environments.
              </p>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={25} duration={1.2} delay={0.35}>
              <div className="flex flex-wrap items-center justify-start gap-3 sm:gap-4 pt-2 sm:pt-4">
                <Button href="/contact" variant="red" size="lg" icon="arrow">
                  Start a conversation
                </Button>
                <Button href="#project-directory" variant="dark" size="lg" icon="upRight">
                  Explore Project Directory
                </Button>
              </div>
            </ScrollDrift>
          </div>
        </div>
      </section>

      {/* 2. FEATURED CASE STUDIES */}
      <section className="py-14 sm:py-20 md:py-32 border-b border-stodio-dashed border-stodio-border text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-8 sm:space-y-12 text-left">
          <ScrollDrift direction="up" distance={50} duration={1.4}>
            <SectionHeading
              number="02"
              tag="Primary Case Studies"
              title="A few businesses we’ve helped shape, communicate or build."
              subtitle="Deep-dive examinations of the business shift, challenge, thinking, and verified execution."
            />
          </ScrollDrift>

          <StaggerDrift staggerInterval={0.18} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 text-left">
            {orderedStudies.map((study, index) => {
              if (!study) return null;
              return (
                <StaggerDriftItem key={study.slug} index={index} distance={60} duration={1.4}>
                  <CaseStudyCard
                    study={study as any}
                    index={index}
                  />
                </StaggerDriftItem>
              );
            })}
          </StaggerDrift>
        </div>
      </section>

      {/* 3. CLIENT / PROJECT DIRECTORY */}
      <section id="project-directory" className="py-14 sm:py-20 md:py-32 border-b border-stodio-dashed border-stodio-border text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-8 sm:space-y-12 text-left">
          <ScrollDrift direction="up" distance={50} duration={1.4}>
            <SectionHeading
              number="03"
              tag="Project Directory"
              title="Complete Client & Project Directory"
              subtitle="Additional projects across hospitality, built environment, healthcare, consumer, entertainment, travel, and defence."
            />
          </ScrollDrift>

          {/* Sector Filter Bar */}
          <div className="flex items-center justify-start gap-2 overflow-x-auto pb-2 scrollbar-none text-left">
            {SECTOR_FILTERS.map((f) => {
              const isActive = activeFilter === f.value;
              return (
                <button
                  key={f.value}
                  onClick={() => setActiveFilter(f.value)}
                  className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-300 ease-editorial cursor-pointer flex-shrink-0 ${
                    isActive
                      ? 'bg-stodio-red text-white shadow-glow'
                      : 'bg-stodio-surface text-stodio-muted hover:text-stodio-white hover:bg-white border border-stodio-border'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          {/* Directory Grid with Staggered Floating Reveal */}
          <StaggerDrift staggerInterval={0.08} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 text-left">
            {filteredProjects.map((project, idx) => (
              <StaggerDriftItem key={project.id || idx} index={idx} distance={40} duration={1.2}>
                <ProjectDirectoryCard
                  item={project}
                />
              </StaggerDriftItem>
            ))}
          </StaggerDrift>
        </div>
      </section>

      {/* 4. BRANDS & ORGANISATIONS LOGO STRIP (70s Slow Marquee) */}
      <section className="py-12 sm:py-16 md:py-24 border-b border-stodio-dashed border-stodio-border bg-stodio-bg overflow-hidden text-left">
        <LogoStrip />
      </section>

      {/* 5. FINAL CTA */}
      <section className="py-14 sm:py-20 md:py-32 bg-stodio-bg relative overflow-hidden text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-left">
          <div className="w-full rounded-2xl sm:rounded-3xl bg-stodio-surface border border-stodio-border p-6 sm:p-10 md:p-14 lg:p-16 space-y-6 sm:space-y-8 relative overflow-hidden shadow-card text-left">
            <ScrollDrift direction="up" distance={25} duration={1} delay={0.05}>
              <div className="flex flex-wrap items-center justify-start gap-2 sm:gap-3">
                <AntigravityFloat amplitude={4} duration={6}>
                  <TagPill variant="red">Next Step</TagPill>
                </AntigravityFloat>
              </div>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={45} duration={1.2} delay={0.15}>
              <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-7xl font-bold tracking-tighter text-stodio-white leading-[1.12] sm:leading-[1.08] text-left w-full break-words">
                Want to see what this could look like for your business?
              </h2>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={35} duration={1.2} delay={0.25}>
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-stodio-muted font-normal w-full leading-relaxed text-left break-words">
                Tell us what you are building, fixing or scaling.
              </p>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={25} duration={1.2} delay={0.35}>
              <div className="pt-2 sm:pt-4 flex flex-wrap items-center justify-start gap-3 sm:gap-4">
                <Button href="/contact" variant="red" size="lg" icon="arrow">
                  Start a conversation
                </Button>
                <Button href="/services" variant="dark" size="lg" icon="upRight">
                  Explore capabilities
                </Button>
              </div>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={20} duration={1.2} delay={0.45}>
              <div className="pt-4 sm:pt-6 border-t border-stodio-border flex flex-wrap items-center justify-start gap-3 sm:gap-6 text-[10px] sm:text-xs font-mono text-stodio-subtle uppercase text-left">
                <span>Direct Founder Access</span>
                <span>·</span>
                <span>Case-Specific Strategy</span>
                <span>·</span>
                <span>Ground Execution</span>
              </div>
            </ScrollDrift>
          </div>
        </div>
      </section>
    </div>
  );
}
