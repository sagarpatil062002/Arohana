import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Shield, Lock, ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ArmyProjectBlock } from '@/components/army/ArmyProjectBlock';
import { ARMY_PROJECTS_INTRO, ARMY_PROJECTS } from '@/data/army-projects';
import { SITE_METADATA } from '@/data/navigation';

export const metadata = {
  title: SITE_METADATA.seo.army.title,
  description: SITE_METADATA.seo.army.description,
};

export default function IndianArmyProjectsPage() {
  return (
    <div className="pb-28 bg-cream">
      {/* 1. HERO SECTION */}
      <section className="pt-8 md:pt-16 pb-20 md:pb-28 border-b border-borderWarm bg-cream relative">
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

          <div className="max-w-4xl mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white border border-terracotta/40 text-[11px] font-mono text-terracotta uppercase tracking-widest mb-6 font-semibold shadow-subtle">
              <Shield className="w-3.5 h-3.5" />
              <span>Specialised Frontier & Institutional Portfolio</span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-normal text-charcoal leading-[1.1] mb-6 editorial-serif text-balance">
              {ARMY_PROJECTS_INTRO.headline}
            </h1>

            <p className="text-xl sm:text-2xl text-neutralGrey font-light leading-relaxed mb-8 editorial-serif">
              {ARMY_PROJECTS_INTRO.subheadline}
            </p>

            <p className="text-base sm:text-lg text-neutralGrey font-light max-w-3xl leading-relaxed">
              {ARMY_PROJECTS_INTRO.editorialLead}
            </p>
          </div>

          {/* Hero Visual */}
          <div className="relative aspect-[16/9] md:aspect-[21/9] w-full rounded-sm border border-borderWarm overflow-hidden bg-charcoal shadow-2xl">
            <Image
              src="/images/army/army-hero.jpg"
              alt="Selected Indian Army Projects: High-altitude communication and production"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 1200px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <p className="text-xs sm:text-sm text-white italic font-light max-w-lg">
                High-altitude filming, publication design, and ceremonial video production.
              </p>
              <span className="text-[10px] font-mono text-terracotta uppercase tracking-wider bg-charcoal/90 px-3 py-1 border border-charcoal-muted">
                Approved Portfolio Documentation
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CONSOLIDATED CAPABILITY STATEMENT */}
      <section className="py-12 border-b border-borderWarm bg-cream-alt/40">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="p-6 sm:p-8 bg-white border border-borderWarm rounded-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-subtle">
            <div className="space-y-2 max-w-4xl">
              <span className="text-[10px] font-mono text-terracotta uppercase tracking-widest block font-semibold">
                Consolidated Capability Overview
              </span>
              <p className="text-sm text-neutralGrey font-light leading-relaxed">
                {ARMY_PROJECTS_INTRO.consolidatedCapability}
              </p>
            </div>

            <Button href="/contact" variant="secondary" size="sm" className="whitespace-nowrap">
              <span>Start an inquiry</span>
            </Button>
          </div>
        </div>
      </section>

      {/* 3. THE 9 DETAILED PROJECT SECTIONS */}
      <section className="py-24 md:py-36 border-b border-borderWarm bg-cream">
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-12">
          {ARMY_PROJECTS.map((project, idx) => (
            <ArmyProjectBlock key={project.id} project={project} index={idx} />
          ))}
        </div>
      </section>

      {/* 4. CLOSING STATEMENT & CTA */}
      <section className="py-24 md:py-36 bg-peach/50 text-center">
        <div className="max-w-4xl mx-auto px-6 md:px-12 space-y-8">
          <div className="p-8 sm:p-12 bg-white border border-borderWarm rounded-sm space-y-6 shadow-subtle">
            <span className="text-xs font-mono text-terracotta uppercase tracking-widest block font-semibold">
              The Standard
            </span>

            <p className="text-2xl sm:text-4xl font-normal text-charcoal leading-snug editorial-serif">
              “{ARMY_PROJECTS_INTRO.closingQuote}”
            </p>

            <div className="pt-4">
              <Button href="/contact" size="lg">
                <span>Start a conversation</span>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
