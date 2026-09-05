'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { ArrowUpRight, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { TagPill } from '@/components/ui/TagPill';
import { Button } from '@/components/ui/Button';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { useLenis } from '@/components/motion/SmoothScrollProvider';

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
  const isProgrammatic = useRef(false);
  const scrollTimeout = useRef<NodeJS.Timeout | null>(null);
  const prefersReduced = usePrefersReducedMotion();
  const { lenis } = useLenis();

  const total = studies?.length || 0;

  // Track vertical scroll across the pinned track
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (isProgrammatic.current || total === 0) return;
    const step = 1 / total;
    // Calculate target index with clamped boundary
    const targetIdx = Math.min(Math.max(Math.floor(latest / step), 0), total - 1);
    if (targetIdx !== currentIndex) {
      setDirection(targetIdx > currentIndex ? 1 : -1);
      setCurrentIndex(targetIdx);
    }
  });

  if (!studies || total === 0) return null;

  const active = studies[currentIndex] || studies[0];
  const title = active.title || active.clientName || 'Case Study';
  const subtitle = active.subtitle || active.heroBusinessStatement || '';
  const imageSrc = active.heroImage || active.heroMedia || '/images/case-studies/raysons/neora-1.jpg';
  const sector = active.sector || active.snapshot?.sector || 'Consultancy & Execution';
  const coreOutcome = active.proofOutcomes?.[0]?.description || active.proof?.verifiedText || '';

  const navigateToCase = (targetIdx: number) => {
    if (targetIdx === currentIndex) return;
    const newDir = targetIdx > currentIndex ? 1 : -1;
    setDirection(newDir);
    setCurrentIndex(targetIdx);

    if (containerRef.current && typeof window !== 'undefined') {
      isProgrammatic.current = true;
      const rect = containerRef.current.getBoundingClientRect();
      const scrollTop = window.scrollY || window.pageYOffset;
      const containerTop = scrollTop + rect.top;
      const scrollDistance = rect.height - window.innerHeight;

      if (scrollDistance > 0) {
        const targetScrollY = containerTop + ((targetIdx + 0.3) / total) * scrollDistance;
        if (lenis) {
          lenis.scrollTo(targetScrollY, {
            duration: 1.1,
            easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          });
        } else {
          window.scrollTo({
            top: targetScrollY,
            behavior: 'smooth',
          });
        }
      }

      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
      scrollTimeout.current = setTimeout(() => {
        isProgrammatic.current = false;
      }, 700);
    }
  };

  const handleNext = () => {
    const nextIdx = currentIndex === total - 1 ? 0 : currentIndex + 1;
    setDirection(1);
    setCurrentIndex(nextIdx);
  };

  const handlePrev = () => {
    const prevIdx = currentIndex === 0 ? total - 1 : currentIndex - 1;
    setDirection(-1);
    setCurrentIndex(prevIdx);
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left"
    >
      {/* DESKTOP PINNED FULL-VIEWPORT ALTURE-STYLE EXPERIENCE */}
      <div className="hidden md:block relative h-[380vh] w-full">
        <div className="sticky top-0 h-screen w-full flex flex-col justify-between py-12 lg:py-16 px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto overflow-hidden">
          {/* Top Section Header with Direct Numerical Navigation */}
          <div className="flex items-center justify-between pb-4 border-b border-stodio-border">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-stodio-red font-semibold whitespace-nowrap">
                [ 07 ]
              </span>
              <TagPill>Selected Work</TagPill>
              <span className="hidden sm:inline-block text-xs font-mono text-stodio-subtle uppercase">
                A few businesses we’ve helped shape, communicate or build
              </span>
            </div>

            {/* Alture-Style Direct Jump Buttons: 01 02 03 04 05 06 */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 bg-stodio-surface p-1 rounded-full border border-stodio-border">
                {studies.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => navigateToCase(idx)}
                    className={`px-2.5 py-1 text-xs font-mono rounded-full transition-all duration-300 ${
                      currentIndex === idx
                        ? 'bg-[#0A0A0A] text-white font-bold shadow-sm'
                        : 'text-stodio-muted hover:text-[#0A0A0A]'
                    }`}
                  >
                    {(idx + 1).toString().padStart(2, '0')}
                  </button>
                ))}
              </div>
              <Button href="/work" variant="dark" size="sm" icon="upRight">
                Directory
              </Button>
            </div>
          </div>

          {/* Core Alture Composition (LEFT: Metadata, CENTER: Large Image, RIGHT: Story + CTA) */}
          <div className="grid grid-cols-12 gap-6 lg:gap-10 items-center my-auto py-2">
            {/* LEFT COLUMN: Metadata & Indicator */}
            <div className="col-span-3 space-y-6">
              <div className="space-y-1">
                <span className="text-3xl lg:text-4xl font-mono font-bold text-stodio-red tracking-tight">
                  {(currentIndex + 1).toString().padStart(2, '0')}
                </span>
                <span className="text-xs font-mono text-stodio-subtle block">
                  / {total.toString().padStart(2, '0')}
                </span>
              </div>

              <div className="space-y-2 pt-2 border-t border-stodio-border/60">
                <span className="text-[11px] font-mono uppercase text-stodio-subtle block">
                  SECTOR FOCUS
                </span>
                <p className="text-sm font-semibold text-stodio-white">{sector}</p>
              </div>

              {active.snapshot?.location && (
                <div className="space-y-1">
                  <span className="text-[11px] font-mono uppercase text-stodio-subtle block">
                    LOCATION
                  </span>
                  <p className="text-xs text-stodio-muted font-medium">
                    {active.snapshot.location}
                  </p>
                </div>
              )}

              {/* Verified Outcome Badge */}
              {coreOutcome && (
                <div className="p-3 rounded-xl bg-stodio-surface border border-stodio-border/80">
                  <span className="text-[10px] font-mono text-stodio-red font-bold uppercase block mb-1">
                    VERIFIED IMPACT
                  </span>
                  <p className="text-xs text-stodio-muted line-clamp-3 leading-relaxed">
                    {coreOutcome}
                  </p>
                </div>
              )}
            </div>

            {/* CENTER COLUMN: Large Cinematic Showcase Image with Masked Transition */}
            <div className="col-span-6 relative">
              <div
                data-cursor="open"
                className="relative aspect-[16/11] lg:aspect-[4/3] rounded-3xl overflow-hidden border border-stodio-border shadow-card bg-stodio-surface group"
              >
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={active.slug}
                    custom={direction}
                    initial={{
                      opacity: 0,
                      scale: 1.05,
                      clipPath: direction > 0 ? 'inset(0% 0% 100% 0%)' : 'inset(100% 0% 0% 0%)',
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      clipPath: 'inset(0% 0% 0% 0%)',
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.98,
                      clipPath: direction > 0 ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)',
                    }}
                    transition={{
                      duration: prefersReduced ? 0.2 : 0.65,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={imageSrc}
                      alt={title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-103"
                      sizes="(max-width: 1024px) 50vw, 45vw"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                    {/* Floating Center Cursor Prompt */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="px-4 py-2 rounded-full bg-white/90 text-black text-xs font-mono font-bold shadow-lg backdrop-blur-sm">
                        VIEW CASE STUDY
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* RIGHT COLUMN: Project Name, Narrative & CTA */}
            <div className="col-span-3 space-y-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.slug}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-4"
                >
                  <h3 className="text-2xl lg:text-3xl font-bold tracking-tight text-stodio-white leading-tight">
                    {title}
                  </h3>

                  <p className="text-xs lg:text-sm text-stodio-muted font-normal leading-relaxed line-clamp-4">
                    {subtitle}
                  </p>

                  <div className="pt-2">
                    <Link
                      href={`/work/${active.slug}`}
                      className="group inline-flex items-center gap-2 text-xs font-bold text-stodio-red hover:text-[#0A0A0A] transition-colors"
                    >
                      <span>Read Complete Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Prev / Next Manual Step Controls */}
              <div className="pt-4 border-t border-stodio-border flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => navigateToCase(currentIndex === 0 ? total - 1 : currentIndex - 1)}
                  className="w-8 h-8 rounded-full border border-stodio-border flex items-center justify-center text-stodio-muted hover:text-black hover:border-black transition-all"
                  aria-label="Previous Case"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigateToCase(currentIndex === total - 1 ? 0 : currentIndex + 1)}
                  className="w-8 h-8 rounded-full border border-stodio-border flex items-center justify-center text-stodio-muted hover:text-black hover:border-black transition-all"
                  aria-label="Next Case"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <span className="text-[11px] font-mono text-stodio-subtle ml-2">
                  Use scroll or keys to traverse
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Bar Indicator */}
          <div className="pt-3 border-t border-stodio-border flex items-center justify-between text-[11px] font-mono text-stodio-subtle uppercase">
            <span>SHOWCASE 01–06 · SCROLL-DRIVEN PORTFOLIO</span>
            <div className="flex items-center gap-1.5">
              {studies.map((_, i) => (
                <span
                  key={i}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    currentIndex === i ? 'w-8 bg-stodio-red' : 'w-2 bg-stodio-border'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE TOUCH-FRIENDLY CASE STUDY PRESENTATION (< md) */}
      <div className="md:hidden py-10 sm:py-14 px-4 sm:px-6 space-y-6 pb-12">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-stodio-red font-semibold">[ 07 ]</span>
              <TagPill>Selected Work</TagPill>
            </div>
            <h2 className="text-2xl font-bold text-stodio-white">Featured Case Studies</h2>
          </div>
          <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-full bg-stodio-surface border border-stodio-border text-stodio-muted">
            {(currentIndex + 1).toString().padStart(2, '0')} / {total.toString().padStart(2, '0')}
          </span>
        </div>

        {/* Swipeable / Navigable Single Case Card on Mobile */}
        <div className="relative overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={active.slug}
              custom={direction}
              initial={{ opacity: 0, x: direction > 0 ? 40 : -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -40 : 40 }}
              transition={{ duration: prefersReduced ? 0.15 : 0.35, ease: [0.16, 1, 0.3, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(_, info) => {
                if (info.offset.x < -35 || info.velocity.x < -250) {
                  handleNext();
                } else if (info.offset.x > 35 || info.velocity.x > 250) {
                  handlePrev();
                }
              }}
              className="touch-pan-y rounded-3xl border border-stodio-border bg-stodio-surface overflow-hidden shadow-card"
            >
              <div className="relative aspect-[16/10] sm:aspect-[16/11] w-full bg-stodio-card">
                <Image
                  src={imageSrc}
                  alt={title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                <div className="absolute top-3.5 left-3.5 right-3.5 flex flex-wrap items-center gap-1.5 pointer-events-none">
                  <span className="px-3 py-1 rounded-full bg-black/80 backdrop-blur-md text-white text-[10px] font-mono uppercase tracking-wider font-semibold shadow-sm border border-white/15 truncate max-w-full">
                    {sector}
                  </span>
                </div>
              </div>

              <div className="p-5 sm:p-6 space-y-4 text-left">
                <div className="space-y-1">
                  <span className="text-[11px] font-mono text-stodio-red font-bold uppercase tracking-wider block">
                    Case {(currentIndex + 1).toString().padStart(2, '0')}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-stodio-white tracking-tight leading-snug">
                    {title}
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-stodio-muted leading-relaxed line-clamp-3">
                  {subtitle}
                </p>

                {coreOutcome && (
                  <div className="p-3.5 rounded-2xl bg-white border border-stodio-border text-xs text-stodio-muted border-l-4 border-l-stodio-red shadow-2xs">
                    <span className="font-bold text-stodio-red block text-[10px] uppercase font-mono tracking-wider mb-1">
                      Verified Outcome:
                    </span>
                    <p className="leading-relaxed">{coreOutcome}</p>
                  </div>
                )}

                <div className="pt-2 flex items-center justify-between gap-3">
                  <Link
                    href={`/work/${active.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-stodio-red hover:text-black transition-colors"
                  >
                    <span>Full Case Study</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous case study"
                      className="w-10 h-10 rounded-full border border-stodio-border bg-white text-black flex items-center justify-center hover:border-black active:scale-95 transition-all shadow-2xs cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next case study"
                      className="w-10 h-10 rounded-full border border-stodio-border bg-white text-black flex items-center justify-center hover:border-black active:scale-95 transition-all shadow-2xs cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Direct quick jumps for mobile with generous clearance */}
        <div className="pt-4 pb-2 flex flex-col items-center gap-3">
          <div className="flex items-center justify-center gap-2">
            {studies.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setDirection(idx > currentIndex ? 1 : -1);
                  setCurrentIndex(idx);
                }}
                aria-label={`Jump to case study ${idx + 1}`}
                className={`w-8 h-8 rounded-full text-xs font-mono font-semibold transition-all duration-300 flex items-center justify-center cursor-pointer ${
                  currentIndex === idx
                    ? 'bg-stodio-red text-white font-bold shadow-sm scale-105 ring-2 ring-stodio-red/30'
                    : 'bg-stodio-surface text-stodio-muted border border-stodio-border hover:text-black hover:border-black'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
          <span className="text-[10px] font-mono text-stodio-subtle uppercase tracking-wider">
            Swipe horizontally or tap numbers to navigate
          </span>
        </div>
      </div>
    </div>
  );
}
