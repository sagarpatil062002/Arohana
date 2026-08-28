'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ArrowLeft, ArrowRight, CheckCircle2, MapPin, Clock, Target } from 'lucide-react';
import { CaseStudy } from '@/types';
import { TagPill } from '@/components/ui/TagPill';
import { Button } from '@/components/ui/Button';
import { ScrollDrift } from '@/components/motion/ScrollDrift';

interface DetailedCaseStudyCarouselProps {
  studies: CaseStudy[];
}

export function DetailedCaseStudyCarousel({ studies }: DetailedCaseStudyCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  if (!studies || studies.length === 0) return null;

  const active = studies[currentIndex] || studies[0];
  const title = active.title || 'Case Study';
  const subtitle = active.subtitle || '';
  const imageSrc = active.heroImage || '/images/case-studies/raysons/neora-1.jpg';
  const sector = active.sector || active.snapshot?.sector || 'Case Study';
  const tags = (Array.isArray(active.tags) && active.tags.length > 0) ? active.tags : [];
  const situation = Array.isArray(active.situation) ? active.situation : [];
  const challenge = Array.isArray(active.realChallenge) ? active.realChallenge : [];
  const thinking = Array.isArray(active.thinking) ? active.thinking : [];
  const work = Array.isArray(active.work) ? active.work : [];
  const proof = active.proof?.verifiedText || '';
  const proofNote = active.proof?.metricsNote || '';
  const snapshot = active.snapshot || {};

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? studies.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev === studies.length - 1 ? 0 : prev + 1));
  };

  const handleSelect = (idx: number) => {
    if (idx === currentIndex) return;
    setDirection(idx > currentIndex ? 1 : -1);
    setCurrentIndex(idx);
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
    <section className="py-10 sm:py-14 md:py-18 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left relative">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <ScrollDrift direction="up" distance={30} duration={1} delay={0.05}>
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-stodio-border">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-stodio-red font-semibold">[ 02 ]</span>
              <span className="text-xs font-mono text-stodio-muted uppercase tracking-wider">Primary Case Studies</span>
            </div>
            <span className="text-[10px] font-mono text-stodio-subtle uppercase">
              0{studies.length} Featured Projects
            </span>
          </div>
        </ScrollDrift>

        <div className="mt-6 sm:mt-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch min-h-[520px] sm:min-h-[580px]">
            {/* LEFT: Large Project Image */}
            <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto min-h-[280px] sm:min-h-[360px] lg:min-h-[580px] overflow-hidden bg-stodio-card border border-stodio-border">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active.slug + '-image'}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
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
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                  {/* Top badge */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none z-10">
                    <span className="text-[11px] font-mono font-semibold px-3 py-1 rounded-full bg-black/60 text-white backdrop-blur-md border border-white/20 uppercase shadow-sm">
                      0{currentIndex + 1} / 0{studies.length}
                    </span>
                    <span className="text-[10px] font-mono text-white/90 uppercase bg-black/50 px-2.5 py-1 rounded-full backdrop-blur-md border border-white/15">
                      Case Study
                    </span>
                  </div>

                  {/* Bottom caption */}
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

            {/* RIGHT: Project Information */}
            <div className="lg:col-span-5 flex flex-col border border-stodio-border bg-stodio-card">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active.slug + '-info'}
                  initial={{ opacity: 0, x: direction * 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -12 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="flex-1 flex flex-col p-6 sm:p-8 lg:p-10 space-y-5 overflow-y-auto max-h-[520px] lg:max-h-none"
                >
                  {/* Meta */}
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-mono text-stodio-red font-bold px-2.5 py-1 rounded-full bg-stodio-surface border border-stodio-border">
                        0{currentIndex + 1}
                      </span>
                      <span className="text-[11px] font-mono text-stodio-muted uppercase px-3 py-1 rounded-full bg-stodio-surface border border-stodio-border font-medium">
                        {sector}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-stodio-white leading-tight break-words">
                      {title}
                    </h3>

                    <p className="text-sm sm:text-base text-stodio-muted leading-relaxed break-words">
                      {subtitle}
                    </p>
                  </div>

                  <div className="w-full h-px bg-stodio-border" />

                  {/* Situation / Background */}
                  {situation.length > 0 && (
                    <div className="space-y-2">
                      <span className="text-[10px] font-mono text-stodio-subtle uppercase tracking-wider font-semibold">
                        Background
                      </span>
                      <p className="text-xs sm:text-sm text-stodio-muted leading-relaxed">
                        {situation[0]}
                      </p>
                    </div>
                  )}

                  {/* Challenge */}
                  {challenge.length > 0 && (
                    <div className="space-y-2">
                      <span className="text-[10px] font-mono text-stodio-subtle uppercase tracking-wider font-semibold">
                        Challenge
                      </span>
                      <p className="text-xs sm:text-sm text-stodio-muted leading-relaxed">
                        {challenge[0]}
                      </p>
                    </div>
                  )}

                  {/* Approach */}
                  {thinking.length > 0 && (
                    <div className="space-y-2">
                      <span className="text-[10px] font-mono text-stodio-subtle uppercase tracking-wider font-semibold">
                        Approach
                      </span>
                      <p className="text-xs sm:text-sm text-stodio-muted leading-relaxed">
                        {thinking[0]}
                      </p>
                    </div>
                  )}

                  {/* Deliverables */}
                  {work.length > 0 && (
                    <div className="space-y-3">
                      <span className="text-[10px] font-mono text-stodio-subtle uppercase tracking-wider font-semibold">
                        Deliverables
                      </span>
                      <div className="space-y-3">
                        {work.slice(0, 3).map((stream, idx) => (
                          <div key={idx} className="space-y-1">
                            <div className="flex items-center gap-2 text-xs font-mono text-stodio-red font-semibold">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>{stream.title}</span>
                            </div>
                            <p className="text-xs text-stodio-muted leading-relaxed pl-5.5">
                              {stream.description}
                            </p>
                            {Array.isArray(stream.bullets) && stream.bullets.length > 0 && (
                              <ul className="pl-5.5 space-y-1">
                                {stream.bullets.slice(0, 3).map((bullet, bIdx) => (
                                  <li key={bIdx} className="text-[11px] text-stodio-subtle leading-relaxed list-disc">
                                    {bullet}
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Results */}
                  {proof && (
                    <div className="space-y-2">
                      <span className="text-[10px] font-mono text-stodio-subtle uppercase tracking-wider font-semibold">
                        Results
                      </span>
                      <p className="text-xs sm:text-sm text-stodio-muted leading-relaxed">
                        {proof}
                      </p>
                      {proofNote && (
                        <p className="text-[11px] text-stodio-subtle leading-relaxed italic">
                          {proofNote}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Project Details */}
                  {(snapshot.location || snapshot.engagementType || snapshot.duration || (snapshot.coreCapabilities && snapshot.coreCapabilities.length > 0)) && (
                    <div className="space-y-2 pt-3 border-t border-stodio-border">
                      <span className="text-[10px] font-mono text-stodio-subtle uppercase tracking-wider font-semibold">
                        Project Details
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {snapshot.location && (
                          <div className="flex items-center gap-2 text-xs text-stodio-muted">
                            <MapPin className="w-3 h-3 text-stodio-red shrink-0" />
                            <span>{snapshot.location}</span>
                          </div>
                        )}
                        {snapshot.engagementType && (
                          <div className="flex items-center gap-2 text-xs text-stodio-muted">
                            <Target className="w-3 h-3 text-stodio-red shrink-0" />
                            <span>{snapshot.engagementType}</span>
                          </div>
                        )}
                        {snapshot.duration && (
                          <div className="flex items-center gap-2 text-xs text-stodio-muted">
                            <Clock className="w-3 h-3 text-stodio-red shrink-0" />
                            <span>{snapshot.duration}</span>
                          </div>
                        )}
                      </div>
                      {snapshot.coreCapabilities && snapshot.coreCapabilities.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {snapshot.coreCapabilities.slice(0, 4).map((cap, idx) => (
                            <span key={idx} className="text-[10px] font-mono px-2 py-0.5 rounded bg-stodio-surface text-stodio-muted border border-stodio-border">
                              {cap}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Tags */}
                  {tags.length > 0 && (
                    <div className="space-y-2">
                      <span className="text-[10px] font-mono text-stodio-subtle uppercase tracking-wider block">
                        Core Focus Areas
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {tags.slice(0, 4).map((tag, idx) => (
                          <span
                            key={idx}
                            className="text-[10px] sm:text-[11px] font-mono text-stodio-muted uppercase px-2.5 py-1 rounded-full border border-stodio-border bg-stodio-surface"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* View Case Study Link */}
                  <div className="pt-2">
                    <Link
                      href={`/work/${active.slug}`}
                      className="inline-flex items-center justify-between w-full sm:w-auto gap-4 px-5 py-3 rounded-full bg-stodio-red text-white hover:bg-stodio-redHover transition-all duration-300 ease-editorial group shadow-sm text-xs sm:text-sm font-semibold tracking-tight active:scale-95"
                    >
                      <span>VIEW COMPLETE CASE STUDY</span>
                      <ArrowUpRight className="w-4 h-4 transform transition-transform duration-300 ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* CAROUSEL CONTROLS BAR */}
              <div className="p-4 sm:p-6 border-t border-stodio-border flex flex-col sm:flex-row items-center justify-between gap-4">
                {/* Numeric Pill Selectors */}
                <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                  {studies.map((s, idx) => {
                    const isSelected = currentIndex === idx;
                    const studyName = s.title || `Case 0${idx + 1}`;
                    return (
                      <button
                        key={s.slug || idx}
                        onClick={() => handleSelect(idx)}
                        title={studyName}
                        className={`px-3 py-1.5 rounded-full text-xs font-mono font-semibold transition-all duration-300 ease-editorial cursor-pointer border ${
                          isSelected
                            ? 'bg-stodio-red text-white border-stodio-red shadow-sm scale-105'
                            : 'bg-stodio-card text-stodio-muted border-stodio-border hover:border-stodio-muted hover:text-stodio-white'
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
                    className="p-2.5 rounded-full bg-stodio-surface border border-stodio-border text-stodio-white hover:border-stodio-red hover:text-stodio-red active:scale-90 transition-all duration-200 shadow-sm cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>

                  <span className="text-xs font-mono font-semibold text-stodio-muted px-2">
                    0{currentIndex + 1} / 0{studies.length}
                  </span>

                  <button
                    onClick={handleNext}
                    aria-label="Next case study"
                    className="p-2.5 rounded-full bg-stodio-surface border border-stodio-border text-stodio-white hover:border-stodio-red hover:text-stodio-red active:scale-90 transition-all duration-200 shadow-sm cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
