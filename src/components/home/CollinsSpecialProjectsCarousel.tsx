'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { EASE_PREMIUM } from '@/lib/motion';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

export interface SpecialProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  location: string;
  image: string;
  description: string;
  link: string;
}

export const SPECIAL_PROJECT_ITEMS: SpecialProjectItem[] = [
  {
    id: 'she-ladakh',
    number: '01',
    title: 'SHE Ladakh',
    category: 'Community Health Initiative',
    location: '14 CORPS · REMOTE BORDER VALLEYS',
    image: '/images/case-studies/she-hero.jpg',
    description: 'Women’s health initiatives and high-altitude border hygiene distribution across Ladakh remote valleys.',
    link: '/work/she',
  },
  {
    id: 'field-training',
    number: '02',
    title: 'Field Operations & Training',
    category: 'Operation Sampark / Homestays',
    location: 'ZANSKAR · NUBRA · CHANGTHANG',
    image: '/images/tourin/tourin-2.jpg',
    description: 'Hospitality standardisation and logistics training for remote Himalayan communities in extreme conditions.',
    link: '/tourin',
  },
  {
    id: 'western-command',
    number: '03',
    title: 'Western Command Film',
    category: 'Investiture Documentary',
    location: 'HQ WESTERN COMMAND · CHANDIMANDIR',
    image: '/images/army/western-command-1.jpg',
    description: 'Ceremonial protocol shoot and documentary post-production capturing operational excellence.',
    link: '/indian-army-projects',
  },
  {
    id: '14-corps',
    number: '04',
    title: '14 Corps High Altitude',
    category: 'Operational Storytelling',
    location: 'FIRE & FURY CORPS · LEH',
    image: '/images/army/14corps-1.jpg',
    description: 'High-altitude communication, institutional publications and archival documentation.',
    link: '/indian-army-projects',
  },
  {
    id: 'vibrant-villages',
    number: '05',
    title: 'Vibrant Villages Initiative',
    category: 'Border Community Protocol',
    location: 'EASTERN LADAKH · LAC BORDER',
    image: '/images/army/vibrant-villages-1.jpg',
    description: 'Strategic communication and visual narrative for remote border settlements and garrison integration.',
    link: '/indian-army-projects',
  },
  {
    id: 'ceremonial-master',
    number: '06',
    title: 'Western Command Sound & Master',
    category: 'Ceremonial Master Film',
    location: 'THEATRE COMMAND · PROTOCOL',
    image: '/images/army/western-command-2.jpg',
    description: 'Multi-camera audio-visual choreography and high-definition ceremonial documentation.',
    link: '/indian-army-projects',
  },
];

interface CollinsCarouselProps {
  items?: SpecialProjectItem[];
  autoPlay?: boolean;
  interval?: number;
  className?: string;
}

