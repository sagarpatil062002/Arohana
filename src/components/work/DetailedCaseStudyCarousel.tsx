'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { ArrowUpRight, ArrowLeft, ArrowRight } from 'lucide-react';
import { CaseStudy } from '@/types';
import { TagPill } from '@/components/ui/TagPill';
import { ScrollDrift } from '@/components/motion/ScrollDrift';

interface DetailedCaseStudyCarouselProps {
  studies: CaseStudy[];
}

export function DetailedCaseStudyCarousel({ studies }: DetailedCaseStudyCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const containerRef = useRef<HTMLDivElement>(null);
  const isProgrammaticScroll = useRef(false);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Automatically advance to the next case study as the user scrolls down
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
  const title = active.title || 'Case Study';
  const subtitle = active.subtitle || '';
  const imageSrc = active.heroImage || '/images/case-studies/raysons/neora-1.jpg';
  const sector = active.sector || active.snapshot?.sector || 'Case Study';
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
      {/* Ambient background glow */}
      <div className="absolute -top-32 right-1/4 w-96 h-96 bg-stodio-red/5 rounded-full blur-3xl pointer-events-none" />

      {/* STICKY STAGE PINNED DURING SCROLL */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center overflow-hidden py-4 sm:py-6 lg:py-8">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-4 sm:space-y-6 flex flex-col justify-between max-h-[95vh]">
          {/* Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-stodio-border">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono font-bold text-white bg-stodio-red px-2.5 py-0.5 rounded-full shadow-sm">
                02
              </span>
              <span className="text-xs font-mono text-stodio-white font-bold uppercase tracking-wider">Primary Case Studies</span>
              <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-mono text-stodio-red bg-stodio-red/10 border border-stodio-red/20 px-2.5 py-0.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-stodio-red animate-pulse" />
                Scroll to advance
              </span>
            </div>
            <span className="text-xs font-mono font-bold text-stodio-muted uppercase">
              0{studies.length} Documented Engagements
            </span>
          </div>

          {/* Main Stage Grid */}
          <div className="w-full rounded-3xl bg-stodio-surface border border-stodio-border overflow-hidden shadow-card relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[380px] sm:min-h-[440px] lg:min-h-[480px]">
              {/* LEFT: Large Project Image Stage */}
              <div className="lg:col-span-7 relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto w-full min-h-[220px] sm:min-h-[300px] lg:min-h-[480px] overflow-hidden bg-stodio-card border-b lg:border-b-0 lg:border-r border-stodio-border">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={active.slug + '-image'}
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
                      priority={currentIndex === 0}
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 60vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                    {/* Direct Unboxed Top Number Display */}
                    <div className="absolute top-4 left-5 right-5 flex items-center justify-between pointer-events-none z-10">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-2xl sm:text-3xl font-mono font-bold text-white tracking-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                          0{currentIndex + 1}
                        </span>
                        <span className="text-xs sm:text-sm font-mono font-bold text-white/60 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                          /0{studies.length}
                        </span>
                      </div>
                      <span className="text-[11px] font-mono font-semibold text-white/90 uppercase tracking-wider drop-shadow-md">
                        Scroll to explore
                      </span>
                    </div>

                    {/* Bottom-Left Card Badge with active glowing status dot (#f3350c) and title pill blurred against underlying artwork */}
                    <div className="absolute bottom-4 left-4 text-white z-10 space-y-2">
                      <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full backdrop-blur-md bg-black/60 border border-white/15 shadow-md">
                        <span className="w-2 h-2 rounded-full bg-[#f3350c] shadow-[0_0_8px_#f3350c] animate-pulse" />
                        <span className="text-xs font-mono font-medium text-white/95 uppercase tracking-wider">
                          {title}
                        </span>
                      </div>
                      <div className="text-xs font-mono text-stodio-red font-bold uppercase tracking-wider pl-1">
                        {sector}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* RIGHT: Project Information with Direct Flipping Numbers */}
              <div className="lg:col-span-5 flex flex-col justify-between border-t lg:border-t-0 p-5 sm:p-7 md:p-8 shadow-card space-y-4">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={active.slug + '-info'}
                    initial={{ opacity: 0, x: direction * 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: direction * -16 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="flex-1 flex flex-col justify-between space-y-4"
                  >
                    {/* Header Meta with Direct Flipping Number */}
                    <div className="space-y-3">
                      <div className="flex items-baseline justify-between border-b border-stodio-border pb-3">
                        <div className="flex items-baseline gap-1">
                          <div className="relative h-9 overflow-hidden flex items-baseline">
                            <AnimatePresence mode="wait">
                              <motion.span
                                key={currentIndex}
                                initial={{ y: 24, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                exit={{ y: -24, opacity: 0 }}
                                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                                className="text-3xl sm:text-4xl font-extrabold font-mono tracking-tight text-stodio-red leading-none"
                              >
                                0{currentIndex + 1}
                              </motion.span>
                            </AnimatePresence>
                          </div>
                          <span className="text-sm font-mono text-stodio-muted uppercase tracking-wider font-bold ml-1">
                            / 0{studies.length}
                          </span>
                        </div>
                        <span className="text-xs font-mono text-stodio-white font-bold uppercase px-3 py-1 rounded-full bg-white border border-stodio-border shadow-sm">
                          {sector}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-stodio-white leading-tight break-words">
                        {title}
                      </h3>

                      {subtitle && (
                        <p className="text-xs sm:text-sm text-stodio-muted leading-relaxed break-words font-normal">
                          {subtitle}
                        </p>
                      )}
                    </div>

                    {/* Focus Tags */}
                    {tags.length > 0 && (
                      <div className="space-y-1.5 pt-1 border-t border-stodio-border">
                        <span className="text-[11px] font-mono text-stodio-white font-bold uppercase tracking-wider block">
                          Core Focus Areas
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {tags.slice(0, 4).map((tag, idx) => (
                            <span
                              key={idx}
                              className="text-[11px] font-mono text-stodio-muted font-medium uppercase px-2.5 py-1 rounded-lg border border-stodio-border bg-white"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* View Case Study Link */}
                    <div className="pt-2 border-t border-stodio-border">
                      <Link
                        href={`/work/${active.slug}`}
                        className="inline-flex items-center justify-between w-full gap-4 px-5 py-3 rounded-full bg-stodio-red text-white hover:bg-stodio-redHover transition-all duration-300 shadow-sm text-xs sm:text-sm font-bold tracking-wider uppercase group active:scale-95"
                      >
                        <span>VIEW COMPLETE CASE STUDY</span>
                        <ArrowUpRight className="w-4 h-4 transform transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* SCROLL PROGRESS TRACK */}
                <div className="pt-2">
                  <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden relative">
                    <motion.div
                      className="h-full bg-stodio-red rounded-full"
                      style={{ scaleX: scrollYProgress, transformOrigin: 'left' }}
                    />
                  </div>
                </div>

                {/* CAROUSEL CONTROLS BAR WITH HIGH-VISIBILITY ARROWS & SELECTORS */}
                <div className="pt-3 border-t border-stodio-border flex flex-col sm:flex-row items-center justify-between gap-3">
                  {/* Numeric Selectors */}
                  <div className="flex items-center gap-1.5 flex-wrap justify-center sm:justify-start">
                    {studies.map((s, idx) => {
                      const isSelected = currentIndex === idx;
                      const studyName = s.title || `Case 0${idx + 1}`;
                      return (
                        <button
                          key={s.slug || idx}
                          onClick={() => handleSelect(idx)}
                          title={studyName}
                          className={`px-3 py-1 rounded-xl text-xs font-mono font-bold transition-all duration-300 cursor-pointer border ${
                            isSelected
                              ? 'bg-stodio-red text-white border-stodio-red shadow-md scale-105'
                              : 'bg-white text-stodio-muted border-stodio-border hover:border-stodio-white hover:text-stodio-white'
                          }`}
                        >
                          0{idx + 1}
                        </button>
                      );
                    })}
                  </div>

                  {/* High-Visibility Prev / Next Navigation Arrows */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handlePrev}
                      aria-label="Previous case study"
                      className="p-2 rounded-full bg-white border-2 border-stodio-border text-stodio-white hover:border-stodio-red hover:bg-stodio-red hover:text-white active:scale-90 transition-all duration-200 shadow-sm cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>

                    <span className="text-xs font-mono font-bold text-stodio-white px-2.5 py-0.5 rounded-lg bg-white border border-stodio-border">
                      0{currentIndex + 1} / 0{studies.length}
                    </span>

                    <button
                      onClick={handleNext}
                      aria-label="Next case study"
                      className="p-2 rounded-full bg-white border-2 border-stodio-border text-stodio-white hover:border-stodio-red hover:bg-stodio-red hover:text-white active:scale-90 transition-all duration-200 shadow-sm cursor-pointer"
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
