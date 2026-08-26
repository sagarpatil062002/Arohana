'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, CheckCircle2, ChevronRight, Layers, Users2, ShieldCheck, Sparkles, Clock, Target, Rocket } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { TagPill } from '@/components/ui/TagPill';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SERVICE_PILLARS, ENGAGEMENT_MODELS, TEAM_STRUCTURE_NOTE } from '@/data/services';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { StaggerContainer, StaggerItem } from '@/components/motion/StaggerContainer';
import { ParallaxImage } from '@/components/motion/ParallaxImage';

export default function ServicesPage() {
  return (
    <div className="space-y-0 text-stodio-white">
      {/* 1. HERO SECTION */}
      <section className="pt-10 pb-20 md:pb-28 border-b border-stodio-dashed border-stodio-border">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-4xl space-y-6">
            <ScrollReveal variant="slide-up" duration={700} className="flex items-center gap-3">
              <span className="text-xs font-mono text-stodio-red font-semibold">[ 01 ]</span>
              <TagPill variant="red">Capabilities & How We Work</TagPill>
              <span className="text-xs font-mono text-stodio-muted uppercase hidden sm:inline">
                03 Core Pillars
              </span>
            </ScrollReveal>

            <ScrollReveal variant="slide-up" delay={50} duration={750}>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.75rem] font-bold tracking-tighter text-stodio-white leading-[1.06] text-balance">
                What we do depends on what the business actually needs.
              </h1>
            </ScrollReveal>

            <ScrollReveal variant="slide-up" delay={100} duration={700}>
              <p className="text-lg sm:text-xl md:text-2xl text-stodio-muted font-normal leading-relaxed max-w-3xl">
                Ārohana can come in as an ongoing digital partner, a hospitality consultant, a content/production partner or a combination of these.
              </p>
            </ScrollReveal>

            <ScrollReveal variant="slide-up" delay={150} duration={700} className="flex flex-wrap items-center gap-4 pt-4">
              <Button href="/contact" variant="red" size="lg" icon="arrow">
                Start a conversation
              </Button>
              <Button href="/work" variant="dark" size="lg" icon="upRight">
                See our work
              </Button>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 2. THE THREE MAIN CAPABILITY PILLARS */}
      <section className="py-20 md:py-32 border-b border-stodio-dashed border-stodio-border">
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16">
          <SectionHeading
            number="02"
            tag="Three Ways We Work"
            title="Our Three Core Practice Areas"
            subtitle="Every engagement is structured around business diagnosis and clear commercial deliverables."
          />

          <div className="space-y-16">
            {SERVICE_PILLARS.map((pillar, pIdx) => (
              <ScrollReveal
                key={pillar.number}
                variant="slide-up"
                duration={750}
                delay={pIdx * 60}
                className="rounded-3xl md:rounded-[2.5rem] bg-stodio-surface border border-stodio-border p-8 md:p-12 lg:p-14 space-y-10 shadow-sm"
              >
                {/* Pillar Header */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pb-8 border-b border-stodio-dashed border-stodio-border">
                  <div className="lg:col-span-8 space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-full bg-stodio-red/10 border border-stodio-red/30 text-xs font-mono text-stodio-red flex items-center justify-center font-bold">
                        {pillar.number}
                      </span>
                      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-stodio-white">
                        {pillar.title}
                      </h2>
                    </div>

                    <ScrollReveal variant="slide-up" duration={650}>
                      <p className="text-base sm:text-lg md:text-xl text-stodio-muted font-normal leading-relaxed">
                        {pillar.description}
                      </p>
                    </ScrollReveal>
                  </div>

                  <div className="lg:col-span-4">
                    <ParallaxImage speed={0.05} maxOffset={15} className="rounded-2xl">
                      <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-stodio-border bg-stodio-card group shadow-md">
                        <Image
                          src={pillar.image}
                          alt={pillar.title}
                          fill
                          className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                          sizes="(max-width: 1024px) 100vw, 400px"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                        <span className="absolute bottom-3 left-3 text-[10px] font-mono text-white uppercase bg-black/60 px-2.5 py-1 rounded-full backdrop-blur-md border border-white/10">
                          {pillar.title}
                        </span>
                      </div>
                    </ParallaxImage>
                  </div>
                </div>

                {/* Capabilities Grid with Stagger Animation */}
                <div className="space-y-4">
                  <span className="text-xs font-mono uppercase tracking-widest text-stodio-muted block">
                    Core Capabilities & Scope
                  </span>

                  <StaggerContainer staggerDelay={50} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    {pillar.capabilities.map((cap, cIdx) => (
                      <StaggerItem key={cIdx} index={cIdx}>
                        <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-stodio-border hover:border-stodio-red/40 hover:-translate-y-0.5 transition-all duration-300 shadow-sm h-full">
                          <CheckCircle2 className="w-4 h-4 text-stodio-red flex-shrink-0 mt-0.5" />
                          <span className="text-xs sm:text-sm font-medium text-stodio-white leading-snug">
                            {cap}
                          </span>
                        </div>
                      </StaggerItem>
                    ))}
                  </StaggerContainer>
                </div>

                {/* Important Notice or Experience Footer */}
                {pillar.capabilityNotice && (
                  <div className="p-4 sm:p-5 rounded-2xl bg-white border border-stodio-border text-xs sm:text-sm text-stodio-muted leading-relaxed font-mono">
                    <strong className="text-stodio-red font-semibold font-sans mr-2">
                      {pillar.number === '01' ? 'Note on Scope:' : pillar.number === '02' ? 'Relevant Experience:' : 'Verified Proof:'}
                    </strong>
                    {pillar.capabilityNotice}
                  </div>
                )}
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. HOW ENGAGEMENTS CAN WORK */}
      <section className="py-20 md:py-32 border-b border-stodio-dashed border-stodio-border">
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-12">
          <SectionHeading
            number="03"
            tag="Engagement Framework"
            title="How engagements can work."
            subtitle="Four clear commercial models designed to match the scale, pace, and objectives of your business."
          />

          {/* Desktop Table View */}
          <ScrollReveal variant="slide-up" duration={750} className="hidden md:block overflow-hidden rounded-3xl border border-stodio-border bg-stodio-surface shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[650px]">
                <thead>
                  <tr className="border-b border-stodio-border bg-white text-stodio-muted text-xs font-mono uppercase tracking-wider">
                    <th className="p-5 sm:p-6 font-semibold w-1/3">Engagement Model</th>
                    <th className="p-5 sm:p-6 font-semibold w-1/3">Best for</th>
                    <th className="p-5 sm:p-6 font-semibold w-1/3">How It Operates</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stodio-border text-xs sm:text-sm">
                  {ENGAGEMENT_MODELS.map((item, idx) => (
                    <tr key={idx} className="hover:bg-white/70 transition-colors">
                      <td className="p-5 sm:p-6 font-semibold text-stodio-white">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono text-stodio-red font-bold">
                            0{idx + 1}
                          </span>
                          <span>{item.model}</span>
                        </div>
                      </td>
                      <td className="p-5 sm:p-6 text-stodio-white font-medium">
                        {item.bestFor}
                      </td>
                      <td className="p-5 sm:p-6 text-stodio-muted leading-relaxed">
                        {item.description}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ScrollReveal>

          {/* Mobile Card View */}
          <div className="md:hidden space-y-4">
            <StaggerContainer staggerDelay={80} className="space-y-4">
              {ENGAGEMENT_MODELS.map((item, idx) => (
                <StaggerItem key={idx} index={idx}>
                  <div className="p-6 rounded-2xl bg-stodio-card border border-stodio-border space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-stodio-red font-bold">0{idx + 1}</span>
                      <TagPill variant="red">Model</TagPill>
                    </div>
                    <h3 className="text-lg font-bold text-stodio-white">{item.model}</h3>
                    <div className="space-y-1 text-xs">
                      <span className="font-mono text-stodio-subtle uppercase block">Best For:</span>
                      <p className="text-stodio-white font-medium">{item.bestFor}</p>
                    </div>
                    <div className="space-y-1 text-xs pt-2 border-t border-stodio-border">
                      <span className="font-mono text-stodio-subtle uppercase block">Operation:</span>
                      <p className="text-stodio-muted leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* 4. A NOTE ON TEAM STRUCTURE */}
      <section className="py-16 md:py-24 border-b border-stodio-dashed border-stodio-border">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <ScrollReveal variant="slide-up" duration={750} className="p-8 sm:p-12 rounded-3xl bg-stodio-surface border border-stodio-border space-y-4 shadow-card">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-stodio-red font-semibold">
              <Users2 className="w-4 h-4" />
              <span>{TEAM_STRUCTURE_NOTE.title}</span>
            </div>
            <ScrollReveal variant="slide-up" delay={50} duration={650}>
              <p className="text-base sm:text-lg md:text-xl text-stodio-white font-normal leading-relaxed">
                {TEAM_STRUCTURE_NOTE.content}
              </p>
            </ScrollReveal>
          </ScrollReveal>
        </div>
      </section>

      {/* 5. FINAL CTA */}
      <section className="py-24 md:py-36 bg-stodio-bg text-center relative overflow-hidden">
        <ScrollReveal variant="slide-up" duration={800} className="max-w-4xl mx-auto px-6 md:px-12 space-y-8 relative z-10">
          <TagPill variant="red">Next Step</TagPill>

          <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-stodio-white leading-[1.08]">
            Don’t start with a service. Start with the problem.
          </h2>

          <ScrollReveal variant="slide-up" duration={650}>
            <p className="text-base sm:text-xl text-stodio-muted font-normal max-w-2xl mx-auto leading-relaxed">
              Tell us what you are trying to build, fix or change.
            </p>
          </ScrollReveal>

          <div className="pt-6 flex flex-wrap items-center justify-center gap-4">
            <Button href="/contact" variant="red" size="lg" icon="arrow">
              Start a conversation
            </Button>
            <Button href="/work" variant="dark" size="lg" icon="upRight">
              See our work
            </Button>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
