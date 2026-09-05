'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { TagPill } from '@/components/ui/TagPill';
import { Button } from '@/components/ui/Button';
import { ScrollDrift } from '@/components/motion/ScrollDrift';
import { CASE_STUDIES } from '@/data/case-studies';
import { CaseStudy } from '@/types';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export interface SelectedWorkStudy {
  slug: string;
  title?: string;
  clientName?: string;
  subtitle?: string;
  heroBusinessStatement?: string;
  heroImage?: string;
  heroMedia?: string;
  sector?: string;
  snapshot?: {
    sector?: string;
    location?: string;
    engagementType?: string;
    duration?: string;
    coreCapabilities?: string[];
  };
  proof?: {
    verifiedText?: string;
    metricsNote?: string;
  };
  results?: Array<{
    metric?: string;
    context?: string;
  }>;
  [key: string]: any;
}

interface SelectedWorkProps {
  studies?: (CaseStudy | SelectedWorkStudy | any)[];
}

export function SelectedWork({ studies }: SelectedWorkProps) {
  const displayStudies = studies && studies.length > 0 ? studies : CASE_STUDIES;
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardInnerRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  // Cursor follower pill refs and state
  const pillRef = useRef<HTMLDivElement>(null);
  const mousePos = useRef({ x: -1000, y: -1000 });
  const pillPos = useRef({ x: -1000, y: -1000 });
  const isHovered = useRef(false);

  const showPill = () => {
    if (isHovered.current) return;
    isHovered.current = true;
    if (pillRef.current) {
      gsap.killTweensOf(pillRef.current);
      gsap.to(pillRef.current, {
        scale: 1,
        opacity: 1,
        duration: 0.25,
        ease: 'power2.out',
      });
    }
  };

  const hidePill = () => {
    if (!isHovered.current) return;
    isHovered.current = false;
    if (pillRef.current) {
      gsap.killTweensOf(pillRef.current);
      gsap.to(pillRef.current, {
        scale: 0.75,
        opacity: 0,
        duration: 0.2,
        ease: 'power2.in',
      });
    }
  };

  const isOverApplicableCard = (x: number, y: number) => {
    if (typeof window === 'undefined' || x < 0 || y < 0) return false;
    if (x > window.innerWidth || y > window.innerHeight) return false;

    for (const card of cardInnerRefs.current) {
      if (card) {
        const rect = card.getBoundingClientRect();
        if (
          x >= rect.left &&
          x <= rect.right &&
          y >= rect.top &&
          y <= rect.bottom
        ) {
          return true;
        }
      }
    }
    return false;
  };

  useEffect(() => {
    // High-Precision Cursor Follower Pill (Mouse Lerp Loop & Strict Section Bounds)
    let rafId: number;
    const pill = pillRef.current;

    const handleMouseMove = (e: MouseEvent) => {
      if (pillPos.current.x < -500) {
        pillPos.current.x = e.clientX;
        pillPos.current.y = e.clientY;
      }
      mousePos.current.x = e.clientX;
      mousePos.current.y = e.clientY;

      // Strictly verify if cursor is inside an applicable card
      if (isOverApplicableCard(e.clientX, e.clientY)) {
        showPill();
      } else {
        hidePill();
      }
    };

    const handleScroll = () => {
      // Re-verify on scroll: if user scrolls while hovering, immediately hide if card moved away
      if (isOverApplicableCard(mousePos.current.x, mousePos.current.y)) {
        showPill();
      } else {
        hidePill();
      }
    };

    const handleMouseLeaveDoc = () => {
      mousePos.current.x = -1000;
      mousePos.current.y = -1000;
      hidePill();
    };

    const loop = () => {
      pillPos.current.x += (mousePos.current.x - pillPos.current.x) * 0.18;
      pillPos.current.y += (mousePos.current.y - pillPos.current.y) * 0.18;
      if (pill) {
        gsap.set(pill, {
          x: pillPos.current.x,
          y: pillPos.current.y,
        });
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeaveDoc);
    window.addEventListener('blur', handleMouseLeaveDoc);
    rafId = requestAnimationFrame(loop);

    // Guard: Hide immediately if SelectedWork section leaves the viewport
    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined' && containerRef.current) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) {
              hidePill();
            }
          });
        },
        { threshold: 0 }
      );
      observer.observe(containerRef.current);
    }

    // A. 3D Perspective Scroll Tilt (Alture Reference Animation)
    const ctx = gsap.context(() => {
      cardRefs.current.forEach((item, index) => {
        const link = cardInnerRefs.current[index];
        if (!item || !link) return;

        // Continuous scroll-driven timeline scrubbed to user scroll
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: item,
            start: 'top 100%',
            end: 'bottom 0%',
            scrub: 0.8,
          },
        });

        // Phase 1 (0% -> 50% scroll): Enters tilted towards viewer
        tl.fromTo(
          link,
          {
            y: '35vh',
            rotateX: 65, // 3D backward tilt
            scale: 1.1,
            transformOrigin: '50% 100%',
          },
          {
            y: '0vh',
            rotateX: 0, // Flattens completely at viewport center
            scale: 1.0,
            ease: 'power1.out',
          }
        );

        // Phase 2 (50% -> 100% scroll): Tilts forward as it leaves the top
        tl.to(link, {
          y: '-15vh',
          rotateX: -15, // Natural forward tilt on exit
          scale: 0.9,
          ease: 'power1.in',
        });
      });
    }, containerRef);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mouseleave', handleMouseLeaveDoc);
      window.removeEventListener('blur', handleMouseLeaveDoc);
      if (observer) observer.disconnect();
      cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, [displayStudies]);

  return (
    <section
      ref={containerRef}
      onMouseLeave={hidePill}
      className="py-14 sm:py-20 md:py-28 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left relative overflow-hidden"
    >
      {/* High-Precision Cursor Follower Pill (Fixed in Viewport) */}
      <div
        ref={pillRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] transform -translate-x-1/2 -translate-y-1/2 hidden md:flex items-center gap-2 px-4 py-2.5 rounded-full opacity-0 scale-75"
        style={{
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          backgroundColor: 'rgba(0, 0, 0, 0.65)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          boxShadow: '0 8px 30px rgba(0, 0, 0, 0.35)',
          willChange: 'transform, opacity',
        }}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#f3350c] shadow-[0_0_8px_#f3350c] animate-pulse" />
        <span className="text-[11px] font-mono font-bold tracking-widest text-white uppercase whitespace-nowrap">
          VIEW WORK
        </span>
        <ArrowUpRight className="w-3.5 h-3.5 text-white/80" />
      </div>

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-12 sm:space-y-16 text-left">
        {/* Section Header */}
        <ScrollDrift direction="up" distance={30} duration={1}>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-stodio-border">
            <div className="space-y-2 max-w-3xl text-left">
              <div className="flex items-center gap-2 sm:gap-3">
                <span className="text-xs font-mono text-stodio-red font-semibold whitespace-nowrap">
                  [ 07 ]
                </span>
                <TagPill>Selected Work</TagPill>
              </div>
              <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-stodio-white leading-tight break-words">
                A few businesses we’ve helped shape, communicate or build
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <Button href="/work" variant="dark" size="md" icon="upRight">
                Full Directory
              </Button>
            </div>
          </div>
        </ScrollDrift>

        {/* 3D Perspective Card Stream Container */}
        <div
          className="space-y-16 sm:space-y-24 py-6"
          style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}
        >
          {displayStudies.map((study, idx) => {
            const title = study.title || 'Case Study';
            const subtitle = study.subtitle || '';
            const imageSrc = (study as any).heroImage || (study as any).heroMedia || '/images/case-studies/raysons/neora-1.jpg';
            const sector = (study as any).sector || (study as any).snapshot?.sector || 'Brand Strategy';
            const location = (study as any).snapshot?.location || '';
            const keyOutcome =
              (study as any).proof?.verifiedText ||
              (study as any).results?.[0]?.context ||
              (study as any).results?.[0]?.metric ||
              '';

            return (
              <div
                key={study.slug || idx}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="w-full flex justify-center"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <Link
                  ref={(el) => {
                    cardInnerRefs.current[idx] = el;
                  }}
                  href={`/work/${study.slug}`}
                  data-cursor="none"
                  onMouseEnter={showPill}
                  onMouseLeave={hidePill}
                  className="group relative block w-full rounded-3xl overflow-hidden bg-[#0A0A0A] border border-white/10 shadow-[0_25px_60px_rgba(0,0,0,0.5)] transition-all duration-500 ease-out will-change-transform"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {/* Card Media Canvas */}
                  <div className="relative aspect-[16/10] sm:aspect-[21/10] lg:aspect-[2.4/1] w-full overflow-hidden bg-black">
                    <Image
                      src={imageSrc}
                      alt={title}
                      fill
                      className="object-cover transition-transform duration-1000 ease-editorial group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 85vw"
                    />
                    {/* Cinematic Gradient Overlays */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-95" />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/30" />

                    {/* Top Floating Meta Pill */}
                    <div className="absolute top-6 left-6 right-6 flex items-center justify-between pointer-events-none z-10">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold text-stodio-red bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/15">
                          {(idx + 1).toString().padStart(2, '0')}
                        </span>
                        <span className="text-xs font-mono uppercase tracking-wider text-white/80 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/15">
                          {sector}
                        </span>
                      </div>
                      {location && (
                        <span className="hidden sm:inline-block text-[11px] font-mono uppercase text-white/60 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/15">
                          {location}
                        </span>
                      )}
                    </div>

                    {/* Content Layer inside Artwork */}
                    <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8 z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                      {/* Left: C. Bottom-Left Card Badge & Title */}
                      <div className="space-y-3 max-w-2xl">
                        {/* C. Bottom-Left Card Badge with active glowing status dot (#f3350c) and title pill blurred against underlying artwork */}
                        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full backdrop-blur-md bg-black/60 border border-white/15 shadow-md">
                          <span className="w-2 h-2 rounded-full bg-[#f3350c] shadow-[0_0_8px_#f3350c] animate-pulse" />
                          <span className="text-xs font-mono font-medium text-white/95 uppercase tracking-wider">
                            {title}
                          </span>
                        </div>

                        <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white leading-tight">
                          {subtitle || title}
                        </h3>

                        {keyOutcome && (
                          <p className="text-xs sm:text-sm text-white/75 font-normal line-clamp-2 max-w-xl">
                            {keyOutcome}
                          </p>
                        )}
                      </div>

                      {/* Right: View Case Link Badge */}
                      <div className="shrink-0 flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-white group-hover:text-stodio-red transition-colors bg-white/[0.08] backdrop-blur-md border border-white/15 px-4 py-2.5 rounded-full">
                        <span>View Project</span>
                        <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
