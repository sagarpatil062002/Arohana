'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Compass, CheckCircle2 } from 'lucide-react';
import { TagPill } from '@/components/ui/TagPill';
import { Button } from '@/components/ui/Button';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface TourinStep {
  headline: string;
  subtext?: string;
  image: string;
  caption: string;
}

const TOURIN_STEPS: TourinStep[] = [
  {
    headline: 'Experiential Travel',
    subtext: 'Beyond standard destination tourism.',
    image: '/images/tourin/tourin-hero.jpg',
    caption: 'HIGH-ALTITUDE HIMALAYAN FRONTIER',
  },
  {
    headline: 'And then there is Tourin.',
    subtext: 'Built from lived mountain experience, not brochures.',
    image: '/images/tourin/tourin-1.jpg',
    caption: 'LIVED EXPEDITION EXPERIENCES',
  },
  {
    headline: 'An experiential travel brand beginning with Ladakh',
    subtext: 'Direct community relationships and local ground knowledge.',
    image: '/images/tourin/tourin-2.jpg',
    caption: 'ZANSKAR · NUBRA · CHANGTHANG',
  },
  {
    headline: '15+ separate bookings/trips so far.',
    subtext: 'Verified private journeys and high-terrain expeditions.',
    image: '/images/tourin/tourin-3.jpg',
    caption: 'VERIFIED HIGH-ALTITUDE EXPEDITIONS',
  },
  {
    headline: 'Curated Himalayan routes, community homestays, and high-altitude logistics',
    subtext: 'Planned directly by people who know the mountain terrain intimately.',
    image: '/images/tourin/tourin-gallery-1.jpg',
    caption: 'COMMUNITY INTEGRATION & LOCAL LOGISTICS',
  },
];

export function TourinShowreelSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const prefersReduced = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const stepSize = 1 / TOURIN_STEPS.length;
    const target = Math.min(
      Math.max(Math.floor(latest / stepSize), 0),
      TOURIN_STEPS.length - 1
    );
    if (target !== activeStep) {
      setActiveStep(target);
    }
  });

  const current = TOURIN_STEPS[activeStep] || TOURIN_STEPS[0];
  const isFinal = activeStep >= TOURIN_STEPS.length - 1;

  return (
    <div
      ref={containerRef}
      className="relative w-full border-b border-stodio-dashed border-stodio-border bg-[#0A0A0A] text-white text-left overflow-hidden"
    >
      {/* DESKTOP PINNED FULL-VIEWPORT SHOWREEL EXPERIENCE (h-[380vh]) */}
      <div className="hidden md:block relative h-[380vh] w-full">
        <div className="sticky top-0 h-screen w-full flex flex-col justify-between p-8 lg:p-14 overflow-hidden">
          {/* Background Cinematic Visual with Zoom & Crossfade */}
          <div className="absolute inset-0 z-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.image}
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{
                  duration: prefersReduced ? 0.2 : 0.8,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative w-full h-full"
              >
                <Image
                  src={current.image}
                  alt={current.headline}
                  fill
                  className="object-cover object-center filter brightness-[0.82] contrast-[1.08]"
                  priority
                />
                {/* Cinematic Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/60" />
                <div className="absolute inset-0 bg-black/25" />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Top Header Row */}
          <div className="relative z-10 flex items-center justify-between w-full max-w-7xl mx-auto pb-4 border-b border-white/20">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-[#DE322D] font-bold">[ 09 ]</span>
              <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-xs font-mono uppercase tracking-wider text-white">
                Tourin · Showreel Experience
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-white/70">
              <span>STEP {activeStep + 1} OF {TOURIN_STEPS.length}</span>
              <div className="flex items-center gap-1 ml-2">
                {TOURIN_STEPS.map((_, i) => (
                  <span
                    key={i}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      activeStep === i ? 'w-6 bg-[#DE322D]' : 'w-1.5 bg-white/30'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Center Dynamic Showreel Statement */}
          <div className="relative z-10 w-full max-w-5xl mx-auto my-auto py-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/25 text-xs font-mono text-white/90">
                  <Compass className="w-3.5 h-3.5 text-[#DE322D]" />
                  <span>{current.caption}</span>
                </div>

                <h2
                  className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-white leading-[1.08] max-w-4xl"
                  style={{
                    textShadow: '0 4px 24px rgba(0, 0, 0, 0.85), 0 2px 4px rgba(0, 0, 0, 0.9)',
                  }}
                >
                  {current.headline}
                </h2>

                {current.subtext && (
                  <p
                    className="text-lg sm:text-xl lg:text-2xl text-white/90 font-normal leading-relaxed max-w-2xl"
                    style={{ textShadow: '0 2px 12px rgba(0,0,0,0.8)' }}
                  >
                    {current.subtext}
                  </p>
                )}

                {/* Final State Details & CTAs */}
                {isFinal && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="pt-6 space-y-6"
                  >
                    <div className="p-4 sm:p-5 rounded-2xl bg-black/70 backdrop-blur-md border border-white/20 max-w-xl space-y-1">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#DE322D]" />
                        <span className="text-xs font-mono uppercase font-bold text-white tracking-wider">
                          Tourin · Ladakh Expeditions · 15+ Verified Journeys
                        </span>
                      </div>
                      <p className="text-xs text-white/80 pl-6">
                        High-altitude itineraries, community homestays & local mountain logistics.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                      <Link
                        href="/tourin"
                        data-cursor="explore"
                        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#DE322D] hover:bg-[#C5221E] text-white font-medium text-sm transition-all shadow-glow active:scale-95"
                      >
                        <span>Explore Tourin Journeys</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>

                      <Link
                        href="/contact"
                        data-cursor="cta"
                        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-white font-medium text-sm border border-white/30 transition-all active:scale-95"
                      >
                        <span>Plan a Journey</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom Metas */}
          <div className="relative z-10 w-full max-w-7xl mx-auto pt-4 border-t border-white/20 flex items-center justify-between text-[11px] font-mono text-white/60 uppercase">
            <span>ALTURE-INSPIRED SHOWREEL SEQUENCE</span>
            <span>EXPERIENTIAL TRAVEL BRAND · LIVED MOUNTAIN REALITY</span>
          </div>
        </div>
      </div>

      {/* MOBILE TOUCH TOURIN VIEW (< md) */}
      <div className="md:hidden py-14 px-4 sm:px-6 space-y-8 relative">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-[#DE322D] font-semibold">[ 09 ]</span>
            <TagPill variant="red">Experiential Travel</TagPill>
          </div>
          <h2 className="text-3xl font-bold text-white">And then there is Tourin.</h2>
          <p className="text-xs text-white/80">
            An experiential travel brand beginning with Ladakh — built from lived experience rather than a generic destination catalogue.
          </p>
        </div>

        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/20">
          <Image
            src="/images/tourin/tourin-hero.jpg"
            alt="Tourin Ladakh"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <span className="text-xs font-mono font-bold text-white block">
              15+ Verified Journeys
            </span>
            <span className="text-[11px] text-white/80">
              Community homestays & mountain logistics
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <Button href="/tourin" variant="red" size="md" icon="arrow">
            Explore Tourin Journeys
          </Button>
          <Button href="/contact" variant="dark" size="md" icon="upRight">
            Plan a Journey
          </Button>
        </div>
      </div>
    </div>
  );
}
