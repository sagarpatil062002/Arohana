'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Shield, BookOpen, Film, Users, Award, MapPin, ArrowRight, ArrowUpRight, Lock, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { TagPill } from '@/components/ui/TagPill';
import { ARMY_PAGE_CONTENT } from '@/data/army-projects';
import { ScrollReveal } from '@/components/motion/ScrollReveal';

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
    <div className="space-y-0 text-stodio-white text-left font-sans">
      {/* 1. HERO SECTION: SELECTED INDIAN ARMY PROJECTS */}
      <section className="pt-6 sm:pt-8 pb-14 sm:pb-20 md:pb-28 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-left space-y-8 sm:space-y-12">
          {/* Header Content Group: Spanning full width matching the image width */}
          <div className="w-full space-y-4 sm:space-y-6 text-left">
            <ScrollReveal variant="slide-up" duration={700} className="flex flex-wrap items-center justify-start gap-2 sm:gap-3">
              <TagPill variant="red">Defence & Institutional Practice</TagPill>
              <span className="text-xs font-mono text-stodio-muted uppercase tracking-wider whitespace-nowrap">
                Western Command · 14 Corps · Fire & Fury
              </span>
            </ScrollReveal>

            <ScrollReveal variant="slide-up" delay={50} duration={750}>
              <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-[5.25rem] font-bold tracking-tighter text-stodio-white leading-[1.12] sm:leading-[1.05] text-left w-full break-words">
                {hero.title}
              </h1>
            </ScrollReveal>

            <ScrollReveal variant="slide-up" delay={100} duration={700}>
              <p className="text-base sm:text-xl md:text-2xl text-stodio-white/90 font-medium leading-relaxed text-left w-full break-words">
                {hero.subheadline}
              </p>
            </ScrollReveal>

            <ScrollReveal variant="slide-up" delay={150} duration={700}>
              <p className="text-xs sm:text-base md:text-lg text-stodio-muted font-normal leading-relaxed text-left w-full break-words">
                {hero.editorialIntro}
              </p>
            </ScrollReveal>

            <ScrollReveal variant="slide-up" delay={200} duration={700} className="flex flex-wrap items-center justify-start gap-3 sm:gap-4 pt-2">
              <Button href="/contact" variant="red" size="lg" icon="arrow">
                Discuss an Institutional Brief
              </Button>
              <Button href="#western-command" variant="dark" size="lg" icon="upRight">
                Explore Engagements
              </Button>
            </ScrollReveal>
          </div>

          {/* Hero Visual: Aligned strictly to the global 7xl container and Western Command grid */}
          <ScrollReveal variant="slide-up" delay={250} duration={850}>
            <div className="relative aspect-[16/9] md:aspect-[21/9] w-full rounded-2xl sm:rounded-3xl border border-stodio-border overflow-hidden bg-stodio-card shadow-card group">
              <Image
                src={hero.heroVisual.image}
                alt={hero.heroVisual.alt}
                fill
                priority
                className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 1200px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 md:bottom-8 md:left-8 md:right-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 pointer-events-none">
                <div className="space-y-1 sm:space-y-1.5">
                  <TagPill variant="red">Institutional Production</TagPill>
                  <p className="text-xs sm:text-sm text-stodio-white font-medium text-left break-words">
                    {hero.heroVisual.caption}
                  </p>
                </div>
                <span className="text-[10px] sm:text-[11px] font-mono text-white/90 bg-black/60 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full border border-white/20 backdrop-blur-md self-start sm:self-auto whitespace-nowrap">
                  Defence & Public Initiatives
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. SECTION 01: WESTERN COMMAND */}
      {westernCommandSection && (
        <section id="western-command" className="py-14 sm:py-20 md:py-32 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left scroll-mt-20">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-8 sm:space-y-12 text-left">
            {/* Section Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 border-b border-stodio-border pb-6 sm:pb-8 text-left">
              <div className="space-y-2 sm:space-y-3 text-left">
                <ScrollReveal variant="slide-up" delay={0} duration={600} className="flex flex-wrap items-center gap-2 sm:gap-3">
                  <span className="text-xs font-mono text-stodio-red font-semibold whitespace-nowrap shrink-0">[ {westernCommandSection.sectionNumber} ]</span>
                  <TagPill variant="red">Army Command</TagPill>
                </ScrollReveal>
                <ScrollReveal variant="slide-up" delay={100} duration={600}>
                  <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stodio-white text-left break-words">
                    {westernCommandSection.organization}
                  </h2>
                </ScrollReveal>
              </div>
              <ScrollReveal variant="slide-up" delay={150} duration={600}>
                <p className="text-xs sm:text-sm font-mono text-stodio-muted max-w-md text-left break-words">
                  Independent Command Theatre · Ceremonial Production & Documentation
                </p>
              </ScrollReveal>
            </div>

            {/* Engagement Cards */}
            {westernCommandSection.engagements.map((eng) => (
              <div
                key={eng.id}
                className="p-6 sm:p-10 md:p-12 rounded-2xl sm:rounded-3xl bg-stodio-card border border-stodio-border hover:border-stodio-red/50 transition-all duration-400 ease-editorial shadow-card space-y-6 sm:space-y-8 text-left"
              >
                <ScrollReveal variant="slide-up" delay={50} duration={600}>
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4 pb-4 sm:pb-6 border-b border-stodio-border text-left">
                    <div className="space-y-1 text-left">
                      <span className="text-xs font-mono text-stodio-red uppercase tracking-wider block font-semibold">
                        Ceremonial Shoot & Post-Production
                      </span>
                      <h3 className="text-xl sm:text-3xl font-bold text-stodio-white tracking-tight text-left break-words">
                        {eng.title}
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {eng.tags?.map((t, idx) => (
                        <span
                          key={idx}
                          className="text-xs font-mono px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-stodio-surface text-stodio-muted border border-stodio-border whitespace-nowrap"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-start text-left">
                  <div className="lg:col-span-5 space-y-4 sm:space-y-6 text-left">
                    <ScrollReveal variant="slide-up" delay={120} duration={600}>
                      <p className="text-sm sm:text-base md:text-lg text-stodio-white/90 leading-relaxed font-normal text-left w-full break-words">
                        {eng.description}
                      </p>
                    </ScrollReveal>
                    <ScrollReveal variant="slide-up" delay={200} duration={600}>
                      <div className="p-4 rounded-2xl bg-stodio-surface border border-stodio-border text-xs text-stodio-muted space-y-1 text-left">
                        <span className="font-mono text-stodio-red block uppercase text-[10px] font-bold">Scope Timeline</span>
                        <p className="text-left">Western Command Investiture Ceremony · February 2026</p>
                      </div>
                    </ScrollReveal>
                  </div>

                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    {eng.visuals?.map((vis, vIdx) => (
                      <ScrollReveal key={vIdx} variant="slide-up" delay={150 + vIdx * 100} duration={600}>
                        <div className="group flex flex-col rounded-2xl overflow-hidden bg-stodio-surface border border-stodio-border hover:border-stodio-red/40 transition-colors text-left h-full">
                          <div className="relative aspect-[16/10] w-full overflow-hidden bg-stodio-bg">
                            <Image
                              src={vis.image}
                              alt={vis.alt || vis.caption}
                              fill
                              className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                              sizes="(max-width: 768px) 100vw, 30vw"
                            />
                          </div>
                          <p className="p-3 text-xs text-stodio-muted leading-relaxed font-mono text-left w-full break-words">
                            {vis.caption}
                          </p>
                        </div>
                      </ScrollReveal>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 3. SECTION 02: 14 CORPS HEADQUARTERS */}
      {corps14Section && (
        <section
          id="14-corps-hq"
          className="py-14 sm:py-20 md:py-32 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left scroll-mt-24"
        >
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-8 sm:space-y-12 text-left">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 border-b border-stodio-border pb-6 sm:pb-8 text-left">
              <div className="space-y-2 sm:space-y-3 text-left">
                <ScrollReveal variant="slide-up" delay={0} duration={600} className="flex flex-wrap items-center gap-2 sm:gap-3">
                  <span className="text-xs font-mono text-stodio-red font-semibold whitespace-nowrap shrink-0">[ {corps14Section.sectionNumber} ]</span>
                  <TagPill variant="red">Corps Headquarters</TagPill>
                </ScrollReveal>
                <ScrollReveal variant="slide-up" delay={100} duration={600}>
                  <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stodio-white text-left break-words">
                    {corps14Section.organization}
                  </h2>
                </ScrollReveal>
              </div>
              <ScrollReveal variant="slide-up" delay={150} duration={600}>
                <p className="text-xs sm:text-sm font-mono text-stodio-muted max-w-md text-left break-words">
                  High-Altitude Formation · Visual Communication & Video Production
                </p>
              </ScrollReveal>
            </div>

            {corps14Section.engagements.map((eng) => (
              <div
                key={eng.id}
                className="p-6 sm:p-10 md:p-12 rounded-2xl sm:rounded-3xl bg-stodio-card border border-stodio-border hover:border-stodio-red/50 transition-all duration-400 ease-editorial shadow-card space-y-6 sm:space-y-8 text-left"
              >
                <ScrollReveal variant="slide-up" delay={50} duration={600}>
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4 pb-4 sm:pb-6 border-b border-stodio-border text-left">
                    <div className="space-y-1 text-left">
                      <span className="text-xs font-mono text-stodio-red uppercase tracking-wider block font-semibold">
                        Institutional Production & Narrative
                      </span>
                      <h3 className="text-xl sm:text-3xl font-bold text-stodio-white tracking-tight text-left break-words">
                        {eng.title}
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {eng.tags?.map((t, idx) => (
                        <span
                          key={idx}
                          className="text-xs font-mono px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-stodio-surface text-stodio-muted border border-stodio-border whitespace-nowrap"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-start text-left">
                  <div className="lg:col-span-5 space-y-4 sm:space-y-6 text-left">
                    <ScrollReveal variant="slide-up" delay={120} duration={600}>
                      <p className="text-sm sm:text-base md:text-lg text-stodio-white/90 leading-relaxed font-normal text-left w-full break-words">
                        {eng.description}
                      </p>
                    </ScrollReveal>
                    <ScrollReveal variant="slide-up" delay={200} duration={600}>
                      <div className="p-4 rounded-2xl bg-stodio-surface border border-stodio-border text-xs text-stodio-muted space-y-1 text-left">
                        <span className="font-mono text-stodio-red block uppercase text-[10px] font-bold">Execution Disciplines</span>
                        <p className="text-left">Scripting · Voice-over direction · Editing · Sound design</p>
                      </div>
                    </ScrollReveal>
                  </div>

                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    {eng.visuals?.map((vis, vIdx) => (
                      <ScrollReveal key={vIdx} variant="slide-up" delay={150 + vIdx * 100} duration={600}>
                        <div className="group flex flex-col rounded-2xl overflow-hidden bg-stodio-surface border border-stodio-border hover:border-stodio-red/40 transition-colors text-left h-full">
                          <div className="relative aspect-[16/10] w-full overflow-hidden bg-stodio-bg">
                            <Image
                              src={vis.image}
                              alt={vis.alt || vis.caption}
                              fill
                              className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                              sizes="(max-width: 768px) 100vw, 30vw"
                            />
                          </div>
                          <p className="p-3 text-xs text-stodio-muted leading-relaxed font-mono text-left w-full break-words">
                            {vis.caption}
                          </p>
                        </div>
                      </ScrollReveal>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 4. SECTION 03: FIRE & FURY CORPS */}
      {fireAndFurySection && (
        <section
          id="fire-and-fury-corps"
          className="py-14 sm:py-20 md:py-32 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left scroll-mt-24"
        >
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-10 sm:space-y-14 text-left">
            {/* Section Header with Context Intro */}
            <div className="space-y-4 sm:space-y-6 border-b border-stodio-border pb-6 sm:pb-10 text-left">
              <ScrollReveal variant="slide-up" delay={0} duration={600} className="flex flex-wrap items-center gap-2 sm:gap-3">
                <span className="text-xs font-mono text-stodio-red font-semibold whitespace-nowrap shrink-0">[ {fireAndFurySection.sectionNumber} ]</span>
                <TagPill variant="red">XIV Corps Formation</TagPill>
              </ScrollReveal>

              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 text-left w-full">
                <div className="space-y-2 sm:space-y-3 w-full text-left">
                  <ScrollReveal variant="slide-up" delay={100} duration={600}>
                    <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stodio-white text-left break-words">
                      {fireAndFurySection.organization}
                    </h2>
                  </ScrollReveal>
                  <ScrollReveal variant="slide-up" delay={180} duration={600}>
                    <p className="text-sm sm:text-base md:text-lg text-stodio-muted font-normal leading-relaxed text-left w-full break-words">
                      {fireAndFurySection.description}
                    </p>
                  </ScrollReveal>
                </div>
                <ScrollReveal variant="slide-up" delay={250} duration={600}>
                  <div className="p-4 rounded-2xl bg-stodio-surface border border-stodio-border text-xs font-mono text-stodio-muted max-w-sm text-left shrink-0">
                    <span className="text-stodio-red block font-bold mb-1">[ SCOPE SUMMARY ]</span>
                    Publications · Video · Sadbhavana Outreach · Border Tourism
                  </div>
                </ScrollReveal>
              </div>
            </div>

            {/* List of Projects belonging to Fire & Fury */}
            <div className="space-y-8 sm:space-y-12">
              {fireAndFurySection.engagements.map((eng, idx) => (
                <div
                  key={eng.id}
                  id={eng.id}
                  className="p-6 sm:p-10 md:p-12 rounded-2xl sm:rounded-3xl bg-stodio-card border border-stodio-border hover:border-stodio-red/50 transition-all duration-400 ease-editorial shadow-card space-y-6 sm:space-y-8 text-left"
                >
                  <ScrollReveal variant="slide-up" delay={50} duration={600}>
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4 pb-4 sm:pb-6 border-b border-stodio-border text-left">
                      <div className="space-y-1 text-left">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-mono text-stodio-red font-bold whitespace-nowrap">
                            {fireAndFurySection.sectionNumber}.{idx + 1}
                          </span>
                          {eng.subtitle && (
                            <span className="text-xs font-mono text-stodio-muted uppercase tracking-wider whitespace-nowrap">
                              {eng.subtitle}
                            </span>
                          )}
                        </div>
                        <h3 className="text-xl sm:text-3xl font-bold text-stodio-white tracking-tight text-left break-words">
                          {eng.title}
                        </h3>
                      </div>

                      <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        {eng.tags?.map((t, tIdx) => (
                          <span
                            key={tIdx}
                            className="text-xs font-mono px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-stodio-surface text-stodio-muted border border-stodio-border whitespace-nowrap"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </ScrollReveal>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-start text-left">
                    <div className="lg:col-span-5 space-y-4 sm:space-y-6 text-left">
                      <ScrollReveal variant="slide-up" delay={120} duration={600}>
                        <p className="text-sm sm:text-base md:text-lg text-stodio-white/90 leading-relaxed font-normal text-left w-full break-words">
                          {eng.description}
                        </p>
                      </ScrollReveal>

                      {/* Factual Note if applicable */}
                      {eng.factualNote && (
                        <ScrollReveal variant="slide-up" delay={180} duration={600}>
                          <div className="p-4 rounded-2xl bg-stodio-surface border border-stodio-border text-xs text-stodio-muted leading-relaxed space-y-1 text-left">
                            <span className="font-mono text-stodio-red block uppercase text-[10px] font-bold">Factual Attribution</span>
                            <p className="text-left">{eng.factualNote}</p>
                          </div>
                        </ScrollReveal>
                      )}

                      {/* CTA link if applicable */}
                      {eng.linkToCaseStudy && (
                        <ScrollReveal variant="slide-up" delay={220} duration={600}>
                          <div className="pt-2 text-left">
                            <Button href={eng.linkToCaseStudy} variant="red" size="md" icon="arrow">
                              {eng.linkText || 'View the SHE case study →'}
                            </Button>
                          </div>
                        </ScrollReveal>
                      )}
                    </div>

                    {/* Visuals: 1 visual or 2 visuals */}
                    {eng.visuals && eng.visuals.length > 0 && (
                      <div className={`lg:col-span-7 ${eng.visuals.length > 1 ? 'grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4' : 'w-full'}`}>
                        {eng.visuals.map((vis, vIdx) => (
                          <ScrollReveal key={vIdx} variant="slide-up" delay={150 + vIdx * 100} duration={600}>
                            <div
                              className="group flex flex-col rounded-2xl overflow-hidden bg-stodio-surface border border-stodio-border hover:border-stodio-red/40 transition-colors text-left h-full"
                            >
                              <div className={`relative ${eng.visuals && eng.visuals.length === 1 ? 'aspect-[16/10] sm:aspect-[16/9]' : 'aspect-[16/10]'} w-full overflow-hidden bg-stodio-bg`}>
                                <Image
                                  src={vis.image}
                                  alt={vis.alt || vis.caption}
                                  fill
                                  className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                                  sizes={eng.visuals && eng.visuals.length > 1 ? "(max-width: 768px) 100vw, 30vw" : "(max-width: 768px) 100vw, 55vw"}
                                />
                              </div>
                              <p className="p-3 text-xs text-stodio-muted leading-relaxed font-mono text-left w-full break-words">
                                {vis.caption}
                              </p>
                            </div>
                          </ScrollReveal>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. SECTION 04: 12 RASHTRIYA RIFLES / DELTA FORCE */}
      {deltaForceSection && (
        <section
          id="12-rashtriya-rifles"
          className="py-14 sm:py-20 md:py-32 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left scroll-mt-24"
        >
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-8 sm:space-y-10 text-left">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 border-b border-stodio-border pb-6 sm:pb-8 text-left">
              <div className="space-y-2 sm:space-y-3 text-left">
                <ScrollReveal variant="slide-up" delay={0} duration={600} className="flex flex-wrap items-center gap-2 sm:gap-3">
                  <span className="text-xs font-mono text-stodio-red font-semibold whitespace-nowrap shrink-0">[ {deltaForceSection.sectionNumber} ]</span>
                  <TagPill variant="red">Operational Unit</TagPill>
                </ScrollReveal>
                <ScrollReveal variant="slide-up" delay={100} duration={600}>
                  <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stodio-white text-left break-words">
                    {deltaForceSection.organization}
                  </h2>
                </ScrollReveal>
              </div>
              <ScrollReveal variant="slide-up" delay={150} duration={600}>
                <span className="text-xs font-mono text-stodio-muted uppercase tracking-wider text-left whitespace-nowrap">
                  Confidential Project Brief
                </span>
              </ScrollReveal>
            </div>

            {deltaForceSection.engagements.map((eng) => (
              <div
                key={eng.id}
                className="p-6 sm:p-10 md:p-12 rounded-2xl sm:rounded-3xl bg-stodio-card border border-stodio-border space-y-4 sm:space-y-6 text-left shadow-card"
              >
                <ScrollReveal variant="slide-up" delay={50} duration={600}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pb-4 sm:pb-6 border-b border-stodio-border text-left">
                    <h3 className="text-xl sm:text-2xl font-bold text-stodio-white text-left break-words">
                      {eng.title}
                    </h3>
                    <span className="text-xs font-mono text-stodio-red bg-stodio-surface px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full border border-stodio-border whitespace-nowrap self-start sm:self-auto">
                      Non-Public Deliverable
                    </span>
                  </div>
                </ScrollReveal>

                <ScrollReveal variant="slide-up" delay={120} duration={600}>
                  <p className="text-sm sm:text-base md:text-lg text-stodio-muted font-normal leading-relaxed w-full text-left break-words">
                    {eng.description}
                  </p>
                </ScrollReveal>

                {eng.disclosureNote && (
                  <ScrollReveal variant="slide-up" delay={180} duration={600}>
                    <div className="p-4 sm:p-5 rounded-2xl bg-stodio-surface border border-stodio-dashed border-stodio-border flex items-start gap-3.5 w-full text-left">
                      <Lock className="w-4 h-4 text-stodio-red flex-shrink-0 mt-1" />
                      <p className="text-xs font-mono text-stodio-muted leading-relaxed text-left break-words">
                        {eng.disclosureNote}
                      </p>
                    </div>
                  </ScrollReveal>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 6. CONSOLIDATED CAPABILITY STATEMENT: "THE WORK" */}
      <section className="py-14 sm:py-20 md:py-32 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-8 sm:space-y-12 text-left">
          <div className="p-6 sm:p-10 md:p-12 lg:p-14 rounded-2xl sm:rounded-3xl bg-stodio-card border border-stodio-red/40 shadow-glow space-y-6 sm:space-y-8 text-left">
            <ScrollReveal variant="slide-up" delay={0} duration={600} className="flex flex-wrap items-center gap-2 sm:gap-3">
              <span className="text-xs font-mono text-stodio-red font-semibold whitespace-nowrap shrink-0">[ CAPABILITY STATEMENT ]</span>
              <TagPill variant="red">{theWork.title}</TagPill>
            </ScrollReveal>

            <ScrollReveal variant="slide-up" delay={100} duration={600}>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stodio-white leading-tight text-left break-words">
                {theWork.statement}
              </h2>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 pt-4 sm:pt-6 border-t border-stodio-border">
              <ScrollReveal variant="slide-up" delay={150} duration={600}>
                <div className="p-4 rounded-2xl bg-stodio-surface border border-stodio-border space-y-1 text-left h-full">
                  <span className="text-xs font-mono text-stodio-red block font-bold">01</span>
                  <span className="text-sm font-medium text-stodio-white block break-words">Communication & Storytelling</span>
                </div>
              </ScrollReveal>
              <ScrollReveal variant="slide-up" delay={220} duration={600}>
                <div className="p-4 rounded-2xl bg-stodio-surface border border-stodio-border space-y-1 text-left h-full">
                  <span className="text-xs font-mono text-stodio-red block font-bold">02</span>
                  <span className="text-sm font-medium text-stodio-white block break-words">Publication & Book Design</span>
                </div>
              </ScrollReveal>
              <ScrollReveal variant="slide-up" delay={290} duration={600}>
                <div className="p-4 rounded-2xl bg-stodio-surface border border-stodio-border space-y-1 text-left h-full">
                  <span className="text-xs font-mono text-stodio-red block font-bold">03</span>
                  <span className="text-sm font-medium text-stodio-white block break-words">Scripting, Voice-Over & Sound</span>
                </div>
              </ScrollReveal>
              <ScrollReveal variant="slide-up" delay={360} duration={600}>
                <div className="p-4 rounded-2xl bg-stodio-surface border border-stodio-border space-y-1 text-left h-full">
                  <span className="text-xs font-mono text-stodio-red block font-bold">04</span>
                  <span className="text-sm font-medium text-stodio-white block break-words">Documentary & Field Video</span>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CLOSING STATEMENT & CTA */}
      <section className="py-14 sm:py-20 md:py-32 bg-stodio-bg relative overflow-hidden text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-left">
          <div className="w-full rounded-2xl sm:rounded-3xl bg-stodio-surface border border-stodio-border p-6 sm:p-10 md:p-12 lg:p-16 space-y-6 sm:space-y-8 relative overflow-hidden shadow-card text-left">
            <ScrollReveal variant="slide-up" delay={0} duration={600} className="flex flex-wrap items-center justify-start gap-2 sm:gap-3">
              <div className="w-9 sm:w-10 h-9 sm:h-10 rounded-full bg-stodio-card border border-stodio-border flex items-center justify-center text-stodio-red shadow-sm shrink-0">
                <Shield className="w-4 sm:w-5 h-4 sm:h-5" />
              </div>
              <TagPill variant="red">Institutional Practice</TagPill>
            </ScrollReveal>

            <div className="space-y-3 sm:space-y-4 w-full text-left">
              <ScrollReveal variant="slide-up" delay={100} duration={600}>
                <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stodio-white leading-tight text-left w-full break-words">
                  {closing.line1}
                </h2>
              </ScrollReveal>
              <ScrollReveal variant="slide-up" delay={180} duration={600}>
                <p className="text-sm sm:text-base md:text-xl text-stodio-muted font-normal leading-relaxed text-left w-full break-words">
                  {closing.line2}
                </p>
              </ScrollReveal>
            </div>

            <ScrollReveal variant="slide-up" delay={250} duration={600} className="pt-2 sm:pt-4 flex flex-wrap items-center justify-start gap-3 sm:gap-4">
              <Button href="/contact" variant="red" size="lg" icon="arrow">
                Start an Institutional Conversation
              </Button>
              <Button href="/work" variant="dark" size="lg" icon="upRight">
                View All Work & Case Studies
              </Button>
            </ScrollReveal>

            <ScrollReveal variant="slide-up" delay={320} duration={600} className="pt-4 sm:pt-6 border-t border-stodio-border flex flex-wrap items-center justify-start gap-3 sm:gap-6 text-[10px] sm:text-xs font-mono text-stodio-subtle uppercase text-left">
              <span>Classified & Sensitive Briefs</span>
              <span>·</span>
              <span>On-Ground Production</span>
              <span>·</span>
              <span>Institutional Dignity</span>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
