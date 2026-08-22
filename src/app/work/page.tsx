'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Filter, Shield } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CaseStudyCard } from '@/components/work/CaseStudyCard';
import { ProjectDirectoryCard } from '@/components/work/ProjectDirectoryCard';
import { LogoStrip } from '@/components/ui/LogoStrip';
import { CASE_STUDIES } from '@/data/case-studies';
import { PROJECT_DIRECTORY, SECTORS } from '@/data/projects';
import { SectorType } from '@/types';
import { SITE_METADATA } from '@/data/navigation';

export default function WorkPage() {
  const [selectedSector, setSelectedSector] = useState<string>('All');

  const filteredProjects =
    selectedSector === 'All'
      ? PROJECT_DIRECTORY
      : PROJECT_DIRECTORY.filter((p) => p.sector === selectedSector);

  return (
    <div className="pb-28 bg-cream">
      {/* 1. HERO SECTION */}
      <section className="pt-8 md:pt-16 pb-20 md:pb-28 border-b border-borderWarm bg-cream relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-4xl">
            <span className="text-xs font-mono text-terracotta uppercase tracking-widest block mb-4 font-semibold">
              Selected Work & Portfolio
            </span>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-normal text-charcoal leading-[1.1] mb-8 editorial-serif text-balance">
              The work is the proof.
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-neutralGrey font-light leading-relaxed max-w-3xl mb-10">
              A selection of businesses and projects showing how Ārohana thinks, creates and executes across very different environments — from multi-vertical industrial groups and luxury hospitality to high-altitude community and ceremonial initiatives.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button href="#featured-cases">
                <span>View featured case studies</span>
              </Button>
              <Button href="#project-directory" variant="secondary">
                <span>Browse sector directory</span>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED CASE STUDIES GRID */}
      <section id="featured-cases" className="py-24 md:py-36 border-b border-borderWarm bg-cream-alt/30">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <SectionHeading
            number="01"
            tag="Featured Case Studies"
            title="In-depth narratives of strategy and execution."
            subtitle="Explore how we diagnosed specific business challenges, engineered strategic positioning, and executed multidisciplinary workstreams."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CASE_STUDIES.map((cs, idx) => (
              <CaseStudyCard key={cs.slug} caseStudy={cs} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. INDIAN ARMY PROJECTS SPECIAL CALLOUT */}
      <section className="py-16 md:py-20 border-b border-borderWarm bg-cream relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="p-8 sm:p-12 bg-white border border-terracotta/40 rounded-sm flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-subtle">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-terracotta uppercase tracking-widest font-semibold">
                <Shield className="w-3.5 h-3.5" />
                <span>Specialised High-Altitude & Institutional Portfolio</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-normal text-charcoal editorial-serif">
                Selected Indian Army Projects & Frontier Engagements
              </h3>
              <p className="text-sm text-neutralGrey font-light leading-relaxed">
                Explore our specialized body of work across Western Command, 14 Corps, Fire & Fury Corps, regimental commemorative books, and border welfare programs.
              </p>
            </div>

            <Button href="/indian-army-projects" variant="primary" className="whitespace-nowrap">
              <span>View Army Portfolio</span>
            </Button>
          </div>
        </div>
      </section>

      {/* 4. CLIENT / PROJECT DIRECTORY (SECTOR GRID) */}
      <section id="project-directory" className="py-24 md:py-36 border-b border-borderWarm bg-cream">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="text-xs font-mono text-terracotta uppercase tracking-widest mb-3 block font-semibold">
                02 / Directory
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-charcoal editorial-serif">
                Client & Project Directory
              </h2>
              <p className="text-sm text-neutralGrey mt-2 font-light">
                Broader index of client engagements and specialized projects grouped across industry verticals.
              </p>
            </div>

            {/* Sector Filter Bar */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setSelectedSector('All')}
                className={`px-4 py-2 text-xs font-medium uppercase tracking-wider rounded-full transition-all shadow-subtle ${
                  selectedSector === 'All'
                    ? 'bg-charcoal-button text-white'
                    : 'bg-white border border-borderWarm text-neutralGrey hover:text-charcoal hover:bg-peach'
                }`}
              >
                All Sectors ({PROJECT_DIRECTORY.length})
              </button>
              {SECTORS.map((sector) => {
                const count = PROJECT_DIRECTORY.filter((p) => p.sector === sector).length;
                return (
                  <button
                    key={sector}
                    onClick={() => setSelectedSector(sector)}
                    className={`px-4 py-2 text-xs font-medium uppercase tracking-wider rounded-full transition-all shadow-subtle ${
                      selectedSector === sector
                        ? 'bg-charcoal-button text-white'
                        : 'bg-white border border-borderWarm text-neutralGrey hover:text-charcoal hover:bg-peach'
                    }`}
                  >
                    {sector} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Directory Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProjects.map((project) => (
              <ProjectDirectoryCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. BRANDS WORKED WITH LOGO STRIP */}
      <LogoStrip />

      {/* 6. CLOSING CTA */}
      <section className="py-24 md:py-36 bg-peach/50 text-center">
        <div className="max-w-4xl mx-auto px-6 md:px-12 space-y-8">
          <span className="text-xs font-mono text-terracotta uppercase tracking-widest block font-semibold">
            Next Step
          </span>
          <h2 className="text-3xl sm:text-5xl font-normal text-charcoal leading-tight editorial-serif text-balance">
            “Want to see what this could look like for your business?”
          </h2>
          <p className="text-base sm:text-lg text-neutralGrey font-light max-w-xl mx-auto">
            Let’s discuss your current commercial context, operational priorities, and narrative goals.
          </p>
          <div className="pt-4">
            <Button href="/contact" size="lg">
              <span>Start a conversation</span>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
