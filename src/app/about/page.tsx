'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Sparkles, MapPin, CheckCircle2, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { TagPill } from '@/components/ui/TagPill';
import { useCmsStore } from '@/lib/cmsStore';
import { SEED_ABOUT_PAGE } from '@/data/seed-cms';
import { ScrollDrift } from '@/components/motion/ScrollDrift';
import { ParallaxLayer } from '@/components/motion/ParallaxLayer';
import { ZeroGHoverCard } from '@/components/motion/ZeroGHoverCard';
import { AntigravityFloat } from '@/components/motion/AntigravityFloat';

export default function AboutPage() {
  const { about } = useCmsStore();

  const currentAbout = about || SEED_ABOUT_PAGE;

  return (
    <article className="space-y-0 text-stodio-white bg-stodio-bg selection:bg-stodio-red selection:text-white text-left">
      {/* 1. HERO SECTION — FOUNDER STORY & PHILOSOPHY */}
      <section className="py-14 sm:py-20 md:py-32 border-b border-stodio-dashed border-stodio-border bg-stodio-bg relative overflow-hidden text-left">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-left">
          {/* Left Column (Text & Content Area) */}
          <div className="space-y-6 sm:space-y-8 text-left">
            <ScrollDrift direction="up" distance={25} duration={1} delay={0.05}>
              <div className="flex flex-wrap items-center justify-start gap-2 sm:gap-3">
                <span className="text-xs font-mono text-stodio-red font-semibold whitespace-nowrap shrink-0">[ 01 ]</span>
                <TagPill variant="red">Founder Story & Philosophy</TagPill>
                <span className="text-xs font-mono text-stodio-muted uppercase hidden sm:inline whitespace-nowrap shrink-0">
                  Madhura Hawal
                </span>
              </div>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={45} duration={1.2} delay={0.15}>
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tighter text-stodio-white leading-[1.12] sm:leading-[1.08] text-balance text-left w-full break-words">
                The road to Ārohana was anything but straight.
              </h1>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={35} duration={1.2} delay={0.25}>
              <div className="space-y-4 sm:space-y-6 text-sm sm:text-base md:text-lg text-stodio-muted font-normal leading-relaxed text-left w-full break-words">
                <p className="text-left">
                  I built it after spending years inside businesses — learning what makes them work, what makes them struggle, and what people see only after they become responsible for the whole thing.
                </p>
                <p className="text-stodio-white font-medium text-left">
                  Today, Ārohana brings together that experience with strategy, communication, creativity and execution — for businesses that are serious about what they are building.
                </p>
              </div>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={25} duration={1.2} delay={0.35}>
              <div className="pt-2 sm:pt-4 flex flex-wrap items-center justify-start gap-3 sm:gap-4">
                <Button href="/contact" variant="red" size="md" icon="arrow">
                  Start a conversation
                </Button>
                <Button href="/work" variant="dark" size="md" icon="upRight">
                  See our work
                </Button>
              </div>
            </ScrollDrift>
          </div>

          {/* Right Column (Standardized Media & Profile Card) */}
          <div className="w-full">
            <ScrollDrift direction="up" distance={50} duration={1.3} delay={0.2}>
              <ParallaxLayer speed={0.15}>
                <ZeroGHoverCard
                  enableMagneticTilt={true}
                  maxTilt={5}
                  hoverScale={1.03}
                  hoverY={-8}
                  idleFloat={true}
                  idleAmplitude={5}
                  idleDuration={6.5}
                >
                  <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-stodio-border bg-stodio-card group shadow-2xl">
                    <Image
                      src="/images/about/madhura-portrait.jpg"
                      alt="Madhura Hawal, Founder of Ārohana"
                      fill
                      priority
                      className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 40vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90" />
                    <div className="absolute bottom-6 left-6 right-6 space-y-1 text-left">
                      <TagPill variant="red">Madhura Hawal · Founder</TagPill>
                      <p className="text-xs text-white font-normal pt-2">
                        Founder & Principal Consultant, Ārohana Consultancy · Goa · Kolhapur · Delhi · Ladakh
                      </p>
                    </div>
                  </div>
                </ZeroGHoverCard>
              </ParallaxLayer>
            </ScrollDrift>
          </div>
        </div>
      </section>

      {/* 2. CHAPTER 1: IT STARTED WITH HOSPITALITY (Stacked Full-Width Layout) */}
      <section className="py-14 sm:py-20 md:py-32 border-b border-stodio-dashed border-stodio-border bg-stodio-bg relative overflow-hidden text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-8 sm:space-y-12 text-left">
          {/* Header & Narrative Area */}
          <div className="space-y-6 sm:space-y-8 text-left w-full">
            <ScrollDrift direction="up" distance={25} duration={1} delay={0.05}>
              <div className="flex flex-wrap items-center justify-start gap-2 sm:gap-3">
                <span className="text-xs font-mono text-stodio-red font-semibold whitespace-nowrap shrink-0">[ 02 ]</span>
                <TagPill>Chapter One</TagPill>
                <span className="text-xs font-mono text-stodio-muted uppercase hidden sm:inline whitespace-nowrap shrink-0">
                  Hospitality Roots
                </span>
              </div>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={45} duration={1.2} delay={0.15}>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stodio-white leading-tight text-balance text-left w-full break-words">
                It Started With Hospitality
              </h2>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={35} duration={1.2} delay={0.25}>
              <div className="space-y-4 sm:space-y-6 text-sm sm:text-base md:text-lg text-stodio-muted font-normal leading-relaxed text-left w-full break-words">
                <p className="text-left">
                  My first world was hospitality.
                </p>
                <p className="text-left">
                  I studied Hospitality Management in Muscat before completing my degree in Goa. While I was studying in Goa, I was selected among the Top 13 finalists from the West Zone for Femina Miss India — an unexpected opportunity that took me into a completely different world and taught me a great deal about confidence, communication and being comfortable outside my comfort zone. Not long after, I was selected as one of just 16 students from across India for the Taj Management Training Programme.
                </p>
                <p className="text-left">
                  Over the years, I worked in Muscat, returned to Kolhapur and eventually decided to build something of my own — <strong className="text-stodio-white font-semibold">Mother India Cafe</strong>.
                </p>
                <p className="text-left">
                  Running a café teaches you things no business textbook can quite prepare you for. You learn about people, margins, suppliers, staff, customers, bad days, good days and the uncomfortable reality that every decision eventually shows up in the numbers.
                </p>
                <p className="text-left">
                  While the café was still running, another opportunity took me to Goa. I joined Passcode Hospitality as Operations Head and worked on two upcoming restaurants, Pings Bia Hoi and Jamun.
                </p>
                <p className="text-left">
                  That experience took me deeper into the machinery behind a hospitality business — not just how a brand looks, but how an experience is actually built.
                </p>
                <p className="text-left">
                  Later, I moved into institutional business and sales with Latambarcem Brewers Private Limited, working across Goa and Delhi. It gave me another perspective on business: relationships, commercial thinking, negotiation and growth.
                </p>
                <p className="text-stodio-white font-medium text-left">
                  By then, I had understood something that would eventually become central to Ārohana: a business can have a great-looking brand and still have a problem underneath it. And sometimes what looks like a marketing problem isn’t a marketing problem at all.
                </p>
              </div>
            </ScrollDrift>
          </div>

          {/* Principle Callout Box */}
          <ScrollDrift direction="up" distance={30} duration={1.2} delay={0.25} className="w-full p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl bg-stodio-surface border border-stodio-border space-y-3 shadow-card text-left">
            <p className="text-base sm:text-xl md:text-2xl text-stodio-white font-bold tracking-tight leading-snug text-left break-words">
              &ldquo;A business can have a great-looking brand and still have a problem underneath it. And sometimes what looks like a marketing problem isn’t a marketing problem at all.&rdquo;
            </p>
          </ScrollDrift>

          {/* 3-Image Horizontal Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 pt-2 sm:pt-4 text-left">
            {[
              {
                src: '/images/about/mother-india-cafe.jpg',
                alt: 'Mother India Cafe in Kolhapur',
                tag: 'Mother India Cafe · Kolhapur',
                caption: 'Entrepreneurship, kitchen SOPs, margins & ground operational realities.',
              },
              {
                src: '/images/about/hospitality-muscat.jpg',
                alt: 'Hospitality Management in Muscat and Goa',
                tag: 'Muscat & Goa Foundations',
                caption: 'Formal hospitality training, Taj Management Programme & high-pace environments.',
              },
              {
                src: '/images/about/passcode-ops.jpg',
                alt: 'Passcode Hospitality and Latambarcem Operations',
                tag: 'Passcode & Latambarcem',
                caption: 'Heading operations for Pings Bia Hoi & Jamun; institutional brewery sales across Goa & Delhi.',
              },
            ].map((item, idx) => (
              <ScrollDrift key={idx} direction="up" distance={40} duration={1.2} delay={0.15 + idx * 0.1}>
                <ZeroGHoverCard
                  hoverScale={1.03}
                  hoverY={-6}
                  idleFloat={true}
                  idleAmplitude={4}
                  idleDuration={5.5 + idx * 0.6}
                  className="w-full h-full"
                >
                  <div className="group flex flex-col rounded-2xl sm:rounded-3xl overflow-hidden bg-stodio-card border border-stodio-border hover:border-stodio-red/50 transition-all duration-400 ease-editorial shadow-card h-full text-left">
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-stodio-surface">
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                      <span className="absolute bottom-3 left-3 text-[10px] font-mono uppercase tracking-wider bg-black/75 text-white px-2.5 py-1 rounded-full border border-white/20 backdrop-blur-md shadow-sm whitespace-nowrap">
                        {item.tag}
                      </span>
                    </div>
                    <div className="p-4 sm:p-5 flex-1 flex items-center text-left">
                      <p className="text-xs text-stodio-muted leading-relaxed font-mono group-hover:text-stodio-white transition-colors text-left break-words">
                        {item.caption}
                      </p>
                    </div>
                  </div>
                </ZeroGHoverCard>
              </ScrollDrift>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CHAPTER 2: THERE WERE A FEW UNEXPECTED DETOURS (2-Column Layout) */}
      <section className="py-14 sm:py-20 md:py-32 border-b border-stodio-dashed border-stodio-border bg-stodio-bg relative overflow-hidden text-left">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-left">
          {/* Left Column (Text & Content Area) */}
          <div className="space-y-6 sm:space-y-8 text-left">
            <ScrollDrift direction="up" distance={25} duration={1} delay={0.05}>
              <div className="flex flex-wrap items-center justify-start gap-2 sm:gap-3">
                <span className="text-xs font-mono text-stodio-red font-semibold whitespace-nowrap shrink-0">[ 03 ]</span>
                <TagPill>Chapter Two</TagPill>
                <span className="text-xs font-mono text-stodio-muted uppercase hidden sm:inline whitespace-nowrap shrink-0">
                  The Strategic Pivot
                </span>
              </div>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={45} duration={1.2} delay={0.15}>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stodio-white leading-tight text-balance text-left w-full break-words">
                There Were a Few Unexpected Detours
              </h2>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={35} duration={1.2} delay={0.25}>
              <div className="space-y-4 sm:space-y-6 text-sm sm:text-base md:text-lg text-stodio-muted font-normal leading-relaxed text-left w-full break-words">
                <p className="text-left">
                  And then, like it did for so many people, COVID changed the direction of things.
                </p>
                <p className="text-left">
                  The café had to close. My work in hospitality was disrupted. What came next wasn’t a carefully planned five-year strategy. It was the beginning of a different kind of work.
                </p>
                <p className="text-stodio-white font-medium text-left">
                  That work gradually became Ārohana — bridging strategic commercial thinking, creative execution, and on-ground operational problem solving.
                </p>
              </div>
            </ScrollDrift>
          </div>

          {/* Right Column (Standardized Media Card) */}
          <div className="w-full">
            <ScrollDrift direction="up" distance={50} duration={1.3} delay={0.2}>
              <ParallaxLayer speed={0.12}>
                <ZeroGHoverCard
                  enableMagneticTilt={true}
                  maxTilt={5}
                  hoverScale={1.03}
                  hoverY={-8}
                  idleFloat={true}
                  idleAmplitude={4}
                  idleDuration={6.5}
                >
                  <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-stodio-border bg-stodio-card group shadow-2xl">
                    <Image
                      src="/images/about/covid-pivot.jpg"
                      alt="The transition and pivot towards Ārohana"
                      fill
                      className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 40vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90" />
                    <div className="absolute bottom-6 left-6 right-6 space-y-1 text-left">
                      <TagPill variant="red">The Strategic Pivot</TagPill>
                      <p className="text-xs text-white font-normal pt-2">
                        Transition from ground hospitality operations to strategic brand and business consulting.
                      </p>
                    </div>
                  </div>
                </ZeroGHoverCard>
              </ParallaxLayer>
            </ScrollDrift>
          </div>
        </div>
      </section>

      {/* 4. CHAPTER 3: AND THEN, THE WORK GOT INTERESTING (Stacked Full-Width Layout) */}
      <section className="py-14 sm:py-20 md:py-32 border-b border-stodio-dashed border-stodio-border bg-stodio-bg relative overflow-hidden text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-8 sm:space-y-12 text-left">
          {/* Header & Narrative Area */}
          <div className="space-y-6 sm:space-y-8 text-left w-full">
            <ScrollDrift direction="up" distance={25} duration={1} delay={0.05}>
              <div className="flex flex-wrap items-center justify-start gap-2 sm:gap-3">
                <span className="text-xs font-mono text-stodio-red font-semibold whitespace-nowrap shrink-0">[ 04 ]</span>
                <TagPill>Chapter Three</TagPill>
                <span className="text-xs font-mono text-stodio-muted uppercase hidden sm:inline whitespace-nowrap shrink-0">
                  Defence & Special Briefs
                </span>
              </div>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={45} duration={1.2} delay={0.15}>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stodio-white leading-tight text-balance text-left w-full break-words">
                And Then, The Work Got Interesting
              </h2>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={35} duration={1.2} delay={0.25}>
              <div className="space-y-4 sm:space-y-6 text-sm sm:text-base md:text-lg text-stodio-muted font-normal leading-relaxed text-left w-full break-words">
                <p className="text-left">
                  What began with digital marketing projects slowly expanded across restaurants, resorts, real-estate businesses, healthcare brands, consumer businesses, and entertainment companies.
                </p>
                <p className="text-left">
                  Sometimes the requirement was brand strategy, digital presence, film production, or menu re-engineering. And sometimes the brief took us somewhere completely unexpected.
                </p>
                <p className="text-left">
                  In Ladakh, we worked on projects associated with the Indian Army, including 14 Corps, Fire & Fury Corps, Operation Sadbhavana, Operation Sampark, Western Command, and 12 Rashtriya Rifles.
                </p>
                <p className="text-left">
                  These were briefs where the environment, audience, protocol, and operational reality demanded a completely different level of discipline, sensitivity, and execution.
                </p>
              </div>
            </ScrollDrift>
          </div>

          {/* Principle Callout Box */}
          <ScrollDrift direction="up" distance={30} duration={1.2} delay={0.25} className="w-full p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl bg-stodio-surface border border-stodio-border space-y-3 shadow-card text-left">
            <p className="text-base sm:text-xl md:text-2xl text-stodio-white font-bold tracking-tight leading-snug text-left break-words">
              &ldquo;You cannot create meaningful communication without understanding the people, the environment and the reality behind it.&rdquo;
            </p>
          </ScrollDrift>

          {/* 3-Image Horizontal Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 pt-2 sm:pt-4 text-left">
            {[
              {
                src: '/images/about/ladakh-field.jpg',
                alt: 'High-altitude production in Ladakh',
                tag: 'Ladakh Field Direction',
                caption: '14,000 ft production, corps HQ documentation & institutional protocol.',
              },
              {
                src: '/images/case-studies/she-hero.jpg',
                alt: 'SHE Sadbhavana Community Initiative',
                tag: 'SHE Sadbhavana Initiative',
                caption: 'Community health & hygiene empowerment across remote border villages in Ladakh.',
              },
              {
                src: '/images/army/western-command-1.jpg',
                alt: 'Western Command Investiture Ceremony Documentation',
                tag: 'Western Command Ceremonials',
                caption: 'Investiture ceremony shoot direction, sound choreography & master film.',
              },
            ].map((item, idx) => (
              <ScrollDrift key={idx} direction="up" distance={40} duration={1.2} delay={0.15 + idx * 0.1}>
                <ZeroGHoverCard
                  hoverScale={1.03}
                  hoverY={-6}
                  idleFloat={true}
                  idleAmplitude={4}
                  idleDuration={5.5 + idx * 0.6}
                  className="w-full h-full"
                >
                  <div className="group flex flex-col rounded-2xl sm:rounded-3xl overflow-hidden bg-stodio-card border border-stodio-border hover:border-stodio-red/50 transition-all duration-400 ease-editorial shadow-card h-full text-left">
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-stodio-surface">
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                      <span className="absolute bottom-3 left-3 text-[10px] font-mono uppercase tracking-wider bg-black/75 text-white px-2.5 py-1 rounded-full border border-white/20 backdrop-blur-md shadow-sm whitespace-nowrap">
                        {item.tag}
                      </span>
                    </div>
                    <div className="p-4 sm:p-5 flex-1 flex items-center text-left">
                      <p className="text-xs text-stodio-muted leading-relaxed font-mono group-hover:text-stodio-white transition-colors text-left break-words">
                        {item.caption}
                      </p>
                    </div>
                  </div>
                </ZeroGHoverCard>
              </ScrollDrift>
            ))}
          </div>

          <ScrollDrift direction="up" distance={25} duration={1.2} delay={0.35} className="pt-2 text-left">
            <Button href="/army-projects" variant="red" size="md" icon="arrow">
              Explore defence & institutional projects
            </Button>
          </ScrollDrift>
        </div>
      </section>

      {/* 5. CHAPTER 4: WHERE ĀROHANA STANDS TODAY (2-Column Layout) */}
      <section className="py-14 sm:py-20 md:py-32 border-b border-stodio-dashed border-stodio-border bg-stodio-bg relative overflow-hidden text-left">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-left">
          {/* Left Column (Text & Content Area) */}
          <div className="space-y-6 sm:space-y-8 text-left">
            <ScrollDrift direction="up" distance={25} duration={1} delay={0.05}>
              <div className="flex flex-wrap items-center justify-start gap-2 sm:gap-3">
                <span className="text-xs font-mono text-stodio-red font-semibold whitespace-nowrap shrink-0">[ 05 ]</span>
                <TagPill>Chapter Four</TagPill>
                <span className="text-xs font-mono text-stodio-muted uppercase hidden sm:inline whitespace-nowrap shrink-0">
                  Where We Stand
                </span>
              </div>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={45} duration={1.2} delay={0.15}>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stodio-white leading-tight text-balance text-left w-full break-words">
                Where Ārohana Stands Today
              </h2>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={35} duration={1.2} delay={0.25}>
              <div className="space-y-4 sm:space-y-6 text-sm sm:text-base md:text-lg text-stodio-muted font-normal leading-relaxed text-left w-full break-words">
                <p className="text-left">
                  What remains constant is the standard: clear thinking, sector-aware strategy, strong creative work and disciplined execution — brought together to make the business more visible, more relevant and more valuable to the people it is trying to reach.
                </p>
                <p className="text-left">
                  We work with businesses at points where a standard agency approach is not enough — when a brand needs sharper positioning, a stronger market presence, a more deliberate digital strategy, or when operations and brand must align.
                </p>
                <p className="text-stodio-white font-medium text-left">
                  Today, Ārohana sits firmly at the intersection of brand thinking, business understanding and execution.
                </p>
              </div>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={25} duration={1.2} delay={0.35}>
              <div className="pt-2 flex flex-wrap items-center justify-start gap-3 sm:gap-4">
                <Button href="/services" variant="white" size="md" icon="upRight">
                  Explore Three Ways We Work
                </Button>
              </div>
            </ScrollDrift>
          </div>

          {/* Right Column (Standardized Media Card) */}
          <div className="w-full">
            <ScrollDrift direction="up" distance={50} duration={1.3} delay={0.2}>
              <ParallaxLayer speed={0.12}>
                <ZeroGHoverCard
                  enableMagneticTilt={true}
                  maxTilt={5}
                  hoverScale={1.03}
                  hoverY={-8}
                  idleFloat={true}
                  idleAmplitude={4}
                  idleDuration={6.5}
                >
                  <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-stodio-border bg-stodio-card group shadow-2xl">
                    <Image
                      src="/images/about/arohana-today.jpg"
                      alt="Where Ārohana stands today"
                      fill
                      className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 40vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90" />
                    <div className="absolute bottom-6 left-6 right-6 space-y-1 text-left">
                      <TagPill variant="red">Ārohana Today</TagPill>
                      <p className="text-xs text-white font-normal pt-2">
                        Brand Strategy, Digital Systems, Production & Ground Execution.
                      </p>
                    </div>
                  </div>
                </ZeroGHoverCard>
              </ParallaxLayer>
            </ScrollDrift>
          </div>
        </div>
      </section>

      {/* 6. CLOSING & CALL TO ACTION */}
      <section className="py-14 sm:py-20 md:py-32 bg-stodio-bg relative overflow-hidden text-left">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-left">
          {/* Left Column (Text & Action Area) */}
          <div className="space-y-6 sm:space-y-8 text-left">
            <ScrollDrift direction="up" distance={25} duration={1} delay={0.05}>
              <div className="flex flex-wrap items-center justify-start gap-2 sm:gap-3">
                <span className="text-xs font-mono text-stodio-red font-semibold whitespace-nowrap shrink-0">[ 06 ]</span>
                <AntigravityFloat amplitude={4} duration={6}>
                  <TagPill variant="red">The Standard</TagPill>
                </AntigravityFloat>
              </div>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={45} duration={1.2} delay={0.15}>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-stodio-white leading-[1.12] sm:leading-[1.08] text-balance text-left w-full break-words">
                A brand is only as strong as the thinking behind it.
              </h2>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={35} duration={1.2} delay={0.25}>
              <div className="space-y-4 w-full text-left">
                <p className="text-sm sm:text-base md:text-lg text-stodio-muted font-normal leading-relaxed text-left break-words">
                  That thinking comes from years of being inside businesses — building, running, selling, solving and starting again. Today, it is what we bring to the businesses we work with.
                </p>
                <p className="text-base sm:text-lg md:text-xl text-stodio-white font-medium pt-2 text-left break-words">
                  If you’re building something worth building, let’s talk.
                </p>
              </div>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={25} duration={1.2} delay={0.35}>
              <div className="pt-2 sm:pt-4 flex flex-wrap items-center justify-start gap-3 sm:gap-4">
                <Button href="/contact" variant="red" size="lg" icon="arrow">
                  Start a conversation
                </Button>
                <Button href="/work" variant="dark" size="lg" icon="upRight">
                  See our work
                </Button>
              </div>
            </ScrollDrift>
          </div>

          {/* Right Column (Standardized Founder Direct & Credibility Card) */}
          <div className="w-full">
            <ScrollDrift direction="up" distance={50} duration={1.3} delay={0.2}>
              <ParallaxLayer speed={0.12}>
                <ZeroGHoverCard
                  enableMagneticTilt={true}
                  maxTilt={4}
                  hoverScale={1.02}
                  hoverY={-6}
                  idleFloat={true}
                  idleAmplitude={4}
                  idleDuration={6.5}
                >
                  <div className="p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl bg-stodio-card border border-stodio-border space-y-6 shadow-2xl text-left relative overflow-hidden">
                    <div className="space-y-2">
                      <span className="text-xs font-mono text-stodio-red uppercase tracking-wider block font-semibold">
                        Direct Engagement
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold text-stodio-white tracking-tight break-words">
                        Work Directly With Leadership
                      </h3>
                      <p className="text-xs sm:text-sm text-stodio-muted font-normal leading-relaxed break-words">
                        No account management layers or outsourced junior delegates. Direct access to principal leadership across strategy, production, and rollout.
                      </p>
                    </div>

                    <div className="space-y-3 pt-4 border-t border-stodio-border">
                      <div className="flex items-center gap-3 text-xs sm:text-sm text-stodio-white font-medium break-all">
                        <Mail className="w-4 h-4 text-stodio-red flex-shrink-0" />
                        <a href="mailto:founder@byarohana.com" className="hover:text-stodio-red transition-colors">
                          founder@byarohana.com
                        </a>
                      </div>
                      <div className="flex items-center gap-3 text-xs sm:text-sm text-stodio-white font-medium">
                        <Phone className="w-4 h-4 text-stodio-red flex-shrink-0" />
                        <a href="tel:+918380092241" className="hover:text-stodio-red transition-colors">
                          +91 8380092241
                        </a>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-stodio-border flex flex-wrap gap-2 text-[10px] sm:text-[11px] font-mono text-stodio-muted uppercase">
                      <span className="px-2.5 py-1 rounded-full bg-stodio-surface border border-stodio-border whitespace-nowrap">
                        Direct Founder Access
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-stodio-surface border border-stodio-border whitespace-nowrap">
                        Founder-Led Advisory
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-stodio-surface border border-stodio-border whitespace-nowrap">
                        Proof Over Claims
                      </span>
                    </div>
                  </div>
                </ZeroGHoverCard>
              </ParallaxLayer>
            </ScrollDrift>
          </div>
        </div>
      </section>
    </article>
  );
}
