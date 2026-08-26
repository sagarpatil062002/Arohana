'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Sparkles, MapPin, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { TagPill } from '@/components/ui/TagPill';
import { useCmsStore } from '@/lib/cmsStore';
import { SEED_ABOUT_PAGE } from '@/data/seed-cms';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { StaggerContainer, StaggerItem } from '@/components/motion/StaggerContainer';
import { ParallaxImage } from '@/components/motion/ParallaxImage';

export default function AboutPage() {
  const { about } = useCmsStore();

  const currentAbout = about || SEED_ABOUT_PAGE;

  return (
    <article className="space-y-0 text-stodio-white bg-stodio-bg selection:bg-stodio-red selection:text-white">
      {/* 1. HERO SECTION */}
      <section className="pt-10 pb-20 md:pb-28 border-b border-stodio-dashed border-stodio-border">
        <div className="max-w-4xl mx-auto px-6 md:px-12 space-y-8">
          <div className="space-y-6">
            <ScrollReveal variant="slide-up" duration={700} className="flex items-center gap-3">
              <span className="text-xs font-mono text-stodio-red font-semibold">[ 01 ]</span>
              <TagPill variant="red">Founder Story & Philosophy</TagPill>
              <span className="text-xs font-mono text-stodio-muted uppercase hidden sm:inline">
                Madhura Hawal
              </span>
            </ScrollReveal>

            <ScrollReveal variant="slide-up" delay={50} duration={750}>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-bold tracking-tighter text-stodio-white leading-[1.08] text-balance">
                The road to Ārohana was anything but straight.
              </h1>
            </ScrollReveal>

            <div className="space-y-4 text-lg sm:text-xl md:text-2xl text-stodio-muted font-normal leading-relaxed pt-2">
              <ScrollReveal variant="slide-up" delay={100} duration={700}>
                <p>
                  I built it after spending years inside businesses — learning what makes them work, what makes them struggle, and what people see only after they become responsible for the whole thing.
                </p>
              </ScrollReveal>

              <ScrollReveal variant="slide-up" delay={150} duration={700}>
                <p className="text-stodio-white font-medium">
                  Today, Ārohana brings together that experience with strategy, communication, creativity and execution — for businesses that are serious about what they are building.
                </p>
              </ScrollReveal>
            </div>
          </div>

          {/* Full-width editorial natural portrait of Madhura with Parallax */}
          <ScrollReveal variant="scale-up" delay={200} duration={850} className="pt-6">
            <ParallaxImage speed={0.06} maxOffset={20} className="rounded-3xl md:rounded-[2.5rem]">
              <div className="relative aspect-[16/10] sm:aspect-[16/9] md:aspect-[21/10] w-full rounded-3xl md:rounded-[2.5rem] border border-stodio-border overflow-hidden bg-stodio-card shadow-2xl group">
                <Image
                  src="/images/about/madhura-portrait.jpg"
                  alt="Madhura Hawal, Founder of Ārohana"
                  fill
                  priority
                  className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 1200px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 md:bottom-8 md:left-8 md:right-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <TagPill variant="red">Madhura Hawal</TagPill>
                    <p className="text-sm text-white font-medium mt-2">
                      Founder & Principal Consultant, Ārohana Consultancy
                    </p>
                  </div>
                  <span className="text-xs font-mono text-white/90 bg-black/60 px-4 py-1.5 rounded-full border border-white/20 backdrop-blur-md">
                    Goa · Kolhapur · Delhi · Ladakh
                  </span>
                </div>
              </div>
            </ParallaxImage>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. CHAPTER 1: IT STARTED WITH HOSPITALITY */}
      <section className="py-20 md:py-32 border-b border-stodio-dashed border-stodio-border">
        <div className="max-w-4xl mx-auto px-6 md:px-12 space-y-12">
          <div className="space-y-6">
            <ScrollReveal variant="slide-up" duration={700} className="flex items-center gap-3">
              <span className="text-xs font-mono text-stodio-red font-semibold">[ 02 ]</span>
              <span className="text-xs font-mono uppercase tracking-widest text-stodio-muted">Chapter One</span>
            </ScrollReveal>

            <ScrollReveal variant="slide-up" delay={50} duration={750}>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stodio-white leading-tight">
                It Started With Hospitality
              </h2>
            </ScrollReveal>

            <div className="space-y-6 text-base sm:text-lg md:text-xl text-stodio-muted font-normal leading-relaxed">
              <ScrollReveal variant="slide-up" duration={650}>
                <p>
                  My first world was hospitality.
                </p>
              </ScrollReveal>

              <ScrollReveal variant="slide-up" duration={650}>
                <p>
                  I studied Hospitality Management in Muscat before completing my degree in Goa. While I was studying in Goa, I was selected among the Top 13 finalists from the West Zone for Femina Miss India — an unexpected opportunity that took me into a completely different world and taught me a great deal about confidence, communication and being comfortable outside my comfort zone. Not long after, I was selected as one of just 16 students from across India for the Taj Management Training Programme.
                </p>
              </ScrollReveal>

              <ScrollReveal variant="slide-up" duration={650}>
                <p>
                  Over the years, I worked in Muscat, returned to Kolhapur and eventually decided to build something of my own — <strong className="text-stodio-white font-semibold">Mother India Cafe</strong>.
                </p>
              </ScrollReveal>

              <ScrollReveal variant="slide-up" duration={650}>
                <p>
                  Running a café teaches you things no business textbook can quite prepare you for. You learn about people, margins, suppliers, staff, customers, bad days, good days and the uncomfortable reality that every decision eventually shows up in the numbers.
                </p>
              </ScrollReveal>

              <ScrollReveal variant="slide-up" duration={650}>
                <p>
                  While the café was still running, another opportunity took me to Goa. I joined Passcode Hospitality as Operations Head and worked on two upcoming restaurants, Pings Bia Hoi and Jamun.
                </p>
              </ScrollReveal>

              <ScrollReveal variant="slide-up" duration={650}>
                <p>
                  That experience took me deeper into the machinery behind a hospitality business — not just how a brand looks, but how an experience is actually built.
                </p>
              </ScrollReveal>

              <ScrollReveal variant="slide-up" duration={650}>
                <p>
                  Later, I moved into institutional business and sales with Latambarcem Brewers Private Limited, working across Goa and Delhi. It gave me another perspective on business: relationships, commercial thinking, negotiation and growth.
                </p>
              </ScrollReveal>

              <ScrollReveal variant="slide-up" duration={650}>
                <p className="text-stodio-white font-medium">
                  By then, I had understood something that would eventually become central to Ārohana: a business can have a great-looking brand and still have a problem underneath it. And sometimes what looks like a marketing problem isn’t a marketing problem at all.
                </p>
              </ScrollReveal>
            </div>
          </div>

          {/* Pull Quote Pause */}
          <ScrollReveal variant="slide-up" duration={750} className="my-10 p-8 sm:p-12 rounded-3xl bg-stodio-surface border border-stodio-border shadow-card">
            <blockquote className="text-xl sm:text-2xl md:text-3xl font-medium tracking-tight text-stodio-white leading-snug">
              “A business can have a great-looking brand and still have a problem underneath it. And sometimes what looks like a marketing problem isn’t a marketing problem at all.”
            </blockquote>
          </ScrollReveal>

          {/* Visual Pause: 3 Authentic Images with Stagger Container */}
          <StaggerContainer staggerDelay={100} className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            <StaggerItem index={0}>
              <div className="space-y-3">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-stodio-border bg-stodio-card group shadow-md">
                  <Image
                    src="/images/about/mother-india-cafe.jpg"
                    alt="Mother India Cafe in Kolhapur"
                    fill
                    className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 text-[10px] font-mono text-white uppercase bg-black/60 px-2.5 py-1 rounded-full backdrop-blur-md">
                    Mother India Cafe · Kolhapur
                  </span>
                </div>
                <p className="text-xs text-stodio-subtle font-mono">
                  Entrepreneurship, daily kitchen margins & ground reality.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem index={1}>
              <div className="space-y-3">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-stodio-border bg-stodio-card group shadow-md">
                  <Image
                    src="/images/about/hospitality-muscat.jpg"
                    alt="Hospitality in Muscat & Goa"
                    fill
                    className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 text-[10px] font-mono text-white uppercase bg-black/60 px-2.5 py-1 rounded-full backdrop-blur-md">
                    Muscat & Goa
                  </span>
                </div>
                <p className="text-xs text-stodio-subtle font-mono">
                  Hospitality management, service SOPs & training.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem index={2}>
              <div className="space-y-3">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-stodio-border bg-stodio-card group shadow-md">
                  <Image
                    src="/images/about/passcode-ops.jpg"
                    alt="Passcode Hospitality operations"
                    fill
                    className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 text-[10px] font-mono text-white uppercase bg-black/60 px-2.5 py-1 rounded-full backdrop-blur-md">
                    Passcode Operations
                  </span>
                </div>
                <p className="text-xs text-stodio-subtle font-mono">
                  Pings Bia Hoi & Jamun: Floor machinery & pre-opening.
                </p>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* 3. CHAPTER 2: THERE WERE A FEW UNEXPECTED DETOURS */}
      <section className="py-20 md:py-32 border-b border-stodio-dashed border-stodio-border">
        <div className="max-w-4xl mx-auto px-6 md:px-12 space-y-10">
          <div className="space-y-6">
            <ScrollReveal variant="slide-up" duration={700} className="flex items-center gap-3">
              <span className="text-xs font-mono text-stodio-red font-semibold">[ 03 ]</span>
              <span className="text-xs font-mono uppercase tracking-widest text-stodio-muted">Chapter Two</span>
            </ScrollReveal>

            <ScrollReveal variant="slide-up" delay={50} duration={750}>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stodio-white leading-tight">
                There Were a Few Unexpected Detours
              </h2>
            </ScrollReveal>

            <div className="space-y-6 text-base sm:text-lg md:text-xl text-stodio-muted font-normal leading-relaxed">
              <ScrollReveal variant="slide-up" duration={650}>
                <p>
                  And then, like it did for so many people, COVID changed the direction of things.
                </p>
              </ScrollReveal>

              <ScrollReveal variant="slide-up" duration={650}>
                <p>
                  The café had to close. My work in hospitality was disrupted. What came next wasn’t a carefully planned five-year strategy. It was the beginning of a different kind of work.
                </p>
              </ScrollReveal>

              <ScrollReveal variant="slide-up" duration={650}>
                <p className="text-stodio-white font-medium">
                  That work gradually became Ārohana.
                </p>
              </ScrollReveal>
            </div>
          </div>

          {/* Understated Personal/Work Visual */}
          <ScrollReveal variant="scale-up" delay={100} duration={800}>
            <ParallaxImage speed={0.05} maxOffset={15} className="rounded-3xl">
              <div className="relative aspect-[16/9] sm:aspect-[21/9] rounded-3xl overflow-hidden border border-stodio-border bg-stodio-card group shadow-xl">
                <Image
                  src="/images/about/covid-pivot.jpg"
                  alt="The transition and pivot towards Ārohana"
                  fill
                  className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 900px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                  <span className="text-xs font-mono text-white uppercase bg-black/60 px-3 py-1 rounded-full border border-white/20 backdrop-blur-md">
                    The Pivot · From Ground Operations to Strategic Consulting
                  </span>
                </div>
              </div>
            </ParallaxImage>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. CHAPTER 3: AND THEN, THE WORK GOT INTERESTING */}
      <section className="py-20 md:py-32 border-b border-stodio-dashed border-stodio-border">
        <div className="max-w-4xl mx-auto px-6 md:px-12 space-y-12">
          <div className="space-y-6">
            <ScrollReveal variant="slide-up" duration={700} className="flex items-center gap-3">
              <span className="text-xs font-mono text-stodio-red font-semibold">[ 04 ]</span>
              <span className="text-xs font-mono uppercase tracking-widest text-stodio-muted">Chapter Three</span>
            </ScrollReveal>

            <ScrollReveal variant="slide-up" delay={50} duration={750}>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stodio-white leading-tight">
                And Then, The Work Got Interesting
              </h2>
            </ScrollReveal>

            <div className="space-y-6 text-base sm:text-lg md:text-xl text-stodio-muted font-normal leading-relaxed">
              <ScrollReveal variant="slide-up" duration={650}>
                <p>
                  What began with digital marketing projects slowly expanded.
                </p>
              </ScrollReveal>

              <ScrollReveal variant="slide-up" duration={650}>
                <p>
                  We found ourselves working with restaurants and resorts, real-estate businesses, healthcare brands, consumer businesses and entertainment companies. Sometimes the requirement was a brand strategy. Sometimes it was a complete digital presence. Sometimes it was a campaign, a film, a new menu or an operational problem inside a restaurant.
                </p>
              </ScrollReveal>

              <ScrollReveal variant="slide-up" duration={650}>
                <p>
                  And sometimes the brief took us somewhere completely unexpected.
                </p>
              </ScrollReveal>

              <ScrollReveal variant="slide-up" duration={650}>
                <p>
                  My work in Ladakh became one of those chapters.
                </p>
              </ScrollReveal>

              <ScrollReveal variant="slide-up" duration={650}>
                <p>
                  There, I worked on projects associated with the Indian Army, including work connected with 14 Corps, Fire & Fury Corps, Operation Sadbhavana and Operation Sampark. That work eventually extended to other Army environments as well, including Western Command and 12 Rashtriya Rifles under Delta Force.
                </p>
              </ScrollReveal>

              <ScrollReveal variant="slide-up" duration={650}>
                <p>
                  The environments were different. The audiences were different. The responsibility was different.
                </p>
              </ScrollReveal>

              <ScrollReveal variant="slide-up" duration={650}>
                <p className="text-stodio-white font-medium">
                  And that experience reinforced something I had already learnt from hospitality: you cannot create meaningful communication without understanding the people, the environment and the reality behind it.
                </p>
              </ScrollReveal>
            </div>
          </div>

          {/* Pull Quote Pause */}
          <ScrollReveal variant="slide-up" duration={750} className="my-10 p-8 sm:p-12 rounded-3xl bg-stodio-surface border border-stodio-border shadow-card">
            <blockquote className="text-xl sm:text-2xl md:text-3xl font-medium tracking-tight text-stodio-white leading-snug">
              “You cannot create meaningful communication without understanding the people, the environment and the reality behind it.”
            </blockquote>
          </ScrollReveal>

          {/* Visual Pause: 3 Approved Project Photographs with Stagger Container */}
          <StaggerContainer staggerDelay={100} className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            <StaggerItem index={0}>
              <div className="space-y-3">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-stodio-border bg-stodio-card group shadow-md">
                  <Image
                    src="/images/about/ladakh-field.jpg"
                    alt="High-altitude production in Ladakh"
                    fill
                    className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 text-[10px] font-mono text-white uppercase bg-black/60 px-2.5 py-1 rounded-full backdrop-blur-md">
                    Ladakh Field Direction
                  </span>
                </div>
                <p className="text-xs text-stodio-subtle font-mono">
                  14,000 ft production & high-altitude logistics.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem index={1}>
              <div className="space-y-3">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-stodio-border bg-stodio-card group shadow-md">
                  <Image
                    src="/images/army/western-command-1.jpg"
                    alt="Western Command Indian Army Film Still"
                    fill
                    className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 text-[10px] font-mono text-white uppercase bg-black/60 px-2.5 py-1 rounded-full backdrop-blur-md">
                    Western Command
                  </span>
                </div>
                <p className="text-xs text-stodio-subtle font-mono">
                  Institutional protocol & ceremonial filming.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem index={2}>
              <div className="space-y-3">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-stodio-border bg-stodio-card group shadow-md">
                  <Image
                    src="/images/case-studies/she-hero.jpg"
                    alt="SHE community health initiative in Ladakh"
                    fill
                    className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 text-[10px] font-mono text-white uppercase bg-black/60 px-2.5 py-1 rounded-full backdrop-blur-md">
                    SHE Initiative
                  </span>
                </div>
                <p className="text-xs text-stodio-subtle font-mono">
                  Community health education across 8 remote villages.
                </p>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* 5. CHAPTER 4: WHERE ĀROHANA STANDS TODAY */}
      <section className="py-20 md:py-32 border-b border-stodio-dashed border-stodio-border">
        <div className="max-w-4xl mx-auto px-6 md:px-12 space-y-10">
          <div className="space-y-6">
            <ScrollReveal variant="slide-up" duration={700} className="flex items-center gap-3">
              <span className="text-xs font-mono text-stodio-red font-semibold">[ 05 ]</span>
              <span className="text-xs font-mono uppercase tracking-widest text-stodio-muted">Chapter Four</span>
            </ScrollReveal>

            <ScrollReveal variant="slide-up" delay={50} duration={750}>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stodio-white leading-tight">
                Where Ārohana Stands Today
              </h2>
            </ScrollReveal>

            <div className="space-y-6 text-base sm:text-lg md:text-xl text-stodio-muted font-normal leading-relaxed">
              <ScrollReveal variant="slide-up" duration={650}>
                <p>
                  What remains constant is the standard: clear thinking, sector-aware strategy, strong creative work and disciplined execution — brought together to make the business more visible, more relevant and more valuable to the people it is trying to reach.
                </p>
              </ScrollReveal>

              <ScrollReveal variant="slide-up" duration={650}>
                <p>
                  That is also why our work can move from a real-estate brand to a healthcare practice, from a restaurant to a consumer brand, or from a commercial campaign to a project in an entirely different environment. The category changes. The thinking has to change with it.
                </p>
              </ScrollReveal>

              <ScrollReveal variant="slide-up" duration={650}>
                <p>
                  The work may begin with a brand question, a business challenge or simply the sense that something is not working as it should. From there, strategy, communication, creative and execution come together around what the business actually needs — rather than around a fixed list of deliverables.
                </p>
              </ScrollReveal>

              <ScrollReveal variant="slide-up" duration={650}>
                <p>
                  We work with businesses at points where a standard agency approach is not enough — when a brand needs sharper positioning, a stronger market presence, a more deliberate digital strategy, or a hospitality business needs to rethink the experience it is creating.
                </p>
              </ScrollReveal>

              <ScrollReveal variant="slide-up" duration={650}>
                <p className="text-stodio-white font-medium">
                  Today, Ārohana sits at the intersection of brand thinking, business understanding and execution.
                </p>
              </ScrollReveal>
            </div>
          </div>

          {/* Visual: Strategy & Execution Today with Parallax */}
          <ScrollReveal variant="scale-up" delay={100} duration={800}>
            <ParallaxImage speed={0.05} maxOffset={15} className="rounded-3xl">
              <div className="relative aspect-[16/9] sm:aspect-[21/9] rounded-3xl overflow-hidden border border-stodio-border bg-stodio-card group shadow-xl">
                <Image
                  src="/images/about/arohana-today.jpg"
                  alt="Where Ārohana stands today"
                  fill
                  className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 900px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                  <span className="text-xs font-mono text-white uppercase bg-black/60 px-3 py-1 rounded-full border border-white/20 backdrop-blur-md">
                    Ārohana Today · Strategy, Brand & Ground Execution
                  </span>
                </div>
              </div>
            </ParallaxImage>
          </ScrollReveal>
        </div>
      </section>

      {/* 6. CLOSING & CALL TO ACTION */}
      <section className="py-24 md:py-36 bg-stodio-bg text-center relative overflow-hidden">
        <ScrollReveal variant="slide-up" duration={800} className="max-w-4xl mx-auto px-6 md:px-12 space-y-8 relative z-10">
          <TagPill variant="red">The Standard</TagPill>

          <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-stodio-white leading-[1.08]">
            A brand is only as strong as the thinking behind it.
          </h2>

          <div className="space-y-4 max-w-2xl mx-auto">
            <ScrollReveal variant="slide-up" duration={650}>
              <p className="text-base sm:text-xl text-stodio-muted font-normal leading-relaxed">
                That thinking comes from years of being inside businesses — building, running, selling, solving and starting again. Today, it is what we bring to the businesses we work with.
              </p>
            </ScrollReveal>

            <ScrollReveal variant="slide-up" delay={50} duration={650}>
              <p className="text-lg sm:text-2xl text-stodio-white font-medium pt-2">
                If you’re building something worth building, let’s talk.
              </p>
            </ScrollReveal>
          </div>

          <div className="pt-6 flex flex-wrap items-center justify-center gap-4">
            <Button href="/contact" variant="red" size="lg" icon="arrow">
              Start a conversation
            </Button>
            <Button href="/work" variant="dark" size="lg" icon="upRight">
              See our work
            </Button>
          </div>

          <div className="pt-10 flex items-center justify-center gap-6 text-xs font-mono text-stodio-subtle uppercase">
            <span>Direct Founder Access</span>
            <span>·</span>
            <span>Founder-Led Advisory</span>
            <span>·</span>
            <span>Proof Over Claims</span>
          </div>
        </ScrollReveal>
      </section>
    </article>
  );
}
