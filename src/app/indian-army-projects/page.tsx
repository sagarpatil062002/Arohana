'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  ArrowDown,
  Shield,
  ChevronRight,
  ChevronLeft,
  X,
  Maximize2,
  CheckCircle2,
  Plus,
  Minus,
  MapPin,
  Mountain,
  Video,
  Calendar,
  Layers,
} from 'lucide-react';
import { TagPill } from '@/components/ui/TagPill';
import { Button } from '@/components/ui/Button';
import {
  ARMY_HERO_DATA,
  ARMY_TIMELINE_PROJECTS,
  FIELD_NOTES_PILLARS,
  FIELD_PHOTO_ESSAY_GALLERY,
  ARMY_PAGE_PROOF_METRICS,
  ARMY_PAGE_CLOSING_DATA,
  ArmyTimelineProject,
} from '@/data/indian-army-projects';

export default function IndianArmyProjectsPage() {
  // State for interactive Field Record timeline stage
  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    ARMY_TIMELINE_PROJECTS[0].id
  );
  const [selectedImageIndex, setSelectedImageIndex] = useState<number>(0);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  // State for Photo Essay Lightbox
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Get active project
  const activeProject =
    ARMY_TIMELINE_PROJECTS.find((p) => p.id === selectedProjectId) ||
    ARMY_TIMELINE_PROJECTS[0];

  // Reset image index and accordion when switching projects
  const handleSelectProject = (id: string) => {
    setSelectedProjectId(id);
    setSelectedImageIndex(0);
    setExpandedSection(null);
  };

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev !== null ? (prev + 1) % FIELD_PHOTO_ESSAY_GALLERY.length : null
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev !== null
            ? (prev - 1 + FIELD_PHOTO_ESSAY_GALLERY.length) %
              FIELD_PHOTO_ESSAY_GALLERY.length
            : null
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  const activeVisuals = activeProject.visuals || [];
  const currentImage =
    activeVisuals[selectedImageIndex] || activeVisuals[0] || null;

  return (
    <main className="min-h-screen bg-stodio-bg text-stodio-white selection:bg-stodio-red selection:text-white">
      {/* ========================================================================= */}
      {/* 01. EDITORIAL HERO BANNER WITH STRONG FONTS & PROOF                      */}
      {/* ========================================================================= */}
      <section className="relative pt-6 sm:pt-10 pb-12 sm:pb-16 border-b border-stodio-dashed border-stodio-border bg-stodio-bg overflow-hidden text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-10">
          
          {/* BANNER CONTAINER */}
          <div className="relative rounded-3xl overflow-hidden bg-stodio-surface border border-stodio-border p-5 sm:p-10 md:p-14 lg:p-16 shadow-card">
            {/* Banner Background Visual Anchor */}
            <div className="absolute inset-0 z-0 pointer-events-none opacity-25">
              <Image
                src={ARMY_HERO_DATA.backgroundImage}
                alt="Indian Army Projects background anchor"
                fill
                priority
                className="object-cover object-center grayscale contrast-125"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-transparent z-10" />
            </div>

            {/* Banner Content */}
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
              <div className="lg:col-span-8 space-y-6">
                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  <span className="text-xs font-mono font-bold text-white bg-stodio-red px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                    DEFENCE ARCHIVE
                  </span>
                  <span className="text-xs font-mono font-bold text-stodio-muted border border-stodio-border bg-white px-3 py-1 rounded-full uppercase">
                    AUTHENTICATED RECORD
                  </span>
                </div>

                <h1 className="text-3xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-stodio-white leading-[1.08] sm:leading-[1.05] uppercase">
                  Indian Army <br />
                  <span className="text-stodio-red">Projects.</span>
                </h1>

                <p className="text-base sm:text-lg md:text-xl text-stodio-muted font-normal leading-relaxed max-w-2xl">
                  {ARMY_HERO_DATA.supportingStatement}
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col justify-end space-y-4">
                <div className="p-5 rounded-2xl bg-white border border-stodio-border space-y-2 shadow-sm">
                  <span className="text-[11px] font-mono text-stodio-red font-bold uppercase tracking-wider block">
                    Protocol Clearance
                  </span>
                  <p className="text-xs text-stodio-muted font-mono leading-relaxed">
                    Visual documentation executed under military clearance guidelines across 14 Corps, Fire & Fury Corps, and Western Command.
                  </p>
                </div>

                <div className="pt-2">
                  <a
                    href="#field-record"
                    className="inline-flex items-center justify-between w-full gap-4 px-6 py-3.5 rounded-full bg-stodio-red text-white text-xs font-mono font-bold uppercase hover:bg-stodio-redHover transition-all shadow-glow cursor-pointer"
                  >
                    <span>EXPLORE FIELD RECORD</span>
                    <ArrowDown className="w-4 h-4 animate-bounce" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* IMPRESSIVE STATS / PROOF STRIP WITH SCULPTURAL NUMBERS */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {[
              {
                number: '09',
                label: 'Documented Engagements',
                detail: 'HQ, formations & specialized corps operations.',
              },
              {
                number: '14K+',
                label: 'FT Elevation Theatres',
                detail: 'Extreme high-altitude Himalayan logistics.',
              },
              {
                number: '04',
                label: 'Military Commands',
                detail: 'Western Command, 14 Corps, Fire & Fury, Sadbhavana.',
              },
              {
                number: '100%',
                label: 'Clearance Protocol',
                detail: 'Strict compliance with military security guidelines.',
              },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-stodio-surface border border-stodio-border hover:border-stodio-red/40 transition-all duration-300 space-y-3 group hover:shadow-card"
              >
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
            ))}
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 02. FIELD RECORD — TIMELINE OF ENGAGEMENTS (ONE CENTRAL CONTENT STAGE)   */}
      {/* ========================================================================= */}
      <section
        id="field-record"
        className="py-14 sm:py-20 md:py-24 border-b border-stodio-dashed border-stodio-border bg-stodio-bg relative scroll-mt-12 text-left"
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-left space-y-8 md:space-y-12">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-stodio-border text-left">
            <div className="space-y-2 text-left">
              <div className="flex items-center gap-2 sm:gap-3">
                <span className="text-xs font-mono text-stodio-red font-semibold">
                  [ 02 ]
                </span>
                <TagPill variant="red">FIELD RECORD</TagPill>
              </div>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stodio-white leading-tight uppercase">
                Timeline of Engagements
              </h2>
            </div>
            <p className="text-xs font-mono text-stodio-muted max-w-md">
              Select an engagement on the timeline below. The single content stage
              updates seamlessly without unnecessary scrolling.
            </p>
          </div>

          {/* HORIZONTAL EDITORIAL TIMELINE TRACK */}
          <div className="relative">
            {/* Scrollable Container on Mobile */}
            <div className="overflow-x-auto pb-4 pt-1 no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
              <div className="flex items-center gap-2 sm:gap-3 min-w-max">
                {ARMY_TIMELINE_PROJECTS.map((proj, idx) => {
                  const isActive = proj.id === activeProject.id;
                  return (
                    <button
                      key={proj.id}
                      onClick={() => handleSelectProject(proj.id)}
                      className={`group relative px-4 py-3 rounded-2xl border transition-all text-left flex items-center gap-3 cursor-pointer ${
                        isActive
                          ? 'bg-stodio-surface border-stodio-red text-stodio-white shadow-card ring-1 ring-stodio-red/30'
                          : 'bg-stodio-surface/40 border-stodio-border text-stodio-muted hover:text-stodio-white hover:border-stodio-muted/50 hover:bg-stodio-surface/80'
                      }`}
                    >
                      {/* Technical Numbering */}
                      <span
                        className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-full transition-colors ${
                          isActive
                            ? 'bg-stodio-red text-white'
                            : 'bg-stodio-card text-stodio-muted group-hover:text-stodio-white'
                        }`}
                      >
                        {proj.indexNumber}
                      </span>

                      {/* Project Label */}
                      <span className="text-xs font-mono font-semibold tracking-tight uppercase whitespace-nowrap">
                        {proj.timelineLabel}
                      </span>

                      {/* Confidential indicator for 12 RR */}
                      {proj.isTextOnly && (
                        <Shield className="w-3 h-3 text-amber-400 shrink-0 ml-1" />
                      )}

                      {/* Active indicator dot */}
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-stodio-red ml-1 shrink-0 animate-ping" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ONE CENTRAL CONTENT STAGE (SPLIT: LEFT IMAGE, RIGHT INFORMATION) */}
          <div className="rounded-3xl bg-stodio-surface border border-stodio-border p-6 sm:p-8 md:p-12 relative overflow-hidden shadow-card">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
              >
                {/* ----------------------------------------------------------------- */}
                {/* LEFT STAGE: ONE MAIN IMAGE + THUMBNAIL SELECTOR (NO MULTI-IMAGE STACKING) */}
                {/* ----------------------------------------------------------------- */}
                <div className="lg:col-span-6 space-y-4">
                  {activeProject.isTextOnly ? (
                    /* Confidential Classified Card (No Images) */
                    <div className="aspect-[4/3] rounded-2xl bg-stodio-card border border-stodio-border p-8 flex flex-col justify-between relative overflow-hidden">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-xs font-mono text-amber-400">
                          <Shield className="w-4 h-4" />
                          <span>RESTRICTED ARCHIVE</span>
                        </div>
                        <span className="text-[10px] font-mono text-stodio-muted border border-stodio-border px-2 py-0.5 rounded-full">
                          TEXT ONLY MODE
                        </span>
                      </div>

                      <div className="space-y-3">
                        <span className="text-2xl font-bold text-stodio-white uppercase block">
                          12 Rashtriya Rifles / Delta Force
                        </span>
                        <p className="text-xs text-stodio-muted font-mono leading-relaxed">
                          Visual assets withheld in strict accordance with military
                          security guidelines and protocol classifications.
                        </p>
                      </div>

                      <div className="pt-4 border-t border-stodio-border/60 text-[10px] font-mono text-stodio-subtle">
                        STATUS: AUTHORIZED CITATION ONLY
                      </div>
                    </div>
                  ) : currentImage ? (
                    <div className="space-y-3">
                      {/* Main Contained Image Stage */}
                      <div className="relative aspect-[4/3] sm:aspect-[16/11] rounded-2xl overflow-hidden bg-stodio-card border border-stodio-border shadow-inner group">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={currentImage.src}
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.02 }}
                            transition={{ duration: 0.4, ease: 'easeOut' }}
                            className="relative w-full h-full"
                          >
                            <Image
                              src={currentImage.src}
                              alt={currentImage.alt || activeProject.title}
                              fill
                              sizes="(max-width: 1024px) 100vw, 50vw"
                              className="object-cover"
                              priority
                            />
                          </motion.div>
                        </AnimatePresence>

                        {/* Image Counter Badge */}
                        {activeVisuals.length > 1 && (
                          <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-[10px] font-mono text-white">
                            FRAME 0{selectedImageIndex + 1} / 0{activeVisuals.length}
                          </div>
                        )}
                      </div>

                      {/* Image Caption */}
                      <p className="text-[11px] font-mono text-stodio-muted leading-relaxed px-1">
                        {currentImage.caption}
                      </p>

                      {/* Compact Thumbnail Selector (If project has multiple images) */}
                      {activeVisuals.length > 1 && (
                        <div className="flex items-center gap-2 pt-1">
                          <span className="text-[10px] font-mono text-stodio-subtle uppercase mr-1">
                            Views:
                          </span>
                          {activeVisuals.map((vis, vIdx) => (
                            <button
                              key={vIdx}
                              onClick={() => setSelectedImageIndex(vIdx)}
                              className={`px-3 py-1 rounded-lg text-xs font-mono font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
                                selectedImageIndex === vIdx
                                  ? 'bg-stodio-red text-white shadow-glow'
                                  : 'bg-stodio-card text-stodio-muted border border-stodio-border hover:text-stodio-white hover:border-stodio-muted'
                              }`}
                            >
                              <span>0{vIdx + 1}</span>
                              <span className="text-[10px] hidden sm:inline opacity-80">
                                {vIdx === 0 ? 'Primary' : `Alt 0${vIdx + 1}`}
                              </span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : null}
                </div>

                {/* ----------------------------------------------------------------- */}
                {/* RIGHT STAGE: INFORMATION PANEL + COMPACT METADATA + ACCORDION     */}
                {/* ----------------------------------------------------------------- */}
                <div className="lg:col-span-6 space-y-6 text-left">
                  {/* Category Pill & Index */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stodio-border pb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-stodio-red">
                        [ {activeProject.indexNumber} ]
                      </span>
                      <span className="text-xs font-mono text-stodio-white uppercase font-semibold">
                        {activeProject.organization}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {activeProject.tags.map((t) => (
                        <span
                          key={t}
                          className="text-[10px] font-mono text-stodio-muted bg-stodio-card border border-stodio-border px-2 py-0.5 rounded-full"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Project Title & Subtitle */}
                  <div className="space-y-1">
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-stodio-white tracking-tight leading-tight">
                      {activeProject.title}
                    </h3>
                    {activeProject.subtitle && (
                      <p className="text-xs sm:text-sm font-mono text-stodio-red font-medium">
                        {activeProject.subtitle}
                      </p>
                    )}
                  </div>

                  {/* Narrative Description */}
                  <p className="text-sm sm:text-base text-stodio-muted font-normal leading-relaxed">
                    {activeProject.description}
                  </p>

                  {/* Factual Note (e.g. for Vibrant Villages GoI positioning) */}
                  {activeProject.factualNote && (
                    <div className="p-3.5 rounded-2xl bg-white border border-stodio-border text-xs text-stodio-muted font-mono leading-relaxed">
                      <span className="text-stodio-red font-semibold block mb-1">
                        Institutional Governance:
                      </span>
                      {activeProject.factualNote}
                    </div>
                  )}

                  {/* Disclosure Notice for 12 RR */}
                  {activeProject.disclosureNotice && (
                    <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-300 font-mono leading-relaxed">
                      <span className="font-bold block mb-1">Clearance Protocol:</span>
                      {activeProject.disclosureNotice}
                    </div>
                  )}

                  {/* COMPACT METADATA GRID (Saves vertical space) */}
                  <div className="grid grid-cols-2 sm:grid-cols-2 gap-3 p-4 rounded-2xl bg-stodio-surface/80 border border-stodio-border">
                    <div className="space-y-0.5">
                      <span className="text-[10px] font-mono text-stodio-subtle uppercase flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-stodio-red" /> Location
                      </span>
                      <p className="text-xs font-mono text-stodio-white font-medium truncate">
                        {activeProject.metadata.location}
                      </p>
                    </div>

                    <div className="space-y-0.5">
                      <span className="text-[10px] font-mono text-stodio-subtle uppercase flex items-center gap-1">
                        <Mountain className="w-3 h-3 text-stodio-red" /> Environment
                      </span>
                      <p className="text-xs font-mono text-stodio-white font-medium truncate">
                        {activeProject.metadata.environment}
                      </p>
                    </div>

                    <div className="space-y-0.5">
                      <span className="text-[10px] font-mono text-stodio-subtle uppercase flex items-center gap-1">
                        <Video className="w-3 h-3 text-stodio-red" /> Production
                      </span>
                      <p className="text-xs font-mono text-stodio-white font-medium truncate">
                        {activeProject.metadata.productionType}
                      </p>
                    </div>

                    <div className="space-y-0.5">
                      <span className="text-[10px] font-mono text-stodio-subtle uppercase flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-stodio-red" /> Period
                      </span>
                      <p className="text-xs font-mono text-stodio-white font-medium truncate">
                        {activeProject.metadata.dateOrPeriod}
                      </p>
                    </div>
                  </div>

                  {/* EXPANDABLE ACCORDION SECTIONS (Preserves all details without vertical bloating) */}
                  {activeProject.expandableSections && (
                    <div className="space-y-2 pt-1 border-t border-stodio-border/60">
                      {/* 1. Scope Section */}
                      {activeProject.expandableSections.scope && (
                        <div className="border border-stodio-border/80 rounded-xl overflow-hidden bg-stodio-card/50">
                          <button
                            onClick={() =>
                              setExpandedSection(
                                expandedSection === 'scope' ? null : 'scope'
                              )
                            }
                            className="w-full px-3.5 py-2.5 flex items-center justify-between text-xs font-mono font-medium text-stodio-white hover:text-stodio-red transition-colors text-left"
                          >
                            <span>PROJECT SCOPE & DELIVERABLES</span>
                            {expandedSection === 'scope' ? (
                              <Minus className="w-3.5 h-3.5 text-stodio-red" />
                            ) : (
                              <Plus className="w-3.5 h-3.5 text-stodio-muted" />
                            )}
                          </button>
                          {expandedSection === 'scope' && (
                            <div className="px-3.5 pb-3 text-xs text-stodio-muted leading-relaxed font-normal border-t border-stodio-border/40 pt-2">
                              {activeProject.expandableSections.scope}
                            </div>
                          )}
                        </div>
                      )}

                      {/* 2. Creative Approach */}
                      {activeProject.expandableSections.creativeApproach && (
                        <div className="border border-stodio-border/80 rounded-xl overflow-hidden bg-stodio-card/50">
                          <button
                            onClick={() =>
                              setExpandedSection(
                                expandedSection === 'creative' ? null : 'creative'
                              )
                            }
                            className="w-full px-3.5 py-2.5 flex items-center justify-between text-xs font-mono font-medium text-stodio-white hover:text-stodio-red transition-colors text-left"
                          >
                            <span>CREATIVE & EDITORIAL APPROACH</span>
                            {expandedSection === 'creative' ? (
                              <Minus className="w-3.5 h-3.5 text-stodio-red" />
                            ) : (
                              <Plus className="w-3.5 h-3.5 text-stodio-muted" />
                            )}
                          </button>
                          {expandedSection === 'creative' && (
                            <div className="px-3.5 pb-3 text-xs text-stodio-muted leading-relaxed font-normal border-t border-stodio-border/40 pt-2">
                              {activeProject.expandableSections.creativeApproach}
                            </div>
                          )}
                        </div>
                      )}

                      {/* 3. Production Notes */}
                      {activeProject.expandableSections.productionNotes && (
                        <div className="border border-stodio-border/80 rounded-xl overflow-hidden bg-stodio-card/50">
                          <button
                            onClick={() =>
                              setExpandedSection(
                                expandedSection === 'notes' ? null : 'notes'
                              )
                            }
                            className="w-full px-3.5 py-2.5 flex items-center justify-between text-xs font-mono font-medium text-stodio-white hover:text-stodio-red transition-colors text-left"
                          >
                            <span>FIELD PRODUCTION NOTES</span>
                            {expandedSection === 'notes' ? (
                              <Minus className="w-3.5 h-3.5 text-stodio-red" />
                            ) : (
                              <Plus className="w-3.5 h-3.5 text-stodio-muted" />
                            )}
                          </button>
                          {expandedSection === 'notes' && (
                            <div className="px-3.5 pb-3 text-xs text-stodio-muted leading-relaxed font-normal border-t border-stodio-border/40 pt-2">
                              {activeProject.expandableSections.productionNotes}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  {/* CTA Link (e.g. For SHE Case Study) */}
                  {activeProject.ctaLink && (
                    <div className="pt-2">
                      <Button
                        href={activeProject.ctaLink.href}
                        variant="red"
                        size="md"
                        icon="arrow"
                      >
                        {activeProject.ctaLink.label}
                      </Button>
                    </div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 03. COMPACT FIELD NOTES (HIGH-ALTITUDE & INSTITUTIONAL EXECUTION)        */}
      {/* ========================================================================= */}
      <section className="py-14 sm:py-20 md:py-24 border-b border-stodio-dashed border-stodio-border bg-stodio-bg relative text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-left space-y-8 md:space-y-10">
          <div className="space-y-3 max-w-3xl text-left">
            <div className="flex items-center gap-2 sm:gap-3">
              <span className="text-xs font-mono text-stodio-red font-semibold">
                [ 03 ]
              </span>
              <TagPill variant="red">FIELD NOTES</TagPill>
            </div>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stodio-white leading-tight uppercase">
              Execution in Demanding Theatres
            </h2>
            <p className="text-sm sm:text-base text-stodio-muted font-normal leading-relaxed">
              Across these engagements, Ārohana has contributed across
              communication, visual design, publication design, storytelling,
              documentary and video production, scripting, voice-over, editing,
              sound and on-ground execution.
            </p>
          </div>

          {/* 4 Compact Editorial Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {FIELD_NOTES_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="p-6 rounded-2xl bg-stodio-surface border border-stodio-border space-y-3 flex flex-col justify-between text-left hover:border-stodio-red/40 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono text-stodio-red font-bold">
                    <span>[ {pillar.number} ]</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-stodio-red" />
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-stodio-white tracking-tight uppercase">
                    {pillar.title}
                  </h3>
                  <p className="text-[11px] font-mono text-stodio-red font-medium">
                    {pillar.subtitle}
                  </p>
                </div>
                <p className="text-xs text-stodio-muted leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 04. COMPACT FIELD PHOTO ESSAY (ASYMMETRIC GRID + FULLSCREEN LIGHTBOX)   */}
      {/* ========================================================================= */}
      <section className="py-14 sm:py-20 md:py-24 border-b border-stodio-dashed border-stodio-border bg-stodio-bg relative text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-left space-y-8 md:space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-stodio-border text-left">
            <div className="space-y-2 text-left">
              <div className="flex items-center gap-2 sm:gap-3">
                <span className="text-xs font-mono text-stodio-red font-semibold">
                  [ 04 ]
                </span>
                <TagPill variant="red">FIELD PHOTO ESSAY</TagPill>
              </div>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stodio-white leading-tight uppercase">
                Documentary Archive
              </h2>
            </div>
            <span className="text-xs font-mono text-stodio-muted">
              Click any photograph to view in high-resolution lightbox
            </span>
          </div>

          {/* Asymmetric Editorial Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-6">
            {FIELD_PHOTO_ESSAY_GALLERY.map((photo, idx) => {
              // Asymmetric column spans for visual rhythm
              const colSpan =
                photo.aspect === 'wide'
                  ? 'lg:col-span-8'
                  : photo.aspect === 'tall'
                  ? 'lg:col-span-4 sm:row-span-2'
                  : 'lg:col-span-4';

              return (
                <button
                  key={photo.id}
                  onClick={() => setLightboxIndex(idx)}
                  className={`${colSpan} group relative rounded-2xl overflow-hidden bg-stodio-card border border-stodio-border aspect-[16/10] lg:aspect-auto min-h-[220px] text-left cursor-pointer transition-transform duration-300 hover:scale-[1.01]`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                  <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 flex items-end justify-between gap-3">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono text-stodio-red font-semibold uppercase block">
                        [ 0{idx + 1} ]
                      </span>
                      <h4 className="text-sm font-bold text-white tracking-tight">
                        {photo.title}
                      </h4>
                      <p className="text-xs text-stodio-muted line-clamp-1">
                        {photo.caption}
                      </p>
                    </div>

                    <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white shrink-0 group-hover:bg-stodio-red group-hover:border-stodio-red transition-colors">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* FULLSCREEN PHOTO LIGHTBOX MODAL */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-8"
          >
            {/* Top Lightbox Bar */}
            <div className="flex items-center justify-between text-xs font-mono text-stodio-muted border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <span className="text-stodio-red font-bold">
                  [ 0{lightboxIndex + 1} / 0{FIELD_PHOTO_ESSAY_GALLERY.length} ]
                </span>
                <span className="text-white">
                  {FIELD_PHOTO_ESSAY_GALLERY[lightboxIndex].title}
                </span>
              </div>

              <button
                onClick={() => setLightboxIndex(null)}
                className="p-2 rounded-full bg-white/10 hover:bg-stodio-red text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Center Image Stage */}
            <div className="relative flex-1 my-4 flex items-center justify-center">
              <div className="relative w-full h-full max-w-5xl max-h-[75vh]">
                <Image
                  src={FIELD_PHOTO_ESSAY_GALLERY[lightboxIndex].src}
                  alt={FIELD_PHOTO_ESSAY_GALLERY[lightboxIndex].title}
                  fill
                  className="object-contain"
                  priority
                />
              </div>

              {/* Prev / Next Nav Buttons */}
              <button
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + FIELD_PHOTO_ESSAY_GALLERY.length) %
                      FIELD_PHOTO_ESSAY_GALLERY.length
                  )
                }
                className="absolute left-2 sm:left-6 p-3 rounded-full bg-black/60 border border-white/20 text-white hover:bg-stodio-red hover:border-stodio-red transition-all cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex + 1) % FIELD_PHOTO_ESSAY_GALLERY.length
                  )
                }
                className="absolute right-2 sm:right-6 p-3 rounded-full bg-black/60 border border-white/20 text-white hover:bg-stodio-red hover:border-stodio-red transition-all cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Bottom Caption */}
            <div className="text-center max-w-2xl mx-auto space-y-1">
              <p className="text-xs sm:text-sm text-stodio-muted font-mono">
                {FIELD_PHOTO_ESSAY_GALLERY[lightboxIndex].caption}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>



      {/* ========================================================================= */}
      {/* 06. CLOSING STATEMENT & CTA                                              */}
      {/* ========================================================================= */}
      <section className="py-16 sm:py-24 md:py-32 bg-stodio-bg relative overflow-hidden text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-left">
          <div className="rounded-3xl bg-stodio-surface border border-stodio-border p-8 sm:p-12 md:p-16 relative overflow-hidden shadow-card text-left space-y-8">
            <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-stodio-red/5 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-3xl space-y-6 text-left relative z-10">
              <span className="text-xs font-mono text-stodio-red font-semibold uppercase tracking-wider block">
                [ {ARMY_PAGE_CLOSING_DATA.sectionPill} ]
              </span>

              <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stodio-white leading-tight">
                {ARMY_PAGE_CLOSING_DATA.primary}
              </h2>

              <p className="text-base sm:text-xl text-stodio-muted font-normal leading-relaxed">
                {ARMY_PAGE_CLOSING_DATA.secondary}
              </p>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <Button
                  href={ARMY_PAGE_CLOSING_DATA.ctaHref}
                  variant="red"
                  size="lg"
                  icon="arrow"
                >
                  {ARMY_PAGE_CLOSING_DATA.ctaText}
                </Button>
                <Link
                  href="/work"
                  className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-stodio-white hover:text-stodio-red transition-colors uppercase px-4 py-3"
                >
                  <span>Explore All Selected Work</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
