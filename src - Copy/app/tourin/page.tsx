'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Compass,
  Mountain,
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Users,
  ChevronRight,
  Mail,
  Phone,
  ShieldCheck,
  Send,
  Star,
  Quote,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { TagPill } from '@/components/ui/TagPill';
import { TOURIN_CONTENT, TourinExperienceItem } from '@/data/tourin';
import { ScrollDrift } from '@/components/motion/ScrollDrift';
import { ParallaxLayer } from '@/components/motion/ParallaxLayer';
import { AntigravityFloat } from '@/components/motion/AntigravityFloat';

export default function TourinPage() {
  const experiences = TOURIN_CONTENT.experiences as TourinExperienceItem[];
  const [activeExpIndex, setActiveExpIndex] = useState(0);
  const [activeGalleryFilter, setActiveGalleryFilter] = useState<string>('all');

  // Interactive Quick Concierge Selector State
  const [selectedStyle, setSelectedStyle] = useState('Cultural Immersion');
  const [selectedSeason, setSelectedSeason] = useState('Summer (June – Aug)');
  const [selectedGroup, setSelectedGroup] = useState('Couple / Duo');
  const [conciergeSent, setConciergeSent] = useState(false);

  const hero = TOURIN_CONTENT.hero;
  const pillars = TOURIN_CONTENT.travelPillars;
  const proof = TOURIN_CONTENT.proof;
  const reflections = TOURIN_CONTENT.reflections;
  const activeExp = experiences[activeExpIndex] || experiences[0];

  const galleryItems =
    activeGalleryFilter === 'all'
      ? proof.gallery
      : proof.gallery.filter((g) => g.category.toLowerCase().includes(activeGalleryFilter.toLowerCase()));

  const handleConciergeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setConciergeSent(true);
  };

  return (
    <div className="space-y-0 text-stodio-white bg-stodio-bg text-left selection:bg-stodio-red selection:text-white">
      {/* ========================================================================= */}
      {/* 1. CINEMATIC LUXURY TOURISM HERO BANNER                                    */}
      {/* ========================================================================= */}
      <section className="relative min-h-[85vh] md:min-h-[90vh] flex flex-col justify-between py-12 md:py-20 border-b border-stodio-dashed border-stodio-border bg-stodio-bg overflow-hidden text-left">
        {/* Full-Bleed Atmospheric Background Anchor */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-30 md:opacity-35">
          <ParallaxLayer speed={0.12}>
            <Image
              src={hero.heroVisual.image}
              alt={hero.heroVisual.alt}
              fill
              priority
              className="object-cover object-center scale-105"
            />
          </ParallaxLayer>
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent" />
        </div>

        {/* Hero Top Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 flex-1 flex flex-col justify-center space-y-8">
          <div className="max-w-4xl space-y-6 text-left">
            <ScrollDrift direction="up" distance={20} duration={0.8} delay={0.05}>
              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                <span className="text-xs font-mono font-bold text-white bg-stodio-red px-3 py-1 rounded-full uppercase tracking-wider shadow-sm flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5" />
                  {hero.badge}
                </span>
                <span className="text-xs font-mono font-bold text-stodio-muted border border-stodio-border bg-white px-3 py-1 rounded-full uppercase">
                  Curated Himalayan Expeditions
                </span>
              </div>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={30} duration={1} delay={0.15}>
              <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-stodio-white leading-[1.03] text-left">
                Travel Beyond <br />
                <span className="text-stodio-red">The Ordinary.</span>
              </h1>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={25} duration={1} delay={0.25}>
              <p className="text-base sm:text-xl md:text-2xl text-stodio-muted font-medium leading-relaxed max-w-3xl text-left">
                {hero.subheadlineLead}
              </p>
              <p className="text-xs sm:text-sm md:text-base text-stodio-subtle font-normal leading-relaxed max-w-2xl mt-2 text-left">
                {hero.subheadlineBody}
              </p>
            </ScrollDrift>

            {/* Quick Action Navigation */}
            <ScrollDrift direction="up" distance={20} duration={1} delay={0.35}>
              <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
                <Button href="#journeys" variant="red" size="lg" icon="arrow">
                  Explore Curated Journeys
                </Button>
                <Button href="#concierge" variant="dark" size="lg" icon="upRight">
                  Custom Itinerary Concierge
                </Button>
              </div>
            </ScrollDrift>
          </div>
        </div>

        {/* HERO PROOF STRIP WITH IMPRESSIVE NUMBERS */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pt-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 p-4 sm:p-6 rounded-3xl bg-white/90 backdrop-blur-md border border-stodio-border shadow-card">
            {hero.quickStats.map((stat, idx) => (
              <div key={idx} className="space-y-1 border-r border-stodio-border/60 last:border-r-0 pr-2">
                <span className="text-2xl sm:text-3xl md:text-4xl font-black font-mono tracking-tight text-stodio-red block">
                  {stat.value}
                </span>
                <span className="text-[11px] sm:text-xs font-mono font-bold text-stodio-white uppercase block leading-tight">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. INTERACTIVE TRAVEL CONCIERGE & ROUTE SELECTOR                          */}
      {/* ========================================================================= */}
      <section id="concierge" className="py-12 sm:py-16 md:py-20 border-b border-stodio-dashed border-stodio-border bg-stodio-surface text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-stodio-border">
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold text-stodio-red uppercase tracking-wider block">
                [ 01 / Travel Concierge ]
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-stodio-white tracking-tight">
                Design Your Bespoke Journey
              </h2>
            </div>
            <p className="text-xs font-mono text-stodio-muted max-w-md">
              Select your travel preferences below. Our journey curators tailor each route to your pace and season.
            </p>
          </div>

          {/* Concierge Interactive Options Bar */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-stodio-border shadow-card space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* 1. Journey Style */}
              <div className="space-y-2.5">
                <label className="text-xs font-mono font-bold text-stodio-white uppercase flex items-center gap-1.5">
                  <Mountain className="w-3.5 h-3.5 text-stodio-red" />
                  1. Desired Journey Style
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {['Cultural Immersion', 'Dark Sky & Lakes', 'Zanskar Expedition', 'Custom Route'].map((style) => (
                    <button
                      key={style}
                      type="button"
                      onClick={() => setSelectedStyle(style)}
                      className={`px-3 py-2 rounded-xl text-xs font-mono font-semibold text-left transition-all cursor-pointer border ${
                        selectedStyle === style
                          ? 'bg-stodio-red text-white border-stodio-red shadow-sm'
                          : 'bg-stodio-surface text-stodio-muted border-stodio-border hover:border-stodio-white hover:text-stodio-white'
                      }`}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Travel Season */}
              <div className="space-y-2.5">
                <label className="text-xs font-mono font-bold text-stodio-white uppercase flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-stodio-red" />
                  2. Preferred Season
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    'Spring (May)',
                    'Summer (June – Aug)',
                    'Autumn (Sept – Oct)',
                    'Winter (Dec – Feb)',
                  ].map((season) => (
                    <button
                      key={season}
                      type="button"
                      onClick={() => setSelectedSeason(season)}
                      className={`px-3 py-2 rounded-xl text-xs font-mono font-semibold text-left transition-all cursor-pointer border ${
                        selectedSeason === season
                          ? 'bg-stodio-red text-white border-stodio-red shadow-sm'
                          : 'bg-stodio-surface text-stodio-muted border-stodio-border hover:border-stodio-white hover:text-stodio-white'
                      }`}
                    >
                      {season}
                    </button>
                  ))}
                </div>
              </div>

              {/* 3. Group Size */}
              <div className="space-y-2.5">
                <label className="text-xs font-mono font-bold text-stodio-white uppercase flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-stodio-red" />
                  3. Travel Party
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {['Solo Explorer', 'Couple / Duo', 'Small Group (3–6)', 'Expedition (7+)'].map((group) => (
                    <button
                      key={group}
                      type="button"
                      onClick={() => setSelectedGroup(group)}
                      className={`px-3 py-2 rounded-xl text-xs font-mono font-semibold text-left transition-all cursor-pointer border ${
                        selectedGroup === group
                          ? 'bg-stodio-red text-white border-stodio-red shadow-sm'
                          : 'bg-stodio-surface text-stodio-muted border-stodio-border hover:border-stodio-white hover:text-stodio-white'
                      }`}
                    >
                      {group}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Inquire Action Row */}
            <div className="pt-4 border-t border-stodio-border flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs font-mono text-stodio-muted">
                Selected: <span className="font-bold text-stodio-red">{selectedStyle}</span> · <span className="font-bold text-stodio-white">{selectedSeason}</span> · <span className="font-bold text-stodio-white">{selectedGroup}</span>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <Button
                  href={`/contact?subject=Tourin%20Inquiry%20-%20${encodeURIComponent(selectedStyle)}&season=${encodeURIComponent(selectedSeason)}&group=${encodeURIComponent(selectedGroup)}`}
                  variant="red"
                  size="md"
                  icon="arrow"
                >
                  Request Customized Itinerary
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. FEATURED CURATED JOURNEYS (TRUE EXPEDITION ITINERARIES)               */}
      {/* ========================================================================= */}
      <section id="journeys" className="py-14 sm:py-20 md:py-24 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-10 sm:space-y-12">
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-stodio-border text-left">
            <div className="space-y-2 text-left">
              <div className="flex items-center gap-2 sm:gap-3">
                <span className="text-xs font-mono font-bold text-white bg-stodio-red px-2.5 py-0.5 rounded-full shadow-sm">
                  02
                </span>
                <TagPill variant="red">EXPEDITION FRAMEWORKS</TagPill>
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-stodio-white tracking-tight leading-tight">
                Curated Travel Journeys
              </h2>
            </div>
            <p className="text-xs font-mono text-stodio-muted max-w-md">
              Each journey is paced for acclimatization, authentic local encounters, and secluded landscapes.
            </p>
          </div>

          {/* Journey Selector Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
            {experiences.map((exp, idx) => {
              const isSelected = activeExpIndex === idx;
              return (
                <button
                  key={exp.id}
                  onClick={() => setActiveExpIndex(idx)}
                  className={`px-5 py-3 rounded-2xl text-xs font-mono font-bold uppercase whitespace-nowrap transition-all duration-300 cursor-pointer flex items-center gap-2.5 border ${
                    isSelected
                      ? 'bg-stodio-red text-white border-stodio-red shadow-md scale-102'
                      : 'bg-stodio-surface text-stodio-muted border-stodio-border hover:border-stodio-white hover:text-stodio-white'
                  }`}
                >
                  <span>0{idx + 1}</span>
                  <span>{exp.title.split(':')[0]}</span>
                </button>
              );
            })}
          </div>

          {/* ACTIVE EXPEDITION SHOWCASE STAGE */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeExp.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-3xl bg-stodio-surface border border-stodio-border p-6 sm:p-10 md:p-12 shadow-card space-y-8"
            >
              {/* Top Meta Bar */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Visual Stage */}
                <div className="lg:col-span-6 space-y-4">
                  <div className="relative aspect-[16/11] rounded-2xl overflow-hidden bg-stodio-card border border-stodio-border shadow-md group">
                    <Image
                      src={activeExp.image}
                      alt={activeExp.title}
                      fill
                      priority
                      className="object-cover transition-transform duration-700 group-hover:scale-103"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                    {/* Top Badges */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                      <span className="text-xs font-mono font-bold px-3 py-1 rounded-xl bg-stodio-red text-white uppercase shadow-sm">
                        {activeExp.duration}
                      </span>
                      <span className="text-xs font-mono font-bold px-3 py-1 rounded-xl bg-black/60 text-white backdrop-blur-md border border-white/20 uppercase">
                        {activeExp.elevation}
                      </span>
                    </div>

                    {/* Bottom Caption */}
                    <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                      <span className="text-xs font-mono text-stodio-red font-bold uppercase tracking-wider block">
                        {activeExp.pacing}
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold leading-snug">
                        {activeExp.title}
                      </h3>
                    </div>
                  </div>

                  {/* Trip Spec Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-white border border-stodio-border text-xs font-mono">
                    <div>
                      <span className="text-[10px] text-stodio-subtle uppercase block">Region</span>
                      <span className="font-bold text-stodio-white truncate block">{activeExp.region.split('(')[0]}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-stodio-subtle uppercase block">Best Season</span>
                      <span className="font-bold text-stodio-white block">{activeExp.bestSeason}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-stodio-subtle uppercase block">Party</span>
                      <span className="font-bold text-stodio-white block">{activeExp.idealFor.split('&')[0]}</span>
                    </div>
                  </div>
                </div>

                {/* Right Details Column */}
                <div className="lg:col-span-6 space-y-6">
                  <div className="space-y-2">
                    <span className="text-xs font-mono font-bold text-stodio-red uppercase tracking-wider block">
                      {activeExp.subtitle}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-stodio-white tracking-tight leading-tight">
                      {activeExp.title}
                    </h3>
                    <p className="text-sm sm:text-base text-stodio-muted font-normal leading-relaxed">
                      {activeExp.overview}
                    </p>
                  </div>

                  {/* Curated Highlights */}
                  <div className="space-y-2.5 pt-2 border-t border-stodio-border/60">
                    <span className="text-xs font-mono font-bold text-stodio-white uppercase tracking-wider block">
                      Curated Journey Highlights
                    </span>
                    <div className="space-y-2">
                      {activeExp.highlights.map((hl, hIdx) => (
                        <div key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-stodio-muted">
                          <CheckCircle2 className="w-4 h-4 text-stodio-red shrink-0 mt-0.5" />
                          <span>{hl}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Included Services */}
                  <div className="p-4 rounded-2xl bg-white border border-stodio-border space-y-2">
                    <span className="text-[11px] font-mono font-bold text-stodio-white uppercase tracking-wider block">
                      Tourin Standard Inclusions
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs font-mono text-stodio-muted">
                      {activeExp.includedFeatures.map((inc, iIdx) => (
                        <div key={iIdx} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-stodio-red shrink-0" />
                          <span className="truncate">{inc}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Link */}
                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <Button
                      href={`/contact?expedition=${encodeURIComponent(activeExp.title)}`}
                      variant="red"
                      size="md"
                      icon="arrow"
                    >
                      Inquire About This Journey
                    </Button>
                    <span className="text-xs font-mono text-stodio-muted">
                      {activeExp.sampleNotice}
                    </span>
                  </div>
                </div>
              </div>

              {/* Day-by-Day Journey Phases */}
              <div className="pt-6 border-t border-stodio-border space-y-4">
                <span className="text-xs font-mono font-bold text-stodio-white uppercase tracking-wider block">
                  Sample Route & Progression
                </span>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {activeExp.itineraryPhases.map((phase, pIdx) => (
                    <div
                      key={pIdx}
                      className="p-4 rounded-2xl bg-white border border-stodio-border space-y-2 text-left"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono font-bold text-white bg-stodio-red px-2.5 py-0.5 rounded-md">
                          {phase.phase}
                        </span>
                        <span className="text-[10px] font-mono text-stodio-subtle uppercase">
                          Phase 0{pIdx + 1}
                        </span>
                      </div>
                      <h4 className="text-xs sm:text-sm font-bold text-stodio-white tracking-tight">
                        {phase.title}
                      </h4>
                      <p className="text-xs text-stodio-muted leading-relaxed">
                        {phase.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. THE 4 TRAVEL PILLARS (TOURISM PHILOSOPHY)                              */}
      {/* ========================================================================= */}
      <section className="py-14 sm:py-20 md:py-24 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-10 sm:space-y-12">
          <div className="space-y-3 max-w-3xl text-left">
            <div className="flex items-center gap-2 sm:gap-3">
              <span className="text-xs font-mono font-bold text-white bg-stodio-red px-2.5 py-0.5 rounded-full shadow-sm">
                03
              </span>
              <TagPill variant="red">{pillars.tag}</TagPill>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-stodio-white tracking-tight leading-tight">
              {pillars.title}
            </h2>
            <p className="text-base sm:text-lg text-stodio-muted font-normal leading-relaxed">
              {pillars.subtitle}
            </p>
          </div>

          {/* 4 Pillar Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.pillars.map((p, idx) => (
              <ScrollDrift key={p.number} direction="up" distance={20} duration={0.8} delay={idx * 0.08}>
                <div className="p-6 rounded-3xl bg-stodio-surface border border-stodio-border hover:border-stodio-red/50 hover:bg-white transition-all duration-300 space-y-4 flex flex-col justify-between h-full group hover:shadow-card">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between border-b border-stodio-border pb-3">
                      <span className="text-2xl font-black font-mono text-stodio-red">
                        [ {p.number} ]
                      </span>
                      <span className="w-2 h-2 rounded-full bg-stodio-red" />
                    </div>

                    <h3 className="text-base font-bold text-stodio-white tracking-tight leading-snug">
                      {p.title}
                    </h3>
                    <p className="text-xs font-mono font-semibold text-stodio-red">
                      {p.subtitle}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-stodio-muted leading-relaxed">
                    {p.description}
                  </p>
                </div>
              </ScrollDrift>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. VISUAL DISPATCH GALLERY                                                */}
      {/* ========================================================================= */}
      <section className="py-14 sm:py-20 md:py-24 border-b border-stodio-dashed border-stodio-border bg-stodio-surface text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-10 sm:space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-stodio-border text-left">
            <div className="space-y-2 text-left">
              <div className="flex items-center gap-2 sm:gap-3">
                <span className="text-xs font-mono font-bold text-white bg-stodio-red px-2.5 py-0.5 rounded-full shadow-sm">
                  04
                </span>
                <TagPill variant="red">{proof.tag}</TagPill>
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-stodio-white tracking-tight leading-tight">
                {proof.title}
              </h2>
            </div>
            <p className="text-xs font-mono text-stodio-muted max-w-md">
              {proof.subtitle}
            </p>
          </div>

          {/* Magazine Gallery Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {galleryItems.map((photo, idx) => {
              const isLarge = idx === 0 || idx === 5;
              return (
                <div
                  key={idx}
                  className={`group relative rounded-2xl overflow-hidden bg-stodio-card border border-stodio-border shadow-sm hover:shadow-xl transition-all duration-300 ${
                    isLarge ? 'col-span-2 row-span-2 aspect-[4/3] md:aspect-auto min-h-[300px]' : 'aspect-square'
                  }`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                  <div className="absolute bottom-0 inset-x-0 p-3 sm:p-4 text-white space-y-1">
                    <span className="text-[10px] font-mono text-stodio-red font-bold uppercase tracking-wider block">
                      {photo.category}
                    </span>
                    <p className="text-xs text-white/95 line-clamp-2 leading-relaxed">
                      {photo.caption}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. TRAVELER REFLECTIONS (GENUINE TESTIMONIALS)                             */}
      {/* ========================================================================= */}
      <section className="py-14 sm:py-20 md:py-24 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-10">
          <div className="space-y-3 max-w-3xl text-left">
            <div className="flex items-center gap-2 sm:gap-3">
              <span className="text-xs font-mono font-bold text-white bg-stodio-red px-2.5 py-0.5 rounded-full shadow-sm">
                05
              </span>
              <TagPill variant="red">TRAVELER REFLECTIONS</TagPill>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-stodio-white tracking-tight leading-tight">
              A Traveler’s Perspective
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reflections.map((ref, idx) => (
              <ScrollDrift key={ref.id} direction="up" distance={20} duration={0.8} delay={idx * 0.1}>
                <div className="p-6 sm:p-8 rounded-3xl bg-stodio-surface border border-stodio-border flex flex-col justify-between h-full space-y-6 shadow-sm hover:shadow-card transition-all">
                  <div className="space-y-4">
                    <Quote className="w-8 h-8 text-stodio-red opacity-80" />
                    <p className="text-sm sm:text-base text-stodio-white font-normal leading-relaxed">
                      "{ref.quote}"
                    </p>
                  </div>

                  <div className="pt-4 border-t border-stodio-border/60">
                    <h4 className="text-sm font-bold text-stodio-white">
                      {ref.author}
                    </h4>
                    <p className="text-xs font-mono text-stodio-red font-semibold">
                      {ref.journeyType} · {ref.location}
                    </p>
                    <span className="text-[10px] font-mono text-stodio-subtle uppercase block mt-0.5">
                      Completed in {ref.year}
                    </span>
                  </div>
                </div>
              </ScrollDrift>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. CLOSING INVITATION & DIRECT CONCIERGE                                 */}
      {/* ========================================================================= */}
      <section className="py-16 sm:py-24 md:py-32 bg-stodio-bg relative overflow-hidden text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-left">
          <div className="rounded-3xl bg-stodio-surface border border-stodio-border p-8 sm:p-12 md:p-16 relative overflow-hidden shadow-card space-y-8">
            <div className="max-w-3xl space-y-6 text-left relative z-10">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-white bg-stodio-red px-3 py-1 rounded-full uppercase tracking-wider">
                  START YOUR EXPEDITION
                </span>
              </div>

              <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-stodio-white leading-tight">
                Come travel differently.
              </h2>

              <p className="text-base sm:text-xl text-stodio-muted font-normal leading-relaxed">
                Whether you are seeking a slow cultural immersion with family, a high-altitude dark sky retreat, or a customized mountain expedition — talk directly with our journey architects.
              </p>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <Button href="/contact?type=tourin" variant="red" size="lg" icon="arrow">
                  Talk to a Journey Curator
                </Button>
                <a
                  href="tel:+918380092241"
                  className="inline-flex items-center gap-2 text-xs font-mono font-bold text-stodio-white hover:text-stodio-red transition-colors uppercase px-4 py-3 border border-stodio-border rounded-full bg-white shadow-sm"
                >
                  <Phone className="w-3.5 h-3.5 text-stodio-red" />
                  <span>+91 8380092241</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
