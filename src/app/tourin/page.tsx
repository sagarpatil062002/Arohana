'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Compass, Mountain, CheckCircle2, ShieldCheck, Sparkles, MapPin, Eye } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { TagPill } from '@/components/ui/TagPill';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TourinExperienceItem, TOURIN_CONTENT } from '@/data/tourin';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { StaggerContainer, StaggerItem } from '@/components/motion/StaggerContainer';
import { ParallaxImage } from '@/components/motion/ParallaxImage';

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
    <div className="space-y-0 text-stodio-white">
      {/* 1. HERO SECTION */}
      <section className="pt-8 pb-20 md:pb-28 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-4xl space-y-6 mb-12">
            <ScrollReveal variant="slide-up" duration={700} className="flex items-center gap-3">
              <TagPill variant="red">Ārohana-Built Brand</TagPill>
              <span className="text-xs font-mono text-stodio-muted uppercase tracking-wider">
                Experiential Travel · High Himalayas
              </span>
            </ScrollReveal>

            <ScrollReveal variant="slide-up" delay={50} duration={750}>
              <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tighter text-stodio-white leading-[1.04]">
                {hero.headline}
              </h1>
            </ScrollReveal>

            <div className="space-y-3 max-w-3xl">
              <ScrollReveal variant="slide-up" delay={100} duration={700}>
                <p className="text-xl sm:text-2xl md:text-3xl text-stodio-white font-medium leading-snug">
                  {hero.subheadlineLead}
                </p>
              </ScrollReveal>
              <ScrollReveal variant="slide-up" delay={150} duration={700}>
                <p className="text-base sm:text-lg md:text-xl text-stodio-muted font-normal leading-relaxed">
                  {hero.subheadlineBody}
                </p>
              </ScrollReveal>
            </div>

            <ScrollReveal variant="slide-up" delay={200} duration={700} className="flex flex-wrap items-center gap-4 pt-4">
              <Button href="#experiences" variant="red" size="lg" icon="arrow">
                {closing.primaryCta.text}
              </Button>
              <Button href="/contact" variant="dark" size="lg" icon="upRight">
                {closing.secondaryCta.text}
              </Button>
            </ScrollReveal>
          </div>

          {/* Hero Visual: One exceptional, human photograph */}
          <ScrollReveal variant="scale-up" delay={150} duration={850}>
            <ParallaxImage speed={0.06} maxOffset={22} className="rounded-3xl md:rounded-[2.5rem]">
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
                  <div className="space-y-1">
                    <TagPill variant="red">Tourin</TagPill>
                    <p className="text-xs sm:text-sm text-stodio-white font-medium">
                      {hero.heroVisual.caption}
                    </p>
                  </div>
                  <span className="text-[11px] font-mono text-white/90 bg-black/60 px-4 py-1.5 rounded-full border border-white/20 backdrop-blur-md">
                    15+ Curated Expeditions Completed
                  </span>
                </div>
              </div>
            </ParallaxImage>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. PHILOSOPHY FIRST: WHY TOURIN & WHAT WE BELIEVE */}
      <section className="py-24 md:py-36 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-4xl mx-auto px-6 md:px-12 space-y-20">
          {/* A. Why Tourin */}
          <div className="space-y-8">
            <ScrollReveal variant="slide-up" duration={700} className="flex items-center gap-3">
              <span className="text-xs font-mono text-stodio-red font-semibold">[ 01 ]</span>
              <TagPill>{whyTourin.tag}</TagPill>
            </ScrollReveal>

            <ScrollReveal variant="slide-up" delay={50} duration={750}>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stodio-white leading-tight">
                {whyTourin.title}
              </h2>
            </ScrollReveal>

            <div className="space-y-6 text-base sm:text-lg text-stodio-white/90 leading-relaxed font-normal">
              {whyTourin.paragraphs.map((p, idx) => (
                <ScrollReveal key={idx} variant="slide-up" duration={650}>
                  <p className={idx === 1 ? 'text-lg sm:text-xl font-medium text-stodio-white' : ''}>
                    {p}
                  </p>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* B. What We Believe */}
          <ScrollReveal variant="slide-up" duration={750} className="p-8 md:p-14 rounded-3xl bg-stodio-card border border-stodio-border space-y-8 shadow-card">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-stodio-red font-semibold">[ 02 ]</span>
              <TagPill variant="red">{whatWeBelieve.tag}</TagPill>
            </div>

            <blockquote className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-stodio-white leading-snug">
              {whatWeBelieve.leadQuote}
            </blockquote>

            <div className="space-y-6 text-base sm:text-lg text-stodio-muted leading-relaxed font-normal pt-4 border-t border-stodio-border">
              {whatWeBelieve.paragraphs.map((p, idx) => (
                <ScrollReveal key={idx} variant="slide-up" duration={650}>
                  <p>{p}</p>
                </ScrollReveal>
              ))}
            </div>
          </ScrollReveal>

          {/* C. Why Ladakh */}
          <div className="space-y-8">
            <ScrollReveal variant="slide-up" duration={700} className="flex items-center gap-3">
              <span className="text-xs font-mono text-stodio-red font-semibold">[ 03 ]</span>
              <TagPill>{whyLadakh.tag}</TagPill>
            </ScrollReveal>

            <ScrollReveal variant="slide-up" delay={50} duration={750}>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stodio-white leading-tight">
                {whyLadakh.title}
              </h2>
            </ScrollReveal>

            <div className="space-y-6 text-base sm:text-lg text-stodio-white/90 leading-relaxed font-normal">
              {whyLadakh.paragraphs.map((p, idx) => (
                <ScrollReveal key={idx} variant="slide-up" duration={650}>
                  <p>{p}</p>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHO IS TOURIN FOR? */}
      <section className="py-24 md:py-36 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16">
          <SectionHeading
            number="04"
            tag={whoIsTourinFor.tag}
            title={whoIsTourinFor.title}
            subtitle="Designed for people who value depth, connection, and pacing over hurried checklists."
          />

          <StaggerContainer staggerDelay={100} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whoIsTourinFor.items.map((item, idx) => (
              <StaggerItem key={idx} index={idx}>
                <div className="p-8 rounded-3xl bg-stodio-card border border-stodio-border hover:border-stodio-red/50 hover:-translate-y-1.5 transition-all duration-300 ease-editorial shadow-card h-full flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="w-10 h-10 rounded-2xl bg-stodio-surface border border-stodio-border flex items-center justify-center text-stodio-red font-mono text-sm font-bold">
                      0{idx + 1}
                    </div>
                    <p className="text-base sm:text-lg font-medium text-stodio-white leading-snug">
                      {item}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-stodio-border flex items-center gap-2 text-xs font-mono text-stodio-muted">
                    <CheckCircle2 className="w-3.5 h-3.5 text-stodio-red" />
                    <span>Considered Experience</span>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 4. THE EXPERIENCE & PROOF (Narrative + 6–9 Image Gallery) */}
      <section className="py-24 md:py-36 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16">
          {/* The Experience Narrative */}
          <div className="max-w-4xl space-y-6">
            <ScrollReveal variant="slide-up" duration={700} className="flex items-center gap-3">
              <span className="text-xs font-mono text-stodio-red font-semibold">[ 05 ]</span>
              <TagPill variant="red">{theExperience.tag}</TagPill>
            </ScrollReveal>

            <ScrollReveal variant="slide-up" delay={50} duration={750}>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stodio-white leading-tight">
                {theExperience.title}
              </h2>
            </ScrollReveal>

            <div className="space-y-4 text-base sm:text-lg text-stodio-muted leading-relaxed font-normal">
              {theExperience.paragraphs.map((p, idx) => (
                <ScrollReveal key={idx} variant="slide-up" duration={650}>
                  <p className={idx === 1 ? 'text-stodio-white font-medium' : ''}>
                    {p}
                  </p>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Proof That The Idea Works Card */}
          <ScrollReveal variant="slide-up" duration={750} className="p-8 sm:p-12 rounded-3xl bg-stodio-card border border-stodio-border space-y-6 shadow-card">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-stodio-border">
              <div className="space-y-1">
                <span className="text-xs font-mono text-stodio-red uppercase tracking-wider block">
                  {proof.tag}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-stodio-white tracking-tight">
                  {proof.title}
                </h3>
              </div>
              <div className="text-xs font-mono text-stodio-white bg-stodio-surface px-4 py-2 rounded-full border border-stodio-border">
                15+ Separate Bookings Conducted
              </div>
            </div>

            <div className="space-y-4 text-base sm:text-lg text-stodio-white/90 leading-relaxed font-normal max-w-3xl">
              {proof.paragraphs.map((p, idx) => (
                <ScrollReveal key={idx} variant="slide-up" duration={650}>
                  <p>{p}</p>
                </ScrollReveal>
              ))}
            </div>
          </ScrollReveal>

          {/* 6–9 Curated Images Grid */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-stodio-muted uppercase tracking-wider">
                Visual Proof · People, Stays, Food, Roads, Landscapes & Journeys
              </span>
              <span className="text-xs font-mono text-stodio-red font-semibold">
                8 Curated Frames
              </span>
            </div>

            <StaggerContainer staggerDelay={80} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {proof.gallery.map((img, idx) => (
                <StaggerItem key={idx} index={idx}>
                  <div className="group flex flex-col rounded-3xl overflow-hidden bg-stodio-card border border-stodio-border hover:border-stodio-red/50 transition-all duration-400 ease-editorial shadow-card h-full">
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-stodio-surface">
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="text-[10px] font-mono uppercase tracking-wider bg-black/70 text-stodio-white px-2.5 py-1 rounded-full border border-white/20 backdrop-blur-md">
                          {img.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-4 flex-1 flex items-center">
                      <p className="text-xs text-stodio-muted font-mono leading-relaxed group-hover:text-stodio-white transition-colors">
                        {img.caption}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* 5. FROM ĀROHANA TO TOURIN & THE NEXT CHAPTER */}
      <section className="py-24 md:py-36 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Subtle Ārohana Connection */}
          <ScrollReveal variant="slide-up" duration={700} className="p-8 sm:p-12 rounded-3xl bg-stodio-card border border-stodio-border space-y-6 shadow-card">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-stodio-red font-semibold">[ 06 ]</span>
              <TagPill>{fromArohanaToTourin.tag}</TagPill>
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-stodio-white">
              {fromArohanaToTourin.title}
            </h3>

            <div className="space-y-4 text-base text-stodio-muted leading-relaxed font-normal">
              {fromArohanaToTourin.paragraphs.map((p, idx) => (
                <ScrollReveal key={idx} variant="slide-up" duration={650}>
                  <p>{p}</p>
                </ScrollReveal>
              ))}
            </div>
          </ScrollReveal>

          {/* The Next Chapter */}
          <ScrollReveal variant="slide-up" duration={700} delay={100} className="p-8 sm:p-12 rounded-3xl bg-stodio-card border border-stodio-red/40 space-y-6 shadow-glow">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-stodio-red font-semibold">[ 07 ]</span>
              <TagPill variant="red">{theNextChapter.tag}</TagPill>
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-stodio-white">
              {theNextChapter.title}
            </h3>

            <div className="space-y-4 text-base text-stodio-white/90 leading-relaxed font-normal">
              {theNextChapter.paragraphs.map((p, idx) => (
                <ScrollReveal key={idx} variant="slide-up" duration={650}>
                  <p className={idx === 0 ? 'text-lg font-medium text-stodio-white' : ''}>
                    {p}
                  </p>
                </ScrollReveal>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 6. SAMPLE JOURNEYS / PACKAGES (Sitting lower on the page) */}
      <section id="experiences" className="py-24 md:py-36 border-b border-stodio-dashed border-stodio-border bg-stodio-bg scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16">
          <SectionHeading
            number="08"
            tag="Curated Itineraries"
            title="Sample Experiential Journeys"
            subtitle="Frameworks designed around deep exploration, cultural encounters, and unhurried pacing."
          />

          <StaggerContainer staggerDelay={120} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {experiences.map((exp, idx) => (
              <StaggerItem key={exp.id || idx} index={idx}>
                <div className="rounded-3xl bg-stodio-card border border-stodio-border overflow-hidden hover:border-stodio-red/50 hover:-translate-y-2 transition-all duration-400 ease-editorial shadow-card hover:shadow-glow flex flex-col justify-between h-full">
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
                  <div className="p-8 space-y-6 flex-1 flex flex-col justify-between">
                    <div className="space-y-3">
                      <h3 className="text-2xl font-bold tracking-tight text-stodio-white">
                        {exp.title}
                      </h3>
                      <p className="text-xs font-mono text-stodio-red">{exp.subtitle}</p>
                      <p className="text-sm text-stodio-muted font-normal leading-relaxed">
                        {exp.overview}
                      </p>
                    </div>

                    {/* Highlights */}
                    <div className="space-y-2 pt-4 border-t border-stodio-border">
                      <span className="text-[10px] font-mono text-stodio-muted uppercase tracking-wider block font-bold">
                        Curated Highlights
                      </span>
                      <ul className="space-y-1.5">
                        {exp.highlights.slice(0, 3).map((hl, hIdx) => (
                          <li key={hIdx} className="text-xs text-stodio-white/90 flex items-start gap-2">
                            <span className="text-stodio-red mt-0.5">•</span>
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Notice & CTA */}
                    <div className="pt-4 border-t border-stodio-border space-y-4">
                      <p className="text-[11px] font-mono text-stodio-muted leading-tight">
                        {exp.sampleNotice}
                      </p>
                      <Button href="/contact" variant="red" size="sm" icon="arrow" className="w-full justify-center">
                        Request Journey Details
                      </Button>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 7. CLOSING SECTION & CTAs */}
      <section className="py-24 md:py-36 bg-stodio-bg text-center">
        <ScrollReveal variant="slide-up" duration={800} className="max-w-3xl mx-auto px-6 md:px-12 space-y-8">
          <TagPill variant="red">Plan Your Experience</TagPill>

          <div className="space-y-4">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter text-stodio-white leading-tight">
              {closing.headline}
            </h2>
            <ScrollReveal variant="slide-up" duration={650}>
              <p className="text-lg sm:text-xl text-stodio-muted font-normal">
                {closing.subheadline}
              </p>
            </ScrollReveal>
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Button href="#experiences" variant="red" size="lg" icon="arrow">
              {closing.primaryCta.text}
            </Button>
            <Button href={closing.secondaryCta.href} variant="dark" size="lg" icon="upRight">
              {closing.secondaryCta.text}
            </Button>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
