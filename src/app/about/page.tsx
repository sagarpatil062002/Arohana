'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, CheckCircle2, Flame, Compass, Target, Layers } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { TagPill } from '@/components/ui/TagPill';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useCmsStore } from '@/lib/cmsStore';
import { SEED_ABOUT_PAGE } from '@/data/seed-cms';

const UNUSUAL_FACTORS = [
  {
    number: '01',
    title: 'Hospitality & P&L Roots',
    description:
      'We ran kitchens, managed restaurant pass lines, controlled food margins, and managed multi-city operations before advising other businesses. We understand how money is actually made and lost.',
  },
  {
    number: '02',
    title: 'Boots-on-the-Ground Execution',
    description:
      'We don’t sit in air-conditioned suites sending PDF decks. We direct documentary shoots in Ladakh at 14,000 feet, stand on factory floors, and train staff inside working commercial kitchens.',
  },
  {
    number: '03',
    title: 'No Generic Agency Jargon',
    description:
      'We eliminate bloated slide decks and superficial marketing buzzwords. We focus on clear commercial diagnosis, operational fixes, and authentic storytelling that converts.',
  },
  {
    number: '04',
    title: 'Integrated Strategy & Production',
    description:
      'The same team designing your positioning writes the film script, directs the shoot, curates the publication, and oversees the rollout — ensuring zero dilution of intent.',
  },
];

export default function AboutPage() {
  const { about } = useCmsStore();

  const currentAbout = about || SEED_ABOUT_PAGE;
  const founderStory = Array.isArray(currentAbout?.founderStory) ? currentAbout.founderStory : SEED_ABOUT_PAGE.founderStory;
  const founderPortraits = Array.isArray(currentAbout?.founderPortraits) ? currentAbout.founderPortraits : SEED_ABOUT_PAGE.founderPortraits;

  return (
    <div className="space-y-0 text-stodio-white">
      {/* 1. HERO SECTION */}
      <section className="relative pt-8 pb-20 md:pb-28 border-b border-stodio-dashed border-stodio-border bg-stodio-bg overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-4xl space-y-6 mb-12 md:mb-16">
            <div className="flex items-center gap-3">
              <TagPill variant="red">Founder Profile & Philosophy</TagPill>
              <span className="text-xs font-mono text-stodio-muted uppercase">
                Madhura Hawal
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tighter text-stodio-white leading-[1.05]">
              The story, thinking and experience behind Ārohana.
            </h1>

            <p className="text-lg sm:text-xl md:text-2xl text-stodio-muted font-normal leading-relaxed">
              {currentAbout.heroQuote || SEED_ABOUT_PAGE.heroQuote}
            </p>
          </div>

          {/* Master Founder Portrait Card */}
          <div className="relative aspect-[16/9] md:aspect-[21/9] w-full rounded-3xl md:rounded-[2.5rem] border border-stodio-border overflow-hidden bg-stodio-card shadow-2xl group">
            <Image
              src="/images/about/madhura-portrait.jpg"
              alt="Madhura Hawal, Founder of Ārohana Consultancy"
              fill
              priority
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 1200px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stodio-bg via-stodio-bg/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 md:bottom-8 md:left-8 md:right-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <TagPill variant="red">Madhura Hawal</TagPill>
                <p className="text-sm text-stodio-white font-medium mt-2">
                  Founder & Principal Consultant, Ārohana Consultancy
                </p>
              </div>
              <span className="text-xs font-mono text-stodio-muted bg-stodio-card/80 px-4 py-1.5 rounded-full border border-stodio-border backdrop-blur-md">
                Goa · Kolhapur · Delhi · Ladakh
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE FOUNDER STORY (Dynamic 4-Part Sections from CMS) */}
      <section className="py-24 md:py-36 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-4xl mx-auto px-6 md:px-12 space-y-16">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-stodio-red font-semibold">[ 01 ]</span>
            <TagPill>Founder Narrative</TagPill>
          </div>

          {founderStory.map((section, idx) => (
            <div key={idx} className="space-y-4">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-stodio-white">
                {section.title}
              </h2>
              <p className="text-base sm:text-lg text-stodio-muted font-normal leading-relaxed">
                {section.content}
              </p>
            </div>
          ))}

          {/* Curated Founder Portraits */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
            {founderPortraits.map((p, idx) => (
              <div key={idx} className="rounded-3xl bg-stodio-card border border-stodio-border p-6 space-y-4">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-stodio-surface">
                  <Image
                    src={p.src}
                    alt={p.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <p className="text-xs text-stodio-muted">
                  {p.caption}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHAT MAKES ĀROHANA UNUSUAL */}
      <section className="py-24 md:py-36 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <SectionHeading
            number="02"
            tag="The Difference"
            title="What makes Ārohana unusual."
            subtitle="Why founders, group chairmen, and defence institutions trust us over generic creative agencies."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {UNUSUAL_FACTORS.map((factor) => (
              <div
                key={factor.number}
                className="p-8 md:p-10 rounded-3xl bg-stodio-card border border-stodio-border hover:border-stodio-red/50 hover:bg-stodio-cardHover transition-all duration-300 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-stodio-red font-semibold">
                    {factor.number}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-stodio-red" />
                </div>
                <h3 className="text-xl sm:text-2xl font-medium tracking-tight text-stodio-white">
                  {factor.title}
                </h3>
                <p className="text-sm text-stodio-muted font-normal leading-relaxed">
                  {factor.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CLOSING CTA */}
      <section className="py-24 md:py-36 bg-stodio-bg text-center">
        <div className="max-w-3xl mx-auto px-6 md:px-12 space-y-8">
          <TagPill variant="red">Work With Us</TagPill>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tighter text-stodio-white leading-tight">
            Let’s build something clear and commercially resilient.
          </h2>
          <p className="text-base sm:text-lg text-stodio-muted">
            Connect directly with Madhura to explore how Ārohana can support your business.
          </p>
          <div className="pt-4 flex items-center justify-center gap-4">
            <Button href="/contact" variant="red" size="lg" icon="arrow">
              Start a Conversation
            </Button>
            <Button href="/services" variant="dark" size="lg" icon="upRight">
              Explore Capabilities
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
