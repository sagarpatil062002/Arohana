'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { TagPill } from '@/components/ui/TagPill';
import { Button } from '@/components/ui/Button';
import { ZeroGHoverCard } from '@/components/motion/ZeroGHoverCard';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface PositioningPhilosophyProps {
  founderImage?: string;
  founderBadge?: string;
  founderCaption?: string;
}

export function PositioningPhilosophy({
  founderImage = '/images/home/madhura-editorial.jpg',
  founderBadge = 'Madhura Hawal · Founder',
  founderCaption = 'Madhura Hawal on-ground directing projects across Ladakh & Northern Sector.',
}: PositioningPhilosophyProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 85%', 'end 35%'],
  });

  // Sophisticated word/phrase highlight progress
  const opacity1 = useTransform(scrollYProgress, [0.1, 0.35], [0.3, 1]);
  const opacity2 = useTransform(scrollYProgress, [0.35, 0.65], [0.3, 1]);
  const opacity3 = useTransform(scrollYProgress, [0.65, 0.9], [0.3, 1]);

  return (
    <section
      ref={containerRef}
      className="py-16 sm:py-24 md:py-32 border-b border-stodio-dashed border-stodio-border bg-stodio-bg relative overflow-hidden text-left"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-14 lg:gap-16 items-center w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-left">
        {/* Left Column: Progressive Editorial Typography (7 Cols) */}
        <div className="lg:col-span-7 space-y-8 text-left">
          <div className="flex flex-wrap items-center justify-start gap-2 sm:gap-3">
            <span className="text-xs font-mono text-stodio-red font-semibold whitespace-nowrap shrink-0">
              [ 04 ]
            </span>
            <TagPill>Positioning & Philosophy</TagPill>
          </div>

          {/* Large Headline with Controlled Progressive Sentence Reveal */}
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stodio-white leading-[1.12]">
              <motion.span
                style={{ opacity: prefersReduced ? 1 : opacity1 }}
                className="inline-block transition-opacity duration-300 mr-2"
              >
                Some businesses need better marketing.
              </motion.span>
              <motion.span
                style={{ opacity: prefersReduced ? 1 : opacity2 }}
                className="inline-block text-stodio-red transition-opacity duration-300"
              >
                Others need a better way of thinking about the business itself.
              </motion.span>
            </h2>
          </div>

          {/* Secondary Progressive Narrative */}
          <motion.div
            style={{ opacity: prefersReduced ? 1 : opacity3 }}
            className="space-y-4 sm:space-y-5 text-sm sm:text-base md:text-lg text-stodio-muted font-normal leading-relaxed text-left max-w-2xl"
          >
            <p className="text-stodio-white/90 font-medium">
              Ārohana works with businesses where communication cannot be separated from the business itself. We combine commercial thinking, sector experience and creative execution to help brands become clearer, more credible and more relevant to the people they need to reach.
            </p>
            <p>
              Depending on the brief, that can mean building a digital brand, running an ongoing social ecosystem, creating a film, fixing a restaurant&apos;s menu and operating systems, or taking a project from an idea to on-ground execution.
            </p>
          </motion.div>

          <div className="pt-2 flex flex-wrap items-center justify-start gap-3 sm:gap-4">
            <Button href="/about" variant="dark" size="md" icon="arrow">
              Read Founder Story & Philosophy
            </Button>
            <Button href="/services" variant="white" size="md" icon="upRight">
              Explore Three Practice Areas
            </Button>
          </div>
        </div>

        {/* Right Column: Editorial Visual with Floating Depth (5 Cols) */}
        <div className="lg:col-span-5 w-full">
          <ZeroGHoverCard
            enableMagneticTilt={true}
            maxTilt={4}
            hoverScale={1.02}
            hoverY={-6}
            idleFloat={true}
            idleAmplitude={4}
            idleDuration={6.5}
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-stodio-border bg-stodio-surface group shadow-card">
              <Image
                src={founderImage}
                alt={founderCaption}
                fill
                className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-90" />
              <div className="absolute bottom-6 left-6 right-6 space-y-1.5 text-white">
                <TagPill variant="red">{founderBadge}</TagPill>
                <p className="text-xs text-white/90 font-normal pt-1 leading-relaxed">
                  {founderCaption}
                </p>
              </div>
            </div>
          </ZeroGHoverCard>
        </div>
      </div>
    </section>
  );
}
