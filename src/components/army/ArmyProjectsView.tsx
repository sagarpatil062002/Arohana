'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, ArrowUpRight, Lock, MapPin, Film, BookOpen, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { TagPill } from '@/components/ui/TagPill';
import { ARMY_PAGE_CONTENT } from '@/data/army-projects';
import { ScrollReveal } from '@/components/motion/ScrollReveal';

interface TimelineItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  sectionId: string;
  engagementIndex: number;
  isTextOnly?: boolean;
}

export function ArmyProjectsView() {
  const { hero, sections, theWork, closing } = ARMY_PAGE_CONTENT;
  const [activeMarker, setActiveMarker] = useState(0);
  const [expandedDetails, setExpandedDetails] = useState(false);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);

  const timelineItems: TimelineItem[] = [];
  sections.forEach((section) => {
    if (section.engagements.length === 1) {
      timelineItems.push({
        id: section.engagements[0].id,
        number: section.sectionNumber,
        title: section.organization,
        shortTitle: section.organization.split(' ')[0],
        sectionId: section.id,
        engagementIndex: 0,
        isTextOnly: section.engagements[0].isTextOnly,
      });
    } else {
      section.engagements.forEach((engagement, idx) => {
        timelineItems.push({
          id: engagement.id,
          number: section.sectionNumber,
          title: engagement.title,
          shortTitle: engagement.title.split(' ')[0],
          sectionId: section.id,
          engagementIndex: idx,
          isTextOnly: engagement.isTextOnly,
        });
      });
    }
  });

  const activeItem = timelineItems[activeMarker] || timelineItems[0];
  const activeSection = sections.find((s) => s.id === activeItem.sectionId);
  const activeEngagement = activeSection?.engagements[activeItem.engagementIndex];

  const galleryImages = activeEngagement?.visuals || [];
  const hasMultipleImages = galleryImages.length > 1;

  return (
    <div className="space-y-0 text-stodio-white text-left font-sans">
      {/* 1. HERO SECTION: SELECTED INDIAN ARMY PROJECTS */}
      <section className="pt-6 sm:pt-8 pb-14 sm:pb-20 md:pb-28 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-left space-y-8 sm:space-y-12">
          {/* Header Content Group: In normal flow immediately below navbar */}
          <div className="w-full space-y-4 sm:space-y-6 text-left">
            {/* 1. Small Top Meta Row */}
            <div className="flex flex-wrap items-center justify-start gap-2 sm:gap-3">
              <TagPill variant="red">Defence & Institutional Practice</TagPill>
              <span className="text-xs font-mono text-stodio-muted uppercase tracking-wider whitespace-nowrap">
                Western Command · 14 Corps · Fire & Fury
              </span>
            </div>

            {/* 2. Main Heading */}
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-[5.25rem] font-bold tracking-tighter text-stodio-white leading-[1.12] sm:leading-[1.05] text-left w-full break-words">
              {hero.title}
            </h1>

            {/* 3. Subtitle */}
            <p className="text-base sm:text-xl md:text-2xl text-stodio-white font-medium leading-relaxed text-left w-full break-words">
              {hero.subheadline}
            </p>

            {/* 4. Description */}
            <p className="text-sm sm:text-base md:text-lg text-stodio-muted font-normal leading-relaxed text-left w-full break-words max-w-4xl">
              {hero.editorialIntro}
            </p>

            {/* 5. CTA Buttons */}
            <div className="flex flex-wrap items-center justify-start gap-3 sm:gap-4 pt-2">
              <Button href="/contact" variant="red" size="lg" icon="arrow">
                Discuss an Institutional Brief
              </Button>
              <Button href="#field-record" variant="dark" size="lg" icon="upRight">
                Explore Engagements
              </Button>
            </div>
          </div>

          {/* 6. Large Project Image Card */}
          <div className="relative aspect-[16/9] md:aspect-[21/9] w-full rounded-2xl sm:rounded-3xl border border-stodio-border overflow-hidden bg-stodio-card shadow-card group">
            <Image
              src={hero.heroVisual.image}
              alt={hero.heroVisual.alt || 'Ārohana Indian Army project production on-ground'}
              fill
              priority
              className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 1200px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
            <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 md:bottom-8 md:left-8 md:right-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 pointer-events-none">
              <div className="space-y-1 sm:space-y-1.5">
                <TagPill variant="red">Institutional Production</TagPill>
                <p className="text-xs sm:text-sm text-white font-medium text-left break-words">
                  {hero.heroVisual.caption}
                </p>
              </div>
              <span className="text-[10px] sm:text-[11px] font-mono text-white/90 bg-black/60 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full border border-white/20 backdrop-blur-md self-start sm:self-auto whitespace-nowrap">
                Defence & Public Initiatives
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FIELD RECORD TIMELINE */}
      <section id="field-record" className="py-10 sm:py-14 md:py-18 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left scroll-mt-20">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <ScrollReveal variant="slide-up" duration={600}>
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-stodio-border">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-stodio-red font-semibold">[ 02 ]</span>
                <span className="text-xs font-mono text-stodio-muted uppercase tracking-wider">Field Record</span>
              </div>
              <span className="text-[10px] font-mono text-stodio-subtle uppercase">Timeline of Engagements</span>
            </div>
          </ScrollReveal>

          {/* Timeline Navigation */}
          <div className="mt-8">
            <div className="flex items-start gap-2 overflow-x-auto pb-4 scrollbar-none">
              {timelineItems.map((item, idx) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveMarker(idx);
                    setActiveGalleryIndex(0);
                    setExpandedDetails(false);
                  }}
                  className="flex flex-col items-center gap-2 group cursor-pointer shrink-0"
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-300 ${activeMarker === idx
                    ? 'bg-stodio-red border-stodio-red text-white'
                    : 'bg-transparent border-stodio-border text-stodio-subtle group-hover:border-stodio-red group-hover:text-stodio-red'
                    }`}>
                    <span className="text-xs font-mono font-bold">{item.number}</span>
                  </div>
                  <span className={`text-[10px] font-mono uppercase tracking-wider text-center max-w-[80px] transition-colors ${activeMarker === idx ? 'text-stodio-red' : 'text-stodio-subtle'
                    }`}>
                    {item.shortTitle}
                  </span>
                </button>
              ))}
            </div>

            {/* Connector */}
            <div className="relative h-px bg-stodio-border mt-2 mb-8">
              <div
                className="absolute top-0 left-0 h-full bg-stodio-red transition-all duration-500"
                style={{ width: `${((activeMarker + 1) / timelineItems.length) * 100}%` }}
              />
            </div>

            {/* Active Engagement Panel */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }
                }
              >
                {activeSection && activeEngagement && (
                  <div className={`grid gap-8 lg:gap-12 ${galleryImages.length > 0 ? 'grid-cols-1 lg:grid-cols-12' : 'grid-cols-1'}`}>
                    {/* Visual - ONE primary image only */}
                    {galleryImages.length > 0 && (
                      <div className="lg:col-span-7 space-y-3">
                        <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-stodio-card border border-stodio-border">
                          {galleryImages.length > 0 && (
                            <Image
                              src={galleryImages[activeGalleryIndex]?.image || galleryImages[0].image}
                              alt={galleryImages[activeGalleryIndex]?.alt || galleryImages[0].alt || activeEngagement.title}
                              fill
                              className="object-cover"
                            />
                          )}
                        </div>

                        {/* Compact gallery thumbnails - only if multiple images */}
                        {hasMultipleImages && (
                          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none">
                            {galleryImages.map((vis, idx) => (
                              <button
                                key={idx}
                                onClick={() => setActiveGalleryIndex(idx)}
                                className={`shrink-0 w-16 h-12 rounded-lg overflow-hidden border transition-all duration-200 ${activeGalleryIndex === idx
                                  ? 'border-stodio-red shadow-sm'
                                  : 'border-stodio-border opacity-70 hover:opacity-100'
                                  }`}
                              >
                                <Image
                                  src={vis.image}
                                  alt={vis.alt || vis.caption}
                                  fill
                                  className="object-cover"
                                />
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Details */}
                    <div className={`${galleryImages.length > 0 ? 'lg:col-span-5' : ''} space-y-5`}>
                      <div className="space-y-2">
                        <span className="text-xs font-mono text-stodio-red uppercase tracking-wider font-semibold">
                          {activeSection.organization}
                        </span>
                        <h3 className="text-2xl sm:text-3xl font-bold text-stodio-white tracking-tight">
                          {activeEngagement.title}
                        </h3>
                        {activeEngagement.subtitle && (
                          <p className="text-sm font-mono text-stodio-muted">{activeEngagement.subtitle}</p>
                        )}
                      </div>

                      <p className="text-sm text-stodio-muted leading-relaxed">
                        {activeEngagement.description}
                      </p>

                      {/* Tags */}
                      {activeEngagement.tags && activeEngagement.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {activeEngagement.tags.map((tag, idx) => (
                            <span key={idx} className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-stodio-surface text-stodio-muted border border-stodio-border">
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Expandable Details */}
                      {activeSection.description && (
                        <div className="pt-3 border-t border-stodio-border">
                          <button
                            onClick={() => setExpandedDetails(!expandedDetails)}
                            className="flex items-center gap-2 text-xs font-mono text-stodio-muted hover:text-stodio-red transition-colors"
                          >
                            <span>{expandedDetails ? 'Hide' : 'Show'} Section Details</span>
                            {expandedDetails ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                          </button>
                          <AnimatePresence>
                            {expandedDetails && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                                className="overflow-hidden"
                              >
                                <p className="text-xs text-stodio-muted leading-relaxed mt-3">
                                  {activeSection.description}
                                </p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      )}

                      {/* Metadata */}
                      <div className="pt-4 border-t border-stodio-border space-y-3">
                        <div className="flex items-center gap-3 text-xs font-mono text-stodio-subtle">
                          <MapPin className="w-3.5 h-3.5 text-stodio-red" />
                          <span>Ladakh · High-Altitude</span>
                        </div>
                        <div className="flex items-center gap-3 text-xs font-mono text-stodio-subtle">
                          <Film className="w-3.5 h-3.5 text-stodio-red" />
                          <span>Field Production</span>
                        </div>
                      </div>

                      {/* Disclosure Note */}
                      {activeEngagement.disclosureNote && (
                        <div className="p-4 rounded-xl bg-stodio-surface border border-stodio-dashed border-stodio-border flex items-start gap-3">
                          <Lock className="w-4 h-4 text-stodio-red shrink-0 mt-0.5" />
                          <p className="text-xs font-mono text-stodio-muted leading-relaxed">
                            {activeEngagement.disclosureNote}
                          </p>
                        </div>
                      )}

                      {/* Factual Note */}
                      {activeEngagement.factualNote && (
                        <div className="p-4 rounded-xl bg-stodio-surface border border-stodio-dashed border-stodio-border flex items-start gap-3">
                          <BookOpen className="w-4 h-4 text-stodio-red shrink-0 mt-0.5" />
                          <p className="text-xs font-mono text-stodio-muted leading-relaxed">
                            {activeEngagement.factualNote}
                          </p>
                        </div>
                      )}

                      {/* CTA */}
                      {activeEngagement.linkToCaseStudy && (
                        <div className="pt-2">
                          <Link
                            href={activeEngagement.linkToCaseStudy}
                            className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-stodio-red hover:text-white transition-colors uppercase"
                          >
                            <span>{activeEngagement.linkText || 'View Case Study'}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 3. WHAT THIS WORK DEMANDS */}
      {/* 3. CONSOLIDATED CAPABILITY STATEMENT: THE WORK */}
      <section className="py-10 sm:py-14 md:py-18 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <div className="p-6 sm:p-10 md:p-14 rounded-2xl bg-stodio-card border border-stodio-border space-y-6 shadow-card text-left">
            <ScrollReveal variant="slide-up" duration={600}>
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-stodio-red font-semibold">[ 03 ]</span>
                <TagPill variant="red">The Work</TagPill>
              </div>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-stodio-white mt-4 leading-relaxed max-w-4xl">
                {theWork.statement}
              </h3>
            </ScrollReveal>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-6 border-t border-stodio-border">
              {['Communication & Storytelling', 'Publication & Book Design', 'Scripting, Voice-Over & Sound', 'Documentary & Field Video'].map((item, idx) => (
                <ScrollReveal key={idx} variant="slide-up" delay={idx * 80} duration={600}>
                  <div className="p-4 rounded-xl bg-stodio-surface border border-stodio-border space-y-2 h-full">
                    <span className="text-xs font-mono text-stodio-red font-bold">0{idx + 1}</span>
                    <span className="text-sm font-medium text-stodio-white block">{item}</span>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. CLOSING */}
      <section className="py-10 sm:py-14 md:py-18 bg-stodio-bg relative overflow-hidden text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <div className="w-full rounded-2xl bg-stodio-surface border border-stodio-border p-6 sm:p-10 md:p-14 space-y-6 relative overflow-hidden shadow-card text-left">
            <ScrollReveal variant="slide-up" duration={600}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-stodio-card border border-stodio-border flex items-center justify-center text-stodio-red">
                  <Shield className="w-5 h-5" />
                </div>
                <TagPill variant="red">Institutional Practice</TagPill>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="slide-up" delay={100} duration={600}>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stodio-white leading-tight max-w-3xl">
                {closing.line1}
              </h2>
            </ScrollReveal>

            <ScrollReveal variant="slide-up" delay={200} duration={600}>
              <p className="text-sm sm:text-base md:text-lg text-stodio-muted max-w-2xl leading-relaxed">
                {closing.line2}
              </p>
            </ScrollReveal>

            <ScrollReveal variant="slide-up" delay={300} duration={600}>
              <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
                <Button href="/contact" variant="red" size="lg" icon="arrow">
                  Discuss an Institutional Brief
                </Button>
                <Button href="/work" variant="dark" size="lg" icon="upRight">
                  View All Work & Case Studies
                </Button>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="slide-up" delay={400} duration={600}>
              <div className="pt-4 border-t border-stodio-border flex flex-wrap items-center gap-3 sm:gap-6 text-[10px] sm:text-xs font-mono text-stodio-subtle uppercase">
                <span>Classified & Sensitive Briefs</span>
                <span>·</span>
                <span>On-Ground Production</span>
                <span>·</span>
                <span>Institutional Dignity</span>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
