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
      <div className="min-h-[60vh] flex items-center justify-center text-center p-6">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-stodio-white">Case Study Not Found</h2>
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
    <article className="pb-28 bg-stodio-bg text-stodio-white">
      {/* Scroll Progress Bar at Top */}
      <ScrollProgressBar />

      {/* 1. HERO BLOCK */}
      <section className="pt-8 pb-16 md:pb-24 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* Back Navigation */}
          <div className="mb-8">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-stodio-muted hover:text-stodio-red transition-colors duration-200"
            >
              <ArrowLeft className="w-4 h-4 text-stodio-red" />
              <span>Back to all case studies</span>
            </Link>
          </div>

          <div className="max-w-4xl space-y-6">
            <ScrollReveal variant="slide-up" duration={700} className="flex flex-wrap items-center gap-3">
              <TagPill variant="red">{clientName}</TagPill>
              <span className="text-xs font-mono text-stodio-muted uppercase">
                {snapshot.sector}
              </span>
            </ScrollReveal>

            <ScrollReveal variant="slide-up" delay={50} duration={750}>
              <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-[4.5rem] font-bold tracking-tighter text-stodio-white leading-[1.08]">
                {heroStatement}
              </h1>
            </ScrollReveal>

            {/* Tags */}
            <ScrollReveal variant="slide-up" delay={100} duration={700} className="flex flex-wrap gap-2 pt-2">
              {(caseStudy.tags || ['Brand Strategy', 'Execution']).map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] font-mono tracking-wider uppercase px-3 py-1 rounded-full bg-stodio-card text-stodio-muted border border-stodio-border"
                >
                  {tag}
                </span>
              ))}
            </ScrollReveal>
          </div>

          {/* Master Hero Visual */}
          <ScrollReveal variant="scale-up" delay={150} duration={850}>
            <ParallaxImage speed={0.08} maxOffset={25} className="mt-12 md:mt-16 rounded-3xl md:rounded-[2.5rem]">
              <div className="relative aspect-[16/9] md:aspect-[21/9] w-full rounded-3xl md:rounded-[2.5rem] border border-stodio-border overflow-hidden bg-stodio-card shadow-2xl group">
                <Image
                  src={heroImage}
                  alt={clientName}
                  fill
                  priority
                  className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 1200px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 md:bottom-8 md:left-8 md:right-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-stodio-red uppercase tracking-wider block font-semibold">
                      Field Documentation & Production
                    </span>
                    <p className="text-xs sm:text-sm text-white font-normal">
                      {heroCaption}
                    </p>
                  </div>
                  <span className="text-[10px] font-mono text-white/90 bg-black/60 px-3 py-1 rounded-full border border-white/20 backdrop-blur-md">
                    Verified Ārohana Project
                  </span>
                </div>
              </div>
            </ParallaxImage>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. SNAPSHOT SPECIFICATION CARD */}
      <section className="py-16 md:py-20 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <ScrollReveal variant="slide-up" duration={700} className="p-8 md:p-12 rounded-3xl bg-stodio-card border border-stodio-border shadow-card">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="space-y-1.5 border-l-2 border-stodio-red pl-4">
                <span className="text-[10px] font-mono text-stodio-subtle uppercase tracking-widest block">
                  Sector Vertical
                </span>
                <p className="text-sm font-medium text-stodio-white">
                  {snapshot.sector}
                </p>
              </div>

              <div className="space-y-1.5 border-l-2 border-stodio-red pl-4">
                <span className="text-[10px] font-mono text-stodio-subtle uppercase tracking-widest block">
                  Location / Terrain
                </span>
                <p className="text-sm font-medium text-stodio-white">
                  {snapshot.location}
                </p>
              </div>

              <div className="space-y-1.5 border-l-2 border-stodio-red pl-4">
                <span className="text-[10px] font-mono text-stodio-subtle uppercase tracking-widest block">
                  Engagement Model
                </span>
                <p className="text-sm font-medium text-stodio-white">
                  {snapshot.engagementType}
                </p>
              </div>

              <div className="space-y-1.5 border-l-2 border-stodio-red pl-4">
                <span className="text-[10px] font-mono text-stodio-subtle uppercase tracking-widest block">
                  Duration
                </span>
                <p className="text-sm font-medium text-stodio-white">
                  {snapshot.duration}
                </p>
              </div>
            </div>

            {snapshot.coreCapabilities && snapshot.coreCapabilities.length > 0 && (
              <div className="mt-8 pt-6 border-t border-stodio-border flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono text-stodio-subtle uppercase mr-2">
                  Core Capabilities:
                </span>
                {snapshot.coreCapabilities.map((cap, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-mono text-stodio-white bg-stodio-surface px-3 py-1 rounded-full border border-stodio-border"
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
      <section className="py-24 md:py-36 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-4xl mx-auto px-6 md:px-12 space-y-20 md:space-y-28">
          {/* The Situation */}
          <div className="space-y-6">
            <ScrollReveal variant="slide-up" duration={700} className="flex items-center gap-3">
              <span className="text-xs font-mono text-stodio-red font-semibold">[ 01 ]</span>
              <TagPill>The Situation</TagPill>
            </ScrollReveal>
            <ScrollReveal variant="slide-up" delay={50} duration={750}>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-stodio-white">
                What the business was dealing with.
              </h2>
            </ScrollReveal>
            <div className="space-y-4 text-base sm:text-lg text-stodio-muted font-normal leading-relaxed">
              {situation.map((para: string, idx: number) => (
                <ScrollReveal key={idx} variant="slide-up" duration={650}>
                  <p>{para}</p>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* The Real Challenge */}
          <ScrollReveal variant="scale-up" duration={750} className="p-8 md:p-12 rounded-3xl bg-stodio-card border border-stodio-red/50 shadow-glow space-y-6">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-stodio-red font-semibold">[ 02 ]</span>
              <TagPill variant="red">The Real Challenge</TagPill>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-stodio-white">
              What actually needed to change and why.
            </h2>
            <div className="space-y-4 text-base text-stodio-muted font-normal leading-relaxed">
              {challenge.map((para: string, idx: number) => (
                <ScrollReveal key={idx} variant="slide-up" duration={650}>
                  <p>{para}</p>
                </ScrollReveal>
              ))}
            </div>
          </ScrollReveal>

          {/* The Thinking */}
          <div className="space-y-6">
            <ScrollReveal variant="slide-up" duration={700} className="flex items-center gap-3">
              <span className="text-xs font-mono text-stodio-red font-semibold">[ 03 ]</span>
              <TagPill>The Thinking</TagPill>
            </ScrollReveal>
            <ScrollReveal variant="slide-up" delay={50} duration={750}>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-stodio-white">
                Key strategic decisions & intellectual value.
              </h2>
            </ScrollReveal>
            <div className="space-y-4 text-base sm:text-lg text-stodio-muted font-normal leading-relaxed">
              {thinking.map((para: string, idx: number) => (
                <ScrollReveal key={idx} variant="slide-up" duration={650}>
                  <p>{para}</p>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. THE WORK (GROUPED WORKSTREAMS) */}
      <section className="py-24 md:py-36 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <SectionHeading
            number="04"
            tag="Execution"
            title="The Workstreams"
            subtitle="How strategy translated into concrete brand, production, and operational deliverables."
          />

          <StaggerContainer staggerDelay={100} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {work.map((stream: any, idx: number) => (
              <StaggerItem key={idx} index={idx}>
                <div
                  className="p-8 rounded-3xl bg-stodio-card border border-stodio-border hover:border-stodio-red/50 hover:bg-stodio-cardHover hover:-translate-y-2 transition-all duration-400 ease-editorial flex flex-col justify-between space-y-6 h-full shadow-sm hover:shadow-card"
                >
                  <div className="space-y-4">
                    <span className="text-xs font-mono text-stodio-red font-semibold">
                      0{idx + 1}
                    </span>
                    <h3 className="text-xl font-medium text-stodio-white tracking-tight">
                      {stream.workstreamTitle}
                    </h3>
                    <p className="text-xs sm:text-sm text-stodio-muted font-normal leading-relaxed">
                      {stream.workstreamDetails}
                    </p>
                  </div>

                  {stream.bullets && stream.bullets.length > 0 && (
                    <ul className="space-y-2 pt-4 border-t border-stodio-border">
                      {stream.bullets.map((b: string, bIdx: number) => (
                        <li key={bIdx} className="text-xs text-stodio-muted flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-stodio-red mt-1.5 flex-shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 7. PROOF (VERIFIED RESULTS) */}
      <section className="py-24 md:py-36 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <ScrollReveal variant="slide-up" duration={750} className="p-8 md:p-12 rounded-3xl bg-stodio-card border border-stodio-border shadow-2xl space-y-6">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-stodio-red font-semibold">[ 05 ]</span>
              <TagPill variant="red">The Proof</TagPill>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-stodio-white">
              Verified results and commercial changes.
            </h2>
            <div className="space-y-4">
              {proof.map((outcome: any, idx: number) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-stodio-red flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-stodio-white text-base">{outcome.metricOrChange}: </span>
                    <span className="text-stodio-muted text-base">{outcome.description}</span>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 8. GALLERY (ACTUAL WORK IN CONTEXT) */}
      <section className="py-24 md:py-36 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <SectionHeading
            number="06"
            tag="Visual Proof"
            title="Actual work in context."
            subtitle="Authentic photography and production deliverables deployed for the client."
          />

          <StaggerContainer staggerDelay={100} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {gallery.map((item: any, idx: number) => (
              <StaggerItem key={idx} index={idx}>
                <div
                  className="group rounded-3xl bg-stodio-card border border-stodio-border overflow-hidden hover:border-stodio-red/50 hover:-translate-y-2 transition-all duration-400 ease-editorial shadow-sm hover:shadow-card h-full"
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
                  <div className="p-6">
                    <p className="text-xs text-stodio-muted leading-relaxed">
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
      <section className="py-24 md:py-36 bg-stodio-bg">
        <div className="max-w-4xl mx-auto px-6 md:px-12 text-center space-y-12">
          <ScrollReveal variant="slide-up" duration={800} className="p-8 md:p-12 rounded-3xl bg-stodio-card border border-stodio-border space-y-6">
            <h3 className="text-xl sm:text-2xl font-bold text-stodio-white">
              Have a similar business challenge?
            </h3>
            <ScrollReveal variant="slide-up" duration={650}>
              <p className="text-sm text-stodio-muted">
                Let’s start with the context, not a template.
              </p>
            </ScrollReveal>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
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
