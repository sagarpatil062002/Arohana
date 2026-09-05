'use client';

import React from 'react';
import { ScrollDrift } from '@/components/motion/ScrollDrift';
import { AntigravityFloat } from '@/components/motion/AntigravityFloat';
import { Button } from '@/components/ui/Button';
import { TagPill } from '@/components/ui/TagPill';
import { DetailedCaseStudyCarousel } from '@/components/work/DetailedCaseStudyCarousel';
import { SelectedWork } from '@/components/home/SelectedWork';
import { ProjectDirectory } from '@/components/work/ProjectDirectory';
import { CASE_STUDIES } from '@/data/case-studies';
import { useCmsStore } from '@/lib/cmsStore';
import { SEED_CASE_STUDIES, SEED_WORK_DIRECTORY } from '@/data/seed-cms';
import { SECTORS } from '@/data/projects';

const FEATURED_SLUGS_ORDER = [
  'raysons-group',
  'loom-crafts',
  'picturetime',
  'she',
  'misu',
  'rr-skins',
];

const CLIENT_MARQUEE = [
  'Raysons Group',
  'Loom Crafts',
  'PictureTime',
  'SHE — Sustainable Health Empowerment',
  'Misu Pan-Asian',
  'RR Skins',
  'Western Command',
  '14 Corps',
  'Fire & Fury Corps',
  'Neora Deck',
  'Blu Resorts',
  'Khana Khazana',
  'Spice Goa',
  'Resort Blu',
  'Holiday Village',
];

