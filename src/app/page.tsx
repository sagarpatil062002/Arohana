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
import { TheStandardInteractive } from '@/components/home/TheStandardInteractive';
import { ThreeWaysWeWork } from '@/components/home/ThreeWaysWeWork';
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
      {/* 1. HERO SECTION (Strictly locked & preserved exactly as designed) */}
      <HeroSection />

      {/* 2. SECTION 2 — POSITIONING & PHILOSOPHY */}
      <section className="py-14 sm:py-20 md:py-28 border-b border-stodio-dashed border-stodio-border bg-stodio-bg relative overflow-hidden text-left">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-left">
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
                      alt={pov.portraitAlt || 'Madhura Hawal on-ground in Ladakh directing a project'}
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

      {/* 3. SECTION 2B — THE STANDARD (SPLIT INTERACTIVE ON DESKTOP, ACCORDION ON MOBILE) */}
      <TheStandardInteractive />

      {/* 4. SECTION 3 — THREE WAYS WE WORK (COMPACT 3-COLUMN EDITORIAL) */}
      <ThreeWaysWeWork />

      {/* 5. SECTION 4 — SELECTED WORK (EDITORIAL CASE STUDY CAROUSEL FOR ALL 6 STUDIES) */}
      <CaseStudyCarousel studies={displayStudies} />

      {/* 6. SECTION 5 — SECTOR DEPTH (COMPACT INTERACTIVE EXPLORER) */}
      <SectorDepthInteractive />

      {/* 7. SECTION 6 — SELECTED BRANDS & ORGANISATIONS (Clean single-color Marquee Ticker) */}
      <section className="py-6 sm:py-8 bg-stodio-bg text-left">
        <LogoStrip />
      </section>

      {/* 8. SECTION 7 — SPECIAL PROJECT EXPERIENCE (INDIAN ARMY PROJECTS) */}
      <section className="py-14 sm:py-20 md:py-28 border-b border-stodio-dashed border-stodio-border bg-stodio-bg relative text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-left">
          <div className="w-full rounded-3xl bg-stodio-surface border border-stodio-border p-6 sm:p-10 md:p-12 lg:p-14 relative overflow-hidden shadow-card text-left">
            <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-stodio-red/5 rounded-full blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center text-left">
              {/* Left Column (Text & Context) */}
              <div className="lg:col-span-6 space-y-4 sm:space-y-6 text-left">
                <ScrollDrift direction="up" distance={25} duration={1} delay={0.05}>
                  <div className="flex flex-wrap items-center justify-start gap-2 sm:gap-3">
                    <span className="text-xs font-mono text-stodio-red font-semibold whitespace-nowrap shrink-0">
                      [ 06 ]
                    </span>
                    <TagPill variant="red">Special Project Experience</TagPill>
                  </div>
                </ScrollDrift>

                <ScrollDrift direction="up" distance={45} duration={1.2} delay={0.15}>
                  <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stodio-white leading-tight text-left w-full break-words">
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
                      Explore Selected Projects
                    </Button>
                    <span className="text-xs font-mono text-stodio-muted uppercase whitespace-nowrap">
                      Western Command · 14 Corps · Ladakh
                    </span>
                  </div>
                </ScrollDrift>
              </div>

              {/* Right Column: 3-Image Showcase with Uniform Alignment */}
              <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                <ScrollDrift direction="up" distance={40} duration={1.2} delay={0.15}>
                  <ZeroGHoverCard hoverScale={1.03} hoverY={-6} idleFloat={true} idleAmplitude={3} idleDuration={5.5} className="w-full">
                    <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-stodio-border shadow-sm group bg-stodio-card">
                      <Image
                        src="/images/case-studies/she-hero.jpg"
                        alt="SHE Community Health Initiative in Ladakh"
                        fill
                        className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                        sizes="(max-width: 768px) 33vw, 20vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                      <span className="absolute bottom-2 sm:bottom-3 left-2 right-2 text-[9px] sm:text-[10px] font-mono text-white uppercase bg-black/60 px-2 py-1 rounded-full backdrop-blur-md truncate text-center block">
                        SHE Ladakh
                      </span>
                    </div>
                  </ZeroGHoverCard>
                </ScrollDrift>

                <ScrollDrift direction="up" distance={40} duration={1.2} delay={0.25}>
                  <ZeroGHoverCard hoverScale={1.03} hoverY={-6} idleFloat={true} idleAmplitude={4} idleDuration={6.5} idleDelay={0.4} className="w-full">
                    <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-stodio-border shadow-sm group bg-stodio-card">
                      <Image
                        src="/images/tourin/tourin-2.jpg"
                        alt="Operation Sampark / Remote Homestay Training"
                        fill
                        className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                        sizes="(max-width: 768px) 33vw, 20vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                      <span className="absolute bottom-2 sm:bottom-3 left-2 right-2 text-[9px] sm:text-[10px] font-mono text-white uppercase bg-black/60 px-2 py-1 rounded-full backdrop-blur-md truncate text-center block">
                        Field Training
                      </span>
                    </div>
                  </ZeroGHoverCard>
                </ScrollDrift>

                <ScrollDrift direction="up" distance={40} duration={1.2} delay={0.35}>
                  <ZeroGHoverCard hoverScale={1.03} hoverY={-6} idleFloat={true} idleAmplitude={3} idleDuration={6} idleDelay={0.8} className="w-full">
                    <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-stodio-border shadow-sm group bg-stodio-card">
                      <Image
                        src="/images/army/western-command-1.jpg"
                        alt="Western Command Indian Army Film Still"
                        fill
                        className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                        sizes="(max-width: 768px) 33vw, 20vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                      <span className="absolute bottom-2 sm:bottom-3 left-2 right-2 text-[9px] sm:text-[10px] font-mono text-white uppercase bg-black/60 px-2 py-1 rounded-full backdrop-blur-md truncate text-center block">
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

      {/* 9. SECTION 8 — TOURIN (EXPERIENTIAL TRAVEL CHAPTER) */}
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
