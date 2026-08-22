import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, ShieldCheck, MapPin, Calendar, Layers, Tag } from 'lucide-react';
import { CASE_STUDIES, getCaseStudyBySlug } from '@/data/case-studies';
import { Button } from '@/components/ui/Button';
import { PullQuote } from '@/components/ui/PullQuote';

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
    <article className="pb-28 bg-cream">
      {/* 1. HERO BLOCK */}
      <section className="pt-8 md:pt-16 pb-16 md:pb-24 border-b border-borderWarm bg-cream">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* Back Navigation */}
          <div className="mb-8">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-neutralGrey hover:text-terracotta transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-terracotta" />
              <span>Back to all work</span>
            </Link>
          </div>

          <div className="max-w-4xl space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-mono px-3 py-1 bg-white border border-terracotta/40 text-terracotta uppercase tracking-widest font-semibold">
                {caseStudy.title}
              </span>
              <span className="text-xs text-neutralGrey font-mono uppercase">
                {caseStudy.sector}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-normal text-charcoal leading-[1.15] editorial-serif">
              {caseStudy.subtitle}
            </h1>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 pt-2">
              {caseStudy.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] font-medium tracking-wider uppercase px-3 py-1 bg-white text-neutralGrey border border-borderWarm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Hero Visual */}
          <div className="mt-12 md:mt-16 relative aspect-[16/9] md:aspect-[21/9] w-full rounded-sm border border-borderWarm overflow-hidden bg-charcoal shadow-2xl">
            <Image
              src={caseStudy.heroImage}
              alt={caseStudy.title}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 1200px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <p className="text-xs sm:text-sm text-white italic font-light max-w-xl">
                {caseStudy.heroImageCaption}
              </p>
              <span className="text-[10px] font-mono text-terracotta uppercase tracking-wider bg-charcoal/90 px-3 py-1 border border-charcoal-muted">
                Approved Project Archive
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SNAPSHOT METADATA BAR */}
      <section className="py-8 border-b border-borderWarm bg-cream-alt/50">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-xs">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-neutralGrey block mb-1 font-semibold">
                Sector
              </span>
              <p className="text-charcoal font-medium">{caseStudy.snapshot.sector}</p>
            </div>

            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-neutralGrey block mb-1 font-semibold">
                Location
              </span>
              <p className="text-charcoal font-medium flex items-center gap-1.5">
                <MapPin className="w-3 h-3 text-terracotta flex-shrink-0" />
                <span>{caseStudy.snapshot.location}</span>
              </p>
            </div>

            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-neutralGrey block mb-1 font-semibold">
                Engagement Model
              </span>
              <p className="text-charcoal font-medium">{caseStudy.snapshot.engagementType}</p>
            </div>

            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-neutralGrey block mb-1 font-semibold">
                Duration & Scope
              </span>
              <p className="text-charcoal font-medium flex items-center gap-1.5">
                <Calendar className="w-3 h-3 text-terracotta flex-shrink-0" />
                <span>{caseStudy.snapshot.duration}</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MAIN EDITORIAL NARRATIVE */}
      <div className="max-w-4xl mx-auto px-6 md:px-12 pt-20 md:pt-28 space-y-20 text-charcoal">
        {/* Block: The Situation */}
        <section className="space-y-6">
          <div className="border-b border-borderWarm pb-3 flex items-center justify-between">
            <span className="text-xs font-mono text-terracotta uppercase tracking-widest font-semibold">
              01 / The Context
            </span>
            <span className="text-xs text-neutralGrey uppercase font-mono">Initial State</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-normal text-charcoal leading-snug editorial-serif">
            The Situation
          </h2>

          <div className="space-y-4 text-base sm:text-lg text-neutralGrey font-light leading-relaxed">
            {caseStudy.situation.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </section>

        {/* Block: The Real Challenge */}
        <section className="space-y-6">
          <div className="border-b border-borderWarm pb-3 flex items-center justify-between">
            <span className="text-xs font-mono text-terracotta uppercase tracking-widest font-semibold">
              02 / The Bottleneck
            </span>
            <span className="text-xs text-neutralGrey uppercase font-mono">What Had To Change</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-normal text-charcoal leading-snug editorial-serif">
            The Real Challenge
          </h2>

          <div className="space-y-4 text-base sm:text-lg text-neutralGrey font-light leading-relaxed">
            {caseStudy.realChallenge.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </section>

        {/* Block: The Thinking (Intellectual Value) */}
        <section className="p-8 sm:p-10 bg-peach/70 border border-terracotta/30 rounded-sm space-y-6 shadow-subtle">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-terracotta uppercase tracking-widest font-semibold">
              03 / Strategic Rationale
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-normal text-charcoal leading-snug editorial-serif">
            The Thinking
          </h2>

          <div className="space-y-4 text-base sm:text-lg text-charcoal font-light leading-relaxed">
            {caseStudy.thinking.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </section>

        {/* Block: The Work (Grouped Workstreams) */}
        <section className="space-y-8">
          <div className="border-b border-borderWarm pb-3 flex items-center justify-between">
            <span className="text-xs font-mono text-terracotta uppercase tracking-widest font-semibold">
              04 / Execution
            </span>
            <span className="text-xs text-neutralGrey uppercase font-mono">Workstreams</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-normal text-charcoal leading-snug editorial-serif">
            The Work
          </h2>

          <div className="space-y-6">
            {caseStudy.work.map((ws, idx) => (
              <div
                key={ws.title}
                className="p-6 sm:p-8 bg-white hover:bg-peach border border-borderWarm hover:border-terracotta/40 transition-colors shadow-subtle"
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h3 className="text-lg sm:text-xl font-normal text-charcoal editorial-serif">
                    {ws.title}
                  </h3>
                  <span className="text-xs font-mono text-terracotta font-semibold">
                    {(idx + 1).toString().padStart(2, '0')}
                  </span>
                </div>

                <p className="text-sm text-neutralGrey font-light leading-relaxed mb-4">
                  {ws.description}
                </p>

                {ws.bullets && (
                  <ul className="space-y-1.5 text-xs text-charcoal pt-3 border-t border-borderWarm">
                    {ws.bullets.map((b, bIdx) => (
                      <li key={bIdx} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-terracotta flex-shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Block: Proof (Verified Outcomes Only) */}
        <section className="p-8 sm:p-10 bg-cream-alt border border-borderWarm rounded-sm space-y-4 shadow-subtle">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-terracotta" />
            <span className="text-xs font-mono text-terracotta uppercase tracking-widest font-semibold">
              Verified Project Outcomes
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-normal text-charcoal editorial-serif">
            Proof & Business Impact
          </h3>

          <p className="text-base text-neutralGrey font-light leading-relaxed">
            {caseStudy.proof.verifiedText}
          </p>

          {caseStudy.proof.metricsNote && (
            <p className="text-[11px] text-neutralGrey font-mono uppercase tracking-wider pt-2 border-t border-borderWarm">
              {caseStudy.proof.metricsNote}
            </p>
          )}
        </section>

        {/* Block: Gallery in Context */}
        <section className="space-y-8">
          <div className="border-b border-borderWarm pb-3 flex items-center justify-between">
            <span className="text-xs font-mono text-terracotta uppercase tracking-widest font-semibold">
              05 / Visual Proof
            </span>
            <span className="text-xs text-neutralGrey uppercase font-mono">Work In Context</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-normal text-charcoal leading-snug editorial-serif">
            Project Visual Archive
          </h2>

          <div className="space-y-8">
            {caseStudy.gallery.map((item, idx) => (
              <div key={idx} className="space-y-3">
                <div className="relative aspect-[16/10] w-full rounded-sm border border-borderWarm overflow-hidden bg-white shadow-subtle">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 800px"
                  />
                </div>
                <p className="text-xs text-neutralGrey italic leading-relaxed">
                  {item.caption}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Pull Quote */}
        <PullQuote quote={caseStudy.closingQuote} />

        {/* Closing Narrative & CTA */}
        <section className="p-8 sm:p-12 bg-white border border-borderWarm rounded-sm text-center space-y-6 shadow-subtle">
          <span className="text-xs font-mono text-terracotta uppercase tracking-widest block font-semibold">
            What This Project Demonstrates
          </span>

          <p className="text-base sm:text-lg text-charcoal font-light max-w-2xl mx-auto leading-relaxed">
            {caseStudy.closingText}
          </p>

          <div className="pt-4 space-y-4">
            <h3 className="text-xl sm:text-2xl font-normal text-charcoal editorial-serif">
              “Have a similar business challenge? Let’s start with the context, not a template.”
            </h3>
            <div>
              <Button href="/contact" size="md">
                <span>Start a conversation</span>
              </Button>
            </div>
          </div>
        </section>

        {/* Next / Previous Case Study Navigation */}
        <div className="pt-12 border-t border-borderWarm grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Link
            href={`/work/${prevCaseStudy.slug}`}
            className="group p-6 bg-white hover:bg-peach border border-borderWarm hover:border-terracotta/40 transition-all flex flex-col justify-between shadow-subtle"
          >
            <div>
              <span className="text-[10px] font-mono text-neutralGrey uppercase tracking-wider block mb-1">
                Previous Case Study
              </span>
              <h4 className="text-base font-normal text-charcoal group-hover:text-terracotta transition-colors editorial-serif">
                {prevCaseStudy.title}
              </h4>
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs text-neutralGrey mt-4">
              <ArrowLeft className="w-3.5 h-3.5 text-terracotta group-hover:-translate-x-1 transition-transform" />
              <span>{prevCaseStudy.subtitle}</span>
            </div>
          </Link>

          <Link
            href={`/work/${nextCaseStudy.slug}`}
            className="group p-6 bg-white hover:bg-peach border border-borderWarm hover:border-terracotta/40 transition-all flex flex-col justify-between text-right sm:text-left shadow-subtle"
          >
            <div>
              <span className="text-[10px] font-mono text-neutralGrey uppercase tracking-wider block mb-1">
                Next Case Study
              </span>
              <h4 className="text-base font-normal text-charcoal group-hover:text-terracotta transition-colors editorial-serif">
                {nextCaseStudy.title}
              </h4>
            </div>
            <div className="inline-flex items-center justify-end sm:justify-start gap-1.5 text-xs text-neutralGrey mt-4">
              <span>{nextCaseStudy.subtitle}</span>
              <ArrowRight className="w-3.5 h-3.5 text-terracotta group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>
      </div>
    </article>
  );
}
