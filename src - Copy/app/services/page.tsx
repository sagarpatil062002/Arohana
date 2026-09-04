'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, ChevronDown, Compass, Users2, Target, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { TagPill } from '@/components/ui/TagPill';
import { EditorialSelector, EditorialAccordion } from '@/components/ui/EditorialSelector';
import { SERVICE_PILLARS, ENGAGEMENT_MODELS, TEAM_STRUCTURE_NOTE } from '@/data/services';
import { ScrollDrift } from '@/components/motion/ScrollDrift';
import { ParallaxLayer } from '@/components/motion/ParallaxLayer';
import { ZeroGHoverCard } from '@/components/motion/ZeroGHoverCard';
import { AntigravityFloat } from '@/components/motion/AntigravityFloat';

// Type definitions matching data/services
interface CapabilityCategory {
  title: string;
  items: string[];
}

export default function ServicesPage() {
  const [activePillarIdx, setActivePillarIdx] = useState(0);
  const activePillar = SERVICE_PILLARS[activePillarIdx >= 0 ? activePillarIdx : 0];

  const [activeModelIdx, setActiveModelIdx] = useState(0);
  const activeModel = ENGAGEMENT_MODELS[activeModelIdx >= 0 ? activeModelIdx : 0];

  // Helper to categorize capabilities into compact grids for premium presentation
  const getPillarCategories = (pillarNum: string): CapabilityCategory[] => {
    if (pillarNum === '01') {
      return [
        {
          title: 'Brand Strategy',
          items: ['Brand strategy and positioning', 'Strategic communication'],
        },
        {
          title: 'Content & Copy',
          items: ['Content strategy and monthly calendars', 'Copywriting and scripting'],
        },
        {
          title: 'Creative Direction',
          items: ['Creative direction', 'Graphic design', 'Photography and videography', 'Video production and editing', 'Campaign development'],
        },
        {
          title: 'Digital Systems',
          items: ['Meta advertising', 'Google advertising', 'SEO', 'Website strategy/design', 'Lead generation', 'Social media management'],
        },
      ];
    } else if (pillarNum === '02') {
      return [
        {
          title: 'Menu & Food Costing',
          items: ['Menu creation and menu engineering', 'Recipe and product development', 'Pricing and food-cost control'],
        },
        {
          title: 'Kitchen & Operations',
          items: ['Restaurant / café concept development', 'Kitchen and operational systems', 'SOPs', 'Staff training', 'Service systems'],
        },
        {
          title: 'Distribution & Revenue',
          items: ['Revenue optimisation', 'OTA consulting and digital distribution', 'Operational setup and handover', 'Social-media and digital marketing', 'Zomato / Swiggy management where required'],
        },
      ];
    } else {
      return [
        {
          title: 'Film Formats',
          items: ['Corporate films', 'Brand films', 'Documentaries', 'Institutional films', 'Campaign films', 'Promotional films and reels'],
        },
        {
          title: 'Narrative & Script',
          items: ['Scripting', 'Voice-over'],
        },
        {
          title: 'Production & Edit',
          items: ['Shoot direction', 'Editing', 'Sound and post-production'],
        },
      ];
    }
  };

  return (
    <div className="space-y-0 text-stodio-white text-left bg-stodio-bg">
      {/* 1. HERO SECTION */}
      <section className="py-12 sm:py-16 md:py-24 border-b border-stodio-dashed border-stodio-border relative overflow-hidden text-left">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-left">
          {/* Left Column */}
          <div className="space-y-6 text-left">
            <ScrollDrift direction="up" distance={20} duration={0.8} delay={0.05}>
              <div className="flex flex-wrap items-center justify-start gap-2">
                <span className="text-xs font-mono text-stodio-red font-semibold whitespace-nowrap shrink-0">[ 01 ]</span>
                <TagPill variant="red">Capabilities & How We Work</TagPill>
              </div>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={30} duration={1} delay={0.15}>
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-stodio-white leading-[1.12] text-left w-full break-words">
                What we do depends on what the business actually needs.
              </h1>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={25} duration={1} delay={0.25}>
              <p className="text-sm sm:text-base md:text-lg text-stodio-muted font-normal leading-relaxed w-full text-left break-words">
                Ārohana can come in as an ongoing digital partner, a hospitality consultant, a content/production partner or a combination of these.
              </p>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={20} duration={1} delay={0.35}>
              <div className="flex flex-wrap items-center justify-start gap-3 sm:gap-4">
                <Button href="/contact" variant="red" size="md" icon="arrow">
                  Start A Conversation
                </Button>
                <Button href="/work" variant="dark" size="md" icon="upRight">
                  See Our Work
                </Button>
              </div>
            </ScrollDrift>
          </div>

          {/* Right Column: Statement-based visual note */}
          <div className="text-left space-y-4 lg:pl-8">
            <ScrollDrift direction="up" distance={25} duration={1.2} delay={0.2}>
              <div className="p-6 sm:p-8 rounded-2xl bg-stodio-surface border border-stodio-border space-y-3">
                <span className="text-[10px] font-mono text-stodio-red uppercase tracking-wider block font-semibold">
                  Practice Framework
                </span>
                <p className="text-base sm:text-lg text-stodio-white font-medium leading-relaxed">
                  We reject standardized template packages. Strategy is mapped directly from business metrics, menu analysis, production protocols, and on-ground deployment parameters.
                </p>
              </div>
            </ScrollDrift>
          </div>
        </div>
      </section>

      {/* 2. THE THREE MAIN CAPABILITY PILLARS (INTERACTIVE SELECTOR) */}
      <section className="py-14 sm:py-20 md:py-28 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left relative overflow-hidden">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-8 sm:space-y-12 text-left">
          {/* Header */}
          <ScrollDrift direction="up" distance={30} duration={1}>
            <div className="pb-6 border-b border-stodio-border">
              <span className="text-xs font-mono text-stodio-red font-semibold uppercase tracking-wider block mb-2">
                [ 02 / Core Pillars ]
              </span>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-stodio-white tracking-tight leading-tight">
                Our Three Core Practice Areas
              </h2>
            </div>
          </ScrollDrift>

          {/* DESKTOP INTERACTIVE SELECTOR (Hidden on small viewports) */}
          <EditorialSelector
            items={SERVICE_PILLARS.map((p) => ({ number: p.number, title: p.title }))}
            activeIndex={activePillarIdx}
            onSelect={setActivePillarIdx}
            layoutId="servicesActiveIndicator"
            footnoteLabel="Direct Capabilities Index"
            footnoteRange="01 — 03"
          >
            {/* Pillar Meta & Header */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start pb-6 border-b border-stodio-dashed border-stodio-border">
              <div className="md:col-span-8 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-stodio-red font-bold px-2.5 py-0.5 rounded-full bg-white border border-stodio-border">
                    {activePillar.number}
                  </span>
                  <span className="text-[10px] font-mono text-stodio-muted uppercase">Core Practice</span>
                </div>
                <h3 className="text-2xl font-bold tracking-tight text-stodio-white">
                  {activePillar.title}
                </h3>
                <p className="text-sm text-stodio-muted leading-relaxed">
                  {activePillar.description}
                </p>
              </div>

              {/* Visual frame */}
              <div className="md:col-span-4">
                <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-stodio-card border border-stodio-border group">
                  <Image
                    src={activePillar.image}
                    alt={activePillar.title}
                    fill
                    className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                    sizes="200px"
                  />
                </div>
              </div>
            </div>

            {/* Compact capabilities grid category view */}
            <div className="space-y-4">
              <span className="text-[10px] font-mono text-stodio-subtle uppercase tracking-wider block">
                Core Capabilities Grid
              </span>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-white border border-stodio-border p-5 rounded-2xl">
                {getPillarCategories(activePillar.number).map((cat, idx) => (
                  <div key={idx} className="space-y-2 border-r last:border-r-0 border-stodio-border/50 pr-2">
                    <span className="text-[10px] font-mono text-stodio-red font-bold uppercase tracking-wide block">
                      // {cat.title}
                    </span>
                    <ul className="space-y-1.5">
                      {cat.items.map((item, itemIdx) => (
                        <li key={itemIdx} className="flex items-start gap-1.5 text-xs text-stodio-muted leading-relaxed">
                          <CheckCircle2 className="w-3.5 h-3.5 text-stodio-red flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Relevant proof/experience footer area */}
            {activePillar.capabilityNotice && (
              <div className="p-4 rounded-2xl bg-white/70 border border-stodio-border space-y-1">
                <span className="text-[9px] font-mono text-stodio-subtle uppercase tracking-wider block font-semibold">
                  {activePillar.number === '01' ? 'Note on Retainer Scope' : activePillar.number === '02' ? 'Hospitality Proof' : 'Production Proof'}
                </span>
                <p className="text-xs text-stodio-muted leading-relaxed">
                  {activePillar.capabilityNotice}
                </p>
              </div>
            )}
          </EditorialSelector>

          {/* MOBILE ACCORDION (Screens < lg) */}
          <EditorialAccordion
            items={SERVICE_PILLARS.map((p) => ({ number: p.number, title: p.title }))}
            activeIndex={activePillarIdx}
            onSelect={setActivePillarIdx}
          >
            {SERVICE_PILLARS.map((pillar) => (
              <div key={pillar.number} className="space-y-4">
                <p className="text-xs sm:text-sm text-stodio-muted leading-relaxed">
                  {pillar.description}
                </p>

                <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-stodio-card border border-stodio-border">
                  <Image src={pillar.image} alt={pillar.title} fill className="object-cover" />
                </div>

                {/* Capabilities Category Grid for Mobile */}
                <div className="space-y-3 pt-2">
                  {getPillarCategories(pillar.number).map((cat, cIdx) => (
                    <div key={cIdx} className="space-y-1.5">
                      <span className="text-[10px] font-mono text-stodio-red uppercase font-semibold">
                        // {cat.title}
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {cat.items.map((item, itemIdx) => (
                          <div key={itemIdx} className="flex items-start gap-1.5 text-xs text-stodio-muted">
                            <CheckCircle2 className="w-3.5 h-3.5 text-stodio-red flex-shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {pillar.capabilityNotice && (
                  <div className="p-3 bg-white rounded-xl border border-stodio-border text-xs text-stodio-muted leading-relaxed">
                    {pillar.capabilityNotice}
                  </div>
                )}
              </div>
            ))}
          </EditorialAccordion>
        </div>
      </section>

      {/* 3. HOW ENGAGEMENTS CAN WORK (INTERACTIVE FRAMEWORK) */}
      <section className="py-14 sm:py-20 md:py-28 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left relative overflow-hidden">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-8 sm:space-y-12 text-left">
          {/* Header */}
          <ScrollDrift direction="up" distance={30} duration={1}>
            <div className="pb-6 border-b border-stodio-border">
              <span className="text-xs font-mono text-stodio-red font-semibold uppercase tracking-wider block mb-2">
                [ 03 / Framework ]
              </span>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-stodio-white tracking-tight leading-tight">
                How engagements can work.
              </h2>
              <p className="text-xs sm:text-sm text-stodio-muted font-normal mt-2 leading-relaxed max-w-2xl">
                Four clear commercial models designed to match the scale, pace and objectives of your business.
              </p>
            </div>
          </ScrollDrift>

          {/* DESKTOP SPLIT SELECTOR */}
          <EditorialSelector
            items={ENGAGEMENT_MODELS.map((m, idx) => ({ number: `0${idx + 1}`, title: m.model }))}
            activeIndex={activeModelIdx}
            onSelect={setActiveModelIdx}
            layoutId="frameworkActiveIndicator"
            footnoteLabel="Engagement Models Index"
            footnoteRange="01 — 04"
          >
            <div className="space-y-5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-stodio-red font-bold px-3 py-1 rounded-full bg-white border border-stodio-border inline-block shadow-sm">
                  MODEL 0{activeModelIdx + 1}
                </span>
                <span className="text-[10px] font-mono text-stodio-muted uppercase">Framework Structure</span>
              </div>

              <h3 className="text-2xl font-bold tracking-tight text-stodio-white">
                {activeModel.model}
              </h3>

              <div className="space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-stodio-red uppercase tracking-wider block font-semibold">
                    Best For:
                  </span>
                  <p className="text-sm sm:text-base text-stodio-white font-medium">
                    {activeModel.bestFor}
                  </p>
                </div>

                <div className="space-y-1 pt-3 border-t border-stodio-border/60">
                  <span className="text-[10px] font-mono text-stodio-subtle uppercase tracking-wider block">
                    How It Operates:
                  </span>
                  <p className="text-xs sm:text-sm text-stodio-muted leading-relaxed">
                    {activeModel.description}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-stodio-border flex items-center gap-2 text-xs font-mono text-stodio-subtle">
              <CheckCircle2 className="w-4 h-4 text-stodio-red flex-shrink-0" />
              <span className="uppercase font-semibold text-stodio-white">Commercial Alignment Model</span>
            </div>
          </EditorialSelector>

          {/* MOBILE FRAMEWORK SELECTOR (Screens < lg) */}
          <EditorialAccordion
            items={ENGAGEMENT_MODELS.map((m, idx) => ({ number: `0${idx + 1}`, title: m.model }))}
            activeIndex={activeModelIdx}
            onSelect={setActiveModelIdx}
          >
            {ENGAGEMENT_MODELS.map((item) => (
              <div key={item.model} className="space-y-4">
                <div className="space-y-1">
                  <span className="text-[9px] font-mono text-stodio-red uppercase font-semibold block">Best For:</span>
                  <p className="text-xs sm:text-sm text-stodio-white font-medium">{item.bestFor}</p>
                </div>

                <div className="space-y-1 pt-2.5 border-t border-stodio-border/60">
                  <span className="text-[9px] font-mono text-stodio-subtle uppercase block">How It Operates:</span>
                  <p className="text-xs text-stodio-muted leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </EditorialAccordion>
        </div>
      </section>

      {/* 5. SERVICES — FINAL CTA */}
      <section className="py-14 sm:py-20 md:py-28 bg-stodio-bg relative overflow-hidden text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-left">
          <div className="rounded-2xl sm:rounded-3xl bg-stodio-surface border border-stodio-border p-6 sm:p-10 md:p-14 lg:p-16 space-y-6 sm:space-y-8 relative overflow-hidden shadow-card text-left">
            <ScrollDrift direction="up" distance={25} duration={1} delay={0.05}>
              <div className="flex flex-wrap items-center justify-start gap-2 sm:gap-3">
                <AntigravityFloat amplitude={4} duration={6}>
                  <TagPill variant="red">Next Step</TagPill>
                </AntigravityFloat>
              </div>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={45} duration={1.2} delay={0.15}>
              <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-7xl font-bold tracking-tighter text-stodio-white leading-[1.12] text-left w-full break-words">
                Don’t start with a service. Start with the problem.
              </h2>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={35} duration={1.2} delay={0.25}>
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-stodio-muted font-normal w-full leading-relaxed text-left break-words">
                Tell us what you are trying to build, fix or change.
              </p>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={25} duration={1.2} delay={0.35}>
              <div className="pt-2 sm:pt-4 flex flex-wrap items-center justify-start gap-3 sm:gap-4">
                <Button href="/contact" variant="red" size="lg" icon="arrow">
                  Start A Conversation
                </Button>
                <Button href="/work" variant="dark" size="lg" icon="upRight">
                  See Our Work
                </Button>
              </div>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={20} duration={1.2} delay={0.45}>
              <div className="pt-4 sm:pt-6 border-t border-stodio-border flex flex-wrap items-center justify-start gap-3 sm:gap-6 text-[10px] sm:text-xs font-mono text-stodio-subtle uppercase text-left">
                <span>Direct Founder Access</span>
                <span>·</span>
                <span>Tailored Scope</span>
                <span>·</span>
                <span>Commercial Clarity</span>
              </div>
            </ScrollDrift>
          </div>
        </div>
      </section>
    </div>
  );
}
