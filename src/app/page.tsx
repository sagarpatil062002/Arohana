'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ArrowRight, Compass, Sparkles, Phone, Mail, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SectorBand } from '@/components/ui/SectorBand';
import { LogoStrip } from '@/components/ui/LogoStrip';
import { TagPill } from '@/components/ui/TagPill';
import { CaseStudyCard } from '@/components/work/CaseStudyCard';
import { HeroSection } from '@/components/home/HeroSection';
import { SERVICE_PILLARS } from '@/data/services';
import { CASE_STUDIES } from '@/data/case-studies';
import { SEED_CASE_STUDIES, SEED_HOME_PAGE } from '@/data/seed-cms';
import { useCmsStore } from '@/lib/cmsStore';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { StaggerContainer, StaggerItem } from '@/components/motion/StaggerContainer';

export default function HomePage() {
  const { home, caseStudies } = useCmsStore();

  const currentHome = home || SEED_HOME_PAGE;
  const caseStudiesList = Array.isArray(caseStudies) && caseStudies.length > 0 ? caseStudies : SEED_CASE_STUDIES;

  // Exact 6 featured case studies as per specification
  const targetSlugs = ['raysons-group', 'loom-crafts', 'picturetime', 'she', 'misu', 'rr-skins'];

  // Map case studies preserving order, fallback to CASE_STUDIES static array
  const displayStudies = targetSlugs.map((slug) => {
    const fromCms = caseStudiesList.find((c) => c.slug === slug);
    if (fromCms) return fromCms;
    const fromStatic = CASE_STUDIES.find((c) => c.slug === slug);
    if (fromStatic) {
      return {
        clientName: fromStatic.title,
        slug: fromStatic.slug,
        heroBusinessStatement: fromStatic.subtitle,
        heroMedia: fromStatic.heroImage,
        snapshot: fromStatic.snapshot,
        theSituation: fromStatic.situation,
        theRealChallenge: fromStatic.realChallenge,
        theThinking: fromStatic.thinking,
        theWork: fromStatic.work.map((w) => ({
          workstreamTitle: w.title,
          workstreamDetails: w.description,
          bullets: w.bullets,
        })),
        proofOutcomes: [
          {
            metricOrChange: fromStatic.snapshot.coreCapabilities[0] || 'Verified Outcome',
            description: fromStatic.proof.verifiedText,
          },
        ],
        gallery: fromStatic.gallery.map((g) => ({
          src: g.image,
          caption: g.caption,
          alt: g.alt,
        })),
        tags: fromStatic.tags,
      };
    }
    return caseStudiesList[0];
  }).filter(Boolean);

  const pov = currentHome?.povSection || SEED_HOME_PAGE.povSection;

  return (
    <div className="space-y-0 text-stodio-white">
      {/* 1. HERO SECTION */}
      <HeroSection />

      {/* 2. SECTION 2 — A POINT OF VIEW */}
      <section className="py-24 md:py-36 border-b border-stodio-dashed border-stodio-border bg-stodio-bg relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Column */}
            <ScrollReveal variant="slide-up" duration={700} className="lg:col-span-7 space-y-8">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-stodio-red font-semibold">
                  [ 01 ]
                </span>
                <TagPill>Positioning & Philosophy</TagPill>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stodio-white leading-tight text-balance">
                Some businesses need better marketing. Others need a better way of thinking about the business itself.
              </h2>

              <div className="space-y-6 text-base md:text-lg text-stodio-muted font-normal leading-relaxed">
                <ScrollReveal variant="slide-up" duration={650}>
                  <p className="text-stodio-white/90 font-medium">
                    Ārohana works with businesses where communication cannot be separated from the business itself. We combine commercial thinking, sector experience and creative execution to help brands become clearer, more credible and more relevant to the people they need to reach.
                  </p>
                </ScrollReveal>
                <ScrollReveal variant="slide-up" delay={50} duration={650}>
                  <p>
                    Depending on the brief, that can mean building a digital brand, running an ongoing social ecosystem, creating a film, fixing a restaurant&apos;s menu and operating systems, or taking a project from an idea to on-ground execution.
                  </p>
                </ScrollReveal>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <Button href="/about" variant="dark" size="md" icon="arrow">
                  Read Founder Story & Philosophy
                </Button>
                <Button href="/services" variant="white" size="md" icon="upRight">
                  Explore Three Ways We Work
                </Button>
              </div>
            </ScrollReveal>

            {/* Right Column: Editorial Visual */}
            <ScrollReveal variant="scale-up" delay={150} duration={800} className="lg:col-span-5">
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-stodio-border bg-stodio-card group shadow-2xl">
                <Image
                  src={pov.portraitImage || '/images/home/madhura-editorial.jpg'}
                  alt={pov.portraitAlt || 'Madhura on-ground in Ladakh directing a project'}
                  fill
                  className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90" />
                <div className="absolute bottom-6 left-6 right-6 space-y-1">
                  <TagPill variant="red">{pov.founderBadge || 'Madhura Hawal · Founder'}</TagPill>
                  <p className="text-xs text-white font-normal pt-2">
                    {pov.portraitCaption || 'Madhura Hawal on-ground directing projects across Ladakh & Northern Sector.'}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 2B. SECTION 2B — WHAT SETS US APART (SIX CORE BELIEFS) */}
      <section className="py-20 md:py-28 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-12">
          <SectionHeading
            number="02"
            tag="The Standard"
            title="What we bring to every engagement."
            subtitle="The rare combination of business-side hospitality experience, digital creative capability, sector-specific execution, and boots-on-the-ground delivery."
          />

          <StaggerContainer staggerDelay={80} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                number: '01',
                title: 'Thinking Beyond Posts',
                description: 'We do not view marketing as a calendar of social posts. Every communication initiative is tied to positioning, commercial clarity and real business outcomes.',
              },
              {
                number: '02',
                title: 'Sector Depth Over Templates',
                description: 'We understand the distinct operational and margin realities of hospitality, real estate, healthcare, and consumer businesses rather than applying a single formula to everything.',
              },
              {
                number: '03',
                title: 'Owning Ground Execution',
                description: 'We bridge strategy and physical execution — directing factory shoots, structuring kitchen pass SOPs, and managing multi-channel rollouts directly.',
              },
              {
                number: '04',
                title: 'Complex & Long-Term Partnerships',
                description: 'Equipped for multi-year corporate retainers, fast-paced commercial launches, and cross-functional leadership advisory.',
              },
              {
                number: '05',
                title: 'Real, Hard-to-Replicate Proof',
                description: 'From high-altitude Himalayan documentary productions and defence projects to luxury architectural spaces and fine dining turnarounds.',
              },
              {
                number: '06',
                title: 'Direct Decision-Maker Access',
                description: 'Serious enough for established group businesses, nimble enough to work directly with founders, owners, and leadership teams.',
              },
            ].map((belief, bIdx) => (
              <StaggerItem key={bIdx} index={bIdx}>
                <div className="p-8 rounded-3xl bg-stodio-card border border-stodio-border hover:border-stodio-red/50 hover:-translate-y-1.5 transition-all duration-300 ease-editorial shadow-card h-full flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <span className="text-xs font-mono text-stodio-red font-bold px-2.5 py-1 rounded-full bg-stodio-surface border border-stodio-border inline-block">
                      {belief.number}
                    </span>
                    <h3 className="text-xl font-bold text-stodio-white tracking-tight">
                      {belief.title}
                    </h3>
                    <p className="text-sm text-stodio-muted font-normal leading-relaxed">
                      {belief.description}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-stodio-border flex items-center gap-2 text-[11px] font-mono text-stodio-subtle">
                    <CheckCircle2 className="w-3.5 h-3.5 text-stodio-red" />
                    <span>Ārohana Principle</span>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 3. SECTION 3 — THREE WAYS WE WORK */}
      <section className="py-24 md:py-36 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <SectionHeading
            number="03"
            tag="Three Ways We Work"
            title="Three ways we work."
            subtitle="Tailored specialist capability structured around the actual commercial requirement — from digital brand growth and hospitality consulting to high-grade brand production."
            align="split"
            rightElement={
              <Button href="/services" variant="dark" size="md" icon="upRight">
                Explore All Services
              </Button>
            }
          />

          <StaggerContainer staggerDelay={100} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Pillar 01 */}
            <StaggerItem index={0}>
              <div className="group rounded-3xl bg-stodio-card border border-stodio-border hover:border-stodio-red/50 hover:bg-stodio-cardHover hover:-translate-y-2 transition-all duration-500 ease-editorial flex flex-col justify-between overflow-hidden shadow-card hover:shadow-glow h-full">
                <div className="relative aspect-[16/10] overflow-hidden bg-stodio-surface">
                  <Image
                    src="/images/services/digital-growth.jpg"
                    alt="Digital Brand Growth"
                    fill
                    className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="w-8 h-8 rounded-full bg-white/90 backdrop-blur-md border border-stodio-border text-xs font-mono text-stodio-red flex items-center justify-center font-bold shadow-sm">
                      01
                    </span>
                  </div>
                </div>

                <div className="p-6 md:p-8 flex flex-col justify-between flex-1 space-y-6">
                  <div className="space-y-3">
                    <h3 className="text-xl sm:text-2xl font-medium tracking-tight text-stodio-white group-hover:text-stodio-red transition-colors duration-300">
                      Digital Brand Growth
                    </h3>
                    <p className="text-xs sm:text-sm text-stodio-muted font-normal leading-relaxed">
                      Brand and communication strategy, social ecosystems, content, creative direction, production, performance and platform execution.
                    </p>
                  </div>

                  <div className="space-y-2 pt-4 border-t border-stodio-border">
                    <span className="text-[10px] font-mono text-stodio-subtle uppercase tracking-wider block">
                      Core Capabilities
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {['Strategy', 'Social Ecosystems', 'Content', 'Creative Direction', 'Performance'].map((cap, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] font-mono text-stodio-muted uppercase px-2 py-0.5 rounded-full border border-stodio-border bg-stodio-surface group-hover:border-stodio-red/30 transition-colors"
                        >
                          {cap}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </StaggerItem>

            {/* Pillar 02 */}
            <StaggerItem index={1}>
              <div className="group rounded-3xl bg-stodio-card border border-stodio-border hover:border-stodio-red/50 hover:bg-stodio-cardHover hover:-translate-y-2 transition-all duration-500 ease-editorial flex flex-col justify-between overflow-hidden shadow-card hover:shadow-glow h-full">
                <div className="relative aspect-[16/10] overflow-hidden bg-stodio-surface">
                  <Image
                    src="/images/services/hospitality-consulting.jpg"
                    alt="Hospitality Consulting"
                    fill
                    className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="w-8 h-8 rounded-full bg-white/90 backdrop-blur-md border border-stodio-border text-xs font-mono text-stodio-red flex items-center justify-center font-bold shadow-sm">
                      02
                    </span>
                  </div>
                </div>

                <div className="p-6 md:p-8 flex flex-col justify-between flex-1 space-y-6">
                  <div className="space-y-3">
                    <h3 className="text-xl sm:text-2xl font-medium tracking-tight text-stodio-white group-hover:text-stodio-red transition-colors duration-300">
                      Hospitality Consulting
                    </h3>
                    <p className="text-xs sm:text-sm text-stodio-muted font-normal leading-relaxed">
                      Restaurant concept, menu development, food cost, pricing, SOPs, staffing, kitchen control, revenue optimisation and marketing.
                    </p>
                  </div>

                  <div className="space-y-2 pt-4 border-t border-stodio-border">
                    <span className="text-[10px] font-mono text-stodio-subtle uppercase tracking-wider block">
                      Core Capabilities
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {['Concept', 'Menu Engineering', 'Food Cost', 'Kitchen SOPs', 'Revenue'].map((cap, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] font-mono text-stodio-muted uppercase px-2 py-0.5 rounded-full border border-stodio-border bg-stodio-surface group-hover:border-stodio-red/30 transition-colors"
                        >
                          {cap}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </StaggerItem>

            {/* Pillar 03 */}
            <StaggerItem index={2}>
              <div className="group rounded-3xl bg-stodio-card border border-stodio-border hover:border-stodio-red/50 hover:bg-stodio-cardHover hover:-translate-y-2 transition-all duration-500 ease-editorial flex flex-col justify-between overflow-hidden shadow-card hover:shadow-glow h-full">
                <div className="relative aspect-[16/10] overflow-hidden bg-stodio-surface">
                  <Image
                    src="/images/services/brand-production.jpg"
                    alt="Content & Brand Production"
                    fill
                    className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="w-8 h-8 rounded-full bg-white/90 backdrop-blur-md border border-stodio-border text-xs font-mono text-stodio-red flex items-center justify-center font-bold shadow-sm">
                      03
                    </span>
                  </div>
                </div>

                <div className="p-6 md:p-8 flex flex-col justify-between flex-1 space-y-6">
                  <div className="space-y-3">
                    <h3 className="text-xl sm:text-2xl font-medium tracking-tight text-stodio-white group-hover:text-stodio-red transition-colors duration-300">
                      Content & Brand Production
                    </h3>
                    <p className="text-xs sm:text-sm text-stodio-muted font-normal leading-relaxed">
                      Films, documentaries, corporate/institutional videos, campaign content, scripting, shoots and post-production.
                    </p>
                  </div>

                  <div className="space-y-2 pt-4 border-t border-stodio-border">
                    <span className="text-[10px] font-mono text-stodio-subtle uppercase tracking-wider block">
                      Core Capabilities
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {['Films', 'Documentaries', 'Corporate Videos', 'Scripting', 'Shoots & Edit'].map((cap, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] font-mono text-stodio-muted uppercase px-2 py-0.5 rounded-full border border-stodio-border bg-stodio-surface group-hover:border-stodio-red/30 transition-colors"
                        >
                          {cap}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* 4. SECTION 4 — SELECTED WORK */}
      <section className="py-24 md:py-36 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <SectionHeading
            number="04"
            tag="Selected Work"
            title="A few businesses we’ve helped shape, communicate or build."
            subtitle="Explore how Ārohana solves complex operational, brand positioning, and production challenges across hospitality, real estate, healthcare, and high-altitude projects."
            align="split"
            rightElement={
              <Button href="/work" variant="dark" size="md" icon="upRight">
                View All Case Studies
              </Button>
            }
          />

          <StaggerContainer staggerDelay={120} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayStudies.map((study, index) => (
              <StaggerItem key={study.slug} index={index}>
                <CaseStudyCard
                  study={study}
                  index={index}
                />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 5. SECTION 5 — WHERE OUR EXPERIENCE SITS */}
      <section className="py-24 md:py-36 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <SectionHeading
            number="05"
            tag="Sector Depth"
            title="Where our experience sits."
            subtitle="Cross-disciplinary capability deployed across 6 core commercial and institutional sectors."
          />
          <SectorBand />
        </div>
      </section>

      {/* 6. SECTION 6 — SELECTED BRANDS & ORGANISATIONS */}
      <section className="py-12 bg-stodio-bg">
        <LogoStrip />
      </section>

      {/* 7. SECTION 7 — THE WORK THAT DOESN'T FIT A STANDARD AGENCY BOX */}
      <section className="py-24 md:py-36 border-b border-stodio-dashed border-stodio-border bg-stodio-bg relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <ScrollReveal variant="slide-up" duration={800} className="rounded-3xl md:rounded-[2.5rem] bg-stodio-surface border border-stodio-border p-8 md:p-14 lg:p-16 relative overflow-hidden shadow-sm">
            <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-stodio-red/5 rounded-full blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-stodio-red font-semibold">
                    [ 06 ]
                  </span>
                  <TagPill variant="red">Special Project Experience</TagPill>
                </div>

                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tighter text-stodio-white leading-tight">
                  Work that doesn’t fit a standard agency box.
                </h2>

                <ScrollReveal variant="slide-up" delay={50} duration={650}>
                  <p className="text-base sm:text-lg text-stodio-muted font-normal leading-relaxed">
                    From remote-community initiatives in Ladakh to films and communication projects for the Indian Army, Ārohana has also worked on briefs where the environment, audience and responsibility demanded a different level of preparation.
                  </p>
                </ScrollReveal>

                <ScrollReveal variant="slide-up" delay={100} duration={650} className="pt-4 flex flex-wrap items-center gap-4">
                  <Button href="/army-projects" variant="red" size="md" icon="arrow">
                    Explore selected projects
                  </Button>
                  <span className="text-xs font-mono text-stodio-subtle uppercase">
                    Western Command · 14 Corps · Ladakh
                  </span>
                </ScrollReveal>
              </div>

              {/* 3-Image Strip: SHE, Operation Sampark, Approved Army Film Still */}
              <div className="lg:col-span-6 grid grid-cols-3 gap-3 sm:gap-4">
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-stodio-border shadow-sm group bg-stodio-card">
                  <Image
                    src="/images/case-studies/she-hero.jpg"
                    alt="SHE Community Health Initiative in Ladakh"
                    fill
                    className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                    sizes="(max-width: 768px) 33vw, 20vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-2 right-2 text-[9px] sm:text-[10px] font-mono text-white uppercase bg-black/60 px-2 py-0.5 rounded-full backdrop-blur-md truncate text-center">
                    SHE Ladakh
                  </span>
                </div>

                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-stodio-border shadow-sm group bg-stodio-card mt-4">
                  <Image
                    src="/images/tourin/tourin-2.jpg"
                    alt="Operation Sampark / Remote Homestay Training"
                    fill
                    className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                    sizes="(max-width: 768px) 33vw, 20vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-2 right-2 text-[9px] sm:text-[10px] font-mono text-white uppercase bg-black/60 px-2 py-0.5 rounded-full backdrop-blur-md truncate text-center">
                    Field Training
                  </span>
                </div>

                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-stodio-border shadow-sm group bg-stodio-card">
                  <Image
                    src="/images/army/western-command-1.jpg"
                    alt="Western Command Indian Army Film Still"
                    fill
                    className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                    sizes="(max-width: 768px) 33vw, 20vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-2 right-2 text-[9px] sm:text-[10px] font-mono text-white uppercase bg-black/60 px-2 py-0.5 rounded-full backdrop-blur-md truncate text-center">
                    Army Film
                  </span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 8. SECTION 8 — TOURIN */}
      <section className="py-24 md:py-36 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Visuals: 2 Strong Ladakh Photographs */}
            <ScrollReveal variant="scale-up" duration={800} className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-stodio-border bg-stodio-card group shadow-card">
                <Image
                  src="/images/tourin/tourin-1.jpg"
                  alt="Tourin Experiential Ladakh Journey"
                  fill
                  className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute top-4 left-4">
                  <TagPill variant="red">Tourin</TagPill>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-[11px] font-mono text-white uppercase font-semibold block">
                    Ladakh Expeditions
                  </span>
                  <span className="text-[10px] font-mono text-white/80">
                    High-Altitude Journeys
                  </span>
                </div>
              </div>

              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-stodio-border bg-stodio-card group shadow-card mt-6">
                <Image
                  src="/images/tourin/tourin-3.jpg"
                  alt="Tourin Remote Himalayan Mountain Landscape"
                  fill
                  className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-[11px] font-mono text-white uppercase font-semibold block">
                    15+ Bookings / Trips
                  </span>
                  <span className="text-[10px] font-mono text-white/80">
                    Verified Field Proof
                  </span>
                </div>
              </div>
            </ScrollReveal>

            {/* Content */}
            <div className="lg:col-span-6 space-y-6">
              <ScrollReveal variant="slide-up" duration={700} className="flex items-center gap-3">
                <span className="text-xs font-mono text-stodio-red font-semibold">
                  [ 07 ]
                </span>
                <TagPill>Experiential Travel</TagPill>
              </ScrollReveal>

              <ScrollReveal variant="slide-up" delay={50} duration={750}>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tighter text-stodio-white leading-tight">
                  And then there is Tourin.
                </h2>
              </ScrollReveal>

              <ScrollReveal variant="slide-up" delay={100} duration={650}>
                <p className="text-base sm:text-lg text-stodio-muted font-normal leading-relaxed">
                  An experiential travel brand beginning with Ladakh — built from lived experience rather than a generic destination catalogue.
                </p>
              </ScrollReveal>

              <ScrollReveal variant="slide-up" delay={150} duration={650} className="p-6 rounded-2xl bg-stodio-surface border border-stodio-border space-y-2">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-stodio-red flex-shrink-0" />
                  <span className="text-xs font-mono text-stodio-white uppercase font-semibold">
                    15+ separate bookings/trips so far.
                  </span>
                </div>
                <p className="text-xs text-stodio-muted leading-relaxed pl-6">
                  Curated Himalayan routes, community homestays, and high-altitude logistics planned directly by people who know the mountain terrain intimately.
                </p>
              </ScrollReveal>

              <ScrollReveal variant="slide-up" delay={200} duration={650} className="pt-2 flex flex-wrap items-center gap-4">
                <Button href="/tourin" variant="red" size="md" icon="arrow">
                  Explore Tourin Journeys
                </Button>
                <Button href="/contact" variant="dark" size="md" icon="upRight">
                  Plan a Journey
                </Button>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA SECTION */}
      <section className="py-24 md:py-36 bg-stodio-bg text-center relative overflow-hidden">
        <ScrollReveal variant="slide-up" duration={800} className="max-w-4xl mx-auto px-6 md:px-12 space-y-8 relative z-10">
          <TagPill variant="red">Start A Conversation</TagPill>

          <h2 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tighter text-stodio-white leading-[1.05]">
            If you’re building something serious, let’s talk about what it actually needs.
          </h2>

          <ScrollReveal variant="slide-up" duration={650}>
            <p className="text-base sm:text-xl text-stodio-muted font-normal max-w-2xl mx-auto leading-relaxed">
              Let’s start with what you’re trying to solve or build, not a cookie-cutter agency proposal.
            </p>
          </ScrollReveal>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Button href="/contact" variant="red" size="lg" icon="arrow">
              Start a conversation
            </Button>
            <Button
              href="mailto:founder@byarohana.com"
              variant="dark"
              size="lg"
              icon="upRight"
            >
              founder@byarohana.com
            </Button>
            <Button
              href="tel:+918380092241"
              variant="white"
              size="lg"
            >
              +91 8380092241
            </Button>
          </div>

          <div className="pt-8 flex items-center justify-center gap-6 text-xs font-mono text-stodio-subtle uppercase">
            <span>Direct Founder Access</span>
            <span>·</span>
            <span>No Generic Jargon</span>
            <span>·</span>
            <span>Proof Over Claims</span>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}

