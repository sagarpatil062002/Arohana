'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ArrowRight, Compass, Shield, Heart, MapPin, CheckCircle2, Star, Mountain } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { TagPill } from '@/components/ui/TagPill';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TOURIN_PHILOSOPHY } from '@/data/tourin';
import { useCmsStore } from '@/lib/cmsStore';
import { SEED_TOURIN_PACKAGES } from '@/data/seed-cms';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { StaggerContainer, StaggerItem } from '@/components/motion/StaggerContainer';
import { ParallaxImage } from '@/components/motion/ParallaxImage';

export default function TourinPage() {
  const { tourinPackages } = useCmsStore();

  const list = Array.isArray(tourinPackages) && tourinPackages.length > 0 ? tourinPackages : SEED_TOURIN_PACKAGES;

  return (
    <div className="space-y-0 text-stodio-white">
      {/* 1. HERO SECTION */}
      <section className="pt-8 pb-20 md:pb-28 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <ScrollReveal variant="slide-up" duration={750} className="max-w-4xl space-y-6 mb-12">
            <div className="flex items-center gap-3">
              <TagPill variant="red">Ārohana-Built Experiential Brand</TagPill>
              <span className="text-xs font-mono text-stodio-muted uppercase">
                Ladakh & High Himalayas
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tighter text-stodio-white leading-[1.05]">
              {TOURIN_PHILOSOPHY.heroHeadline}
            </h1>

            <p className="text-lg sm:text-xl md:text-2xl text-stodio-muted font-normal leading-relaxed">
              {TOURIN_PHILOSOPHY.heroSubheadline}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Button href="/contact" variant="red" size="lg" icon="arrow">
                Plan a Curated Journey
              </Button>
              <Button href="#experiences" variant="dark" size="lg" icon="upRight">
                Explore Sample Journeys
              </Button>
            </div>
          </ScrollReveal>

          {/* Master Himalayan Hero Photo */}
          <ScrollReveal variant="scale-up" delay={150} duration={850}>
            <ParallaxImage speed={0.08} maxOffset={25} className="rounded-3xl md:rounded-[2.5rem]">
              <div className="relative aspect-[16/9] md:aspect-[21/9] w-full rounded-3xl md:rounded-[2.5rem] border border-stodio-border overflow-hidden bg-stodio-card shadow-2xl group">
                <Image
                  src="/images/tourin/tourin-1.jpg"
                  alt="Tourin Ladakh Himalayan Journey"
                  fill
                  priority
                  className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 1200px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 md:bottom-8 md:left-8 md:right-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <TagPill variant="red">Tourin</TagPill>
                    <p className="text-sm text-white font-medium mt-2">
                      Experiential Ladakh journeys curated by Ārohana
                    </p>
                  </div>
                  <span className="text-xs font-mono text-white/90 bg-black/60 px-4 py-1.5 rounded-full border border-white/20 backdrop-blur-md">
                    15+ Bespoke Expeditions Conducted
                  </span>
                </div>
              </div>
            </ParallaxImage>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. PHILOSOPHY FIRST: WHY TOURIN & WHAT WE BELIEVE */}
      <section className="py-24 md:py-36 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-4xl mx-auto px-6 md:px-12 space-y-16">
          <ScrollReveal variant="slide-up" duration={700} className="space-y-6">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-stodio-red font-semibold">[ 01 ]</span>
              <TagPill>Philosophy First</TagPill>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stodio-white leading-tight">
              {TOURIN_PHILOSOPHY.whyTourinHeadline}
            </h2>
            <div className="space-y-6 text-base sm:text-lg text-stodio-muted leading-relaxed font-normal">
              <p>{TOURIN_PHILOSOPHY.whyTourinBody}</p>
              <p>{TOURIN_PHILOSOPHY.whatWeBelieve}</p>
            </div>
          </ScrollReveal>

          {/* Why Ladakh Card */}
          <ScrollReveal variant="scale-up" duration={750} className="p-8 md:p-12 rounded-3xl bg-stodio-card border border-stodio-red/50 shadow-glow space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-stodio-red font-semibold">[ 02 ]</span>
              <TagPill variant="red">Why Ladakh First</TagPill>
            </div>
            <h3 className="text-2xl font-bold text-stodio-white">
              Ground knowledge born from years of field project work.
            </h3>
            <p className="text-sm sm:text-base text-stodio-muted leading-relaxed">
              {TOURIN_PHILOSOPHY.whyLadakh}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. SAMPLE CURATED JOURNEYS (Dynamic from CMS tourinPackages) */}
      <section id="experiences" className="py-24 md:py-36 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16">
          <SectionHeading
            number="03"
            tag="Curated Packages"
            title="Sample Experiential Journeys"
            subtitle="Thoughtful itineraries designed around culture, landscapes, and slow acclimatisation."
          />

          <StaggerContainer staggerDelay={120} className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {list.map((pkg, idx) => (
              <StaggerItem key={pkg.id || idx} index={idx}>
                <div
                  className="rounded-3xl bg-stodio-card border border-stodio-border overflow-hidden hover:border-stodio-red/50 hover:-translate-y-2 transition-all duration-400 ease-editorial shadow-card hover:shadow-glow flex flex-col justify-between h-full"
                >
                  {/* Visual Header */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-stodio-surface">
                    <Image
                      src={pkg.gallery?.[0] || '/images/tourin/tourin-1.jpg'}
                      alt={pkg.title}
                      fill
                      className="object-cover transition-transform duration-700 ease-editorial hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stodio-card via-transparent to-transparent" />
                    <div className="absolute top-4 left-4">
                      <span className="text-xs font-mono text-stodio-red bg-stodio-card/90 px-3 py-1 rounded-full border border-stodio-border font-bold">
                        {pkg.pacingStyle}
                      </span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-8 space-y-6 flex-1 flex flex-col justify-between">
                    <div className="space-y-3">
                      <h3 className="text-2xl font-bold tracking-tight text-stodio-white">
                        {pkg.title}
                      </h3>
                      {pkg.subtitle && (
                        <p className="text-xs font-mono text-stodio-red">{pkg.subtitle}</p>
                      )}
                      <p className="text-sm text-stodio-muted font-normal leading-relaxed">
                        {pkg.overview}
                      </p>
                    </div>

                    {/* Itinerary Highlights */}
                    {pkg.itinerary && pkg.itinerary.length > 0 && (
                      <div className="space-y-2 pt-4 border-t border-stodio-border">
                        <span className="text-[10px] font-mono text-stodio-subtle uppercase tracking-wider block">
                          Itinerary Phases
                        </span>
                        <ul className="space-y-1.5">
                          {pkg.itinerary.map((step, sIdx) => (
                            <li key={sIdx} className="text-xs text-stodio-white flex items-start gap-2">
                              <span className="text-stodio-red font-mono font-bold text-[10px]">{step.dayOrPhase}:</span>
                              <span>{step.title}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="pt-4 border-t border-stodio-border flex items-center justify-between">
                      <Button href="/contact" variant="red" size="sm" icon="arrow">
                        Request Itinerary & Dates
                      </Button>
                      <span className="text-xs font-mono text-stodio-subtle">
                        Bespoke Departure
                      </span>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 4. CLOSING CTA */}
      <section className="py-24 md:py-36 bg-stodio-bg text-center">
        <ScrollReveal variant="slide-up" duration={800} className="max-w-3xl mx-auto px-6 md:px-12 space-y-8">
          <TagPill variant="red">Plan Your Journey</TagPill>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tighter text-stodio-white leading-tight">
            Ready to experience the real Ladakh?
          </h2>
          <p className="text-base sm:text-lg text-stodio-muted">
            Tell us who you are travelling with, how much time you have, and what kind of journey you are hoping for.
          </p>
          <div className="pt-4 flex items-center justify-center gap-4">
            <Button href="/contact" variant="red" size="lg" icon="arrow">
              Start a Conversation
            </Button>
            <Button href="/work" variant="dark" size="lg" icon="upRight">
              View Ārohana Work
            </Button>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