export function CollinsSpecialProjectsCarousel({
  items = SPECIAL_PROJECT_ITEMS,
  autoPlay = true,
  interval = 2200,
  className = '',
}: CollinsCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = usePrefersReducedMotion();
  const count = items.length;

  const next = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % count);
  }, [count]);

  const prev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  // Autoplay loop — pauses on hover, respects reduced motion
  useEffect(() => {
    if (!autoPlay || prefersReduced || isHovered) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      next();
    }, interval);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [autoPlay, interval, isHovered, prefersReduced, next]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [next, prev]);

  const activeProject = items[activeIndex];

  return (
    <div
      className={`collins-carousel-wrapper flex flex-col w-full select-none ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 3D Perspective Stage: Centered Container */}
      <div
        ref={containerRef}
        className="relative w-full h-[370px] sm:h-[410px] md:h-[450px] flex items-center justify-center overflow-visible mx-auto my-2"
        style={{
          perspective: '1200px',
          transformStyle: 'preserve-3d',
        }}
      >
        <div
          className="relative w-full h-full flex items-center justify-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {items.map((item, index) => {
            // Calculate circular offset
            let diff = index - activeIndex;
            if (diff > count / 2) diff -= count;
            if (diff < -count / 2) diff += count;

            const isCenter = diff === 0;
            const isVisible = Math.abs(diff) <= 2;

            if (!isVisible && !prefersReduced) return null;

            // Collins Carousel signature 3D kinematics:
            // Symmetrical offsets calibrated so side cards never protrude into adjacent text columns
            let rotateY = 0;
            let xPercent = 0;
            let z = 0;
            let scale = 1;
            let opacity = 1;

            if (diff < 0) {
              // Left side cards: Contained within column bounds
              rotateY = diff === -1 ? 22 : 35;
              xPercent = diff === -1 ? -46 : -72;
              z = diff === -1 ? -70 : -150;
              scale = diff === -1 ? 0.88 : 0.72;
              opacity = diff === -1 ? 0.75 : 0;
            } else if (diff > 0) {
              // Right side cards
              rotateY = diff === 1 ? -22 : -35;
              xPercent = diff === 1 ? 46 : 72;
              z = diff === 1 ? -70 : -150;
              scale = diff === 1 ? 0.88 : 0.72;
              opacity = diff === 1 ? 0.75 : 0;
            }

            const zIndex = 100 - Math.abs(diff) * 10;

            return (
              <motion.div
                key={item.id}
                onClick={() => setActiveIndex(index)}
                animate={
                  prefersReduced
                    ? { opacity: isCenter ? 1 : 0.3, scale: isCenter ? 1 : 0.9 }
                    : {
                        x: `${xPercent}%`,
                        z,
                        rotateY,
                        scale,
                        opacity,
                      }
                }
                transition={{
                  duration: 0.65,
                  ease: EASE_PREMIUM,
                }}
                style={{
                  zIndex,
                  transformStyle: 'preserve-3d',
                }}
                /* 
                  Dead-center alignment with strictly contained card dimensions 
                  to ensure ample clearance from all surrounding text
                */
                className="absolute inset-0 m-auto w-[210px] sm:w-[240px] md:w-[260px] h-[280px] sm:h-[320px] md:h-[355px] cursor-pointer will-change-transform"
              >
                {/* 3D Card Shell */}
                <div
                  className={`group relative w-full h-full rounded-2xl md:rounded-3xl overflow-hidden border transition-all duration-500 shadow-2xl bg-stodio-card flex items-center justify-center ${
                    isCenter
                      ? 'border-[#DE322D]/70 ring-2 ring-[#DE322D]/20 shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_30px_rgba(222,50,45,0.25)]'
                      : 'border-white/10 hover:border-white/30 opacity-85'
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 240px, 300px"
                    className="object-cover object-center transition-transform duration-700 ease-editorial group-hover:scale-105"
                    priority={isCenter}
                  />

                  {/* Gradient Lighting */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10" />

                  {/* Top Badge: Number & Status */}
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between pointer-events-none">
                    <span className="font-mono text-[10px] sm:text-xs font-bold px-2.5 py-0.5 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-white">
                      [ {item.number} ]
                    </span>
                    {isCenter && (
                      <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#DE322D] text-white font-mono text-[9px] sm:text-[10px] tracking-wider uppercase shadow-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                        ACTIVE
                      </span>
                    )}
                  </div>

                  {/* Bottom Information Overlay */}
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex flex-col justify-end text-left pointer-events-none">
                    <span className="text-[10px] font-mono font-medium tracking-wider uppercase text-[#DE322D] mb-1 truncate">
                      {item.category}
                    </span>
                    <h4 className="text-sm sm:text-base md:text-lg font-bold text-white tracking-tight leading-snug line-clamp-2">
                      {item.title}
                    </h4>
                    <span className="text-[9px] sm:text-[10px] font-mono text-white/60 tracking-wider uppercase mt-1 truncate">
                      {item.location}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Minimal Dot Indicators & Arrow Controls — clean, no auto label */}
      <div className="w-full mt-5 pt-4 border-t border-white/10 flex items-center justify-between relative z-20">
        {/* Active Item compact label */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.id}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 6 }}
            transition={{ duration: 0.3, ease: EASE_PREMIUM }}
            className="flex items-center gap-2"
          >
            <span className="text-xs font-mono text-[#DE322D] font-bold">{activeProject.number}</span>
            <span className="text-xs font-bold text-white/80 uppercase tracking-wide line-clamp-1">{activeProject.title}</span>
          </motion.div>
        </AnimatePresence>

        {/* Controls */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="flex items-center gap-1 mr-1">
            {items.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActiveIndex(i)}
                aria-label={`Slide ${i + 1}`}
                className={`transition-all duration-300 rounded-full h-1 ${
                  i === activeIndex ? 'w-5 bg-[#DE322D]' : 'w-1 bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous"
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-white transition-all duration-200"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next"
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-white transition-all duration-200"
          >
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
