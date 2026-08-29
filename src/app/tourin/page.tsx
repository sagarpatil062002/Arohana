'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Compass, Mountain, CheckCircle2, MapPin, Eye } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { TagPill } from '@/components/ui/TagPill';
import { TourinExperienceItem, TOURIN_CONTENT } from '@/data/tourin';
import { ScrollDrift } from '@/components/motion/ScrollDrift';
import { ParallaxLayer } from '@/components/motion/ParallaxLayer';
import { AntigravityFloat } from '@/components/motion/AntigravityFloat';

const EXPERIENCE_CATEGORIES = [
  { id: 'people', label: 'People', image: '/images/tourin/tourin-hero.jpg', caption: 'Unhurried morning conversations with local elders' },
  { id: 'stays', label: 'Stays', image: '/images/tourin/tourin-1.jpg', caption: 'Heritage Ladakhi homes and boutique eco-lodges' },
  { id: 'food', label: 'Food', image: '/images/tourin/tourin-gallery-2.jpg', caption: 'Traditional Ladakhi buckwheat cuisine and butter tea' },
  { id: 'roads', label: 'Roads', image: '/images/tourin/tourin-gallery-3.jpg', caption: 'Slower mountain routes with time to breathe' },
  { id: 'landscapes', label: 'Landscapes', image: '/images/tourin/tourin-2.jpg', caption: 'Silent high plateaus and vast skies' },
  { id: 'culture', label: 'Culture', image: '/images/tourin/tourin-gallery-4.jpg', caption: 'Monastic quiet and centuries-old frescoes' },
];

const TRAVELLER_TYPES = [
  { num: '01', title: 'Curious travellers', description: 'Those who are curious rather than purely checklist-driven.' },
  { num: '02', title: 'Destination explorers', description: 'Explorers who want to understand a destination, not only photograph it.' },
  { num: '03', title: 'Local experience seekers', description: 'People who value local experiences and thoughtful pacing.' },
  { num: '04', title: 'Small groups & families', description: 'Small groups, couples, families or individual travellers looking for a more personal journey.' },
  { num: '05', title: 'Independent travellers', description: 'Travellers who want professional planning without feeling like they are being moved through a fixed tourist circuit.' },
];

