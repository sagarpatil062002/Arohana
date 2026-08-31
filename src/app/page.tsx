'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ArrowRight, Compass, Sparkles, Phone, Mail, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { LogoStrip } from '@/components/ui/LogoStrip';
import { TagPill } from '@/components/ui/TagPill';
import { HeroSection } from '@/components/home/HeroSection';
import { WorkMetricsSection } from '@/components/home/WorkMetricsSection';
import { StodioServicesInteractive } from '@/components/home/StodioServicesInteractive';
import { TheStandardInteractive } from '@/components/home/TheStandardInteractive';
import { CaseStudyCarousel } from '@/components/home/CaseStudyCarousel';
import { SectorDepthInteractive } from '@/components/home/SectorDepthInteractive';
import { CASE_STUDIES } from '@/data/case-studies';
import { SEED_CASE_STUDIES, SEED_HOME_PAGE } from '@/data/seed-cms';
import { useCmsStore } from '@/lib/cmsStore';
import { ScrollDrift } from '@/components/motion/ScrollDrift';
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
      {/* 1. HERO / VIDEO SHOWCASE (Clean & Unobstructed with Key Focus Areas) */}
      <HeroSection />

      {/* 2. DEDICATED HIGH-VISIBILITY BRANDS & ORGANISATIONS TRUST STRIP */}
      <LogoStrip />

      {/* 3. SEE OUR WORK & FLIPPING PROJECT METRICS SECTION */}
      <WorkMetricsSection />

      {/* 3. SECTION 3 — SPECIAL PROJECT EXPERIENCE (INDIAN ARMY PROJECTS — LOCKED & UNCHANGED) */}
      <section className="py-8 sm:py-10 md:py-12 lg:py-14 border-b border-stodio-dashed border-stodio-border bg-stodio-bg relative text-left overflow-hidden">
        <div className="w-full max-w-[1184px] mx-auto px-4 sm:px-6 lg:px-0 text-left">
          <div className="w-full rounded-[28px] bg-stodio-surface border border-stodio-border p-6 sm:p-10 md:p-[40px] lg:p-[56px] relative overflow-hidden shadow-card text-left">
            <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-stodio-red/5 rounded-full blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-[46%_54%] gap-8 lg:gap-[32px] items-start text-left relative z-10">
              {/* LEFT COLUMN: Editorial Information (46% width on desktop) */}
              <div className="text-left flex flex-col justify-start">
                <ScrollDrift direction="up" distance={20} duration={1} delay={0.05}>
                  {/* [ 06 ] SPECIAL PROJECT EXPERIENCE */}
                  <div className="flex items-center gap-2 mb-[28px]">
                    <span className="text-[12px] font-mono text-stodio-red font-[600] tracking-[0.12em] leading-[1.2] uppercase whitespace-nowrap">
                      [ 06 ]
                    </span>
                    <span className="text-[12px] font-[600] tracking-[0.12em] leading-[1.2] uppercase text-stodio-red/90 bg-stodio-red/10 border border-stodio-red/30 px-3 py-1 rounded-full">
                      Special Project Experience
                    </span>
                  </div>
                </ScrollDrift>

                <ScrollDrift direction="up" distance={30} duration={1.2} delay={0.15}>
                  {/* Main Left Heading */}
                  <h2 className="text-[36px] sm:text-[40px] lg:text-[48px] font-[600] leading-[0.98] tracking-[-0.035em] text-stodio-white text-left w-full max-w-[500px] break-words">
                    Work that doesn’t fit a standard agency box.
                  </h2>
                </ScrollDrift>

                <ScrollDrift direction="up" distance={25} duration={1.2} delay={0.25}>
                  {/* Left Description */}
                  <p className="text-[15px] sm:text-[16px] font-[400] leading-[1.65] text-stodio-muted text-left w-full max-w-[500px] mt-[28px] break-words">
                    From remote-community initiatives in Ladakh to films and communication projects for the Indian Army, Ārohana has also worked on briefs where the environment, audience and responsibility demanded a different level of preparation.
                  </p>
                </ScrollDrift>

                <ScrollDrift direction="up" distance={20} duration={1.2} delay={0.35}>
                  {/* CTA Button */}
                  <div className="mt-[36px]">
                    <Link
                      href="/indian-army-projects"
                      className="h-[44px] px-[22px] rounded-full text-[13px] font-[600] inline-flex items-center gap-2 bg-[#DE322D] hover:bg-[#C5221E] text-white shadow-glow hover:shadow-lg transition-all duration-300 ease-editorial active:scale-95 border border-white/20"
                    >
                      <span>Explore Selected Projects</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  {/* Understated Metadata */}
                  <div className="mt-[28px] text-[10px] font-[500] tracking-[0.12em] leading-[1.4] uppercase text-stodio-subtle">
                    WESTERN COMMAND · 14 CORPS · LADAKH
                  </div>
                </ScrollDrift>
              </div>

              {/* RIGHT COLUMN: Project Showcase (54% width on desktop) */}
              <div className="text-left">
                {/* Large Background/Editorial Heading: INDIAN ARMY PROJECTS */}
                <ScrollDrift direction="up" distance={20} duration={1} delay={0.05}>
                  <h3 className="text-[32px] sm:text-[40px] lg:text-[52px] font-[700] leading-[0.95] tracking-[-0.035em] uppercase text-[#a5a7ad] mb-[16px] whitespace-normal lg:whitespace-nowrap">
                    INDIAN ARMY PROJECTS
                  </h3>
                </ScrollDrift>

                {/* 3 Project Cards in One Horizontal Row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-[16px] sm:gap-[12px] lg:gap-[16px] items-stretch">
                  {/* Card 01: SHE LADAKH */}
                  <ScrollDrift direction="up" distance={30} duration={1.2} delay={0.15}>
                    <ZeroGHoverCard hoverScale={1.03} hoverY={-4} className="w-full h-[220px] sm:h-[180px] lg:h-[208px]">
                      <div className="relative w-full h-full rounded-[16px] overflow-hidden border border-stodio-border shadow-sm group bg-stodio-card">
                        <Image
                          src="/images/case-studies/she-hero.jpg"
                          alt="SHE Community Health Initiative in Ladakh"
                          fill
                          className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 200px"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                        <div className="absolute bottom-3 left-2.5 right-2.5 text-center">
                          <span className="text-[10px] font-[600] tracking-[0.04em] uppercase text-white block bg-black/75 backdrop-blur-md py-1 px-2 rounded-full border border-white/20 truncate">
                            SHE LADAKH
                          </span>
                        </div>
                      </div>
                    </ZeroGHoverCard>
                  </ScrollDrift>

                  {/* Card 02: FIELD TRAINING */}
                  <ScrollDrift direction="up" distance={30} duration={1.2} delay={0.25}>
                    <ZeroGHoverCard hoverScale={1.03} hoverY={-4} className="w-full h-[220px] sm:h-[180px] lg:h-[208px]">
                      <div className="relative w-full h-full rounded-[16px] overflow-hidden border border-stodio-border shadow-sm group bg-stodio-card">
                        <Image
                          src="/images/tourin/tourin-2.jpg"
                          alt="Operation Sampark / Remote Homestay Training"
                          fill
                          className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 200px"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                        <div className="absolute bottom-3 left-2.5 right-2.5 text-center">
                          <span className="text-[10px] font-[600] tracking-[0.04em] uppercase text-white block bg-black/75 backdrop-blur-md py-1 px-2 rounded-full border border-white/20 truncate">
                            FIELD TRAINING
                          </span>
                        </div>
                      </div>
                    </ZeroGHoverCard>
                  </ScrollDrift>

                  {/* Card 03: ARMY FILM */}
                  <ScrollDrift direction="up" distance={30} duration={1.2} delay={0.35}>
                    <ZeroGHoverCard hoverScale={1.03} hoverY={-4} className="w-full h-[220px] sm:h-[180px] lg:h-[208px]">
                      <div className="relative w-full h-full rounded-[16px] overflow-hidden border border-stodio-border shadow-sm group bg-stodio-card">
                        <Image
                          src="/images/army/western-command-1.jpg"
                          alt="Western Command Indian Army Film Still"
                          fill
                          className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 200px"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                        <div className="absolute bottom-3 left-2.5 right-2.5 text-center">
                          <span className="text-[10px] font-[600] tracking-[0.04em] uppercase text-white block bg-black/75 backdrop-blur-md py-1 px-2 rounded-full border border-white/20 truncate">
                            ARMY FILM
                          </span>
                        </div>
                      </div>
                    </ZeroGHoverCard>
                  </ScrollDrift>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SECTION 4 — POSITIONING & PHILOSOPHY (FOUNDER STORY) */}
      <section className="py-14 sm:py-20 md:py-28 border-b border-stodio-dashed border-stodio-border bg-stodio-bg relative overflow-hidden text-left">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-left">
          {/* Left Column */}
          <div className="space-y-6 sm:space-y-8 text-left">
            <ScrollDrift direction="up" distance={25} duration={1} delay={0.05}>
              <div className="flex flex-wrap items-center justify-start gap-2 sm:gap-3">
                <span className="text-xs font-mono text-stodio-red font-semibold whitespace-nowrap shrink-0">
                  [ 04 ]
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
                  Explore Three Practice Areas
                </Button>
              </div>
            </ScrollDrift>
          </div>

          {/* Right Column: Editorial Visual with Floating Depth */}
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
                  <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-stodio-border bg-stodio-card group shadow-card">
                    <Image
                      src={pov.portraitImage || '/images/home/madhura-editorial.jpg'}
                      alt={pov.portraitAlt || 'Madhura Hawal on-ground directing a project'}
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

      {/* 5. SECTION 5 — STODIO-STYLE INTERACTIVE EDITORIAL SERVICES */}
      <StodioServicesInteractive />

      {/* 6. SECTION 6 — THE STANDARD (SPLIT INTERACTIVE ON DESKTOP, ACCORDION ON MOBILE) */}
      <TheStandardInteractive />

      {/* 7. SECTION 7 — SELECTED WORK (EDITORIAL CASE STUDY CAROUSEL FOR ALL 6 STUDIES) */}
      <CaseStudyCarousel studies={displayStudies} />

      {/* 8. SECTION 8 — SECTOR DEPTH (COMPACT INTERACTIVE EXPLORER) */}
      <SectorDepthInteractive />

      {/* 9. SECTION 9 — TOURIN (EXPERIENTIAL TRAVEL CHAPTER) */}
      <section className="py-14 sm:py-20 md:py-28 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-left">
          {/* Left Column (Text & Stats) */}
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
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stodio-white leading-tight text-left w-full break-words">
                And then there is Tourin.
              </h2>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={35} duration={1.2} delay={0.25}>
              <p className="text-sm sm:text-base md:text-lg text-stodio-muted font-normal leading-relaxed text-left w-full break-words">
                An experiential travel brand beginning with Ladakh — built from lived experience rather than a generic destination catalogue.
              </p>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={30} duration={1.2} delay={0.35}>
              <div className="p-4 sm:p-6 rounded-2xl bg-stodio-surface border border-stodio-border space-y-2 text-left shadow-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-stodio-red flex-shrink-0" />
                  <span className="text-xs font-mono text-stodio-white uppercase font-semibold">
                    15+ separate bookings/trips so far.
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-stodio-muted leading-relaxed pl-6 text-left w-full break-words">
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

          {/* Right Column: Tourin Media Card */}
          <div className="w-full">
            <ScrollDrift direction="up" distance={50} duration={1.3} delay={0.2}>
              <ParallaxLayer speed={0.12}>
                <ZeroGHoverCard hoverScale={1.02} hoverY={-6} idleFloat={true} idleAmplitude={3} idleDuration={6}>
                  <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-stodio-border bg-stodio-card group shadow-card">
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

      {/* 10. FINAL CTA SECTION */}
      <section className="py-14 sm:py-20 md:py-28 bg-stodio-bg relative overflow-hidden text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-left">
          <div className="w-full rounded-3xl bg-stodio-surface border border-stodio-border p-6 sm:p-10 md:p-12 lg:p-16 space-y-6 sm:space-y-8 relative overflow-hidden shadow-card text-left">
            <ScrollDrift direction="up" distance={25} duration={1} delay={0.05}>
              <div className="flex flex-wrap items-center justify-start gap-2 sm:gap-3">
                <AntigravityFloat amplitude={4} duration={6}>
                  <TagPill variant="red">Start A Conversation</TagPill>
                </AntigravityFloat>
              </div>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={45} duration={1.2} delay={0.15}>
              <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-stodio-white leading-[1.12] sm:leading-[1.05] text-left w-full break-words">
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
