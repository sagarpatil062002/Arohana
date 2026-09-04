'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, MapPin, Calendar, Layers, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { TagPill } from '@/components/ui/TagPill';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useCmsStore } from '@/lib/cmsStore';
import { SEED_CASE_STUDIES } from '@/data/seed-cms';
import { ScrollProgressBar } from '@/components/motion/ScrollProgressBar';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { StaggerContainer, StaggerItem } from '@/components/motion/StaggerContainer';
import { ParallaxImage } from '@/components/motion/ParallaxImage';
import { RaysonsCaseStudy } from '@/components/work/RaysonsCaseStudy';

interface CaseStudyPageProps {
  params: {
    slug: string;
  };
}

export default function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { caseStudies } = useCmsStore();

  const list = Array.isArray(caseStudies) && caseStudies.length > 0 ? caseStudies : SEED_CASE_STUDIES;
  const caseStudy = list.find((c) => c.slug === params.slug) || list[0] || SEED_CASE_STUDIES[0];

  if (!caseStudy) {
    return (
      <div className="min-h-[60vh] flex items-center w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 text-left">
        <div className="space-y-4 text-left max-w-md">
          <h2 className="text-2xl font-bold text-stodio-white text-left">Case Study Not Found</h2>
          <Button href="/work" variant="red">
            Back to Case Studies
          </Button>
        </div>
      </div>
    );
  }

  const currentIndex = list.findIndex((cs) => cs.slug === params.slug);
  const nextCaseStudy =
    currentIndex >= 0 && currentIndex < list.length - 1
      ? list[currentIndex + 1]
      : list[0];

  if (params.slug === 'raysons-group') {
    return <RaysonsCaseStudy caseStudy={caseStudy} nextCaseStudy={nextCaseStudy} />;
  }

  const clientName = caseStudy.clientName || (caseStudy as any).title || 'Case Study';
  const heroStatement = caseStudy.heroBusinessStatement || (caseStudy as any).subtitle || '';
  const heroImage = caseStudy.heroMedia || (caseStudy as any).heroImage || '/images/case-studies/raysons-hero.jpg';
  const heroCaption = caseStudy.heroMediaCaption || (caseStudy as any).heroImageCaption || `${clientName} on-ground operations.`;

  const situation = Array.isArray(caseStudy.theSituation)
    ? caseStudy.theSituation
    : Array.isArray((caseStudy as any).situation)
    ? (caseStudy as any).situation
    : [];
  const challenge = Array.isArray(caseStudy.theRealChallenge)
    ? caseStudy.theRealChallenge
    : Array.isArray((caseStudy as any).realChallenge)
    ? (caseStudy as any).realChallenge
    : [];
  const thinking = Array.isArray(caseStudy.theThinking)
    ? caseStudy.theThinking
    : Array.isArray((caseStudy as any).thinking)
    ? (caseStudy as any).thinking
    : [];
  const work = Array.isArray(caseStudy.theWork)
    ? caseStudy.theWork
    : Array.isArray((caseStudy as any).work)
    ? (caseStudy as any).work.map((w: any) => ({
        workstreamTitle: w.title || w.workstreamTitle,
        workstreamDetails: w.description || w.workstreamDetails,
        bullets: w.bullets || [],
      }))
    : [];
  const proof = Array.isArray(caseStudy.proofOutcomes) && caseStudy.proofOutcomes.length > 0
    ? caseStudy.proofOutcomes
    : (caseStudy as any).proof
    ? [
        {
          metricOrChange: 'Strategic Change & Proof',
          description: (caseStudy as any).proof.verifiedText || '',
        },
        ...((caseStudy as any).proof.metricsNote
          ? [
              {
                metricOrChange: 'Verification Note',
                description: (caseStudy as any).proof.metricsNote,
              },
            ]
          : []),
      ]
    : [];
  const gallery = Array.isArray(caseStudy.gallery)
    ? caseStudy.gallery.map((g: any) => ({
        src: g.src || g.image || '',
        caption: g.caption || '',
        alt: g.alt || clientName,
      }))
    : [];
  const snapshot = caseStudy.snapshot || {
    sector: (caseStudy as any).sector || 'Consulting',
    location: 'Pan-India',
    engagementType: 'Strategic Partnership',
    duration: 'Ongoing',
    coreCapabilities: [],
  };

  React.useEffect(() => {
    if (caseStudy.seo?.metaTitle) {
      document.title = caseStudy.seo.metaTitle;
    } else if (clientName) {
      document.title = `${clientName} Case Study | Ārohana Consultancy`;
    }
  }, [caseStudy, clientName]);

  return (
    <article className="pb-20 sm:pb-28 bg-stodio-bg text-stodio-white text-left">
      {/* Scroll Progress Bar at Top */}
      <ScrollProgressBar />
      {/* 1. HERO BLOCK */}
      <section className="pt-6 sm:pt-8 pb-12 sm:pb-16 md:pb-24 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-left">
          {/* Back Navigation */}
          <div className="mb-6 sm:mb-8 text-left">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-stodio-muted hover:text-stodio-red transition-colors duration-200"
            >
              <ArrowLeft className="w-4 h-4 text-stodio-red" />
              <span>Back to all case studies</span>
            </Link>
          </div>

          <div className="w-full space-y-4 sm:space-y-6 text-left">
            <ScrollReveal variant="slide-up" duration={700} className="flex flex-wrap items-center justify-start gap-2 sm:gap-3">
              <TagPill variant="red">{clientName}</TagPill>
              <span className="text-xs font-mono text-stodio-muted uppercase whitespace-nowrap">
                {snapshot.sector}
              </span>
            </ScrollReveal>

            <ScrollReveal variant="slide-up" delay={50} duration={750}>
              <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-[4.5rem] font-bold tracking-tighter text-stodio-white leading-[1.12] sm:leading-[1.08] text-left w-full break-words">
                {heroStatement}
              </h1>
            </ScrollReveal>

            {/* Tags */}
            <ScrollReveal variant="slide-up" delay={100} duration={700} className="flex flex-wrap gap-1.5 sm:gap-2 pt-2 text-left">
              {(caseStudy.tags || ['Brand Strategy', 'Execution']).map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] sm:text-[11px] font-mono tracking-wider uppercase px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-stodio-card text-stodio-muted border border-stodio-border whitespace-nowrap"
                >
                  {tag}
                </span>
              ))}
            </ScrollReveal>
          </div>

          {/* Master Hero Visual */}
          <ScrollReveal variant="scale-up" delay={150} duration={850}>
            <ParallaxImage speed={0.08} maxOffset={25} className="mt-8 sm:mt-12 md:mt-16 rounded-2xl sm:rounded-3xl">
              <div className="relative aspect-[16/9] md:aspect-[21/9] w-full rounded-2xl sm:rounded-3xl border border-stodio-border overflow-hidden bg-stodio-card shadow-2xl group text-left">
                <Image
                  src={heroImage}
                  alt={clientName}
                  fill
                  priority
                  className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 1200px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 md:bottom-8 md:left-8 md:right-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 text-left">
                  <div className="space-y-1 text-left">
                    <span className="text-[10px] font-mono text-stodio-red uppercase tracking-wider block font-semibold text-left">
                      Field Documentation & Production
                    </span>
                    <p className="text-xs sm:text-sm text-white font-normal text-left break-words">
                      {heroCaption}
                    </p>
                  </div>
                  <span className="text-[10px] font-mono text-white/90 bg-black/60 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full border border-white/20 backdrop-blur-md whitespace-nowrap self-start sm:self-auto">
                    Verified Ārohana Project
                  </span>
                </div>
              </div>
            </ParallaxImage>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. SNAPSHOT SPECIFICATION CARD */}
      <section className="py-12 sm:py-16 md:py-20 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-left">
          <ScrollReveal variant="slide-up" duration={700} className="p-6 sm:p-8 md:p-12 rounded-2xl sm:rounded-3xl bg-stodio-card border border-stodio-border shadow-card text-left">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-left">
              <div className="space-y-1.5 border-l-2 border-stodio-red pl-4 text-left">
                <span className="text-[10px] font-mono text-stodio-subtle uppercase tracking-widest block text-left">
                  Sector Vertical
                </span>
                <p className="text-sm font-medium text-stodio-white text-left break-words">
                  {snapshot.sector}
                </p>
              </div>

              <div className="space-y-1.5 border-l-2 border-stodio-red pl-4 text-left">
                <span className="text-[10px] font-mono text-stodio-subtle uppercase tracking-widest block text-left">
                  Location / Terrain
                </span>
                <p className="text-sm font-medium text-stodio-white text-left break-words">
                  {snapshot.location}
                </p>
              </div>

              <div className="space-y-1.5 border-l-2 border-stodio-red pl-4 text-left">
                <span className="text-[10px] font-mono text-stodio-subtle uppercase tracking-widest block text-left">
                  Engagement Model
                </span>
                <p className="text-sm font-medium text-stodio-white text-left break-words">
                  {snapshot.engagementType}
                </p>
              </div>

              <div className="space-y-1.5 border-l-2 border-stodio-red pl-4 text-left">
                <span className="text-[10px] font-mono text-stodio-subtle uppercase tracking-widest block text-left">
                  Duration
                </span>
                <p className="text-sm font-medium text-stodio-white text-left break-words">
                  {snapshot.duration}
                </p>
              </div>
            </div>

            {snapshot.coreCapabilities && snapshot.coreCapabilities.length > 0 && (
              <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-stodio-border flex flex-wrap items-center gap-2 text-left">
                <span className="text-xs font-mono text-stodio-subtle uppercase mr-2 whitespace-nowrap">
                  Core Capabilities:
                </span>
                {snapshot.coreCapabilities.map((cap, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-mono text-stodio-white bg-stodio-surface px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full border border-stodio-border whitespace-nowrap"
                  >
                    {cap}
                  </span>
                ))}
              </div>
            )}
          </ScrollReveal>
        </div>
      </section>

      {/* 3, 4, 5: THE SITUATION, THE REAL CHALLENGE & THE THINKING */}
      <section className="py-14 sm:py-20 md:py-32 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-left">
          <div className="w-full space-y-14 sm:space-y-20 md:space-y-28 text-left">
            {/* The Situation */}
            <div className="space-y-4 sm:space-y-6 text-left">
              <ScrollReveal variant="slide-up" duration={700} className="flex flex-wrap items-center justify-start gap-2 sm:gap-3">
                <span className="text-xs font-mono text-stodio-red font-semibold whitespace-nowrap shrink-0">[ 01 ]</span>
                <TagPill>The Situation</TagPill>
              </ScrollReveal>
              <ScrollReveal variant="slide-up" delay={50} duration={750}>
                <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-stodio-white text-left break-words">
                  What the business was dealing with.
                </h2>
              </ScrollReveal>
              <div className="space-y-3 sm:space-y-4 text-sm sm:text-base md:text-lg text-stodio-muted font-normal leading-relaxed text-left w-full break-words">
                {situation.map((para: string, idx: number) => (
                  <ScrollReveal key={idx} variant="slide-up" duration={650}>
                    <p className="text-left">{para}</p>
                  </ScrollReveal>
                ))}
              </div>
            </div>

            {/* The Real Challenge */}
            <ScrollReveal variant="scale-up" duration={750} className="w-full p-6 sm:p-8 md:p-12 rounded-2xl sm:rounded-3xl bg-stodio-card border border-stodio-red/50 shadow-glow space-y-4 sm:space-y-6 text-left">
              <div className="flex flex-wrap items-center justify-start gap-2 sm:gap-3">
                <span className="text-xs font-mono text-stodio-red font-semibold whitespace-nowrap shrink-0">[ 02 ]</span>
                <TagPill variant="red">The Real Challenge</TagPill>
              </div>
              <h2 className="text-xl sm:text-3xl font-bold tracking-tight text-stodio-white text-left break-words">
                What actually needed to change and why.
              </h2>
              <div className="space-y-3 sm:space-y-4 text-sm sm:text-base text-stodio-muted font-normal leading-relaxed text-left w-full break-words">
                {challenge.map((para: string, idx: number) => (
                  <ScrollReveal key={idx} variant="slide-up" duration={650}>
                    <p className="text-left">{para}</p>
                  </ScrollReveal>
                ))}
              </div>
            </ScrollReveal>

            {/* The Thinking */}
            <div className="space-y-4 sm:space-y-6 text-left">
              <ScrollReveal variant="slide-up" duration={700} className="flex flex-wrap items-center justify-start gap-2 sm:gap-3">
                <span className="text-xs font-mono text-stodio-red font-semibold whitespace-nowrap shrink-0">[ 03 ]</span>
                <TagPill>The Thinking</TagPill>
              </ScrollReveal>
              <ScrollReveal variant="slide-up" delay={50} duration={750}>
                <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-stodio-white text-left w-full break-words">
                  How Ārohana approached the brief.
                </h2>
              </ScrollReveal>
              <div className="space-y-3 sm:space-y-4 text-sm sm:text-base md:text-lg text-stodio-white/90 font-normal leading-relaxed text-left w-full break-words">
                {thinking.map((para: string, idx: number) => (
                  <ScrollReveal key={idx} variant="slide-up" duration={650}>
                    <p className="text-left">{para}</p>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. THE WORK (SPECIFIC WORKSTREAMS) */}
      <section className="py-14 sm:py-20 md:py-32 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-10 sm:space-y-16 text-left">
          <SectionHeading
            number="04"
            tag="The Execution"
            title="What was actually built and deployed."
            subtitle="Specific workstreams, creative production, and strategic initiatives delivered."
          />

          <StaggerContainer staggerDelay={100} className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 text-left">
            {work.map((w: any, idx: number) => (
              <StaggerItem key={idx} index={idx}>
                <div className="p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl bg-stodio-card border border-stodio-border space-y-6 hover:border-stodio-red/50 hover:-translate-y-1 transition-all duration-300 shadow-sm hover:shadow-card h-full flex flex-col justify-between text-left">
                  <div className="space-y-4 text-left">
                    <div className="w-9 sm:w-10 h-9 sm:h-10 rounded-2xl bg-stodio-surface border border-stodio-border flex items-center justify-center text-stodio-red font-mono text-sm font-bold">
                      0{idx + 1}
                    </div>
                    <h3 className="text-lg sm:text-2xl font-bold text-stodio-white leading-snug text-left break-words">
                      {w.workstreamTitle}
                    </h3>
                    <p className="text-xs sm:text-base text-stodio-muted font-normal leading-relaxed text-left w-full break-words">
                      {w.workstreamDetails}
                    </p>
                  </div>

                  {w.bullets && w.bullets.length > 0 && (
                    <div className="pt-4 sm:pt-6 border-t border-stodio-border space-y-2 text-left">
                      <span className="text-[10px] font-mono text-stodio-subtle uppercase tracking-wider block font-bold text-left">
                        Key Deliverables
                      </span>
                      <ul className="space-y-2 text-left">
                        {w.bullets.map((b: string, bIdx: number) => (
                          <li key={bIdx} className="text-xs text-stodio-white flex items-start gap-2 text-left">
                            <span className="text-stodio-red mt-0.5">•</span>
                            <span className="break-words">{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 7. PROOF & MEASURABLE OUTCOMES */}
      <section className="py-14 sm:py-20 md:py-32 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-10 sm:space-y-16 text-left">
          <SectionHeading
            number="05"
            tag="The Outcomes"
            title="Commercial clarity and verified results."
            subtitle="How this engagement shifted positioning, operational clarity, and client relevance."
          />

          <StaggerContainer staggerDelay={100} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 text-left">
            {proof.map((o: any, idx: number) => (
              <StaggerItem key={idx} index={idx}>
                <div className="p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-stodio-card border border-stodio-border space-y-3 sm:space-y-4 hover:border-stodio-red/50 transition-all duration-300 shadow-sm h-full text-left">
                  <div className="flex items-center justify-start gap-2 text-stodio-red text-xs font-mono font-semibold">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Verified Result</span>
                  </div>
                  <h3 className="text-lg sm:text-2xl font-bold text-stodio-white tracking-tight leading-tight text-left break-words">
                    {o.metricOrChange}
                  </h3>
                  <p className="text-xs sm:text-sm text-stodio-muted font-normal leading-relaxed text-left w-full break-words">
                    {o.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 8. VISUAL PROOF & CURATED PRODUCTION GALLERY */}
      <section className="py-14 sm:py-20 md:py-32 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-10 sm:space-y-16 text-left">
          <SectionHeading
            number="06"
            tag="Visual Proof"
            title="Actual work in context."
            subtitle="Authentic photography and production deliverables deployed for the client."
          />

          <StaggerContainer staggerDelay={100} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 text-left">
            {gallery.map((item: any, idx: number) => (
              <StaggerItem key={idx} index={idx}>
                <div
                  className="group rounded-2xl sm:rounded-3xl bg-stodio-card border border-stodio-border overflow-hidden hover:border-stodio-red/50 hover:-translate-y-2 transition-all duration-400 ease-editorial shadow-sm hover:shadow-card h-full text-left"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-stodio-surface">
                    <Image
                      src={item.src || '/images/case-studies/raysons-1.jpg'}
                      alt={item.alt || clientName}
                      fill
                      className="object-cover transition-transform duration-600 ease-editorial group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-4 sm:p-6 text-left">
                    <p className="text-xs text-stodio-muted leading-relaxed text-left w-full break-words">
                      {item.caption}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 9. CLOSING & NEXT CASE STUDY */}
      <section className="py-14 sm:py-20 md:py-32 bg-stodio-bg relative overflow-hidden text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-left">
          <ScrollReveal variant="slide-up" duration={800} className="w-full rounded-2xl sm:rounded-3xl bg-stodio-surface border border-stodio-border p-6 sm:p-10 md:p-14 lg:p-16 space-y-6 sm:space-y-8 relative overflow-hidden shadow-card text-left">
            <div className="flex flex-wrap items-center justify-start gap-2 sm:gap-3">
              <TagPill variant="red">Next Step</TagPill>
            </div>

            <h3 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stodio-white text-left w-full break-words">
              Have a similar business challenge?
            </h3>

            <p className="text-sm sm:text-base md:text-lg text-stodio-muted font-normal w-full leading-relaxed text-left break-words">
              Let’s start with the context, not a template.
            </p>

            <div className="flex flex-wrap items-center justify-start gap-3 sm:gap-4 pt-2">
              <Button href="/contact" variant="red" size="lg" icon="arrow">
                Start a Conversation
              </Button>
              {nextCaseStudy && (
                <Button href={`/work/${nextCaseStudy.slug}`} variant="dark" size="lg" icon="upRight">
                  Next: {nextCaseStudy.clientName || (nextCaseStudy as any).title}
                </Button>
              )}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </article>
  );
}