export default function TourinPage() {
  const experiences = TOURIN_CONTENT.experiences as TourinExperienceItem[];
  const [activeCategory, setActiveCategory] = useState('people');
  const [activeJourney, setActiveJourney] = useState(0);

  const hero = TOURIN_CONTENT.hero;
  const whyTourin = TOURIN_CONTENT.whyTourin;
  const whatWeBelieve = TOURIN_CONTENT.whatWeBelieve;
  const whyLadakh = TOURIN_CONTENT.whyLadakh;
  const whoIsTourinFor = TOURIN_CONTENT.whoIsTourinFor;
  const theExperience = TOURIN_CONTENT.theExperience;
  const proof = TOURIN_CONTENT.proof;
  const fromArohanaToTourin = TOURIN_CONTENT.fromArohanaToTourin;
  const theNextChapter = TOURIN_CONTENT.theNextChapter;
  const closing = TOURIN_CONTENT.closing;

  return (
    <div className="space-y-0 text-stodio-white text-left">
      {/* 1. IMMERSIVE IMAGE-LED HERO */}
      <section className="relative w-full h-[90vh] min-h-[650px] max-h-[950px] overflow-hidden bg-stodio-bg">
        <ParallaxLayer speed={0.15}>
          <Image
            src={hero.heroVisual.image}
            alt={hero.heroVisual.alt}
            fill
            priority
            className="object-cover scale-105"
          />
        </ParallaxLayer>
        <div className="absolute inset-0 bg-gradient-to-t from-stodio-bg via-stodio-bg/40 to-transparent" />

        <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-10 md:p-16 lg:p-20">
          <div className="max-w-7xl mx-auto w-full space-y-5">
            <ScrollDrift direction="up" distance={30} duration={1.2}>
              <div className="flex flex-wrap items-center gap-3">
                <TagPill variant="red">Ārohana-Built Brand</TagPill>
                <span className="text-xs font-mono text-white/70 uppercase tracking-wider">Experiential Travel · High Himalayas</span>
              </div>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={50} duration={1.4} delay={0.1}>
              <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-stodio-white leading-[1.05] max-w-4xl">
                {hero.headline}
              </h1>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={35} duration={1.4} delay={0.2}>
              <p className="text-lg sm:text-2xl text-white/90 font-medium max-w-2xl leading-snug">
                {hero.subheadlineLead}
              </p>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={30} duration={1.4} delay={0.3}>
              <p className="text-sm sm:text-base text-white/70 max-w-xl leading-relaxed">
                {hero.subheadlineBody}
              </p>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={25} duration={1.4} delay={0.4}>
              <div className="flex flex-wrap items-center gap-3 pt-4">
                <Button href="#experiences" variant="red" size="lg" icon="arrow">
                  {closing.primaryCta.text}
                </Button>
                <Button href="/contact" variant="dark" size="lg" icon="upRight">
                  {closing.secondaryCta.text}
                </Button>
              </div>
            </ScrollDrift>
          </div>
        </div>

        {/* Floating badge */}
        <div className="absolute top-24 right-6 sm:right-10">
          <AntigravityFloat amplitude={6} duration={7}>
            <span className="text-[10px] sm:text-xs font-mono text-white/90 bg-black/50 px-4 py-2 rounded-full border border-white/20 backdrop-blur-md">
              15+ Curated Expeditions
            </span>
          </AntigravityFloat>
        </div>
      </section>

      {/* 2. THE REALISATION */}
      <section className="py-10 sm:py-14 md:py-18 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4 space-y-4">
              <ScrollDrift direction="up" distance={30} duration={1}>
                <span className="text-xs font-mono text-stodio-red font-semibold">[ 01 ]</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-stodio-white mt-2">{whyTourin.title}</h2>
                <p className="text-xs font-mono text-stodio-subtle uppercase tracking-wider mt-2">{whyTourin.tag}</p>
              </ScrollDrift>
            </div>
            <div className="lg:col-span-8 space-y-5">
              <ScrollDrift direction="up" distance={30} duration={1} delay={0.1}>
                <p className="text-lg sm:text-xl md:text-2xl text-stodio-white font-medium leading-snug">
                  {whyTourin.paragraphs[1]}
                </p>
              </ScrollDrift>
              <ScrollDrift direction="up" distance={25} duration={1} delay={0.2}>
                <p className="text-sm sm:text-base text-stodio-muted leading-relaxed">
                  {whyTourin.paragraphs[2]}
                </p>
              </ScrollDrift>
              <ScrollDrift direction="up" distance={25} duration={1} delay={0.3}>
                <p className="text-sm sm:text-base text-stodio-muted leading-relaxed">
                  {whyTourin.paragraphs[3]}
                </p>
              </ScrollDrift>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE BELIEF - MANIFESTO */}
      <section className="py-10 sm:py-14 md:py-18 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[120px] sm:text-[200px] font-bold font-mono text-stodio-white/[0.02] select-none pointer-events-none">
          "
        </div>
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <ScrollDrift direction="up" distance={40} duration={1.2}>
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <span className="text-xs font-mono text-stodio-red font-semibold">[ 02 ]</span>
              <blockquote className="text-2xl sm:text-4xl md:text-5xl font-bold text-stodio-white leading-tight tracking-tight">
                {whatWeBelieve.leadQuote}
              </blockquote>
              <p className="text-sm sm:text-base text-stodio-muted max-w-2xl mx-auto leading-relaxed">
                {whatWeBelieve.paragraphs[0]}
              </p>
            </div>
          </ScrollDrift>
        </div>
      </section>

      {/* 4. WHY LADAKH - MAP INSPIRED */}
      <section className="py-10 sm:py-14 md:py-18 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 space-y-4">
              <ScrollDrift direction="up" distance={30} duration={1}>
                <span className="text-xs font-mono text-stodio-red font-semibold">[ 03 ]</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-stodio-white mt-2">{whyLadakh.title}</h2>
                <p className="text-sm text-stodio-muted mt-4 leading-relaxed">
                  {whyLadakh.paragraphs[0]}
                </p>
                <p className="text-sm text-stodio-muted mt-3 leading-relaxed">
                  {whyLadakh.paragraphs[1]}
                </p>
              </ScrollDrift>
            </div>
            <div className="lg:col-span-7">
              <ScrollDrift direction="up" distance={30} duration={1} delay={0.15}>
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-stodio-card border border-stodio-border">
                  <Image
                    src="/images/tourin/tourin-2.jpg"
                    alt="Ladakh landscapes"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                    <div className="space-y-1">
                      <span className="text-xs font-mono text-stodio-red font-semibold">Ladakh</span>
                      <p className="text-xs text-white/80">Exploration · Culture · Landscapes · Encounters</p>
                    </div>
                  </div>
                </div>
              </ScrollDrift>
            </div>
          </div>
        </div>
      </section>

      {/* 5. TRAVELLER COMPASS */}
      <section className="py-10 sm:py-14 md:py-18 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <ScrollDrift direction="up" distance={30} duration={1}>
            <div className="flex items-center gap-3 pb-6 border-b border-stodio-border">
              <span className="text-xs font-mono text-stodio-red font-semibold">[ 04 ]</span>
              <span className="text-xs font-mono text-stodio-muted uppercase tracking-wider">{whoIsTourinFor.tag}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-stodio-white mt-4">{whoIsTourinFor.title}</h2>
          </ScrollDrift>

          {/* Compass Navigation */}
          <div className="mt-8 space-y-2">
            {TRAVELLER_TYPES.map((type, idx) => (
              <CompassItem key={idx} number={type.num} title={type.title} description={type.description} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. THE EXPERIENCE - VISUAL COMPOSITION */}
      <section className="py-10 sm:py-14 md:py-18 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <ScrollDrift direction="up" distance={30} duration={1}>
            <div className="flex items-center gap-3 pb-6 border-b border-stodio-border">
              <span className="text-xs font-mono text-stodio-red font-semibold">[ 05 ]</span>
              <span className="text-xs font-mono text-stodio-muted uppercase tracking-wider">{theExperience.tag}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-stodio-white mt-4">{theExperience.title}</h2>
            <p className="text-sm text-stodio-muted mt-3 max-w-2xl leading-relaxed">
              {theExperience.paragraphs[0]}
            </p>
          </ScrollDrift>

          {/* Experience Categories - Horizontal Scroll */}
          <div className="mt-8">
            <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-none">
              {EXPERIENCE_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`shrink-0 px-4 py-2 rounded-full text-xs font-mono font-medium transition-all duration-300 ${
                    activeCategory === cat.id
                      ? 'bg-stodio-red text-white'
                      : 'bg-stodio-surface text-stodio-muted border border-stodio-border hover:border-stodio-red'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Active Category Display */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="mt-4"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  <div className="md:col-span-8">
                    <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-stodio-card border border-stodio-border">
                      <Image
                        src={EXPERIENCE_CATEGORIES.find(c => c.id === activeCategory)?.image || ''}
                        alt=""
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <div className="md:col-span-4 flex flex-col justify-center">
                    <span className="text-xs font-mono text-stodio-red uppercase tracking-wider">
                      {EXPERIENCE_CATEGORIES.find(c => c.id === activeCategory)?.label}
                    </span>
                    <p className="text-sm text-stodio-muted mt-3 leading-relaxed">
                      {EXPERIENCE_CATEGORIES.find(c => c.id === activeCategory)?.caption}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 7. PROOF - TYPOGRAPHIC MOMENT */}
      <section className="py-10 sm:py-14 md:py-18 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <ScrollDrift direction="up" distance={40} duration={1.2}>
            <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4">
              <span className="text-xs font-mono text-stodio-red font-semibold">[ 06 ]</span>
              <div className="text-5xl sm:text-7xl md:text-9xl font-bold text-stodio-white tracking-tighter">
                15+
              </div>
              <p className="text-base sm:text-xl font-semibold text-stodio-white">Curated Journeys Completed</p>
              <p className="text-xs sm:text-sm text-stodio-muted max-w-xl mx-auto leading-relaxed">
                {proof.paragraphs[0]}
              </p>
            </div>
          </ScrollDrift>
        </div>
      </section>

      {/* 8. VISUAL FRAMES - MAGAZINE GRID */}
      <section className="py-10 sm:py-14 md:py-18 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <ScrollDrift direction="up" distance={30} duration={1}>
            <div className="flex items-center justify-between pb-6 border-b border-stodio-border">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-stodio-red font-semibold">[ 07 ]</span>
                <span className="text-xs font-mono text-stodio-muted uppercase tracking-wider">Visual Proof</span>
              </div>
              <span className="text-[10px] font-mono text-stodio-subtle uppercase">8 Curated Frames</span>
            </div>
          </ScrollDrift>

          {/* Asymmetrical Magazine Grid */}
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3">
            {/* Large top-left */}
            <div className="col-span-2 row-span-2 relative aspect-square rounded-2xl overflow-hidden bg-stodio-card border border-stodio-border group">
              <Image src={proof.gallery[0].src} alt={proof.gallery[0].alt} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3">
                <span className="text-[10px] font-mono text-stodio-red uppercase">{proof.gallery[0].category}</span>
                <p className="text-xs text-white/90 mt-1 line-clamp-2">{proof.gallery[0].caption}</p>
              </div>
            </div>
            {/* Top right */}
            <div className="relative aspect-square rounded-xl overflow-hidden bg-stodio-card border border-stodio-border group">
              <Image src={proof.gallery[1].src} alt={proof.gallery[1].alt} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-2 left-2 right-2">
                <span className="text-[9px] font-mono text-stodio-red uppercase">{proof.gallery[1].category}</span>
              </div>
            </div>
            {/* Top far right */}
            <div className="relative aspect-square rounded-xl overflow-hidden bg-stodio-card border border-stodio-border group">
              <Image src={proof.gallery[2].src} alt={proof.gallery[2].alt} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-2 left-2 right-2">
                <span className="text-[9px] font-mono text-stodio-red uppercase">{proof.gallery[2].category}</span>
              </div>
            </div>
            {/* Bottom right */}
            <div className="relative aspect-square rounded-xl overflow-hidden bg-stodio-card border border-stodio-border group">
              <Image src={proof.gallery[3].src} alt={proof.gallery[3].alt} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-2 left-2 right-2">
                <span className="text-[9px] font-mono text-stodio-red uppercase">{proof.gallery[3].category}</span>
              </div>
            </div>
            {/* Bottom far right */}
            <div className="relative aspect-square rounded-xl overflow-hidden bg-stodio-card border border-stodio-border group">
              <Image src={proof.gallery[4].src} alt={proof.gallery[4].alt} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-2 left-2 right-2">
                <span className="text-[9px] font-mono text-stodio-red uppercase">{proof.gallery[4].category}</span>
              </div>
            </div>
            {/* Bottom wide */}
            <div className="col-span-2 relative aspect-[2/1] rounded-xl overflow-hidden bg-stodio-card border border-stodio-border group">
              <Image src={proof.gallery[5].src} alt={proof.gallery[5].alt} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-2 left-2 right-2">
                <span className="text-[9px] font-mono text-stodio-red uppercase">{proof.gallery[5].category}</span>
              </div>
            </div>
            {/* Bottom wide right */}
            <div className="col-span-2 relative aspect-[2/1] rounded-xl overflow-hidden bg-stodio-card border border-stodio-border group">
              <Image src={proof.gallery[6].src} alt={proof.gallery[6].alt} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-2 left-2 right-2">
                <span className="text-[9px] font-mono text-stodio-red uppercase">{proof.gallery[6].category}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FROM ĀROHANA TO TOURIN */}
      <section className="py-10 sm:py-14 md:py-18 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <ScrollDrift direction="up" distance={30} duration={1}>
                <span className="text-xs font-mono text-stodio-red font-semibold">[ 08 ]</span>
                <h2 className="text-xl sm:text-2xl font-bold text-stodio-white mt-2">{fromArohanaToTourin.title}</h2>
                <p className="text-sm text-stodio-muted mt-3 leading-relaxed">
                  {fromArohanaToTourin.paragraphs[0]}
                </p>
                <p className="text-sm text-stodio-muted mt-3 leading-relaxed">
                  {fromArohanaToTourin.paragraphs[1]}
                </p>
              </ScrollDrift>
            </div>
            <div className="lg:col-span-7">
              <ScrollDrift direction="up" distance={30} duration={1} delay={0.15}>
                <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8">
                  {/* Ārohana */}
                  <div className="w-full sm:flex-1 p-5 sm:p-6 rounded-2xl bg-stodio-card border border-stodio-border text-center space-y-3">
                    <span className="text-xs font-mono text-stodio-red font-semibold">ĀROHANA</span>
                    <div className="space-y-1 text-xs text-stodio-muted">
                      <p>Build Brands</p>
                      <p>Build Businesses</p>
                      <p>Build Experiences</p>
                    </div>
                  </div>
                  {/* Arrow */}
                  <div className="flex flex-col items-center gap-1 py-1 sm:py-0">
                    <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 text-stodio-red rotate-90 sm:rotate-0 transition-transform" />
                    <span className="text-[9px] font-mono text-stodio-subtle uppercase">extends</span>
                  </div>
                  {/* Tourin */}
                  <div className="w-full sm:flex-1 p-5 sm:p-6 rounded-2xl bg-stodio-card border border-stodio-red/30 text-center space-y-3">
                    <span className="text-xs font-mono text-stodio-red font-semibold">TOURIN</span>
                    <div className="space-y-1 text-xs text-stodio-muted">
                      <p>Build Journeys</p>
                      <p>Build Connection</p>
                      <p>Build Memories</p>
                    </div>
                  </div>
                </div>
              </ScrollDrift>
            </div>
          </div>
        </div>
      </section>

      {/* 10. JOURNEY DECK - STACKED CARDS */}
      <section id="experiences" className="py-10 sm:py-14 md:py-18 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <ScrollDrift direction="up" distance={30} duration={1}>
            <div className="flex items-center justify-between pb-6 border-b border-stodio-border">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-stodio-red font-semibold">[ 09 ]</span>
                <span className="text-xs font-mono text-stodio-muted uppercase tracking-wider">Curated Itineraries</span>
              </div>
              <span className="text-[10px] font-mono text-stodio-subtle uppercase">Sample Journeys</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-stodio-white mt-4">Sample Experiential Journeys</h2>
          </ScrollDrift>

          {/* Journey Navigation */}
          <div className="mt-8">
            <div className="flex items-center gap-2 sm:gap-4 mb-6 overflow-x-auto no-scrollbar pb-2 -mx-1 px-1">
              {experiences.map((exp, idx) => (
                <button
                  key={exp.id}
                  onClick={() => setActiveJourney(idx)}
                  className={`flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 rounded-full text-xs font-mono shrink-0 transition-all duration-300 ${
                    activeJourney === idx
                      ? 'bg-stodio-red text-white'
                      : 'bg-transparent text-stodio-subtle hover:text-stodio-white border border-stodio-border'
                  }`}
                >
                  <span>0{idx + 1}</span>
                  <span className="hidden sm:inline">{exp.title.split(':')[0]}</span>
                </button>
              ))}
            </div>

            {/* Active Journey Display */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeJourney}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                {experiences[activeJourney] && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <div className="lg:col-span-7">
                      <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-stodio-card border border-stodio-border">
                        <Image
                          src={experiences[activeJourney].image}
                          alt={experiences[activeJourney].title}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute top-4 left-4">
                          <span className="text-xs font-mono text-stodio-red bg-stodio-card/90 px-3 py-1 rounded-full border border-stodio-border font-bold">
                            {experiences[activeJourney].pacing}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="lg:col-span-5 space-y-4">
                      <div>
                        <span className="text-[10px] font-mono text-stodio-subtle uppercase">0{activeJourney + 1} / 0{experiences.length}</span>
                        <h3 className="text-xl sm:text-2xl font-bold text-stodio-white mt-2">{experiences[activeJourney].title}</h3>
                        <p className="text-xs font-mono text-stodio-red mt-1">{experiences[activeJourney].subtitle}</p>
                      </div>
                      <p className="text-sm text-stodio-muted leading-relaxed">
                        {experiences[activeJourney].overview}
                      </p>
                      <div className="space-y-2 pt-3 border-t border-stodio-border">
                        <span className="text-[10px] font-mono text-stodio-subtle uppercase font-bold">Curated Highlights</span>
                        {experiences[activeJourney].highlights.slice(0, 3).map((hl, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs text-stodio-white/90">
                            <span className="text-stodio-red mt-0.5">•</span>
                            <span>{hl}</span>
                          </div>
                        ))}
                      </div>
                      <div className="pt-3">
                        <Button href="/contact" variant="red" size="sm" icon="arrow">
                          Request Journey Details
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-6 pt-4 border-t border-stodio-border">
              <span className="text-xs font-mono text-stodio-subtle">
                0{activeJourney + 1} / 0{experiences.length}
              </span>
              <button
                onClick={() => setActiveJourney((prev) => (prev + 1) % experiences.length)}
                className="flex items-center gap-2 text-xs font-mono text-stodio-red hover:text-white transition-colors"
              >
                <span>Next Journey</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 11. FINAL CTA */}
      <section className="py-10 sm:py-14 md:py-18 bg-stodio-bg relative overflow-hidden text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <div className="w-full rounded-2xl bg-stodio-surface border border-stodio-border p-6 sm:p-10 md:p-14 space-y-6 relative overflow-hidden shadow-card">
            <ScrollDrift direction="up" distance={25} duration={1} delay={0.05}>
              <div className="flex flex-wrap items-center justify-start gap-2 sm:gap-3">
                <AntigravityFloat amplitude={4} duration={6}>
                  <TagPill variant="red">Plan Your Experience</TagPill>
                </AntigravityFloat>
              </div>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={45} duration={1.2} delay={0.15}>
              <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-stodio-white leading-tight">
                {closing.headline}
              </h2>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={35} duration={1.2} delay={0.25}>
              <p className="text-sm sm:text-base md:text-lg text-stodio-muted font-normal leading-relaxed">
                {closing.subheadline}
              </p>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={25} duration={1.2} delay={0.35}>
              <div className="pt-2 flex flex-wrap items-center justify-start gap-3 sm:gap-4">
                <Button href="#experiences" variant="red" size="lg" icon="arrow">
                  {closing.primaryCta.text}
                </Button>
                <Button href={closing.secondaryCta.href} variant="dark" size="lg" icon="upRight">
                  {closing.secondaryCta.text}
                </Button>
              </div>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={20} duration={1.2} delay={0.45}>
              <div className="pt-4 border-t border-stodio-border flex flex-wrap items-center justify-start gap-3 sm:gap-6 text-[10px] sm:text-xs font-mono text-stodio-subtle uppercase">
                <span>Direct Route Planning</span>
                <span>·</span>
                <span>Local Homestay Partnerships</span>
                <span>·</span>
                <span>Lived Experience</span>
              </div>
            </ScrollDrift>
          </div>
        </div>
      </section>
    </div>
  );
}

// Compass Item Component
function CompassItem({ number, title, description }: { number: string; title: string; description: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-stodio-border/50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center gap-4 py-4 text-left group cursor-pointer"
      >
        <span className={`text-[11px] font-mono font-semibold transition-colors duration-300 ${
          isOpen ? 'text-stodio-red' : 'text-stodio-subtle'
        }`}>
          {number}
        </span>
        <span className={`flex-1 font-semibold transition-all duration-300 ${
          isOpen ? 'text-white text-base' : 'text-stodio-muted text-sm'
        }`}>
          {title}
        </span>
        <motion.div animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.3 }}>
          <div className="relative w-4 h-4">
            <div className="absolute top-1/2 left-0 w-4 h-px bg-stodio-red -translate-y-1/2" />
            <div className={`absolute left-1/2 top-0 w-px h-4 bg-stodio-red -translate-x-1/2 transition-transform duration-300 ${isOpen ? 'scale-y-0' : 'scale-y-100'}`} />
          </div>
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-4 pl-10">
              <p className="text-sm text-stodio-muted leading-relaxed">{description}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