export default function WorkPage() {
  const { workDirectory } = useCmsStore();

  const allStudies = CASE_STUDIES;

  const orderedStudies = FEATURED_SLUGS_ORDER.map((slug) => {
    const study = allStudies.find((s) => s.slug === slug);
    return study;
  }).filter((s): s is NonNullable<typeof s> => s != null);

  const listDirectory = Array.isArray(workDirectory) && workDirectory.length > 0 ? workDirectory : SEED_WORK_DIRECTORY;

  return (
    <div className="space-y-0 text-stodio-white text-left">
      {/* 1. EDITORIAL BANNER HERO & IMPRESSIVE STATS */}
      <section className="relative pt-6 sm:pt-10 pb-12 sm:pb-16 border-b border-stodio-dashed border-stodio-border text-left overflow-hidden">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-10 sm:space-y-12">
          
          {/* BANNER CONTAINER */}
          <div className="relative rounded-3xl overflow-hidden bg-stodio-surface border border-stodio-border p-5 sm:p-10 md:p-14 lg:p-16 shadow-card">
            {/* Banner Background Visual Anchor */}
            <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
              <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent z-10" />
              <div 
                className="w-full h-full bg-cover bg-center grayscale"
                style={{ backgroundImage: `url('/images/case-studies/raysons/neora-1.jpg')` }}
              />
            </div>

            {/* Banner Content */}
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
              <div className="lg:col-span-8 space-y-6">
                <ScrollDrift direction="up" distance={20} duration={0.8} delay={0.05}>
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                    <span className="text-xs font-mono font-bold text-white bg-stodio-red px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                      Proof of Work
                    </span>
                    <span className="text-xs font-mono text-stodio-muted border border-stodio-border bg-white px-3 py-1 rounded-full uppercase">
                      2021 — 2026 Archive
                    </span>
                  </div>
                </ScrollDrift>

                <ScrollDrift direction="up" distance={30} duration={1} delay={0.15}>
                  <h1 className="text-3xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-stodio-white leading-[1.08] sm:leading-[1.05] text-left w-full break-words">
                    The work is the <span className="text-stodio-red">proof.</span>
                  </h1>
                </ScrollDrift>

                <ScrollDrift direction="up" distance={25} duration={1} delay={0.25}>
                  <p className="text-base sm:text-lg md:text-xl text-stodio-muted font-normal leading-relaxed w-full text-left max-w-2xl">
                    Rigorous commercial strategy, identity architecture, and ground execution across hospitality, luxury retail, defence operations, and high-growth ventures.
                  </p>
                </ScrollDrift>
              </div>

              <div className="lg:col-span-4 flex flex-col justify-end space-y-4">
                <ScrollDrift direction="up" distance={20} duration={1} delay={0.35}>
                  <div className="p-5 rounded-2xl bg-white border border-stodio-border space-y-3 shadow-sm">
                    <span className="text-[11px] font-mono text-stodio-red font-bold uppercase tracking-wider block">
                      Execution Standard
                    </span>
                    <p className="text-xs text-stodio-muted leading-relaxed font-medium">
                      Every project shown is delivered through direct founder engagement — no junior handoffs, no generic templates.
                    </p>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-start gap-3">
                    <Button href="/contact" variant="red" size="md" icon="arrow">
                      Start a conversation
                    </Button>
                  </div>
                </ScrollDrift>
              </div>
            </div>
          </div>

          {/* IMPRESSIVE STATS / PROOF STRIP WITH SCULPTURAL NUMBERS */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {[
              {
                number: '25+',
                label: 'Projects Delivered',
                detail: 'Across 6 diverse sectors with verified measurable impact.',
              },
              {
                number: '06',
                label: 'Core Sectors',
                detail: 'Hospitality, Luxury, Defence, Lifestyle, Food & Beverage, Travel.',
              },
              {
                number: '100%',
                label: 'Ground Execution',
                detail: 'Operational SOPs, physical fit-outs, and production delivery.',
              },
              {
                number: '0',
                label: 'Agency Layers',
                detail: 'Direct leadership access and end-to-end partner accountability.',
              },
            ].map((stat, idx) => (
              <ScrollDrift key={idx} direction="up" distance={20} duration={0.8} delay={0.1 * idx}>
                <div className="p-6 rounded-2xl bg-stodio-surface border border-stodio-border hover:border-stodio-red/40 transition-all duration-300 space-y-3 group hover:shadow-card">
                  <div className="flex items-baseline justify-between border-b border-stodio-border pb-3">
                    <span className="text-3xl sm:text-4xl md:text-5xl font-black font-mono tracking-tight text-stodio-white group-hover:text-stodio-red transition-colors">
                      {stat.number}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-stodio-subtle uppercase px-2 py-0.5 rounded bg-white border border-stodio-border">
                      0{idx + 1}
                    </span>
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-stodio-white tracking-tight uppercase">
                      {stat.label}
                    </h4>
                    <p className="text-[11px] sm:text-xs text-stodio-muted leading-relaxed mt-1">
                      {stat.detail}
                    </p>
                  </div>
                </div>
              </ScrollDrift>
            ))}
          </div>

        </div>
      </section>

      {/* 2. SELECTED WORK (3D PERSPECTIVE SCROLL TILT & CURSOR FOLLOWER PILL) */}
      <SelectedWork studies={orderedStudies} />

      {/* 3. PROJECT DIRECTORY */}
      <ProjectDirectory projects={listDirectory} />

      {/* 4. SELECTED CLIENTS MARQUEE */}
      <section className="py-10 sm:py-14 md:py-16 border-b border-stodio-dashed border-stodio-border bg-stodio-bg overflow-hidden text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 mb-8">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-stodio-red font-semibold">[ 04 ]</span>
            <span className="text-xs font-mono text-stodio-muted uppercase tracking-wider">Selected Clients</span>
          </div>
        </div>

        {/* Marquee */}
        <div className="relative">
          <div className="flex animate-marquee whitespace-nowrap">
            {[...CLIENT_MARQUEE, ...CLIENT_MARQUEE].map((client, idx) => (
              <span key={idx} className="inline-flex items-center mx-6">
                <span className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-stodio-white/20 hover:text-stodio-red transition-colors duration-300">
                  {client}
                </span>
                <span className="ml-6 text-stodio-red text-xl">/</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FINAL CTA */}
      <section className="py-10 sm:py-14 md:py-18 bg-stodio-bg relative overflow-hidden text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-left">
          <div className="w-full rounded-2xl sm:rounded-3xl bg-stodio-surface border border-stodio-border p-6 sm:p-10 md:p-14 space-y-6 relative overflow-hidden shadow-card text-left">
            <ScrollDrift direction="up" distance={25} duration={1} delay={0.05}>
              <div className="flex flex-wrap items-center justify-start gap-2 sm:gap-3">
                <AntigravityFloat amplitude={4} duration={6}>
                  <TagPill variant="red">Next Step</TagPill>
                </AntigravityFloat>
              </div>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={45} duration={1.2} delay={0.15}>
              <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-stodio-white leading-[1.12] text-left w-full break-words">
                Want to see what this could look like for your business?
              </h2>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={35} duration={1.2} delay={0.25}>
              <p className="text-sm sm:text-base md:text-lg text-stodio-muted font-normal w-full leading-relaxed text-left break-words">
                Tell us what you are building, fixing or scaling.
              </p>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={25} duration={1.2} delay={0.35}>
              <div className="pt-2 flex flex-wrap items-center justify-start gap-3 sm:gap-4">
                <Button href="/contact" variant="red" size="lg" icon="arrow">
                  Start a conversation
                </Button>
                <Button href="/services" variant="dark" size="lg" icon="upRight">
                  Explore capabilities
                </Button>
              </div>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={20} duration={1.2} delay={0.45}>
              <div className="pt-4 border-t border-stodio-border flex flex-wrap items-center justify-start gap-3 sm:gap-6 text-[10px] sm:text-xs font-mono text-stodio-subtle uppercase text-left">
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

      {/* Marquee Animation Styles */}
      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </div>
  );
}
