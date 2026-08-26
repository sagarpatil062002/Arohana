'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Shield, BookOpen, Film, Users, Award, MapPin, ArrowRight, ArrowUpRight, Lock, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { TagPill } from '@/components/ui/TagPill';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ARMY_PAGE_CONTENT } from '@/data/army-projects';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { StaggerContainer, StaggerItem } from '@/components/motion/StaggerContainer';
import { ParallaxImage } from '@/components/motion/ParallaxImage';

export function ArmyProjectsView() {
  const {
    hero,
    sections,
    theWork,
    closing,
  } = ARMY_PAGE_CONTENT;

  const westernCommandSection = sections.find((s) => s.id === 'western-command');
  const corps14Section = sections.find((s) => s.id === '14-corps-hq');
  const fireAndFurySection = sections.find((s) => s.id === 'fire-and-fury-corps');
  const deltaForceSection = sections.find((s) => s.id === '12-rashtriya-rifles');

  return (
    <div className="space-y-0 text-stodio-white">
      {/* 1. HERO SECTION */}
      <section className="pt-8 pb-20 md:pb-28 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-4xl space-y-6 mb-12">
            <ScrollReveal variant="slide-up" duration={700} className="flex items-center gap-3">
              <TagPill variant="red">Defence & Institutional Practice</TagPill>
              <span className="text-xs font-mono text-stodio-muted uppercase">
                Western Command · 14 Corps · Fire & Fury
              </span>
            </ScrollReveal>

            <ScrollReveal variant="slide-up" delay={50} duration={750}>
              <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-bold tracking-tighter text-stodio-white leading-[1.05]">
                {hero.title}
              </h1>
            </ScrollReveal>

            <ScrollReveal variant="slide-up" delay={100} duration={700}>
              <p className="text-lg sm:text-xl md:text-2xl text-stodio-white/90 font-medium leading-relaxed">
                {hero.subheadline}
              </p>
            </ScrollReveal>

            <ScrollReveal variant="slide-up" delay={150} duration={700}>
              <p className="text-sm sm:text-base text-stodio-muted font-normal leading-relaxed max-w-3xl">
                {hero.editorialIntro}
              </p>
            </ScrollReveal>

            <ScrollReveal variant="slide-up" delay={200} duration={700} className="flex flex-wrap items-center gap-4 pt-4">
              <Button href="/contact" variant="red" size="lg" icon="arrow">
                Discuss an Institutional Brief
              </Button>
              <Button href="#western-command" variant="dark" size="lg" icon="upRight">
                Explore Engagements
              </Button>
            </ScrollReveal>
          </div>

          {/* Hero Visual: One strong approved image from actual work */}
          <ScrollReveal variant="scale-up" delay={150} duration={850}>
            <ParallaxImage speed={0.06} maxOffset={20} className="rounded-3xl md:rounded-[2.5rem]">
              <div className="relative aspect-[16/9] md:aspect-[21/9] w-full rounded-3xl md:rounded-[2.5rem] border border-stodio-border overflow-hidden bg-stodio-card shadow-2xl group">
                <Image
                  src={hero.heroVisual.image}
                  alt={hero.heroVisual.alt}
                  fill
                  priority
                  className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 1200px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 md:bottom-8 md:left-8 md:right-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="space-y-1.5">
                    <TagPill variant="red">Institutional Production</TagPill>
                    <p className="text-xs sm:text-sm text-stodio-white font-medium">
                      {hero.heroVisual.caption}
                    </p>
                  </div>
                  <span className="text-[11px] font-mono text-white/90 bg-black/60 px-4 py-1.5 rounded-full border border-white/20 backdrop-blur-md">
                    Defence & Public Initiatives
                  </span>
                </div>
              </div>
            </ParallaxImage>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. SECTION 01: WESTERN COMMAND */}
      {westernCommandSection && (
        <section
          id="western-command"
          className="py-20 md:py-28 border-b border-stodio-dashed border-stodio-border bg-stodio-bg scroll-mt-24"
        >
          <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-12">
            <ScrollReveal variant="slide-up" duration={700} className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-stodio-border pb-8">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-stodio-red font-semibold">[ {westernCommandSection.sectionNumber} ]</span>
                  <TagPill variant="red">Army Command</TagPill>
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stodio-white">
                  {westernCommandSection.organization}
                </h2>
              </div>
              <p className="text-xs sm:text-sm font-mono text-stodio-muted max-w-md">
                Independent Command Theatre · Ceremonial Production & Documentation
              </p>
            </ScrollReveal>

            {westernCommandSection.engagements.map((eng) => (
              <ScrollReveal
                key={eng.id}
                variant="slide-up"
                duration={750}
                className="p-8 sm:p-10 md:p-12 rounded-3xl bg-stodio-card border border-stodio-border hover:border-stodio-red/50 transition-all duration-400 ease-editorial shadow-card space-y-8"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-stodio-border">
                  <div className="space-y-1">
                    <span className="text-xs font-mono text-stodio-red uppercase tracking-wider block">
                      Ceremonial Shoot & Post-Production
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold text-stodio-white tracking-tight">
                      {eng.title}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {eng.tags?.map((t, idx) => (
                      <span
                        key={idx}
                        className="text-xs font-mono px-3 py-1 rounded-full bg-stodio-surface text-stodio-muted border border-stodio-border"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  <div className="lg:col-span-5 space-y-6">
                    <ScrollReveal variant="slide-up" duration={650}>
                      <p className="text-base sm:text-lg text-stodio-white/90 leading-relaxed font-normal">
                        {eng.description}
                      </p>
                    </ScrollReveal>
                    <div className="p-4 rounded-2xl bg-stodio-surface border border-stodio-border text-xs text-stodio-muted space-y-1">
                      <span className="font-mono text-stodio-red block uppercase text-[10px] font-bold">Scope Timeline</span>
                      <p>Western Command Investiture Ceremony · February 2026</p>
                    </div>
                  </div>

                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {eng.visuals?.map((vis, vIdx) => (
                      <div
                        key={vIdx}
                        className="group flex flex-col rounded-2xl overflow-hidden bg-stodio-surface border border-stodio-border hover:border-stodio-red/40 transition-colors"
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-stodio-bg">
                          <Image
                            src={vis.image}
                            alt={vis.alt || vis.caption}
                            fill
                            className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                            sizes="(max-width: 768px) 100vw, 30vw"
                          />
                        </div>
                        <p className="p-3 text-xs text-stodio-muted leading-relaxed font-mono">
                          {vis.caption}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>
      )}

      {/* 3. SECTION 02: 14 CORPS HEADQUARTERS */}
      {corps14Section && (
        <section
          id="14-corps-hq"
          className="py-20 md:py-28 border-b border-stodio-dashed border-stodio-border bg-stodio-bg scroll-mt-24"
        >
          <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-12">
            <ScrollReveal variant="slide-up" duration={700} className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-stodio-border pb-8">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-stodio-red font-semibold">[ {corps14Section.sectionNumber} ]</span>
                  <TagPill variant="red">Corps Headquarters</TagPill>
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stodio-white">
                  {corps14Section.organization}
                </h2>
              </div>
              <p className="text-xs sm:text-sm font-mono text-stodio-muted max-w-md">
                High-Altitude Formation · Visual Communication & Video Production
              </p>
            </ScrollReveal>

            {corps14Section.engagements.map((eng) => (
              <ScrollReveal
                key={eng.id}
                variant="slide-up"
                duration={750}
                className="p-8 sm:p-10 md:p-12 rounded-3xl bg-stodio-card border border-stodio-border hover:border-stodio-red/50 transition-all duration-400 ease-editorial shadow-card space-y-8"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-stodio-border">
                  <div className="space-y-1">
                    <span className="text-xs font-mono text-stodio-red uppercase tracking-wider block">
                      Institutional Production & Narrative
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold text-stodio-white tracking-tight">
                      {eng.title}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {eng.tags?.map((t, idx) => (
                      <span
                        key={idx}
                        className="text-xs font-mono px-3 py-1 rounded-full bg-stodio-surface text-stodio-muted border border-stodio-border"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  <div className="lg:col-span-5 space-y-6">
                    <ScrollReveal variant="slide-up" duration={650}>
                      <p className="text-base sm:text-lg text-stodio-white/90 leading-relaxed font-normal">
                        {eng.description}
                      </p>
                    </ScrollReveal>
                    <div className="p-4 rounded-2xl bg-stodio-surface border border-stodio-border text-xs text-stodio-muted space-y-1">
                      <span className="font-mono text-stodio-red block uppercase text-[10px] font-bold">Execution Disciplines</span>
                      <p>Scripting · Voice-over direction · Editing · Sound design</p>
                    </div>
                  </div>

                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {eng.visuals?.map((vis, vIdx) => (
                      <div
                        key={vIdx}
                        className="group flex flex-col rounded-2xl overflow-hidden bg-stodio-surface border border-stodio-border hover:border-stodio-red/40 transition-colors"
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-stodio-bg">
                          <Image
                            src={vis.image}
                            alt={vis.alt || vis.caption}
                            fill
                            className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                            sizes="(max-width: 768px) 100vw, 30vw"
                          />
                        </div>
                        <p className="p-3 text-xs text-stodio-muted leading-relaxed font-mono">
                          {vis.caption}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>
      )}

      {/* 4. SECTION 03: FIRE & FURY CORPS (Single Comprehensive Section) */}
      {fireAndFurySection && (
        <section
          id="fire-and-fury-corps"
          className="py-20 md:py-28 border-b border-stodio-dashed border-stodio-border bg-stodio-bg scroll-mt-24"
        >
          <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-14">
            {/* Section Header with Context Intro */}
            <ScrollReveal variant="slide-up" duration={700} className="space-y-6 border-b border-stodio-border pb-10">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-stodio-red font-semibold">[ {fireAndFurySection.sectionNumber} ]</span>
                <TagPill variant="red">XIV Corps Formation</TagPill>
              </div>

              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                <div className="space-y-3 max-w-3xl">
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stodio-white">
                    {fireAndFurySection.organization}
                  </h2>
                  <p className="text-base sm:text-lg text-stodio-muted font-normal leading-relaxed">
                    {fireAndFurySection.description}
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-stodio-card border border-stodio-border text-xs font-mono text-stodio-muted max-w-sm">
                  <span className="text-stodio-red block font-bold mb-1">[ SCOPE SUMMARY ]</span>
                  Publications · Video · Sadbhavana Outreach · Border Tourism
                </div>
              </div>
            </ScrollReveal>

            {/* List of 5 Projects belonging to Fire & Fury */}
            <div className="space-y-12">
              {fireAndFurySection.engagements.map((eng, idx) => (
                <ScrollReveal
                  key={eng.id}
                  id={eng.id}
                  variant="slide-up"
                  duration={750}
                  className="p-8 sm:p-10 md:p-12 rounded-3xl bg-stodio-card border border-stodio-border hover:border-stodio-red/50 transition-all duration-400 ease-editorial shadow-card space-y-8"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-stodio-border">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono text-stodio-red font-bold">
                          {fireAndFurySection.sectionNumber}.{idx + 1}
                        </span>
                        {eng.subtitle && (
                          <span className="text-xs font-mono text-stodio-muted uppercase tracking-wider">
                            {eng.subtitle}
                          </span>
                        )}
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-bold text-stodio-white tracking-tight">
                        {eng.title}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {eng.tags?.map((t, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-xs font-mono px-3 py-1 rounded-full bg-stodio-surface text-stodio-muted border border-stodio-border"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                    <div className="lg:col-span-5 space-y-6">
                      <ScrollReveal variant="slide-up" duration={650}>
                        <p className="text-base sm:text-lg text-stodio-white/90 leading-relaxed font-normal">
                          {eng.description}
                        </p>
                      </ScrollReveal>

                      {/* Factual Note if applicable */}
                      {eng.factualNote && (
                        <div className="p-4 rounded-2xl bg-stodio-surface border border-stodio-border text-xs text-stodio-muted leading-relaxed space-y-1">
                          <span className="font-mono text-stodio-red block uppercase text-[10px] font-bold">Factual Attribution</span>
                          <p>{eng.factualNote}</p>
                        </div>
                      )}

                      {/* CTA link if applicable (SHE Case Study) */}
                      {eng.linkToCaseStudy && (
                        <div className="pt-2">
                          <Button href={eng.linkToCaseStudy} variant="red" size="md" icon="arrow">
                            {eng.linkText || 'View the SHE case study →'}
                          </Button>
                        </div>
                      )}
                    </div>

                    {/* Visuals */}
                    {eng.visuals && eng.visuals.length > 0 && (
                      <div className={`lg:col-span-7 grid grid-cols-1 ${eng.visuals.length > 1 ? 'sm:grid-cols-2' : ''} gap-4`}>
                        {eng.visuals.map((vis, vIdx) => (
                          <div
                            key={vIdx}
                            className="group flex flex-col rounded-2xl overflow-hidden bg-stodio-surface border border-stodio-border hover:border-stodio-red/40 transition-colors"
                          >
                            <div className="relative aspect-[16/10] w-full overflow-hidden bg-stodio-bg">
                              <Image
                                src={vis.image}
                                alt={vis.alt || vis.caption}
                                fill
                                className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                                sizes="(max-width: 768px) 100vw, 30vw"
                              />
                            </div>
                            <p className="p-3 text-xs text-stodio-muted leading-relaxed font-mono">
                              {vis.caption}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. SECTION 04: 12 RASHTRIYA RIFLES / DELTA FORCE (Confidential / Text-only) */}
      {deltaForceSection && (
        <section
          id="12-rashtriya-rifles"
          className="py-20 md:py-28 border-b border-stodio-dashed border-stodio-border bg-stodio-bg scroll-mt-24"
        >
          <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-10">
            <ScrollReveal variant="slide-up" duration={700} className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-stodio-border pb-8">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-stodio-red font-semibold">[ {deltaForceSection.sectionNumber} ]</span>
                  <TagPill variant="red">Operational Unit</TagPill>
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stodio-white">
                  {deltaForceSection.organization}
                </h2>
              </div>
              <span className="text-xs font-mono text-stodio-muted uppercase tracking-wider">
                Confidential Project Brief
              </span>
            </ScrollReveal>

            {deltaForceSection.engagements.map((eng) => (
              <ScrollReveal
                key={eng.id}
                variant="slide-up"
                duration={750}
                className="p-8 sm:p-12 rounded-3xl bg-stodio-card border border-stodio-border space-y-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <h3 className="text-2xl font-bold text-stodio-white">
                    {eng.title}
                  </h3>
                  <span className="text-xs font-mono text-stodio-red bg-stodio-surface px-3 py-1 rounded-full border border-stodio-border">
                    Non-Public Deliverable
                  </span>
                </div>

                <ScrollReveal variant="slide-up" duration={650}>
                  <p className="text-base sm:text-lg text-stodio-muted font-normal leading-relaxed max-w-3xl">
                    {eng.description}
                  </p>
                </ScrollReveal>

                {eng.disclosureNote && (
                  <div className="p-5 rounded-2xl bg-stodio-surface border border-stodio-dashed border-stodio-border flex items-start gap-3.5 max-w-2xl">
                    <Lock className="w-4 h-4 text-stodio-red flex-shrink-0 mt-1" />
                    <p className="text-xs font-mono text-stodio-muted leading-relaxed">
                      {eng.disclosureNote}
                    </p>
                  </div>
                )}
              </ScrollReveal>
            ))}
          </div>
        </section>
      )}

      {/* 6. CONSOLIDATED CAPABILITY STATEMENT: "THE WORK" */}
      <section className="py-24 md:py-32 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <ScrollReveal variant="slide-up" duration={700} className="p-8 md:p-14 rounded-3xl md:rounded-[2.5rem] bg-stodio-card border border-stodio-red/40 shadow-glow space-y-8">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-stodio-red font-semibold">[ CAPABILITY STATEMENT ]</span>
              <TagPill variant="red">{theWork.title}</TagPill>
            </div>

            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stodio-white leading-tight">
              {theWork.statement}
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-stodio-border">
              <div className="p-4 rounded-2xl bg-stodio-surface border border-stodio-border space-y-1">
                <span className="text-xs font-mono text-stodio-red block">01</span>
                <span className="text-sm font-medium text-stodio-white">Communication & Storytelling</span>
              </div>
              <div className="p-4 rounded-2xl bg-stodio-surface border border-stodio-border space-y-1">
                <span className="text-xs font-mono text-stodio-red block">02</span>
                <span className="text-sm font-medium text-stodio-white">Publication & Book Design</span>
              </div>
              <div className="p-4 rounded-2xl bg-stodio-surface border border-stodio-border space-y-1">
                <span className="text-xs font-mono text-stodio-red block">03</span>
                <span className="text-sm font-medium text-stodio-white">Scripting, Voice-Over & Sound</span>
              </div>
              <div className="p-4 rounded-2xl bg-stodio-surface border border-stodio-border space-y-1">
                <span className="text-xs font-mono text-stodio-red block">04</span>
                <span className="text-sm font-medium text-stodio-white">Documentary & Field Video</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 7. CLOSING STATEMENT & CTA */}
      <section className="py-24 md:py-36 bg-stodio-bg text-center">
        <ScrollReveal variant="slide-up" duration={800} className="max-w-4xl mx-auto px-6 md:px-12 space-y-8">
          <div className="w-12 h-12 rounded-full bg-stodio-card border border-stodio-border flex items-center justify-center mx-auto text-stodio-red shadow-sm">
            <Shield className="w-6 h-6" />
          </div>

          <div className="space-y-4 max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-stodio-white leading-snug">
              {closing.line1}
            </h2>
            <ScrollReveal variant="slide-up" duration={650}>
              <p className="text-lg sm:text-xl text-stodio-muted font-normal leading-relaxed">
                {closing.line2}
              </p>
            </ScrollReveal>
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Button href="/contact" variant="red" size="lg" icon="arrow">
              Start an Institutional Conversation
            </Button>
            <Button href="/work" variant="dark" size="lg" icon="upRight">
              View All Work & Case Studies
            </Button>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
