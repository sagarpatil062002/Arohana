import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ArrowRight, Shield, Compass, Sparkles, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SectorBand } from '@/components/ui/SectorBand';
import { LogoStrip } from '@/components/ui/LogoStrip';
import { TagPill } from '@/components/ui/TagPill';
import { CaseStudyCard } from '@/components/work/CaseStudyCard';
import { HeroVideoPlayer } from '@/components/home/HeroVideoPlayer';
import { CASE_STUDIES } from '@/data/case-studies';
import { SERVICE_PILLARS } from '@/data/services';
import { TOURIN_PHILOSOPHY } from '@/data/tourin';
import { SITE_METADATA } from '@/data/navigation';

export const metadata = {
  title: SITE_METADATA.seo.home.title,
  description: SITE_METADATA.seo.home.description,
};

export default function HomePage() {
  return (
    <div className="space-y-0 text-stodio-white">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex flex-col justify-center pt-8 pb-20 md:pb-28 border-b border-stodio-dashed border-stodio-border bg-stodio-bg overflow-hidden">
        {/* Subtle Ambient Red Glow */}
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-stodio-red/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-10 right-0 w-[30rem] h-[30rem] bg-stodio-surface/40 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
          <div className="max-w-4xl space-y-6">
            {/* Stodio Tag Badges */}
            <div className="flex flex-wrap items-center gap-3">
              <TagPill variant="red">Next-Gen Creative Consultancy</TagPill>
              <span className="text-xs font-mono text-stodio-muted uppercase">
                + est. YR2020
              </span>
              <span className="text-xs font-mono text-stodio-subtle hidden sm:inline">
                /
              </span>
              <span className="text-xs font-mono text-stodio-muted uppercase hidden sm:inline">
                + system: ĀROHANA
              </span>
            </div>

            {/* Master H1 Headline */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tighter text-stodio-white leading-[1.05] text-balance">
              We build brands, businesses & experiences.
            </h1>

            {/* Supporting Copy */}
            <p className="text-lg sm:text-xl md:text-2xl text-stodio-muted font-normal leading-relaxed max-w-3xl">
              Ārohana brings together business thinking, creative communication, and disciplined execution — from digital brand growth and content systems to hospitality consulting and complex on-ground projects.
            </p>

            {/* Stodio Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Button href="/contact" variant="red" size="lg" icon="arrow">
                Start a Conversation
              </Button>
              <Button href="/work" variant="dark" size="lg" icon="upRight">
                View Selected Work
              </Button>
            </div>
          </div>

          {/* Stodio Hero Tag Status Row */}
          <div className="mt-14 pt-6 border-t border-stodio-dashed border-stodio-border flex flex-wrap items-center justify-between gap-6 text-xs font-mono text-stodio-subtle uppercase">
            <div className="flex items-center gap-2">
              <span className="text-stodio-red font-bold">+</span>
              <span>Define · Design · Deploy</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-stodio-red font-bold">+</span>
              <span>Hospitality · Industry · Defence · Travel</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-stodio-red font-bold">+</span>
              <span>Goa · Kolhapur · Delhi · Ladakh</span>
            </div>
          </div>

          {/* Hero Media Showcase: Interactive Montage Video */}
          <div className="mt-12 md:mt-16">
            <HeroVideoPlayer
              poster="/images/home/hero-poster.jpg"
              videoSrc="/videos/hero-montage.mp4"
              caption="Documentary filmmaking in Ladakh · Industrial casting facilities · Pan-Asian dining operations · Regimental publications · Experiential tourism."
            />
          </div>
        </div>
      </section>

      {/* 2. SECTION: A POINT OF VIEW */}
      <section className="py-24 md:py-36 border-b border-stodio-dashed border-stodio-border bg-stodio-bg relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Column: Stodio Point of View */}
            <div className="lg:col-span-7 space-y-8">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-stodio-red font-semibold">
                  [ 01 ]
                </span>
                <TagPill>Our Point of View</TagPill>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-stodio-white leading-tight">
                “Some businesses need better marketing. Others need a better way of thinking about the business itself.”
              </h2>

              <div className="space-y-6 text-base md:text-lg text-stodio-muted font-normal leading-relaxed">
                <p>
                  Most creative agencies start and end with campaigns, posts, and aesthetic treatments. But when a restaurant is bleeding margins, an industrial group has confusing vertical messaging, or a high-altitude initiative requires sensitive local adoption, marketing templates fall apart.
                </p>
                <p>
                  Ārohana works at the intersection where commercial reality and creative execution meet. We combine business-side hospitality experience, sector-specific insight, and disciplined on-ground production to solve root challenges — making businesses clearer, more credible, and commercially resilient.
                </p>
              </div>

              <div className="pt-4">
                <Button href="/about" variant="dark" size="md" icon="arrow">
                  Read Founder Story & Philosophy
                </Button>
              </div>
            </div>

            {/* Right Column: Founder Editorial Portrait Card */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-stodio-border bg-stodio-card group shadow-2xl">
                <Image
                  src="/images/home/madhura-editorial.jpg"
                  alt="Madhura Hawal directing on-ground in the field"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stodio-bg via-transparent to-transparent opacity-90" />
                <div className="absolute bottom-6 left-6 right-6 space-y-1">
                  <TagPill variant="red">Madhura Hawal · Founder</TagPill>
                  <p className="text-xs text-stodio-white font-normal pt-2">
                    On-ground direction and operational execution across remote Himalayan and commercial environments.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SECTION: THREE WAYS WE WORK */}
      <section className="py-24 md:py-36 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <SectionHeading
            number="02"
            tag="Core Offerings"
            title="Three ways we work with businesses."
            subtitle="Tailored specialist capability structured around the actual commercial requirement — from continuous brand growth to operational consulting and standalone film production."
            align="split"
            rightElement={
              <Button href="/services" variant="dark" size="md" icon="upRight">
                Explore All 6 Pillars
              </Button>
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICE_PILLARS.slice(0, 3).map((pillar) => (
              <div
                key={pillar.number}
                className="group rounded-3xl bg-stodio-card border border-stodio-border hover:border-stodio-red/50 hover:bg-stodio-cardHover transition-all duration-500 flex flex-col justify-between overflow-hidden shadow-card"
              >
                {/* Visual Thumbnail */}
                <div className="relative aspect-[16/10] overflow-hidden bg-stodio-surface">
                  <Image
                    src={pillar.image}
                    alt={pillar.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stodio-card via-transparent to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="w-8 h-8 rounded-full bg-stodio-card/80 backdrop-blur-md border border-stodio-border text-xs font-mono text-stodio-red flex items-center justify-center font-bold">
                      {pillar.number}
                    </span>
                  </div>
                </div>

                {/* Content Details */}
                <div className="p-6 md:p-8 flex flex-col justify-between flex-1 space-y-6">
                  <div className="space-y-3">
                    <h3 className="text-xl sm:text-2xl font-medium tracking-tight text-stodio-white group-hover:text-stodio-red transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-stodio-muted font-normal leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  {/* Capabilities List */}
                  <div className="space-y-2 pt-4 border-t border-stodio-border">
                    <span className="text-[10px] font-mono text-stodio-subtle uppercase tracking-wider block">
                      Key Inclusions
                    </span>
                    <ul className="space-y-1.5">
                      {pillar.capabilities.slice(0, 4).map((cap, idx) => (
                        <li key={idx} className="text-xs text-stodio-muted flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-stodio-red flex-shrink-0" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-stodio-border flex items-center justify-between">
                    <span className="text-xs font-mono text-stodio-subtle uppercase tracking-wider group-hover:text-stodio-white transition-colors">
                      View Service Scope
                    </span>
                    <div className="w-7 h-7 rounded-full bg-stodio-surface border border-stodio-border flex items-center justify-center text-stodio-muted group-hover:bg-stodio-red group-hover:text-white transition-all">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SECTION: SELECTED WORK (6 PRIMARY CASE STUDIES) */}
      <section className="py-24 md:py-36 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <SectionHeading
            number="03"
            tag="Selected Proof"
            title="The work is the proof."
            subtitle="Six primary case studies demonstrating how we solve root business, communication, and operational challenges across sectors."
            align="split"
            rightElement={
              <Button href="/work" variant="red" size="md" icon="arrow">
                View All Case Studies
              </Button>
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {CASE_STUDIES.slice(0, 6).map((study, index) => (
              <CaseStudyCard key={study.slug} study={study} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. SECTION: WHERE OUR EXPERIENCE SITS */}
      <section className="py-24 md:py-36 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <SectionHeading
            number="04"
            tag="Sector Depth"
            title="Where our experience sits."
            subtitle="Cross-disciplinary capability deployed across 7 distinct commercial and institutional sectors."
          />
          <SectorBand />
        </div>
      </section>

      {/* 6. SECTION: SELECTED BRANDS MARQUEE */}
      <section className="py-12 bg-stodio-bg">
        <LogoStrip />
      </section>

      {/* 7. SECTION: WORK THAT DOESN'T FIT A STANDARD AGENCY BOX (INDIAN ARMY & COMMUNITY) */}
      <section className="py-24 md:py-36 border-b border-stodio-dashed border-stodio-border bg-stodio-bg relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="rounded-3xl md:rounded-[2.5rem] bg-stodio-card border border-stodio-border p-8 md:p-14 lg:p-16 relative overflow-hidden shadow-2xl">
            {/* Ambient Background Badge */}
            <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-stodio-red/10 rounded-full blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-stodio-red font-semibold">
                    [ 05 ]
                  </span>
                  <TagPill variant="red">Defence & Community</TagPill>
                </div>

                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tighter text-stodio-white leading-tight">
                  Work that doesn’t fit a standard agency box.
                </h2>

                <p className="text-base sm:text-lg text-stodio-muted font-normal leading-relaxed">
                  From ceremonial investiture video shoots for Western Command and 14 Corps institutional films, to commemorative books for the battle of Rezang La and rural women’s hygiene outreach across remote Himalayan settlements — Ārohana works in rigorous, high-stakes environments where generic marketing templates cannot survive.
                </p>

                <div className="pt-4 flex flex-wrap items-center gap-4">
                  <Button href="/army-projects" variant="red" size="md" icon="arrow">
                    Explore Indian Army Projects
                  </Button>
                  <span className="text-xs font-mono text-stodio-subtle uppercase">
                    Western Command · 14 Corps · Fire & Fury
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-stodio-border">
                  <Image
                    src="/images/army/western-command-1.jpg"
                    alt="Western Command Investiture Ceremony"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stodio-bg/80 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 text-[10px] font-mono text-stodio-white uppercase bg-stodio-bg/80 px-2 py-0.5 rounded-full">
                    Ceremonial
                  </span>
                </div>

                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-stodio-border mt-6">
                  <Image
                    src="/images/army/rezang-la-1.jpg"
                    alt="Rezang La War Memorial Book"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stodio-bg/80 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 text-[10px] font-mono text-stodio-white uppercase bg-stodio-bg/80 px-2 py-0.5 rounded-full">
                    Rezang La
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. SECTION: TOURIN TEASER (EXPERIENTIAL TRAVEL BRAND) */}
      <section className="py-24 md:py-36 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Visual Column */}
            <div className="lg:col-span-6 relative aspect-[16/10] sm:aspect-[4/3] rounded-3xl overflow-hidden border border-stodio-border bg-stodio-card group shadow-2xl">
              <Image
                src="/images/tourin/tourin-1.jpg"
                alt="Tourin Experiential Ladakh Travel"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stodio-bg via-transparent to-transparent opacity-80" />
              <div className="absolute top-6 left-6">
                <TagPill variant="red">Ārohana-Built Brand</TagPill>
              </div>
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                <div>
                  <span className="text-xs font-mono text-stodio-red font-semibold uppercase block">
                    Tourin · Ladakh Journeys
                  </span>
                  <p className="text-xs text-stodio-white">
                    15+ verified journeys conducted to date
                  </p>
                </div>
                <span className="text-[10px] font-mono text-stodio-muted bg-stodio-card/80 px-3 py-1 rounded-full border border-stodio-border">
                  High-Altitude Travel
                </span>
              </div>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-stodio-red font-semibold">
                  [ 06 ]
                </span>
                <TagPill>Owned Brand Venture</TagPill>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tighter text-stodio-white leading-tight">
                {TOURIN_PHILOSOPHY.heroHeadline}
              </h2>

              <p className="text-base sm:text-lg text-stodio-muted font-normal leading-relaxed">
                {TOURIN_PHILOSOPHY.heroSubheadline}
              </p>

              <div className="p-6 rounded-2xl bg-stodio-card border border-stodio-border space-y-3">
                <span className="text-xs font-mono text-stodio-red uppercase tracking-wider font-semibold block">
                  The Tourin Difference
                </span>
                <p className="text-xs sm:text-sm text-stodio-muted leading-relaxed">
                  {TOURIN_PHILOSOPHY.whatWeBelieve}
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Button href="/tourin" variant="red" size="md" icon="arrow">
                  Explore Tourin Journeys
                </Button>
                <Button href="/contact" variant="dark" size="md" icon="upRight">
                  Plan a Ladakh Journey
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA SECTION: START A CONVERSATION */}
      <section className="py-24 md:py-36 bg-stodio-bg text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 md:px-12 space-y-8 relative z-10">
          <TagPill variant="red">Let’s Start With Context</TagPill>

          <h2 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tighter text-stodio-white leading-[1.05]">
            Have a brand, hospitality or production challenge?
          </h2>

          <p className="text-base sm:text-xl text-stodio-muted font-normal max-w-2xl mx-auto leading-relaxed">
            Let’s start with what you’re trying to solve or build, not a cookie-cutter agency proposal.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Button href="/contact" variant="red" size="lg" icon="arrow">
              Start a Conversation
            </Button>
            <Button
              href={`tel:${SITE_METADATA.contact.phone}`}
              variant="dark"
              size="lg"
              icon="upRight"
            >
              Call: {SITE_METADATA.contact.displayPhone}
            </Button>
          </div>

          <div className="pt-8 flex items-center justify-center gap-6 text-xs font-mono text-stodio-subtle uppercase">
            <span>Direct Founder Access</span>
            <span>·</span>
            <span>No Generic Jargon</span>
            <span>·</span>
            <span>Proof Over Claims</span>
          </div>
        </div>
      </section>
    </div>
  );
}
