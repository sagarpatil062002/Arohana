import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, MapPin, Calendar, Layers, ShieldCheck } from 'lucide-react';
import { CASE_STUDIES, getCaseStudyBySlug } from '@/data/case-studies';
import { Button } from '@/components/ui/Button';
import { TagPill } from '@/components/ui/TagPill';
import { SectionHeading } from '@/components/ui/SectionHeading';

interface CaseStudyPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return CASE_STUDIES.map((cs) => ({
    slug: cs.slug,
  }));
}

export function generateMetadata({ params }: CaseStudyPageProps) {
  const caseStudy = getCaseStudyBySlug(params.slug);
  if (!caseStudy) {
    return {
      title: 'Case Study Not Found | Ārohana Consultancy',
    };
  }

  return {
    title: `${caseStudy.title} | Case Study | Ārohana Consultancy`,
    description: `${caseStudy.subtitle} — Explore how Ārohana approached strategy, creative, and execution for ${caseStudy.title}.`,
  };
}

export default function CaseStudyPage({ params }: CaseStudyPageProps) {
  const caseStudy = getCaseStudyBySlug(params.slug);

  if (!caseStudy) {
    notFound();
  }

  const currentIndex = CASE_STUDIES.findIndex((cs) => cs.slug === params.slug);
  const prevCaseStudy = currentIndex > 0 ? CASE_STUDIES[currentIndex - 1] : CASE_STUDIES[CASE_STUDIES.length - 1];
  const nextCaseStudy = currentIndex < CASE_STUDIES.length - 1 ? CASE_STUDIES[currentIndex + 1] : CASE_STUDIES[0];

  return (
    <article className="pb-28 bg-stodio-bg text-stodio-white">
      {/* 1. HERO BLOCK */}
      <section className="pt-8 pb-16 md:pb-24 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* Back Navigation */}
          <div className="mb-8">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-stodio-muted hover:text-stodio-red transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-stodio-red" />
              <span>Back to all case studies</span>
            </Link>
          </div>

          <div className="max-w-4xl space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <TagPill variant="red">{caseStudy.title}</TagPill>
              <span className="text-xs font-mono text-stodio-muted uppercase">
                {caseStudy.sector}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-[4.5rem] font-bold tracking-tighter text-stodio-white leading-[1.08]">
              {caseStudy.subtitle}
            </h1>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 pt-2">
              {caseStudy.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] font-mono tracking-wider uppercase px-3 py-1 rounded-full bg-stodio-card text-stodio-muted border border-stodio-border"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Master Hero Visual */}
          <div className="mt-12 md:mt-16 relative aspect-[16/9] md:aspect-[21/9] w-full rounded-3xl md:rounded-[2.5rem] border border-stodio-border overflow-hidden bg-stodio-card shadow-2xl group">
            <Image
              src={caseStudy.heroImage}
              alt={caseStudy.title}
              fill
              priority
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 1200px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stodio-bg via-stodio-bg/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 md:bottom-8 md:left-8 md:right-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-stodio-red uppercase tracking-wider block font-semibold">
                  Field Documentation & Production
                </span>
                <p className="text-xs sm:text-sm text-stodio-white font-normal">
                  {caseStudy.heroImageCaption}
                </p>
              </div>
              <span className="text-[10px] font-mono text-stodio-muted bg-stodio-card/80 px-3 py-1 rounded-full border border-stodio-border backdrop-blur-md">
                Verified Ārohana Project
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SNAPSHOT SPECIFICATION CARD */}
      <section className="py-16 md:py-20 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="p-8 md:p-12 rounded-3xl bg-stodio-card border border-stodio-border shadow-card">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="space-y-1.5 border-l-2 border-stodio-red pl-4">
                <span className="text-[10px] font-mono text-stodio-subtle uppercase tracking-widest block">
                  Sector Vertical
                </span>
                <p className="text-sm font-medium text-stodio-white">
                  {caseStudy.snapshot.sector}
                </p>
              </div>

              <div className="space-y-1.5 border-l-2 border-stodio-red pl-4">
                <span className="text-[10px] font-mono text-stodio-subtle uppercase tracking-widest block">
                  Location / Terrain
                </span>
                <p className="text-sm font-medium text-stodio-white">
                  {caseStudy.snapshot.location}
                </p>
              </div>

              <div className="space-y-1.5 border-l-2 border-stodio-red pl-4">
                <span className="text-[10px] font-mono text-stodio-subtle uppercase tracking-widest block">
                  Engagement Model
                </span>
                <p className="text-sm font-medium text-stodio-white">
                  {caseStudy.snapshot.engagementType}
                </p>
              </div>

              <div className="space-y-1.5 border-l-2 border-stodio-red pl-4">
                <span className="text-[10px] font-mono text-stodio-subtle uppercase tracking-widest block">
                  Duration
                </span>
                <p className="text-sm font-medium text-stodio-white">
                  {caseStudy.snapshot.duration}
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-stodio-border flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono text-stodio-subtle uppercase mr-2">
                Core Capabilities:
              </span>
              {caseStudy.snapshot.coreCapabilities.map((cap, idx) => (
                <span
                  key={idx}
                  className="text-xs font-mono text-stodio-white bg-stodio-surface px-3 py-1 rounded-full border border-stodio-border"
                >
                  {cap}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3, 4, 5: THE SITUATION, THE REAL CHALLENGE & THE THINKING */}
      <section className="py-24 md:py-36 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-4xl mx-auto px-6 md:px-12 space-y-20 md:space-y-28">
          {/* The Situation */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-stodio-red font-semibold">[ 01 ]</span>
              <TagPill>The Situation</TagPill>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-stodio-white">
              What the business was dealing with.
            </h2>
            <div className="space-y-4 text-base sm:text-lg text-stodio-muted font-normal leading-relaxed">
              {caseStudy.situation.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>

          {/* The Real Challenge */}
          <div className="p-8 md:p-12 rounded-3xl bg-stodio-card border border-stodio-red/50 shadow-glow space-y-6">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-stodio-red font-semibold">[ 02 ]</span>
              <TagPill variant="red">The Real Challenge</TagPill>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-stodio-white">
              What actually needed to change and why.
            </h2>
            <div className="space-y-4 text-base text-stodio-muted font-normal leading-relaxed">
              {caseStudy.realChallenge.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>

          {/* The Thinking */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-stodio-red font-semibold">[ 03 ]</span>
              <TagPill>The Thinking</TagPill>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-stodio-white">
              Key strategic decisions & intellectual value.
            </h2>
            <div className="space-y-4 text-base sm:text-lg text-stodio-muted font-normal leading-relaxed">
              {caseStudy.thinking.map((para, idx) => (
                <p key={idx}>{para}</p>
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {caseStudy.work.map((stream, idx) => (
              <div
                key={idx}
                className="p-8 rounded-3xl bg-stodio-card border border-stodio-border hover:border-stodio-red/50 hover:bg-stodio-cardHover transition-all duration-300 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <span className="text-xs font-mono text-stodio-red font-semibold">
                    0{idx + 1}
                  </span>
                  <h3 className="text-xl font-medium text-stodio-white tracking-tight">
                    {stream.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-stodio-muted font-normal leading-relaxed">
                    {stream.description}
                  </p>
                </div>

                {stream.bullets && (
                  <ul className="space-y-2 pt-4 border-t border-stodio-border">
                    {stream.bullets.map((b, bIdx) => (
                      <li key={bIdx} className="text-xs text-stodio-muted flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-stodio-red mt-1.5 flex-shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. PROOF (VERIFIED RESULTS) */}
      <section className="py-24 md:py-36 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <div className="p-8 md:p-12 rounded-3xl bg-stodio-card border border-stodio-border shadow-2xl space-y-6">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-stodio-red font-semibold">[ 05 ]</span>
              <TagPill variant="red">The Proof</TagPill>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-stodio-white">
              Verified results and commercial changes.
            </h2>
            <p className="text-base sm:text-lg text-stodio-white leading-relaxed font-normal">
              {caseStudy.proof.verifiedText}
            </p>
            {caseStudy.proof.metricsNote && (
              <p className="text-xs font-mono text-stodio-subtle uppercase pt-4 border-t border-stodio-border">
                {caseStudy.proof.metricsNote}
              </p>
            )}
          </div>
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {caseStudy.gallery.map((item, idx) => (
              <div
                key={idx}
                className="group rounded-3xl bg-stodio-card border border-stodio-border overflow-hidden hover:border-stodio-red/50 transition-all duration-300"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-stodio-surface">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs text-stodio-muted leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CLOSING & NEXT CASE STUDY */}
      <section className="py-24 md:py-36 bg-stodio-bg">
        <div className="max-w-4xl mx-auto px-6 md:px-12 text-center space-y-12">
          <div className="space-y-6">
            <TagPill variant="red">What This Demonstrates</TagPill>
            <blockquote className="text-2xl sm:text-3xl font-normal tracking-tight text-stodio-white leading-snug">
              “{caseStudy.closingQuote}”
            </blockquote>
            <p className="text-sm sm:text-base text-stodio-muted leading-relaxed">
              {caseStudy.closingText}
            </p>
          </div>

          <div className="p-8 md:p-12 rounded-3xl bg-stodio-card border border-stodio-border space-y-6">
            <h3 className="text-xl sm:text-2xl font-bold text-stodio-white">
              Have a similar business challenge?
            </h3>
            <p className="text-sm text-stodio-muted">
              Let’s start with the context, not a template.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Button href="/contact" variant="red" size="lg" icon="arrow">
                Start a Conversation
              </Button>
              <Button href={`/work/${nextCaseStudy.slug}`} variant="dark" size="lg" icon="upRight">
                Next: {nextCaseStudy.title}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
