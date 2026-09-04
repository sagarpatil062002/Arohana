'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { ArrowUpRight, ArrowLeft, ArrowRight } from 'lucide-react';
import { TagPill } from '@/components/ui/TagPill';
import { Button } from '@/components/ui/Button';
import { ScrollDrift } from '@/components/motion/ScrollDrift';

export interface CaseStudyItem {
  slug: string;
  clientName?: string;
  title?: string;
  subtitle?: string;
  heroBusinessStatement?: string;
  heroImage?: string;
  heroMedia?: string;
  sector?: string;
  tags?: string[];
  snapshot?: {
    sector?: string;
    location?: string;
    engagementType?: string;
    duration?: string;
    coreCapabilities?: string[];
  };
  theThinking?: string[];
  theSituation?: string[];
  proofOutcomes?: Array<{
    metricOrChange: string;
    description: string;
  }>;
  proof?: {
    verifiedText?: string;
    metricsNote?: string;
  };
}

interface CaseStudyCarouselProps {
  studies: CaseStudyItem[];
}

export function CaseStudyCarousel({ studies }: CaseStudyCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const containerRef = useRef<HTMLDivElement>(null);
  const isProgrammaticScroll = useRef(false);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Automatically show the next case study as the user scrolls down through the section
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (isProgrammaticScroll.current || !studies || studies.length === 0) return;
    const step = 1 / studies.length;
    const targetIdx = Math.min(
      Math.max(Math.floor(latest / step), 0),
      studies.length - 1
    );
    if (targetIdx !== currentIndex) {
      setDirection(targetIdx > currentIndex ? 1 : -1);
      setCurrentIndex(targetIdx);
    }
  });

  if (!studies || studies.length === 0) return null;

  const active = studies[currentIndex] || studies[0];
  const title = active.title || active.clientName || 'Case Study';
  const subtitle = active.subtitle || active.heroBusinessStatement || '';
  const imageSrc = active.heroImage || active.heroMedia || '/images/case-studies/raysons/neora-1.jpg';
  const sector = active.sector || active.snapshot?.sector || 'Consultancy & Execution';
  const tags = (Array.isArray(active.tags) && active.tags.length > 0) ? active.tags : [];

  const scrollToStudy = (idx: number) => {
    const clampedIdx = Math.max(0, Math.min(idx, studies.length - 1));
    setDirection(clampedIdx > currentIndex ? 1 : -1);
    setCurrentIndex(clampedIdx);

    if (containerRef.current && typeof window !== 'undefined') {
      isProgrammaticScroll.current = true;
      const rect = containerRef.current.getBoundingClientRect();
      const scrollTop = window.scrollY || window.pageYOffset;
      const containerTop = scrollTop + rect.top;
      const scrollableDistance = rect.height - window.innerHeight;

      if (scrollableDistance > 0) {
        const targetY = containerTop + ((clampedIdx + 0.5) / studies.length) * scrollableDistance;
        window.scrollTo({
          top: targetY,
          behavior: 'smooth',
        });
      }

      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
      scrollTimeoutRef.current = setTimeout(() => {
        isProgrammaticScroll.current = false;
      }, 700);
    }
  };

  const handlePrev = () => {
    const nextIdx = currentIndex === 0 ? studies.length - 1 : currentIndex - 1;
    scrollToStudy(nextIdx);
  };

  const handleNext = () => {
    const nextIdx = currentIndex === studies.length - 1 ? 0 : currentIndex + 1;
    scrollToStudy(nextIdx);
  };

  const handleSelect = (idx: number) => {
    if (idx === currentIndex) return;
    scrollToStudy(idx);
  };

  // Keyboard arrow navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, studies.length]);

  return (
    <section
      ref={containerRef}
      style={{ height: `${Math.max(studies.length * 80, 240)}vh` }}
      className="relative bg-stodio-bg border-b border-stodio-dashed border-stodio-border text-left"
    >
      {/* Background Ambient Glow */}
      <div className="absolute -top-32 right-1/4 w-96 h-96 bg-stodio-red/5 rounded-full blur-3xl pointer-events-none" />

      {/* STICKY FULL-VIEWPORT STAGE */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center overflow-hidden py-4 sm:py-6 lg:py-8">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-4 sm:space-y-6 text-left flex flex-col justify-between max-h-[95vh]">
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-stodio-border">
            <div className="space-y-1.5 max-w-2xl text-left">
              <div className="flex items-center gap-2 sm:gap-3">
                <span className="text-xs font-mono text-stodio-red font-semibold whitespace-nowrap">
                  [ 04 ]
                </span>
                <TagPill>Selected Work</TagPill>
                <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-mono text-stodio-red bg-stodio-red/10 border border-stodio-red/20 px-2.5 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-stodio-red animate-pulse" />
                  Scroll to advance
                </span>
              </div>
              <h2 className="text-xl sm:text-3xl md:text-4xl font-bold tracking-tight text-stodio-white leading-tight break-words">
                A few businesses we’ve helped shape, communicate or build.
              </h2>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <Button href="/work" variant="dark" size="sm" icon="upRight">
                View All Case Studies
              </Button>
            </div>
          </div>

          {/* MAIN CASE STUDY CAROUSEL CONTAINER */}
          <div className="w-full rounded-3xl bg-stodio-surface border border-stodio-border overflow-hidden shadow-card relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[380px] sm:min-h-[440px] lg:min-h-[480px]">
              {/* LEFT COLUMN: Large High-Resolution Project Visual */}
              <div className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto min-h-[220px] sm:min-h-[300px] lg:min-h-[480px] overflow-hidden bg-stodio-card border-b lg:border-b-0 lg:border-r border-stodio-border group">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={active.slug}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 w-full h-full"
                  >
                    <Image
                      src={imageSrc}
                      alt={title}
                      fill
                      priority
                      className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

                    {/* Top Badge overlay on image */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none z-10">
                      <span className="text-[11px] font-mono font-semibold px-3 py-1 rounded-full bg-black/70 text-white backdrop-blur-md border border-white/20 uppercase shadow-sm">
                        0{currentIndex + 1} / 0{studies.length}
                      </span>
                      <span className="text-[10px] font-mono text-white/90 uppercase bg-black/60 px-2.5 py-1 rounded-full backdrop-blur-md border border-white/15">
                        Scroll to explore
                      </span>
                    </div>

                    {/* Bottom caption overlay */}
                    <div className="absolute bottom-4 left-4 right-4 text-white z-10 space-y-1">
                      <div className="text-xs font-mono text-stodio-red font-semibold uppercase tracking-wider">
                        {sector}
                      </div>
                      <div className="text-sm font-medium text-white/90 truncate">
                        {title}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* RIGHT COLUMN: Project Information & Direct Navigation */}
              <div className="lg:col-span-6 p-5 sm:p-7 md:p-8 lg:p-10 flex flex-col justify-between space-y-4">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={active.slug}
                    initial={{ opacity: 0, x: direction * 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: direction * -20 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-4 flex-1 flex flex-col justify-between"
                  >
                    {/* Top Meta Bar */}
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-mono text-stodio-red font-bold px-2.5 py-1 rounded-full bg-white border border-stodio-border shadow-sm">
                          0{currentIndex + 1}
                        </span>
                        <span className="text-[11px] font-mono text-stodio-muted uppercase px-3 py-1 rounded-full bg-white/80 border border-stodio-border font-medium">
                          {sector}
                        </span>
                        {tags.length > 0 && (
                          <span className="text-[11px] font-mono text-stodio-muted uppercase px-3 py-1 rounded-full bg-white/80 border border-stodio-border font-medium">
                            {tags[0]}
                          </span>
                        )}
                      </div>

                      <h3 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-stodio-white leading-tight break-words">
                        {title}
                      </h3>

                      <p className="text-xs sm:text-sm text-stodio-white/90 font-medium leading-relaxed break-words">
                        {subtitle}
                      </p>
                    </div>

                    {/* Direct Case Study Link */}
                    <div className="pt-2">
                      <Link
                        href={`/work/${active.slug}`}
                        className="inline-flex items-center justify-between w-full sm:w-auto gap-4 px-5 py-2.5 rounded-full bg-stodio-white text-white hover:bg-stodio-red transition-all duration-300 ease-editorial group shadow-sm text-xs sm:text-sm font-semibold tracking-tight active:scale-95"
                      >
                        <span>VIEW COMPLETE CASE STUDY</span>
                        <ArrowUpRight className="w-4 h-4 transform transition-transform duration-300 ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* SCROLL PROGRESS TRACK */}
                <div className="pt-3">
                  <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden relative">
                    <motion.div
                      className="h-full bg-stodio-red rounded-full"
                      style={{ scaleX: scrollYProgress, transformOrigin: 'left' }}
                    />
                  </div>
                </div>

                {/* CAROUSEL CONTROLS BAR */}
                <div className="pt-4 border-t border-stodio-border flex flex-col sm:flex-row items-center justify-between gap-3">
                  {/* Numeric Pill Selectors (01 - 06) */}
                  <div className="flex items-center gap-1 sm:gap-1.5 flex-wrap">
                    {studies.map((s, idx) => {
                      const isSelected = currentIndex === idx;
                      const studyName = s.title || s.clientName || `Case 0${idx + 1}`;
                      return (
                        <button
                          key={s.slug || idx}
                          onClick={() => handleSelect(idx)}
                          title={studyName}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold transition-all duration-300 ease-editorial cursor-pointer border ${
                            isSelected
                              ? 'bg-stodio-red text-white border-stodio-red shadow-sm scale-105'
                              : 'bg-white text-stodio-muted border-stodio-border hover:border-stodio-muted hover:text-stodio-white'
                          }`}
                        >
                          0{idx + 1}
                        </button>
                      );
                    })}
                  </div>

                  {/* Prev / Next Navigation Arrows */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handlePrev}
                      aria-label="Previous case study"
                      className="p-2 rounded-full bg-white border border-stodio-border text-stodio-white hover:border-stodio-red hover:text-stodio-red active:scale-90 transition-all duration-200 shadow-sm cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>

                    <span className="text-xs font-mono font-semibold text-stodio-muted px-2">
                      0{currentIndex + 1} / 0{studies.length}
                    </span>

                    <button
                      onClick={handleNext}
                      aria-label="Next case study"
                      className="p-2 rounded-full bg-white border border-stodio-border text-stodio-white hover:border-stodio-red hover:text-stodio-red active:scale-90 transition-all duration-200 shadow-sm cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
