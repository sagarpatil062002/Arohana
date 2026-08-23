'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';
import { TagPill } from '@/components/ui/TagPill';

interface HeroSectionProps {
  poster?: string;
  videoSrc?: string;
}

export function HeroSection({
  poster = '/images/home/hero-poster.jpg',
  videoSrc = '/videos/hero-montage.mp4',
}: HeroSectionProps) {
  return (
    <section className="relative w-full min-h-[85vh] md:min-h-[92vh] flex flex-col justify-between overflow-hidden border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
      {/* 1. Full-Screen Edge-to-Edge Background Video Layer */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <video
          src={videoSrc}
          poster={poster}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover object-center pointer-events-none opacity-100"
          style={{ filter: 'brightness(0.95) contrast(1.05)' }}
        />

        {/* Light Overlay Tint (rgba(0, 0, 0, 0.18)) for Vivid Video Visibility */}
        <div className="absolute inset-0 bg-black/[0.18]" />

        {/* Gentle Bottom Fade for Smooth Transition into the Next Section */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-stodio-bg via-stodio-bg/40 to-transparent pointer-events-none" />
      </div>

      {/* 2. Foreground Content Layer (Text, Badges, CTAs) */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex-1 flex flex-col justify-between py-12 md:py-16 lg:py-20">
        {/* Top Row: System Tag Badges */}
        <div className="flex flex-wrap items-center gap-3">
          <TagPill variant="red">Next-Gen Creative Consultancy</TagPill>
          <span className="text-xs font-mono text-stodio-white/90 uppercase px-3.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 shadow-sm">
            + est. YR2020
          </span>
          <span className="text-xs font-mono text-stodio-white/90 uppercase hidden sm:inline px-3.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 shadow-sm">
            + system: ĀROHANA
          </span>
        </div>

        {/* Main Center Content: Headline & Supporting Copy */}
        <div className="max-w-4xl space-y-6 my-auto py-8 sm:py-12 md:py-16">
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-white leading-[1.05] text-balance"
            style={{
              textShadow: '0 2px 10px rgba(0, 0, 0, 0.7), 0 1px 3px rgba(0, 0, 0, 0.85)',
            }}
          >
            We build brands, businesses & experiences.
          </h1>

          <p
            className="text-base sm:text-lg md:text-xl text-white font-normal leading-relaxed max-w-3xl"
            style={{
              textShadow: '0 2px 10px rgba(0, 0, 0, 0.7), 0 1px 3px rgba(0, 0, 0, 0.85)',
            }}
          >
            Ārohana brings together business thinking, creative communication, and disciplined execution — from digital brand growth and content systems to hospitality consulting and complex on-ground projects.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Button href="/contact" variant="red" size="lg" icon="arrow">
              Start a Conversation
            </Button>
            <Button href="/work" variant="white" size="lg" icon="upRight">
              View Selected Work
            </Button>
          </div>
        </div>

        {/* Bottom Row: Status Tags & Footage Context */}
        <div className="pt-6 border-t border-white/15 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs font-mono text-stodio-white/90 uppercase">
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
            <div className="flex items-center gap-2">
              <span className="text-stodio-red font-bold">+</span>
              <span style={{ textShadow: '0 1px 4px rgba(0, 0, 0, 0.8)' }}>
                Goa · Kolhapur · Delhi · Ladakh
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
