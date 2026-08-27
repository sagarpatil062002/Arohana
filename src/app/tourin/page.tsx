
'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Compass, Mountain, CheckCircle2, ShieldCheck, Sparkles, MapPin, Eye } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { TagPill } from '@/components/ui/TagPill';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TourinExperienceItem, TOURIN_CONTENT } from '@/data/tourin';
import { ScrollDrift } from '@/components/motion/ScrollDrift';
import { StaggerDrift, StaggerDriftItem } from '@/components/motion/StaggerDrift';
import { ParallaxLayer } from '@/components/motion/ParallaxLayer';
import { ZeroGHoverCard } from '@/components/motion/ZeroGHoverCard';
import { AntigravityFloat } from '@/components/motion/AntigravityFloat';

export default function TourinPage() {
  const experiences = TOURIN_CONTENT.experiences as TourinExperienceItem[];

  const {
    hero,
    whyTourin,
    whatWeBelieve,
    whyLadakh,
    whoIsTourinFor,
    theExperience,
    proof,
    fromArohanaToTourin,
    theNextChapter,
    closing,
  } = TOURIN_CONTENT;

  return (
    <div className="space-y-0 text-stodio-white text-left">
      {/* 1. HERO SECTION */}
      <section className="pt-6 sm:pt-8 pb-14 sm:pb-20 md:pb-28 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-left">
          <div className="w-full space-y-4 sm:space-y-6 mb-8 sm:mb-12 text-left">
            <ScrollDrift direction="up" distance={30} duration={1.2} className="flex flex-wrap items-center justify-start gap-2 sm:gap-3">
              <TagPill variant="red">Ārohana-Built Brand</TagPill>
              <span className="text-xs font-mono text-stodio-muted uppercase tracking-wider whitespace-nowrap">
                Experiential Travel · High Himalayas
              </span>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={60} duration={1.4} delay={0.1}>
              <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-[5.5rem] font-bold tracking-tighter text-stodio-white leading-[1.12] sm:leading-[1.04] text-left w-full break-words">
                {hero.headline}
              </h1>
            </ScrollDrift>

            <div className="space-y-2 sm:space-y-3 w-full text-left">
              <ScrollDrift direction="up" distance={45} duration={1.4} delay={0.2}>
                <p className="text-lg sm:text-2xl md:text-3xl text-stodio-white font-medium leading-snug text-left w-full break-words">
                  {hero.subheadlineLead}
                </p>
              </ScrollDrift>
              <ScrollDrift direction="up" distance={35} duration={1.4} delay={0.3}>
                <p className="text-sm sm:text-lg md:text-xl text-stodio-muted font-normal leading-relaxed text-left w-full break-words">
                  {hero.subheadlineBody}
                </p>
              </ScrollDrift>
            </div>

            <ScrollDrift direction="up" distance={30} duration={1.4} delay={0.4} className="flex flex-wrap items-center justify-start gap-3 sm:gap-4 pt-2 sm:pt-4">
              <Button href="#experiences" variant="red" size="lg" icon="arrow">
                {closing.primaryCta.text}
              </Button>
              <Button href="/contact" variant="dark" size="lg" icon="upRight">
                {closing.secondaryCta.text}
              </Button>
            </ScrollDrift>
          </div>

          {/* Hero Visual with Parallax Depth & Floating Badges */}
          <ParallaxLayer speed={0.1}>
            <div className="relative aspect-[16/9] md:aspect-[21/9] w-full rounded-2xl sm:rounded-3xl border border-stodio-border overflow-hidden bg-stodio-card shadow-2xl group">
              <Image
                src={hero.heroVisual.image}
                alt={hero.heroVisual.alt}
                fill
                priority
                className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 1200px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 md:bottom-8 md:left-8 md:right-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4">
                <div className="space-y-1 text-left">
                  <TagPill variant="red">Tourin</TagPill>
                  <p className="text-xs sm:text-sm text-stodio-white font-medium text-left break-words">
                    {hero.heroVisual.caption}
                  </p>
                </div>
                <AntigravityFloat amplitude={4} duration={6}>
                  <span className="text-[10px] sm:text-[11px] font-mono text-white/90 bg-black/60 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full border border-white/20 backdrop-blur-md inline-block shadow-md whitespace-nowrap self-start sm:self-auto">
                    15+ Curated Expeditions Completed
                  </span>
                </AntigravityFloat>
              </div>
            </div>
          </ParallaxLayer>
        </div>
      </section>

      {/* 2. PHILOSOPHY FIRST: WHY TOURIN & WHAT WE BELIEVE */}
      <section className="py-14 sm:py-20 md:py-32 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-12 sm:space-y-20 text-left">
          {/* A. Why Tourin */}
          <ScrollDrift direction="up" distance={60} duration={1.4} className="space-y-6 sm:space-y-8 text-left w-full">
            <div className="flex flex-wrap items-center justify-start gap-2 sm:gap-3">
              <span className="text-xs font-mono text-stodio-red font-semibold whitespace-nowrap shrink-0">[ 01 ]</span>
              <TagPill>{whyTourin.tag}</TagPill>
            </div>

            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stodio-white leading-tight break-words">
              {whyTourin.title}
            </h2>

            <div className="space-y-4 sm:space-y-6 text-sm sm:text-base md:text-lg text-stodio-white/90 leading-relaxed font-normal w-full break-words">
              {whyTourin.paragraphs.map((p, idx) => (
                <p key={idx} className={idx === 1 ? 'text-base sm:text-lg md:text-xl font-medium text-stodio-white' : ''}>
                  {p}
                </p>
              ))}
            </div>
          </ScrollDrift>

          {/* B. What We Believe */}
          <ScrollDrift direction="up" distance={60} duration={1.4} className="p-6 sm:p-10 md:p-14 rounded-2xl sm:rounded-3xl bg-stodio-card border border-stodio-border space-y-6 sm:space-y-8 shadow-card hover:shadow-zero-g transition-shadow duration-500">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <span className="text-xs font-mono text-stodio-red font-semibold whitespace-nowrap shrink-0">[ 02 ]</span>
              <TagPill variant="red">{whatWeBelieve.tag}</TagPill>
            </div>

            <blockquote className="text-xl sm:text-3xl md:text-4xl font-bold tracking-tight text-stodio-white leading-snug break-words">
              {whatWeBelieve.leadQuote}
            </blockquote>

            <div className="space-y-4 sm:space-y-6 text-sm sm:text-base md:text-lg text-stodio-muted leading-relaxed font-normal pt-4 border-t border-stodio-border w-full break-words">
              {whatWeBelieve.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </ScrollDrift>

          {/* C. Why Ladakh */}
          <ScrollDrift direction="up" distance={60} duration={1.4} className="space-y-6 sm:space-y-8">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <span className="text-xs font-mono text-stodio-red font-semibold whitespace-nowrap shrink-0">[ 03 ]</span>
              <TagPill>{whyLadakh.tag}</TagPill>
            </div>

            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stodio-white leading-tight break-words">
              {whyLadakh.title}
            </h2>

            <div className="space-y-4 sm:space-y-6 text-sm sm:text-base md:text-lg text-stodio-white/90 leading-relaxed font-normal w-full break-words">
              {whyLadakh.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </ScrollDrift>
        </div>
      </section>

      {/* 3. GROUND PROOF: BY THE NUMBERS */}
      <section className="py-14 sm:py-20 md:py-32 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-10 sm:space-y-16 text-left">
          <ScrollDrift direction="up" distance={50} duration={1.4}>
            <SectionHeading
              number="04"
              tag={whoIsTourinFor.tag}
              title={whoIsTourinFor.title}
              subtitle="Designed for people who value depth, connection, and pacing over hurried checklists."
            />
          </ScrollDrift>

          <StaggerDrift staggerInterval={0.14} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {whoIsTourinFor.items.map((item, idx) => (
              <StaggerDriftItem key={idx} index={idx} distance={50} duration={1.3}>
                <ZeroGHoverCard hoverScale={1.03} hoverY={-8} idleFloat={true} idleAmplitude={4} idleDuration={5.5 + (idx % 3) * 0.6} className="h-full">
                  <div className="p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-stodio-card border border-stodio-border hover:border-stodio-red/50 transition-colors duration-300 ease-editorial shadow-card hover:shadow-zero-g h-full flex flex-col justify-between space-y-4 sm:space-y-6 text-left">
                    <div className="space-y-3 sm:space-y-4 text-left">
                      <div className="w-9 sm:w-10 h-9 sm:h-10 rounded-2xl bg-stodio-surface border border-stodio-border flex items-center justify-center text-stodio-red font-mono text-sm font-bold">
                        0{idx + 1}
                      </div>
                      <p className="text-sm sm:text-lg font-medium text-stodio-white leading-snug text-left break-words">
                        {item}
                      </p>
                    </div>
                    <div className="pt-3 sm:pt-4 border-t border-stodio-border flex items-center gap-2 text-xs font-mono text-stodio-muted">
                      <CheckCircle2 className="w-3.5 h-3.5 text-stodio-red" />
                      <span>Considered Experience</span>
                    </div>
                  </div>
                </ZeroGHoverCard>
              </StaggerDriftItem>
            ))}
          </StaggerDrift>
        </div>
      </section>

      {/* 4. THE EXPERIENCE & PROOF */}
      <section className="py-14 sm:py-20 md:py-32 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-10 sm:space-y-16 text-left">
          {/* The Experience Narrative */}
          <ScrollDrift direction="up" distance={50} duration={1.4} className="w-full space-y-4 sm:space-y-6 text-left">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <span className="text-xs font-mono text-stodio-red font-semibold whitespace-nowrap shrink-0">[ 05 ]</span>
              <TagPill variant="red">{theExperience.tag}</TagPill>
            </div>

            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stodio-white leading-tight text-left break-words">
              {theExperience.title}
            </h2>

            <div className="space-y-3 sm:space-y-4 text-sm sm:text-base md:text-lg text-stodio-muted leading-relaxed font-normal text-left w-full break-words">
              {theExperience.paragraphs.map((p, idx) => (
                <p key={idx} className={idx === 1 ? 'text-stodio-white font-medium' : ''}>
                  {p}
                </p>
              ))}
            </div>
          </ScrollDrift>

          {/* Proof That The Idea Works Card */}
          <ScrollDrift direction="up" distance={60} duration={1.4} className="p-6 sm:p-10 md:p-12 rounded-2xl sm:rounded-3xl bg-stodio-card border border-stodio-border space-y-4 sm:space-y-6 shadow-card hover:shadow-zero-g transition-shadow duration-500 text-left">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pb-4 sm:pb-6 border-b border-stodio-border text-left">
              <div className="space-y-1 text-left">
                <span className="text-xs font-mono text-stodio-red uppercase tracking-wider block">
                  {proof.tag}
                </span>
                <h3 className="text-xl sm:text-3xl font-bold text-stodio-white tracking-tight text-left break-words">
                  {proof.title}
                </h3>
              </div>
              <div className="text-xs font-mono text-stodio-white bg-stodio-surface px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-stodio-border whitespace-nowrap self-start sm:self-auto">
                15+ Separate Bookings Conducted
              </div>
            </div>

            <div className="space-y-3 sm:space-y-4 text-sm sm:text-base md:text-lg text-stodio-white/90 leading-relaxed font-normal w-full text-left break-words">
              {proof.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </ScrollDrift>

          {/* Curated Images Grid */}
          <div className="space-y-4 sm:space-y-6 text-left">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-mono text-stodio-muted uppercase tracking-wider">
                Visual Proof · People, Stays, Food, Roads, Landscapes & Journeys
              </span>
              <span className="text-xs font-mono text-stodio-red font-semibold whitespace-nowrap">
                8 Curated Frames
              </span>
            </div>

            <StaggerDrift staggerInterval={0.08} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
              {proof.gallery.map((img, idx) => (
                <StaggerDriftItem key={idx} index={idx} distance={40} duration={1.2}>
                  <ZeroGHoverCard hoverScale={1.04} hoverY={-6} idleFloat={true} idleAmplitude={3} idleDuration={5.5 + (idx % 3) * 0.5} className="h-full">
                    <div className="group flex flex-col rounded-2xl sm:rounded-3xl overflow-hidden bg-stodio-card border border-stodio-border hover:border-stodio-red/50 transition-colors duration-400 ease-editorial shadow-card hover:shadow-zero-g h-full text-left">
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-stodio-surface">
                        <Image
                          src={img.src}
                          alt={img.alt}
                          fill
                          className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                        />
                        <div className="absolute top-3 left-3">
                          <span className="text-[10px] font-mono uppercase tracking-wider bg-black/75 text-white px-2.5 py-1 rounded-full border border-white/20 backdrop-blur-md shadow-sm">
                            {img.category}
                          </span>
                        </div>
                      </div>
                      <div className="p-3 sm:p-4 flex-1 flex items-center">
                        <p className="text-xs text-stodio-muted font-mono leading-relaxed group-hover:text-stodio-white transition-colors text-left w-full break-words">
                          {img.caption}
                        </p>
                      </div>
                    </div>
                  </ZeroGHoverCard>
                </StaggerDriftItem>
              ))}
            </StaggerDrift>
          </div>
        </div>
      </section>

      {/* 5. AROHANA CONNECTION & THE NEXT CHAPTER */}
      <section className="py-14 sm:py-20 md:py-32 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 text-left">
          <ScrollDrift direction="up" distance={50} duration={1.4} className="p-6 sm:p-10 md:p-12 rounded-2xl sm:rounded-3xl bg-stodio-card border border-stodio-border space-y-4 sm:space-y-6 shadow-card hover:shadow-zero-g transition-shadow duration-500 text-left">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <span className="text-xs font-mono text-stodio-red font-semibold whitespace-nowrap shrink-0">[ 06 ]</span>
              <TagPill>{fromArohanaToTourin.tag}</TagPill>
            </div>

            <h3 className="text-xl sm:text-3xl font-bold tracking-tight text-stodio-white text-left break-words">
              {fromArohanaToTourin.title}
            </h3>

            <div className="space-y-3 sm:space-y-4 text-xs sm:text-base text-stodio-muted leading-relaxed font-normal text-left w-full break-words">
              {fromArohanaToTourin.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </ScrollDrift>

          <ScrollDrift direction="up" distance={50} duration={1.4} delay={0.15} className="p-6 sm:p-10 md:p-12 rounded-2xl sm:rounded-3xl bg-stodio-card border border-stodio-red/40 space-y-4 sm:space-y-6 shadow-glow hover:shadow-zero-g transition-shadow duration-500 text-left">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <span className="text-xs font-mono text-stodio-red font-semibold whitespace-nowrap shrink-0">[ 07 ]</span>
              <TagPill variant="red">{theNextChapter.tag}</TagPill>
            </div>

            <h3 className="text-xl sm:text-3xl font-bold tracking-tight text-stodio-white text-left break-words">
              {theNextChapter.title}
            </h3>

            <div className="space-y-3 sm:space-y-4 text-xs sm:text-base text-stodio-white/90 leading-relaxed font-normal text-left w-full break-words">
              {theNextChapter.paragraphs.map((p, idx) => (
                <p key={idx} className={idx === 0 ? 'text-sm sm:text-lg font-medium text-stodio-white' : ''}>
                  {p}
                </p>
              ))}
            </div>
          </ScrollDrift>
        </div>
      </section>

      {/* 6. SAMPLE JOURNEYS GRID */}
      <section id="experiences" className="py-14 sm:py-20 md:py-32 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-10 sm:space-y-16 text-left">
          <ScrollDrift direction="up" distance={50} duration={1.4}>
            <SectionHeading
              number="08"
              tag="Curated Itineraries"
              title="Sample Experiential Journeys"
              subtitle="Frameworks designed around deep exploration, cultural encounters, and unhurried pacing."
            />
          </ScrollDrift>

          <StaggerDrift staggerInterval={0.14} className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 text-left">
            {experiences.map((exp, idx) => (
              <StaggerDriftItem key={exp.id || idx} index={idx} distance={60} duration={1.4}>
                <ZeroGHoverCard hoverScale={1.03} hoverY={-10} idleFloat={true} idleAmplitude={4} idleDuration={6 + (idx % 3) * 0.7} className="h-full">
                  <div className="rounded-2xl sm:rounded-3xl bg-stodio-card border border-stodio-border overflow-hidden hover:border-stodio-red/50 transition-colors duration-400 ease-editorial shadow-card hover:shadow-zero-g flex flex-col justify-between h-full text-left">
                    {/* Image Header */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-stodio-surface">
                      <Image
                        src={exp.image}
                        alt={exp.title}
                        fill
                        className="object-cover transition-transform duration-700 ease-editorial hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-stodio-card via-transparent to-transparent" />
                      <div className="absolute top-4 left-4">
                        <span className="text-xs font-mono text-stodio-red bg-stodio-card/90 px-3 py-1 rounded-full border border-stodio-border font-bold">
                          {exp.pacing}
                        </span>
                      </div>
                    </div>

                    {/* Body Content */}
                    <div className="p-6 sm:p-8 space-y-4 sm:space-y-6 flex-1 flex flex-col justify-between text-left">
                      <div className="space-y-2 sm:space-y-3 text-left">
                        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-stodio-white text-left break-words">
                          {exp.title}
                        </h3>
                        <p className="text-xs font-mono text-stodio-red text-left">{exp.subtitle}</p>
                        <p className="text-xs sm:text-sm text-stodio-muted font-normal leading-relaxed text-left w-full break-words">
                          {exp.overview}
                        </p>
                      </div>

                      {/* Highlights */}
                      <div className="space-y-2 pt-3 sm:pt-4 border-t border-stodio-border text-left">
                        <span className="text-[10px] font-mono text-stodio-muted uppercase tracking-wider block font-bold text-left">
                          Curated Highlights
                        </span>
                        <ul className="space-y-1.5 text-left">
                          {exp.highlights.slice(0, 3).map((hl, hIdx) => (
                            <li key={hIdx} className="text-xs text-stodio-white/90 flex items-start gap-2 text-left">
                              <span className="text-stodio-red mt-0.5">•</span>
                              <span className="break-words">{hl}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Notice & CTA */}
                      <div className="pt-3 sm:pt-4 border-t border-stodio-border space-y-3 sm:space-y-4 text-left">
                        <p className="text-[11px] font-mono text-stodio-muted leading-tight text-left break-words">
                          {exp.sampleNotice}
                        </p>
                        <Button href="/contact" variant="red" size="sm" icon="arrow" className="w-full justify-center">
                          Request Journey Details
                        </Button>
                      </div>
                    </div>
                  </div>
                </ZeroGHoverCard>
              </StaggerDriftItem>
            ))}
          </StaggerDrift>
        </div>
      </section>

      {/* 7. CLOSING SECTION */}
      <section className="py-14 sm:py-20 md:py-32 bg-stodio-bg relative overflow-hidden text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-left">
          <ScrollDrift direction="up" distance={60} duration={1.4} className="w-full rounded-2xl sm:rounded-3xl bg-stodio-surface border border-stodio-border p-6 sm:p-10 md:p-14 lg:p-16 space-y-6 sm:space-y-8 relative overflow-hidden shadow-card text-left">
            <div className="flex flex-wrap items-center justify-start gap-2 sm:gap-3">
              <AntigravityFloat amplitude={4} duration={6}>
                <TagPill variant="red">Plan Your Experience</TagPill>
              </AntigravityFloat>
            </div>

            <div className="space-y-3 sm:space-y-4 w-full text-left">
              <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-stodio-white leading-tight text-left w-full break-words">
                {closing.headline}
              </h2>
              <p className="text-sm sm:text-base md:text-xl text-stodio-muted font-normal text-left w-full break-words">
                {closing.subheadline}
              </p>
            </div>

            <div className="pt-2 sm:pt-4 flex flex-wrap items-center justify-start gap-3 sm:gap-4">
              <Button href="#experiences" variant="red" size="lg" icon="arrow">
                {closing.primaryCta.text}
              </Button>
              <Button href={closing.secondaryCta.href} variant="dark" size="lg" icon="upRight">
                {closing.secondaryCta.text}
              </Button>
            </div>

            <div className="pt-4 sm:pt-6 border-t border-stodio-border flex flex-wrap items-center justify-start gap-3 sm:gap-6 text-[10px] sm:text-xs font-mono text-stodio-subtle uppercase text-left">
              <span>Direct Route Planning</span>
              <span>·</span>
              <span>Local Homestay Partnerships</span>
              <span>·</span>
              <span>Lived Experience</span>
            </div>
          </ScrollDrift>
        </div>
      </section>
    </div>
  );
}
