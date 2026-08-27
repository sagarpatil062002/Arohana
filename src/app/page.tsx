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
import { ScrollDrift } from '@/components/motion/ScrollDrift';
import { StaggerDrift, StaggerDriftItem } from '@/components/motion/StaggerDrift';
import { AntigravityFloat } from '@/components/motion/AntigravityFloat';
import { ParallaxLayer } from '@/components/motion/ParallaxLayer';
import { ZeroGHoverCard } from '@/components/motion/ZeroGHoverCard';

export default function HomePage() {
  const { home, caseStudies } = useCmsStore();

  const currentHome = home || SEED_HOME_PAGE;
  const caseStudiesList = Array.isArray(caseStudies) && caseStudies.length > 0 ? caseStudies : SEED_CASE_STUDIES;

  // Exact 6 featured case studies as per specification
  const targetSlugs = ['raysons-group', 'loom-crafts', 'picturetime', 'she', 'misu', 'rr-skins'];

  // Map case studies preserving order, fallback to CASE_STUDIES static array
  const displayStudies = targetSlugs.map((slug) => {
    const fromStatic = CASE_STUDIES.find((c) => c.slug === slug);
    const fromCms = caseStudiesList.find((c) => c.slug === slug);
    if (fromCms) {
      return {
        ...fromCms,
        sector: fromStatic?.sector || fromCms.snapshot?.sector || 'Consulting',
        tags: (Array.isArray(fromCms.tags) && fromCms.tags.length > 0) ? fromCms.tags : (fromStatic?.tags || []),
      };
    }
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
        sector: fromStatic.sector,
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
      <section className="py-14 sm:py-20 md:py-32 border-b border-stodio-dashed border-stodio-border bg-stodio-bg relative overflow-hidden text-left">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-left">
          {/* Left Column */}
          <div className="space-y-6 sm:space-y-8 text-left">
            <ScrollDrift direction="up" distance={25} duration={1} delay={0.05}>
              <div className="flex flex-wrap items-center justify-start gap-2 sm:gap-3">
                <span className="text-xs font-mono text-stodio-red font-semibold whitespace-nowrap shrink-0">
                  [ 01 ]
                </span>
                <TagPill>Positioning & Philosophy</TagPill>
              </div>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={45} duration={1.2} delay={0.15}>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stodio-white leading-tight text-balance text-left w-full break-words">
                Some businesses need better marketing. Others need a better way of thinking about the business itself.
              </h2>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={35} duration={1.2} delay={0.25}>
              <div className="space-y-4 sm:space-y-6 text-sm sm:text-base md:text-lg text-stodio-muted font-normal leading-relaxed text-left w-full break-words">
                <p className="text-stodio-white/90 font-medium text-left">
                  Ārohana works with businesses where communication cannot be separated from the business itself. We combine commercial thinking, sector experience and creative execution to help brands become clearer, more credible and more relevant to the people they need to reach.
                </p>
                <p className="text-left">
                  Depending on the brief, that can mean building a digital brand, running an ongoing social ecosystem, creating a film, fixing a restaurant&apos;s menu and operating systems, or taking a project from an idea to on-ground execution.
                </p>
              </div>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={25} duration={1.2} delay={0.35}>
              <div className="pt-2 sm:pt-4 flex flex-wrap items-center justify-start gap-3 sm:gap-4">
                <Button href="/about" variant="dark" size="md" icon="arrow">
                  Read Founder Story & Philosophy
                </Button>
                <Button href="/services" variant="white" size="md" icon="upRight">
                  Explore Three Ways We Work
                </Button>
              </div>
            </ScrollDrift>
          </div>

          {/* Right Column: Editorial Visual with Floating Parallax Depth */}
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
                </ZeroGHoverCard>
              </ParallaxLayer>
            </ScrollDrift>
          </div>
        </div>
      </section>

      {/* 2B. SECTION 2B — WHAT SETS US APART (SIX CORE BELIEFS) */}
      <section className="py-14 sm:py-20 md:py-32 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-8 sm:space-y-12 text-left">
          <ScrollDrift direction="up" distance={50} duration={1.4}>
            <SectionHeading
              number="02"
              tag="The Standard"
              title="What we bring to every engagement."
              subtitle="The rare combination of business-side hospitality experience, digital creative capability, sector-specific execution, and boots-on-the-ground delivery."
            />
          </ScrollDrift>

          <StaggerDrift staggerInterval={0.18} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 text-left">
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
              <StaggerDriftItem key={bIdx} index={bIdx} distance={60} duration={1.4}>
                <ZeroGHoverCard
                  enableMagneticTilt={true}
                  maxTilt={4}
                  hoverScale={1.03}
                  hoverY={-8}
                  idleFloat={true}
                  idleAmplitude={4}
                  idleDuration={5.5 + (bIdx % 3) * 0.6}
                  idleDelay={(bIdx % 4) * 0.3}
                  className="h-full text-left"
                >
                  <div className="p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-stodio-card border border-stodio-border hover:border-stodio-red/50 transition-colors duration-300 ease-editorial shadow-card hover:shadow-zero-g h-full flex flex-col justify-between space-y-4 text-left">
                    <div className="space-y-3 text-left">
                      <span className="text-xs font-mono text-stodio-red font-bold px-2.5 py-1 rounded-full bg-stodio-surface border border-stodio-border inline-block whitespace-nowrap">
                        {belief.number}
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold text-stodio-white tracking-tight text-left break-words">
                        {belief.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-stodio-muted font-normal leading-relaxed text-left w-full break-words">
                        {belief.description}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-stodio-border flex items-center gap-2 text-[11px] font-mono text-stodio-subtle text-left">
                      <CheckCircle2 className="w-3.5 h-3.5 text-stodio-red" />
                      <span>Ārohana Principle</span>
                    </div>
                  </div>
                </ZeroGHoverCard>
              </StaggerDriftItem>
            ))}
          </StaggerDrift>
        </div>
      </section>

      {/* 3. SECTION 3 — THREE WAYS WE WORK */}
      <section className="py-14 sm:py-20 md:py-32 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-8 sm:space-y-12 text-left">
          <ScrollDrift direction="up" distance={50} duration={1.4}>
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
          </ScrollDrift>

          <StaggerDrift staggerInterval={0.18} className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {/* Pillar 01 */}
            <StaggerDriftItem index={0} distance={60} duration={1.4}>
              <ZeroGHoverCard
                enableMagneticTilt={true}
                maxTilt={5}
                hoverScale={1.03}
                hoverY={-10}
                idleFloat={true}
                idleAmplitude={4}
                idleDuration={6}
                className="h-full"
              >
                <div className="group rounded-2xl sm:rounded-3xl bg-stodio-card border border-stodio-border hover:border-stodio-red/50 hover:bg-stodio-cardHover transition-colors duration-500 ease-editorial flex flex-col justify-between overflow-hidden shadow-card hover:shadow-zero-g h-full">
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
                      <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-stodio-white group-hover:text-stodio-red transition-colors duration-300 break-words">
                        Digital Brand Growth
                      </h3>
                      <p className="text-xs sm:text-sm text-stodio-muted font-normal leading-relaxed break-words">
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
                            className="text-[10px] font-mono text-stodio-muted uppercase px-2 py-0.5 rounded-full border border-stodio-border bg-stodio-surface group-hover:border-stodio-red/30 transition-colors whitespace-nowrap"
                          >
                            {cap}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </ZeroGHoverCard>
            </StaggerDriftItem>

            {/* Pillar 02 */}
            <StaggerDriftItem index={1} distance={60} duration={1.4}>
              <ZeroGHoverCard
                enableMagneticTilt={true}
                maxTilt={5}
                hoverScale={1.03}
                hoverY={-10}
                idleFloat={true}
                idleAmplitude={4}
                idleDuration={6.5}
                idleDelay={0.3}
                className="h-full"
              >
                <div className="group rounded-2xl sm:rounded-3xl bg-stodio-card border border-stodio-border hover:border-stodio-red/50 hover:bg-stodio-cardHover transition-colors duration-500 ease-editorial flex flex-col justify-between overflow-hidden shadow-card hover:shadow-zero-g h-full">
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
                      <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-stodio-white group-hover:text-stodio-red transition-colors duration-300 break-words">
                        Hospitality Consulting
                      </h3>
                      <p className="text-xs sm:text-sm text-stodio-muted font-normal leading-relaxed break-words">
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
                            className="text-[10px] font-mono text-stodio-muted uppercase px-2 py-0.5 rounded-full border border-stodio-border bg-stodio-surface group-hover:border-stodio-red/30 transition-colors whitespace-nowrap"
                          >
                            {cap}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </ZeroGHoverCard>
            </StaggerDriftItem>

            {/* Pillar 03 */}
            <StaggerDriftItem index={2} distance={60} duration={1.4}>
              <ZeroGHoverCard
                enableMagneticTilt={true}
                maxTilt={5}
                hoverScale={1.03}
                hoverY={-10}
                idleFloat={true}
                idleAmplitude={4}
                idleDuration={7}
                idleDelay={0.6}
                className="h-full"
              >
                <div className="group rounded-2xl sm:rounded-3xl bg-stodio-card border border-stodio-border hover:border-stodio-red/50 hover:bg-stodio-cardHover transition-colors duration-500 ease-editorial flex flex-col justify-between overflow-hidden shadow-card hover:shadow-zero-g h-full">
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
                      <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-stodio-white group-hover:text-stodio-red transition-colors duration-300 break-words">
                        Content & Brand Production
                      </h3>
                      <p className="text-xs sm:text-sm text-stodio-muted font-normal leading-relaxed break-words">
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
                            className="text-[10px] font-mono text-stodio-muted uppercase px-2 py-0.5 rounded-full border border-stodio-border bg-stodio-surface group-hover:border-stodio-red/30 transition-colors whitespace-nowrap"
                          >
                            {cap}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </ZeroGHoverCard>
            </StaggerDriftItem>
          </StaggerDrift>
        </div>
      </section>

      {/* 4. SECTION 4 — SELECTED WORK */}
      <section className="py-14 sm:py-20 md:py-32 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-8 sm:space-y-12 text-left">
          <ScrollDrift direction="up" distance={50} duration={1.4}>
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
          </ScrollDrift>

          <StaggerDrift staggerInterval={0.18} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 text-left">
            {displayStudies.map((study, index) => (
              <StaggerDriftItem key={study.slug} index={index} distance={60} duration={1.4}>
                <CaseStudyCard
                  study={study}
                  index={index}
                />
              </StaggerDriftItem>
            ))}
          </StaggerDrift>
        </div>
      </section>

      {/* 5. SECTION 5 — WHERE OUR EXPERIENCE SITS */}
      <section className="py-14 sm:py-20 md:py-32 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-8 sm:space-y-12 text-left">
          <ScrollDrift direction="up" distance={50} duration={1.4}>
            <SectionHeading
              number="05"
              tag="Sector Depth"
              title="Where our experience sits."
              subtitle="Cross-disciplinary capability deployed across 6 core commercial and institutional sectors."
            />
          </ScrollDrift>
          <SectorBand />
        </div>
      </section>

      {/* 6. SECTION 6 — SELECTED BRANDS & ORGANISATIONS (70s Slow Marquee) */}
      <section className="py-8 sm:py-12 bg-stodio-bg text-left">
        <LogoStrip />
      </section>

      {/* 7. SECTION 7 — THE WORK THAT DOESN'T FIT A STANDARD AGENCY BOX */}
      <section className="py-14 sm:py-20 md:py-32 border-b border-stodio-dashed border-stodio-border bg-stodio-bg relative text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-left">
          <div className="w-full rounded-2xl sm:rounded-3xl bg-stodio-surface border border-stodio-border p-6 sm:p-10 md:p-14 lg:p-16 relative overflow-hidden shadow-sm text-left">
            <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-stodio-red/5 rounded-full blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center text-left">
              {/* Left Column (Text & Content Area) */}
              <div className="space-y-4 sm:space-y-6 text-left">
                <ScrollDrift direction="up" distance={25} duration={1} delay={0.05}>
                  <div className="flex flex-wrap items-center justify-start gap-2 sm:gap-3">
                    <span className="text-xs font-mono text-stodio-red font-semibold whitespace-nowrap shrink-0">
                      [ 06 ]
                    </span>
                    <TagPill variant="red">Special Project Experience</TagPill>
                  </div>
                </ScrollDrift>

                <ScrollDrift direction="up" distance={45} duration={1.2} delay={0.15}>
                  <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tighter text-stodio-white leading-tight text-left w-full break-words">
                    Work that doesn’t fit a standard agency box.
                  </h2>
                </ScrollDrift>

                <ScrollDrift direction="up" distance={35} duration={1.2} delay={0.25}>
                  <p className="text-sm sm:text-base md:text-lg text-stodio-muted font-normal leading-relaxed text-left w-full break-words">
                    From remote-community initiatives in Ladakh to films and communication projects for the Indian Army, Ārohana has also worked on briefs where the environment, audience and responsibility demanded a different level of preparation.
                  </p>
                </ScrollDrift>

                <ScrollDrift direction="up" distance={25} duration={1.2} delay={0.35}>
                  <div className="pt-2 sm:pt-4 flex flex-wrap items-center justify-start gap-3 sm:gap-4">
                    <Button href="/army-projects" variant="red" size="md" icon="arrow">
                      Explore selected projects
                    </Button>
                    <span className="text-xs font-mono text-stodio-subtle uppercase whitespace-nowrap">
                      Western Command · 14 Corps · Ladakh
                    </span>
                  </div>
                </ScrollDrift>
              </div>

              {/* Right Column: 3-Image Strip with Floating Zero-G Interactivity */}
              <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
                <ScrollDrift direction="up" distance={40} duration={1.2} delay={0.15}>
                  <ZeroGHoverCard hoverScale={1.05} hoverY={-8} idleFloat={true} idleAmplitude={4} idleDuration={5.5} className="w-full">
                    <div className="relative aspect-[3/4] rounded-xl sm:rounded-2xl overflow-hidden border border-stodio-border shadow-sm group bg-stodio-card">
                      <Image
                        src="/images/case-studies/she-hero.jpg"
                        alt="SHE Community Health Initiative in Ladakh"
                        fill
                        className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                        sizes="(max-width: 768px) 33vw, 20vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                      <span className="absolute bottom-2 sm:bottom-3 left-1.5 sm:left-2 right-1.5 sm:right-2 text-[8px] sm:text-[10px] font-mono text-white uppercase bg-black/60 px-1.5 sm:px-2.5 py-0.5 rounded-full backdrop-blur-md truncate text-left">
                        SHE Ladakh
                      </span>
                    </div>
                  </ZeroGHoverCard>
                </ScrollDrift>

                <ScrollDrift direction="up" distance={40} duration={1.2} delay={0.25}>
                  <ZeroGHoverCard hoverScale={1.05} hoverY={-8} idleFloat={true} idleAmplitude={5} idleDuration={6.5} idleDelay={0.4} className="w-full mt-3 sm:mt-4">
                    <div className="relative aspect-[3/4] rounded-xl sm:rounded-2xl overflow-hidden border border-stodio-border shadow-sm group bg-stodio-card">
                      <Image
                        src="/images/tourin/tourin-2.jpg"
                        alt="Operation Sampark / Remote Homestay Training"
                        fill
                        className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                        sizes="(max-width: 768px) 33vw, 20vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                      <span className="absolute bottom-2 sm:bottom-3 left-1.5 sm:left-2 right-1.5 sm:right-2 text-[8px] sm:text-[10px] font-mono text-white uppercase bg-black/60 px-1.5 sm:px-2.5 py-0.5 rounded-full backdrop-blur-md truncate text-left">
                        Field Training
                      </span>
                    </div>
                  </ZeroGHoverCard>
                </ScrollDrift>

                <ScrollDrift direction="up" distance={40} duration={1.2} delay={0.35}>
                  <ZeroGHoverCard hoverScale={1.05} hoverY={-8} idleFloat={true} idleAmplitude={4} idleDuration={6} idleDelay={0.8} className="w-full">
                    <div className="relative aspect-[3/4] rounded-xl sm:rounded-2xl overflow-hidden border border-stodio-border shadow-sm group bg-stodio-card">
                      <Image
                        src="/images/army/western-command-1.jpg"
                        alt="Western Command Indian Army Film Still"
                        fill
                        className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                        sizes="(max-width: 768px) 33vw, 20vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                      <span className="absolute bottom-2 sm:bottom-3 left-1.5 sm:left-2 right-1.5 sm:right-2 text-[8px] sm:text-[10px] font-mono text-white uppercase bg-black/60 px-1.5 sm:px-2.5 py-0.5 rounded-full backdrop-blur-md truncate text-left">
                        Army Film
                      </span>
                    </div>
                  </ZeroGHoverCard>
                </ScrollDrift>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. SECTION 8 — TOURIN */}
      <section className="py-14 sm:py-20 md:py-32 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-left">
          {/* Left Column (Text & Content Area) */}
          <div className="space-y-4 sm:space-y-6 text-left">
            <ScrollDrift direction="up" distance={25} duration={1} delay={0.05}>
              <div className="flex flex-wrap items-center justify-start gap-2 sm:gap-3">
                <span className="text-xs font-mono text-stodio-red font-semibold whitespace-nowrap shrink-0">
                  [ 07 ]
                </span>
                <TagPill>Experiential Travel</TagPill>
              </div>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={45} duration={1.2} delay={0.15}>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tighter text-stodio-white leading-tight text-left w-full break-words">
                And then there is Tourin.
              </h2>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={35} duration={1.2} delay={0.25}>
              <p className="text-sm sm:text-base md:text-lg text-stodio-muted font-normal leading-relaxed text-left w-full break-words">
                An experiential travel brand beginning with Ladakh — built from lived experience rather than a generic destination catalogue.
              </p>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={30} duration={1.2} delay={0.35}>
              <div className="p-4 sm:p-6 rounded-2xl bg-stodio-surface border border-stodio-border space-y-2 text-left">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-stodio-red flex-shrink-0" />
                  <span className="text-xs font-mono text-stodio-white uppercase font-semibold">
                    15+ separate bookings/trips so far.
                  </span>
                </div>
                <p className="text-xs text-stodio-muted leading-relaxed pl-6 text-left w-full break-words">
                  Curated Himalayan routes, community homestays, and high-altitude logistics planned directly by people who know the mountain terrain intimately.
                </p>
              </div>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={25} duration={1.2} delay={0.45} className="pt-2 flex flex-wrap items-center justify-start gap-3 sm:gap-4">
              <Button href="/tourin" variant="red" size="md" icon="arrow">
                Explore Tourin Journeys
              </Button>
              <Button href="/contact" variant="dark" size="md" icon="upRight">
                Plan a Journey
              </Button>
            </ScrollDrift>
          </div>

          {/* Right Column: Standardized Media Card */}
          <div className="w-full">
            <ScrollDrift direction="up" distance={50} duration={1.3} delay={0.2}>
              <ParallaxLayer speed={0.12}>
                <ZeroGHoverCard hoverScale={1.03} hoverY={-8} idleFloat={true} idleAmplitude={4} idleDuration={6}>
                  <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-stodio-border bg-stodio-card group shadow-2xl">
                    <Image
                      src="/images/tourin/tourin-1.jpg"
                      alt="Tourin Experiential Ladakh Journey"
                      fill
                      className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 40vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90" />
                    <div className="absolute top-4 left-4">
                      <TagPill variant="red">Tourin</TagPill>
                    </div>
                    <div className="absolute bottom-6 left-6 right-6 space-y-1">
                      <span className="text-xs font-mono text-white uppercase font-semibold block">
                        Ladakh Expeditions · 15+ Verified Journeys
                      </span>
                      <p className="text-xs text-white/80 font-normal">
                        High-altitude itineraries, community homestays & local mountain logistics.
                      </p>
                    </div>
                  </div>
                </ZeroGHoverCard>
              </ParallaxLayer>
            </ScrollDrift>
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA SECTION */}
      <section className="py-14 sm:py-20 md:py-32 bg-stodio-bg relative overflow-hidden text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-left">
          <div className="w-full rounded-2xl sm:rounded-3xl bg-stodio-surface border border-stodio-border p-6 sm:p-10 md:p-14 lg:p-16 space-y-6 sm:space-y-8 relative overflow-hidden shadow-card text-left">
            <ScrollDrift direction="up" distance={25} duration={1} delay={0.05}>
              <div className="flex flex-wrap items-center justify-start gap-2 sm:gap-3">
                <AntigravityFloat amplitude={4} duration={6}>
                  <TagPill variant="red">Start A Conversation</TagPill>
                </AntigravityFloat>
              </div>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={45} duration={1.2} delay={0.15}>
              <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-stodio-white leading-[1.12] sm:leading-[1.05] text-left w-full break-words">
                If you’re building something serious, let’s talk about what it actually needs.
              </h2>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={35} duration={1.2} delay={0.25}>
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-stodio-muted font-normal w-full leading-relaxed text-left break-words">
                Let’s start with what you’re trying to solve or build, not a cookie-cutter agency proposal.
              </p>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={25} duration={1.2} delay={0.35}>
              <div className="flex flex-wrap items-center justify-start gap-3 sm:gap-4 pt-2">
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
            </ScrollDrift>

            <ScrollDrift direction="up" distance={20} duration={1.2} delay={0.45}>
              <div className="pt-4 sm:pt-6 border-t border-stodio-border flex flex-wrap items-center justify-start gap-3 sm:gap-6 text-[10px] sm:text-xs font-mono text-stodio-subtle uppercase text-left">
                <span>Direct Founder Access</span>
                <span>·</span>
                <span>No Generic Jargon</span>
                <span>·</span>
                <span>Proof Over Claims</span>
              </div>
            </ScrollDrift>
          </div>
        </div>
      </section>
    </div>
  );
}
