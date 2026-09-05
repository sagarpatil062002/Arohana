'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, CheckCircle2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { TagPill } from '@/components/ui/TagPill';
import { EditorialSelector, EditorialAccordion } from '@/components/ui/EditorialSelector';
import { SERVICE_PILLARS, ENGAGEMENT_MODELS } from '@/data/services';
import { ScrollDrift } from '@/components/motion/ScrollDrift';
import { AntigravityFloat } from '@/components/motion/AntigravityFloat';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// Type definitions matching data/services
interface CapabilityCategory {
  title: string;
  items: string[];
}

export default function ServicesPage() {
  const [activeModelIdx, setActiveModelIdx] = useState(0);
  const activeModel = ENGAGEMENT_MODELS[activeModelIdx >= 0 ? activeModelIdx : 0];

  // Pillar container & card refs for GSAP 3D perspective animations
  const pillarsContainerRef = useRef<HTMLDivElement>(null);
  const pillarCardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pillarImageRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Follower pill & ambient glow refs
  const followerPillRef = useRef<HTMLDivElement>(null);
  const ambientGlowRef = useRef<HTMLDivElement>(null);
  const mousePos = useRef({ x: -200, y: -200 });
  const pillPos = useRef({ x: -200, y: -200 });
  const glowPos = useRef({ x: -200, y: -200 });
  const [followerText, setFollowerText] = useState('EXPLORE DIGITAL BRAND GROWTH');
  const [isPillActive, setIsPillActive] = useState(false);

  // Helper to categorize capabilities into compact grids
  const getPillarCategories = (pillarNum: string): CapabilityCategory[] => {
    if (pillarNum === '01') {
      return [
        {
          title: 'Brand Strategy',
          items: ['Brand strategy and positioning', 'Strategic communication'],
        },
        {
          title: 'Content & Copy',
          items: ['Content strategy and monthly calendars', 'Copywriting and scripting'],
        },
        {
          title: 'Creative Direction',
          items: ['Creative direction', 'Graphic design', 'Photography and videography', 'Video production and editing', 'Campaign development'],
        },
        {
          title: 'Digital Systems',
          items: ['Meta advertising', 'Google advertising', 'SEO', 'Website strategy/design', 'Lead generation', 'Social media management'],
        },
      ];
    } else if (pillarNum === '02') {
      return [
        {
          title: 'Menu & Food Costing',
          items: ['Menu creation and menu engineering', 'Recipe and product development', 'Pricing and food-cost control'],
        },
        {
          title: 'Kitchen & Operations',
          items: ['Restaurant / café concept development', 'Kitchen and operational systems', 'SOPs', 'Staff training', 'Service systems'],
        },
        {
          title: 'Distribution & Revenue',
          items: ['Revenue optimisation', 'OTA consulting and digital distribution', 'Operational setup and handover', 'Social-media and digital marketing', 'Zomato / Swiggy management where required'],
        },
      ];
    } else {
      return [
        {
          title: 'Film Formats',
          items: ['Corporate films', 'Brand films', 'Documentaries', 'Institutional films', 'Campaign films', 'Promotional films and reels'],
        },
        {
          title: 'Narrative & Script',
          items: ['Scripting', 'Voice-over'],
        },
        {
          title: 'Production & Edit',
          items: ['Shoot direction', 'Editing', 'Sound and post-production'],
        },
      ];
    }
  };

  const getHoverFollowerLabel = (pillarNum: string) => {
    if (pillarNum === '01') return 'EXPLORE DIGITAL BRAND GROWTH';
    if (pillarNum === '02') return 'EXPLORE HOSPITALITY CONSULTING';
    return 'EXPLORE CONTENT & BRAND PRODUCTION';
  };

  useEffect(() => {
    let rafId: number;
    const pill = followerPillRef.current;
    const glow = ambientGlowRef.current;

    const isOverApplicablePillarCard = (x: number, y: number) => {
      if (typeof window === 'undefined' || x < 0 || y < 0) return false;
      if (x > window.innerWidth || y > window.innerHeight) return false;
      for (const card of pillarCardRefs.current) {
        if (card) {
          const rect = card.getBoundingClientRect();
          if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) {
            return true;
          }
        }
      }
      return false;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current.x = e.clientX;
      mousePos.current.y = e.clientY;

      if (isOverApplicablePillarCard(e.clientX, e.clientY)) {
        if (followerPillRef.current && !isPillActive) {
          gsap.to(followerPillRef.current, {
            scale: 1,
            opacity: 1,
            duration: 0.3,
            ease: 'back.out(1.5)',
          });
          setIsPillActive(true);
        }
      } else {
        if (followerPillRef.current && isPillActive) {
          gsap.to(followerPillRef.current, {
            scale: 0.75,
            opacity: 0,
            duration: 0.25,
            ease: 'power2.in',
          });
          setIsPillActive(false);
        }
      }
    };

    const handleScroll = () => {
      if (!isOverApplicablePillarCard(mousePos.current.x, mousePos.current.y)) {
        if (followerPillRef.current) {
          gsap.to(followerPillRef.current, {
            scale: 0.75,
            opacity: 0,
            duration: 0.25,
            ease: 'power2.in',
          });
        }
        setIsPillActive(false);
      }
    };

    const handleMouseLeaveDoc = () => {
      mousePos.current.x = -1000;
      mousePos.current.y = -1000;
      if (followerPillRef.current) {
        gsap.to(followerPillRef.current, {
          scale: 0.75,
          opacity: 0,
          duration: 0.25,
          ease: 'power2.in',
        });
      }
      setIsPillActive(false);
    };

    // Smooth Lerp Loop at 60 FPS
    const loop = () => {
      pillPos.current.x += (mousePos.current.x - pillPos.current.x) * 0.18;
      pillPos.current.y += (mousePos.current.y - pillPos.current.y) * 0.18;

      glowPos.current.x += (mousePos.current.x - glowPos.current.x) * 0.08;
      glowPos.current.y += (mousePos.current.y - glowPos.current.y) * 0.08;

      if (pill) {
        gsap.set(pill, {
          x: pillPos.current.x,
          y: pillPos.current.y,
        });
      }

      if (glow) {
        gsap.set(glow, {
          x: glowPos.current.x,
          y: glowPos.current.y,
        });
      }

      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeaveDoc);
    window.addEventListener('blur', handleMouseLeaveDoc);
    rafId = requestAnimationFrame(loop);

    // Guard: Observer on pillarsContainerRef
    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined' && pillarsContainerRef.current) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) {
              if (followerPillRef.current) {
                gsap.to(followerPillRef.current, {
                  scale: 0.75,
                  opacity: 0,
                  duration: 0.25,
                  ease: 'power2.in',
                });
              }
              setIsPillActive(false);
            }
          });
        },
        { threshold: 0 }
      );
      observer.observe(pillarsContainerRef.current);
    }

    // GSAP Scroll Animations
    const ctx = gsap.context(() => {
      // D. Services Page 3D Perspective Card Tilt
      pillarCardRefs.current.forEach((card) => {
        if (!card) return;
        gsap.fromTo(
          card,
          {
            y: '20vh',
            rotateX: 28,
            scale: 1.04,
            transformOrigin: '50% 100%',
          },
          {
            y: '0vh',
            rotateX: 0,
            scale: 1.0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
            },
          }
        );
      });

      // B. Image Parallax Scale Scrub
      pillarImageRefs.current.forEach((imgWrapper) => {
        if (!imgWrapper) return;
        const img = imgWrapper.querySelector('img');
        if (!img) return;

        gsap.fromTo(
          img,
          { scale: 1 },
          {
            scale: 1.08,
            ease: 'none',
            scrollTrigger: {
              trigger: imgWrapper,
              start: 'top 85%',
              end: 'bottom 15%',
              scrub: 0.6,
            },
          }
        );
      });
    }, pillarsContainerRef);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mouseleave', handleMouseLeaveDoc);
      window.removeEventListener('blur', handleMouseLeaveDoc);
      if (observer) observer.disconnect();
      cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, [isPillActive]);

  const handleCardMouseEnter = (pillarNumber: string) => {
    setFollowerText(getHoverFollowerLabel(pillarNumber));
    setIsPillActive(true);
    if (followerPillRef.current) {
      gsap.to(followerPillRef.current, {
        scale: 1,
        opacity: 1,
        duration: 0.3,
        ease: 'back.out(1.5)',
      });
    }
  };

  const handleCardMouseLeave = () => {
    setIsPillActive(false);
    if (followerPillRef.current) {
      gsap.to(followerPillRef.current, {
        scale: 0.75,
        opacity: 0,
        duration: 0.25,
        ease: 'power2.in',
      });
    }
  };

  return (
    <div className="space-y-0 text-stodio-white text-left bg-stodio-bg relative">
      {/* Contextual Red Follower Pill (Fixed Overlay) */}
      <div
        ref={followerPillRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] transform -translate-x-1/2 -translate-y-1/2 hidden md:flex items-center gap-2.5 px-4 py-2 rounded-full opacity-0 scale-75 shadow-[0_8px_30px_rgba(0,0,0,0.6)]"
        style={{
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          backgroundColor: 'rgba(15, 15, 15, 0.85)',
          border: '1px solid rgba(222, 50, 45, 0.4)',
          boxShadow: '0 0 20px rgba(222, 50, 45, 0.35)',
        }}
      >
        <span className="w-2 h-2 rounded-full bg-[#f3350c] shadow-[0_0_8px_#f3350c] animate-pulse" />
        <span className="text-[11px] font-mono font-bold tracking-wider text-white uppercase whitespace-nowrap">
          {followerText}
        </span>
        <ArrowUpRight className="w-3.5 h-3.5 text-stodio-red" />
      </div>

      {/* 1. HERO SECTION */}
      <section className="py-12 sm:py-16 md:py-24 border-b border-stodio-dashed border-stodio-border relative overflow-hidden text-left">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-left">
          {/* Left Column */}
          <div className="space-y-6 text-left">
            <ScrollDrift direction="up" distance={20} duration={0.8} delay={0.05}>
              <div className="flex flex-wrap items-center justify-start gap-2">
                <span className="text-xs font-mono text-stodio-red font-semibold whitespace-nowrap shrink-0">[ 01 ]</span>
                <TagPill variant="red">Capabilities & How We Work</TagPill>
              </div>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={30} duration={1} delay={0.15}>
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-stodio-white leading-[1.12] text-left w-full break-words">
                What we do depends on what the business actually needs.
              </h1>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={25} duration={1} delay={0.25}>
              <p className="text-sm sm:text-base md:text-lg text-stodio-muted font-normal leading-relaxed w-full text-left break-words">
                Ārohana can come in as an ongoing digital partner, a hospitality consultant, a content/production partner or a combination of these.
              </p>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={20} duration={1} delay={0.35}>
              <div className="flex flex-wrap items-center justify-start gap-3 sm:gap-4">
                <Button href="/contact" variant="red" size="md" icon="arrow">
                  Start A Conversation
                </Button>
                <Button href="/work" variant="dark" size="md" icon="upRight">
                  See Our Work
                </Button>
              </div>
            </ScrollDrift>
          </div>

          {/* Right Column: Statement-based visual note */}
          <div className="text-left space-y-4 lg:pl-8">
            <ScrollDrift direction="up" distance={25} duration={1.2} delay={0.2}>
              <div className="p-6 sm:p-8 rounded-2xl bg-stodio-surface border border-stodio-border space-y-3">
                <span className="text-[10px] font-mono text-stodio-red uppercase tracking-wider block font-semibold">
                  Practice Framework
                </span>
                <p className="text-base sm:text-lg text-stodio-white font-medium leading-relaxed">
                  We reject standardized template packages. Strategy is mapped directly from business metrics, menu analysis, production protocols, and on-ground deployment parameters.
                </p>
              </div>
            </ScrollDrift>
          </div>
        </div>
      </section>

      {/* 2. THE THREE MAIN CAPABILITY PILLARS (3D PERSPECTIVE CARD TILT) */}
      <section
        ref={pillarsContainerRef}
        className="py-14 sm:py-20 md:py-28 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left relative overflow-hidden"
      >
        {/* Ambient Lighting Glow: soft red radial blur blob */}
        <div
          ref={ambientGlowRef}
          className="fixed top-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none z-0 transform -translate-x-1/2 -translate-y-1/2 hidden md:block"
          style={{
            backgroundColor: 'rgba(222, 50, 45, 0.04)',
            filter: 'blur(140px)',
          }}
        />

        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-12 sm:space-y-16 text-left relative z-10">
          {/* Header */}
          <ScrollDrift direction="up" distance={30} duration={1}>
            <div className="pb-6 border-b border-stodio-border">
              <span className="text-xs font-mono text-stodio-red font-semibold uppercase tracking-wider block mb-2">
                [ 02 / Core Pillars ]
              </span>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-stodio-white tracking-tight leading-tight">
                Our Three Core Practice Areas
              </h2>
              <p className="text-sm sm:text-base text-stodio-muted font-normal mt-2">
                Specialized strategic, operational, and storytelling practices delivered through direct founder leadership.
              </p>
            </div>
          </ScrollDrift>

          {/* D. 3D Perspective Card Stream with Perspective Container */}
          <div
            className="space-y-12 sm:space-y-16"
            style={{ perspective: '1200px' }}
          >
            {SERVICE_PILLARS.map((pillar, idx) => {
              const categories = getPillarCategories(pillar.number);

              return (
                <div
                  key={pillar.number}
                  ref={(el) => {
                    pillarCardRefs.current[idx] = el;
                  }}
                  id={pillar.number === '01' ? 'digital-growth' : pillar.number === '02' ? 'hospitality-consulting' : 'brand-production'}
                  data-cursor="none"
                  onMouseEnter={() => handleCardMouseEnter(pillar.number)}
                  onMouseLeave={handleCardMouseLeave}
                  className="w-full rounded-3xl bg-[#090909] border border-white/10 p-6 sm:p-10 lg:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-300 relative overflow-hidden group will-change-transform"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {/* Subtle accent glow */}
                  <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-white/[0.03] to-transparent pointer-events-none rounded-full blur-2xl" />

                  <div className="space-y-8">
                    {/* Top Row: Meta Header */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start pb-6 border-b border-white/10">
                      <div className="lg:col-span-8 space-y-3">
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-mono text-stodio-red font-bold px-3 py-1 rounded-full bg-white/[0.06] border border-white/10">
                            {pillar.number}
                          </span>
                          <span className="text-[11px] font-mono text-white/50 uppercase tracking-wider">
                            Core Practice Pillar
                          </span>
                        </div>
                        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
                          {pillar.title}
                        </h3>
                        <p className="text-sm sm:text-base text-stodio-red/90 font-medium">
                          {pillar.subtitle}
                        </p>
                        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-normal max-w-2xl">
                          {pillar.description}
                        </p>
                      </div>

                      {/* Right Image Frame with GSAP Parallax Scrub */}
                      <div className="lg:col-span-4">
                        <div
                          ref={(el) => {
                            pillarImageRefs.current[idx] = el;
                          }}
                          className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-black/40 border border-white/10 shadow-inner group"
                        >
                          <Image
                            src={pillar.image}
                            alt={pillar.title}
                            fill
                            className="object-cover will-change-transform"
                            sizes="(max-width: 1024px) 100vw, 30vw"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80" />
                          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                            <span className="text-[10px] font-mono uppercase text-white/90 bg-black/60 px-2.5 py-1 rounded-full border border-white/15">
                              Pillar {pillar.number}
                            </span>
                            <span className="text-[10px] font-mono uppercase text-stodio-red font-semibold bg-black/60 px-2.5 py-1 rounded-full border border-white/15">
                              Verified Experience
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Compact Capabilities Grid with C. Micro-Interactions */}
                    <div className="space-y-4">
                      <span className="text-[10px] font-mono text-white/40 uppercase tracking-wider block">
                        Direct Capabilities Index
                      </span>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 bg-white/[0.02] border border-white/10 p-5 rounded-2xl">
                        {categories.map((cat, cIdx) => (
                          <div key={cIdx} className="space-y-2 border-r last:border-r-0 border-white/5 pr-2">
                            <span className="text-[10px] font-mono text-stodio-red font-bold uppercase tracking-wide block">
                              // {cat.title}
                            </span>
                            <ul className="space-y-1.5">
                              {cat.items.map((item, itemIdx) => (
                                <li
                                  key={itemIdx}
                                  className="capability-tag-pill flex items-start gap-1.5 text-xs text-white/70 leading-relaxed cursor-default transition-all duration-200 hover:-translate-y-0.5 hover:text-white"
                                >
                                  <CheckCircle2 className="w-3.5 h-3.5 text-stodio-red flex-shrink-0 mt-0.5" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Row: Notice and Slider CTA Button */}
                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
                      {pillar.capabilityNotice ? (
                        <p className="text-xs text-white/50 leading-relaxed max-w-xl">
                          {pillar.capabilityNotice}
                        </p>
                      ) : (
                        <div />
                      )}

                      {/* CTA button with .button-texts-slider */}
                      <div className="shrink-0">
                        <Link
                          href="/contact"
                          className="group relative inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white text-black font-semibold text-xs uppercase tracking-wider overflow-hidden hover:bg-stodio-red hover:text-white transition-colors duration-300 shadow-md"
                        >
                          <span className="button-texts-slider relative inline-block h-4 overflow-hidden leading-4">
                            <span className="button-texts-slider-inner flex flex-col transition-transform duration-300 ease-editorial group-hover:-translate-y-full">
                              <span className="block h-4 leading-4 whitespace-nowrap">
                                Inquire For {pillar.title}
                              </span>
                              <span className="block h-4 leading-4 whitespace-nowrap">
                                Inquire For {pillar.title}
                              </span>
                            </span>
                          </span>
                          <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. HOW ENGAGEMENTS CAN WORK (INTERACTIVE FRAMEWORK) */}
      <section className="py-14 sm:py-20 md:py-28 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left relative overflow-hidden">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-8 sm:space-y-12 text-left">
          {/* Header */}
          <ScrollDrift direction="up" distance={30} duration={1}>
            <div className="pb-6 border-b border-stodio-border">
              <span className="text-xs font-mono text-stodio-red font-semibold uppercase tracking-wider block mb-2">
                [ 03 / Framework ]
              </span>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-stodio-white tracking-tight leading-tight">
                How engagements can work.
              </h2>
              <p className="text-xs sm:text-sm text-stodio-muted font-normal mt-2 leading-relaxed max-w-2xl">
                Four clear commercial models designed to match the scale, pace and objectives of your business.
              </p>
            </div>
          </ScrollDrift>

          {/* DESKTOP SPLIT SELECTOR */}
          <EditorialSelector
            items={ENGAGEMENT_MODELS.map((m, idx) => ({ number: `0${idx + 1}`, title: m.model }))}
            activeIndex={activeModelIdx}
            onSelect={setActiveModelIdx}
            layoutId="frameworkActiveIndicator"
            footnoteLabel="Engagement Models Index"
            footnoteRange="01 — 04"
          >
            <div className="space-y-5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-stodio-red font-bold px-3 py-1 rounded-full bg-white border border-stodio-border inline-block shadow-sm">
                  MODEL 0{activeModelIdx + 1}
                </span>
                <span className="text-[10px] font-mono text-stodio-muted uppercase">Framework Structure</span>
              </div>

              <h3 className="text-2xl font-bold tracking-tight text-stodio-white">
                {activeModel.model}
              </h3>

              <div className="space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-stodio-red uppercase tracking-wider block font-semibold">
                    Best For:
                  </span>
                  <p className="text-sm sm:text-base text-stodio-white font-medium">
                    {activeModel.bestFor}
                  </p>
                </div>

                <div className="space-y-1 pt-3 border-t border-stodio-border/60">
                  <span className="text-[10px] font-mono text-stodio-subtle uppercase tracking-wider block">
                    How It Operates:
                  </span>
                  <p className="text-xs sm:text-sm text-stodio-muted leading-relaxed">
                    {activeModel.description}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-stodio-border flex items-center gap-2 text-xs font-mono text-stodio-subtle">
              <CheckCircle2 className="w-4 h-4 text-stodio-red flex-shrink-0" />
              <span className="uppercase font-semibold text-stodio-white">Commercial Alignment Model</span>
            </div>
          </EditorialSelector>

          {/* MOBILE FRAMEWORK SELECTOR (Screens < lg) */}
          <EditorialAccordion
            items={ENGAGEMENT_MODELS.map((m, idx) => ({ number: `0${idx + 1}`, title: m.model }))}
            activeIndex={activeModelIdx}
            onSelect={setActiveModelIdx}
          >
            {ENGAGEMENT_MODELS.map((item) => (
              <div key={item.model} className="space-y-4">
                <div className="space-y-1">
                  <span className="text-[9px] font-mono text-stodio-red uppercase font-semibold block">Best For:</span>
                  <p className="text-xs sm:text-sm text-stodio-white font-medium">{item.bestFor}</p>
                </div>

                <div className="space-y-1 pt-2.5 border-t border-stodio-border/60">
                  <span className="text-[9px] font-mono text-stodio-subtle uppercase block">How It Operates:</span>
                  <p className="text-xs text-stodio-muted leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </EditorialAccordion>
        </div>
      </section>

      {/* 4. SERVICES — FINAL CTA */}
      <section className="py-14 sm:py-20 md:py-28 bg-stodio-bg relative overflow-hidden text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-left">
          <div className="rounded-2xl sm:rounded-3xl bg-stodio-surface border border-stodio-border p-6 sm:p-10 md:p-14 lg:p-16 space-y-6 sm:space-y-8 relative overflow-hidden shadow-card text-left">
            <ScrollDrift direction="up" distance={25} duration={1} delay={0.05}>
              <div className="flex flex-wrap items-center justify-start gap-2 sm:gap-3">
                <AntigravityFloat amplitude={4} duration={6}>
                  <TagPill variant="red">Next Step</TagPill>
                </AntigravityFloat>
              </div>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={45} duration={1.2} delay={0.15}>
              <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-7xl font-bold tracking-tighter text-stodio-white leading-[1.12] text-left w-full break-words">
                Don’t start with a service. Start with the problem.
              </h2>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={35} duration={1.2} delay={0.25}>
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-stodio-muted font-normal w-full leading-relaxed text-left break-words">
                Tell us what you are trying to build, fix or change.
              </p>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={25} duration={1.2} delay={0.35}>
              <div className="pt-2 sm:pt-4 flex flex-wrap items-center justify-start gap-3 sm:gap-4">
                <Button href="/contact" variant="red" size="lg" icon="arrow">
                  Start A Conversation
                </Button>
                <Button href="/work" variant="dark" size="lg" icon="upRight">
                  See Our Work
                </Button>
              </div>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={20} duration={1.2} delay={0.45}>
              <div className="pt-4 sm:pt-6 border-t border-stodio-border flex flex-wrap items-center justify-start gap-3 sm:gap-6 text-[10px] sm:text-xs font-mono text-stodio-subtle uppercase text-left">
                <span>Direct Founder Access</span>
                <span>·</span>
                <span>Tailored Scope</span>
                <span>·</span>
                <span>Commercial Clarity</span>
              </div>
            </ScrollDrift>
          </div>
        </div>
      </section>
    </div>
  );
}
