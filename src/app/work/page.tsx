'use client';

import React from 'react';
import { ScrollDrift } from '@/components/motion/ScrollDrift';
import { AntigravityFloat } from '@/components/motion/AntigravityFloat';
import { Button } from '@/components/ui/Button';
import { TagPill } from '@/components/ui/TagPill';
import { DetailedCaseStudyCarousel } from '@/components/work/DetailedCaseStudyCarousel';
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
      {/* 1. COMPACT EDITORIAL HERO */}
      <section className="pt-8 sm:pt-10 pb-10 sm:pb-14 md:pb-16 border-b border-stodio-dashed border-stodio-border text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-7 space-y-4">
              <ScrollDrift direction="up" distance={20} duration={0.8} delay={0.05}>
                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  <span className="text-xs font-mono text-stodio-red font-semibold whitespace-nowrap shrink-0">[ 01 ]</span>
                  <TagPill variant="red">Selected Proof & Case Studies</TagPill>
                </div>
              </ScrollDrift>
              <ScrollDrift direction="up" distance={30} duration={1} delay={0.15}>
                <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tighter text-stodio-white leading-[1.12] text-left w-full break-words">
                  The work is the proof.
                </h1>
              </ScrollDrift>
            </div>
            <div className="lg:col-span-5 space-y-4">
              <ScrollDrift direction="up" distance={25} duration={1} delay={0.25}>
                <p className="text-sm sm:text-base md:text-lg text-stodio-muted font-normal leading-relaxed w-full text-left break-words">
                  A selection of businesses and projects that show how Ārohana thinks, creates and executes across very different environments.
                </p>
              </ScrollDrift>
              <ScrollDrift direction="up" distance={20} duration={1} delay={0.35}>
                <div className="flex flex-wrap items-center justify-start gap-3 sm:gap-4">
                  <Button href="/contact" variant="red" size="md" icon="arrow">
                    Start a conversation
                  </Button>
                </div>
              </ScrollDrift>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DETAILED CASE STUDY CAROUSEL */}
      <DetailedCaseStudyCarousel studies={orderedStudies} />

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
