'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';
import { TagPill } from '@/components/ui/TagPill';
import { useCmsStore } from '@/lib/cmsStore';
import { SEED_HOME_PAGE } from '@/data/seed-cms';

interface HeroSectionProps {
  poster?: string;
  videoSrc?: string;
}

export function HeroSection({
  poster,
  videoSrc,
}: HeroSectionProps = {}) {
  const { home } = useCmsStore();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const currentHome = home || SEED_HOME_PAGE;
  const activeVideoSrc = videoSrc || currentHome.heroVideoUrl || '/videos/hero-montage.mp4';
  const activePoster = poster || currentHome.heroFallbackImage || '/images/home/hero-poster.jpg';

  return (
    <section className="relative w-full min-h-[85vh] md:min-h-[92vh] flex flex-col justify-between overflow-hidden border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
      {/* 1. Full-Screen Edge-to-Edge Background Video Layer */}
      <div
        className="absolute inset-0 z-0 overflow-hidden pointer-events-none transition-opacity duration-1000 ease-editorial"
        style={{
          opacity: mounted ? 1 : 0,
          transform: mounted ? 'scale(1)' : 'scale(1.06)',
          transition: 'opacity 1000ms cubic-bezier(0.16, 1, 0.3, 1), transform 1200ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <video
          key={activeVideoSrc}
          src={activeVideoSrc}
          poster={activePoster}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover object-center pointer-events-none opacity-100"
          style={{ filter: 'brightness(0.95) contrast(1.05)' }}
        />

        {/* Light Overlay Tint for Video Visibility */}
        <div className="absolute inset-0 bg-black/[0.18]" />

        {/* Gentle Bottom Fade */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white via-white/40 to-transparent pointer-events-none" />
      </div>

      {/* 2. Foreground Content Layer */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex-1 flex flex-col justify-between py-12 md:py-16 lg:py-20">
        {/* Top Row: Tag & Badges */}
        <div
          className="flex flex-wrap items-center gap-3 transition-all duration-700 ease-editorial"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translate3d(0, 0, 0)' : 'translate3d(0, 20px, 0)',
            transitionDelay: '100ms',
          }}
        >
          <TagPill variant="red">{currentHome.heroTagline || 'Next-Gen Creative Consultancy'}</TagPill>
          <span className="text-xs font-mono text-stodio-white/90 uppercase px-3.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 shadow-sm">
            + est. YR2020
          </span>
          <span className="text-xs font-mono text-stodio-white/90 uppercase hidden sm:inline px-3.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 shadow-sm">
            + system: ĀROHANA
          </span>
        </div>

        {/* Center Content: Heading, Description, CTA */}
        <div className="max-w-4xl space-y-6 my-auto py-8 sm:py-12 md:py-16">
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-white leading-[1.05] text-balance transition-all duration-800 ease-editorial"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'translate3d(0, 0, 0)' : 'translate3d(0, 36px, 0)',
              transitionDelay: '200ms',
              textShadow: '0 2px 10px rgba(0, 0, 0, 0.7), 0 1px 3px rgba(0, 0, 0, 0.85)',
            }}
          >
            {currentHome.heroHeadline || SEED_HOME_PAGE.heroHeadline}
          </h1>

          <p
            className="text-base sm:text-lg md:text-xl text-white font-normal leading-relaxed max-w-3xl transition-all duration-800 ease-editorial"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'translate3d(0, 0, 0)' : 'translate3d(0, 28px, 0)',
              transitionDelay: '300ms',
              textShadow: '0 2px 10px rgba(0, 0, 0, 0.7), 0 1px 3px rgba(0, 0, 0, 0.85)',
            }}
          >
            {currentHome.heroDescription || SEED_HOME_PAGE.heroDescription}
          </p>

          <div
            className="flex flex-wrap items-center gap-4 pt-2 transition-all duration-800 ease-editorial"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'translate3d(0, 0, 0)' : 'translate3d(0, 20px, 0)',
              transitionDelay: '400ms',
            }}
          >
            <Button
              href={currentHome.heroPrimaryCtaLink || '/contact'}
              variant="red"
              size="lg"
              icon="arrow"
            >
              {currentHome.heroPrimaryCtaText || 'Start a conversation'}
            </Button>
            <Button
              href={currentHome.heroSecondaryCtaLink || '/work'}
              variant="white"
              size="lg"
              icon="upRight"
            >
              {currentHome.heroSecondaryCtaText || 'See our work'}
            </Button>
          </div>
        </div>

        {/* Bottom Row */}
        <div
          className="pt-6 border-t border-white/15 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs font-mono text-stodio-white/90 uppercase transition-all duration-800 ease-editorial"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translate3d(0, 0, 0)' : 'translate3d(0, 15px, 0)',
            transitionDelay: '500ms',
          }}
        >
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-2">
              <span className="text-stodio-red font-bold">+</span>
              <span className="text-white font-medium" style={{ textShadow: '0 1px 4px rgba(0, 0, 0, 0.8)' }}>
                Define · Design · Deploy
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-stodio-red font-bold">+</span>
              <span style={{ textShadow: '0 1px 4px rgba(0, 0, 0, 0.8)' }}>
                Hospitality · Industry · Defence · Travel
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-white w-fit shadow-md">
            <span className="w-2 h-2 rounded-full bg-stodio-red animate-pulse flex-shrink-0" />
            <span className="normal-case font-sans text-xs">
              Montage: Ladakh, foundries, dining & publications.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
