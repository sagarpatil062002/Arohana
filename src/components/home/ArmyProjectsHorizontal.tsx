'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { TagPill } from '@/components/ui/TagPill';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface ArmyProject {
  id: string;
  number: string;
  title: string;
  category: string;
  location: string;
  image: string;
  description: string;
  link: string;
}

const ARMY_PROJECTS: ArmyProject[] = [
  {
    id: 'she-ladakh',
    number: '01',
    title: 'SHE Ladakh',
    category: 'Community Health Initiative',
    location: '14 CORPS · REMOTE BORDER VALLEYS',
    image: '/images/case-studies/she-hero.jpg',
    description:
      "From remote-community women's health initiatives in Ladakh to on-ground hygiene distribution across high-altitude border villages.",
    link: '/work/she',
  },
  {
    id: 'field-training',
    number: '02',
    title: 'Field Operations & Training',
    category: 'Operation Sampark / Homestays',
    location: 'ZANSKAR · NUBRA · CHANGTHANG',
    image: '/images/tourin/tourin-2.jpg',
    description:
      'Boots-on-the-ground hospitality standardisation and logistics training for remote Himalayan communities in extreme altitudes.',
    link: '/tourin',
  },
  {
    id: 'army-film',
    number: '03',
    title: 'Western Command Film',
    category: 'Documentary & Institutional Film',
    location: 'WESTERN COMMAND · FIRE & FURY',
    image: '/images/home/strip-army.jpg',
    description:
      'Official institutional films, documentary scripting, and extreme-terrain production capturing operational excellence under severe conditions.',
    link: '/indian-army-projects',
  },
];

export function ArmyProjectsHorizontal() {
  const targetRef = useRef<HTMLDivElement>(null);
  const prefersReduced = usePrefersReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  // Track scroll across this section
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start start', 'end end'],
  });

  // Transform vertical scroll into horizontal translation for the 3 slides
  // Translate from 0% to -66.6% so project 01, then 02, then 03 pan into view
  const x = useTransform(scrollYProgress, [0.05, 0.95], ['0%', '-66.6%']);

  // Derive which project is active based on scroll progress
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.min(
      ARMY_PROJECTS.length - 1,
      Math.floor(latest * ARMY_PROJECTS.length)
    );
    setActiveIndex(Math.max(0, idx));
  });

  const activeProject = ARMY_PROJECTS[activeIndex];

  return (
    <section
      ref={targetRef}
      className="relative w-full border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left"
    >
      {/* DESKTOP PINNED HORIZONTAL STORY TRACK (h-[300vh]) */}
      <div className="hidden md:block relative h-[300vh] w-full">
        <div className="sticky top-0 h-screen w-full flex flex-col justify-between py-12 lg:py-16 px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto overflow-hidden">
          {/* Header Bar */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-stodio-border">
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                {/* Flipping scroll counter — no box, just raw number */}
                <div className="relative h-8 overflow-hidden flex items-center">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={activeProject.number}
                      initial={{ y: 24, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -24, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                      className="text-2xl font-mono font-bold text-stodio-red leading-none"
                    >
                      {activeProject.number}
                    </motion.span>
                  </AnimatePresence>
                  <span className="text-2xl font-mono font-bold text-stodio-red/30 leading-none ml-1">
                    /{String(ARMY_PROJECTS.length).padStart(2, '0')}
                  </span>
                </div>

                <span className="text-xs font-[600] tracking-[0.12em] uppercase text-stodio-red bg-stodio-red/10 border border-stodio-red/30 px-3 py-0.5 rounded-full">
                  Special Project Experience
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-stodio-white">
                Work that doesn&apos;t fit a standard agency box.
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/indian-army-projects"
                className="h-[40px] px-5 rounded-full text-xs font-semibold inline-flex items-center gap-2 bg-[#DE322D] hover:bg-[#C5221E] text-white transition-all shadow-glow"
              >
                <span>Explore Army Projects</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Horizontal Track moving through the 3 Projects */}
          <div className="relative w-full my-auto overflow-hidden py-4">
            <motion.div
              style={{ x: prefersReduced ? '0%' : x }}
              className="flex items-stretch gap-8 w-[300%] will-change-transform"
            >
              {ARMY_PROJECTS.map((project) => (
                <div
                  key={project.id}
                  className="w-[calc(100%/3)] px-2"
                >
                  <div className="grid grid-cols-12 gap-8 items-center rounded-3xl bg-stodio-surface border border-stodio-border p-6 lg:p-8 shadow-card">
                    {/* Left details */}
                    <div className="col-span-5 space-y-4 text-left">
                      <div className="flex items-center gap-3">
                        {/* Direct number — no bracket box */}
                        <span className="text-5xl lg:text-6xl font-mono font-bold text-stodio-red leading-none">
                          {project.number}
                        </span>
                        <span className="text-xs font-mono uppercase tracking-wider text-stodio-subtle">
                          {project.location}
                        </span>
                      </div>

                      <h3 className="text-2xl lg:text-3xl font-bold text-stodio-white">
                        {project.title}
                      </h3>

                      <span className="inline-block text-xs font-mono uppercase px-2.5 py-1 rounded-full bg-white border border-stodio-border text-stodio-muted">
                        {project.category}
                      </span>

                      <p className="text-xs sm:text-sm text-stodio-muted font-normal leading-relaxed">
                        {project.description}
                      </p>

                      <div className="pt-2">
                        <Link
                          href={project.link}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-stodio-red hover:underline"
                        >
                          <span>View Project Documentation</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>

                    {/* Right large cinematic image */}
                    <div className="col-span-7 relative">
                      <div
                        className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-stodio-border shadow-sm group"
                      >
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                          sizes="(max-width: 1024px) 50vw, 40vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs">
                          <span className="font-mono uppercase text-[10px] tracking-widest bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/20">
                            {project.title}
                          </span>
                          <span className="text-[10px] font-mono text-white/80">
                            VERIFIED DEFENCE SECTOR ENGAGEMENT
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Bottom Metas */}
          <div className="pt-3 border-t border-stodio-border flex items-center justify-between text-[11px] font-mono text-stodio-subtle uppercase">
            <span>SCROLL VERTICALLY TO TRAVERSE DEFENCE INITIATIVES</span>
            <span>WESTERN COMMAND · 14 CORPS · LADAKH · FIRE & FURY</span>
          </div>
        </div>
      </div>

      {/* MOBILE VERTICAL FALLBACK (< md) */}
      <div className="md:hidden py-12 px-4 sm:px-6 space-y-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-mono font-bold text-stodio-red">01</span>
            <span className="text-stodio-red/40 text-xl font-mono font-bold">/03</span>
            <TagPill variant="red">Special Project Experience</TagPill>
          </div>
          <h2 className="text-2xl font-bold text-stodio-white">
            Work that doesn&apos;t fit a standard agency box.
          </h2>
        </div>

        <div className="space-y-4">
          {ARMY_PROJECTS.map((project) => (
            <div
              key={project.id}
              className="rounded-2xl border border-stodio-border bg-stodio-surface overflow-hidden p-4 space-y-3"
            >
              <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between">
                {/* Direct number — no box */}
                <span className="text-3xl font-mono font-bold text-stodio-red">{project.number}</span>
                <span className="text-[10px] font-mono text-stodio-subtle uppercase">{project.location}</span>
              </div>
              <h3 className="text-lg font-bold text-stodio-white">{project.title}</h3>
              <p className="text-xs text-stodio-muted leading-relaxed">{project.description}</p>
              <Link
                href={project.link}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-stodio-red pt-1"
              >
                <span>View Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
