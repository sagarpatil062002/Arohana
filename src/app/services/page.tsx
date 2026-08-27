'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, CheckCircle2, ChevronRight, Layers, Users2, ShieldCheck, Sparkles, Clock, Target, Rocket } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { TagPill } from '@/components/ui/TagPill';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SERVICE_PILLARS, ENGAGEMENT_MODELS, TEAM_STRUCTURE_NOTE } from '@/data/services';
import { ScrollDrift } from '@/components/motion/ScrollDrift';
import { StaggerDrift, StaggerDriftItem } from '@/components/motion/StaggerDrift';
import { ParallaxLayer } from '@/components/motion/ParallaxLayer';
import { ZeroGHoverCard } from '@/components/motion/ZeroGHoverCard';
import { AntigravityFloat } from '@/components/motion/AntigravityFloat';

export default function ServicesPage() {
  return (
    <div className="space-y-0 text-stodio-white text-left">
      {/* 1. HERO SECTION */}
      <section className="pt-8 sm:pt-10 pb-14 sm:pb-20 md:pb-28 border-b border-stodio-dashed border-stodio-border text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-left">
          <div className="w-full space-y-4 sm:space-y-6 text-left">
            <ScrollDrift direction="up" distance={25} duration={1} delay={0.05}>
              <div className="flex flex-wrap items-center justify-start gap-2 sm:gap-3">
                <span className="text-xs font-mono text-stodio-red font-semibold whitespace-nowrap shrink-0">[ 01 ]</span>
                <TagPill variant="red">Capabilities & How We Work</TagPill>
                <span className="text-xs font-mono text-stodio-muted uppercase hidden sm:inline whitespace-nowrap shrink-0">
                  03 Core Pillars
                </span>
              </div>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={45} duration={1.2} delay={0.15}>
              <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-[4.75rem] font-bold tracking-tighter text-stodio-white leading-[1.12] sm:leading-[1.06] text-balance text-left w-full break-words">
                What we do depends on what the business actually needs.
              </h1>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={35} duration={1.2} delay={0.25}>
              <p className="text-base sm:text-xl md:text-2xl text-stodio-muted font-normal leading-relaxed w-full text-left break-words">
                Ārohana can come in as an ongoing digital partner, a hospitality consultant, a content/production partner or a combination of these.
              </p>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={25} duration={1.2} delay={0.35}>
              <div className="flex flex-wrap items-center justify-start gap-3 sm:gap-4 pt-2 sm:pt-4">
                <Button href="/contact" variant="red" size="lg" icon="arrow">
                  Start a conversation
                </Button>
                <Button href="/work" variant="dark" size="lg" icon="upRight">
                  See our work
                </Button>
              </div>
            </ScrollDrift>
          </div>
        </div>
      </section>

      {/* 2. THE THREE MAIN CAPABILITY PILLARS */}
      <section className="py-14 sm:py-20 md:py-32 border-b border-stodio-dashed border-stodio-border text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-10 sm:space-y-16 text-left">
          <ScrollDrift direction="up" distance={50} duration={1.4}>
            <SectionHeading
              number="02"
              tag="Three Ways We Work"
              title="Our Three Core Practice Areas"
              subtitle="Every engagement is structured around business diagnosis and clear commercial deliverables."
            />
          </ScrollDrift>

          <div className="space-y-10 sm:space-y-16">
            {SERVICE_PILLARS.map((pillar, pIdx) => (
              <ScrollDrift
                key={pillar.number}
                direction="up"
                distance={60}
                duration={1.4}
                delay={pIdx * 0.1}
                className="rounded-2xl sm:rounded-3xl bg-stodio-surface border border-stodio-border p-6 sm:p-10 md:p-12 lg:p-14 space-y-6 sm:space-y-10 shadow-card hover:shadow-zero-g transition-shadow duration-500 text-left"
              >
                {/* Pillar Header */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start pb-6 sm:pb-8 border-b border-stodio-dashed border-stodio-border text-left">
                  <div className="lg:col-span-8 space-y-3 sm:space-y-4 text-left">
                    <div className="flex flex-wrap items-center justify-start gap-2 sm:gap-3">
                      <AntigravityFloat amplitude={3} duration={5.5}>
                        <span className="w-8 sm:w-9 h-8 sm:h-9 rounded-full bg-stodio-red/10 border border-stodio-red/30 text-xs font-mono text-stodio-red flex items-center justify-center font-bold whitespace-nowrap shrink-0">
                          {pillar.number}
                        </span>
                      </AntigravityFloat>
                      <h2 className="text-xl sm:text-3xl md:text-4xl font-bold tracking-tight text-stodio-white text-left break-words">
                        {pillar.title}
                      </h2>
                    </div>

                    <p className="text-sm sm:text-base md:text-xl text-stodio-muted font-normal leading-relaxed text-left w-full break-words">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="lg:col-span-4 w-full">
                    <ParallaxLayer speed={0.12}>
                      <ZeroGHoverCard hoverScale={1.03} hoverY={-8} idleFloat={true} idleAmplitude={4} idleDuration={6}>
                        <div className="relative aspect-[16/10] rounded-xl sm:rounded-2xl overflow-hidden border border-stodio-border bg-stodio-card group shadow-md">
                          <Image
                            src={pillar.image}
                            alt={pillar.title}
                            fill
                            className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                            sizes="(max-width: 1024px) 100vw, 400px"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                          <span className="absolute bottom-3 left-3 text-[10px] font-mono text-white uppercase bg-black/60 px-2.5 py-1 rounded-full backdrop-blur-md border border-white/10 whitespace-nowrap">
                            {pillar.title}
                          </span>
                        </div>
                      </ZeroGHoverCard>
                    </ParallaxLayer>
                  </div>
                </div>

                {/* Capabilities Grid with Stagger Animation */}
                <div className="space-y-4 text-left">
                  <span className="text-xs font-mono uppercase tracking-widest text-stodio-muted block text-left">
                    Core Capabilities & Scope
                  </span>

                  <StaggerDrift staggerInterval={0.07} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3.5 text-left">
                    {pillar.capabilities.map((cap, cIdx) => (
                      <StaggerDriftItem key={cIdx} index={cIdx} distance={30} duration={1.2}>
                        <ZeroGHoverCard hoverScale={1.02} hoverY={-3} enableMagneticTilt={false} className="h-full text-left">
                          <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-stodio-border hover:border-stodio-red/40 transition-colors duration-300 shadow-sm h-full text-left">
                            <CheckCircle2 className="w-4 h-4 text-stodio-red flex-shrink-0 mt-0.5" />
                            <span className="text-xs sm:text-sm font-medium text-stodio-white leading-snug text-left break-words">
                              {cap}
                            </span>
                          </div>
                        </ZeroGHoverCard>
                      </StaggerDriftItem>
                    ))}
                  </StaggerDrift>
                </div>

                {/* Important Notice or Experience Footer */}
                {pillar.capabilityNotice && (
                  <div className="p-4 sm:p-5 rounded-2xl bg-white border border-stodio-border text-xs sm:text-sm text-stodio-muted leading-relaxed font-mono text-left break-words">
                    <strong className="text-stodio-red font-semibold font-sans mr-2">
                      {pillar.number === '01' ? 'Note on Scope:' : pillar.number === '02' ? 'Relevant Experience:' : 'Verified Proof:'}
                    </strong>
                    {pillar.capabilityNotice}
                  </div>
                )}
              </ScrollDrift>
            ))}
          </div>
        </div>
      </section>

      {/* 3. HOW ENGAGEMENTS CAN WORK */}
      <section className="py-14 sm:py-20 md:py-32 border-b border-stodio-dashed border-stodio-border text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-8 sm:space-y-12 text-left">
          <ScrollDrift direction="up" distance={50} duration={1.4}>
            <SectionHeading
              number="03"
              tag="Engagement Framework"
              title="How engagements can work."
              subtitle="Four clear commercial models designed to match the scale, pace, and objectives of your business."
            />
          </ScrollDrift>

          {/* Desktop Table View */}
          <ScrollDrift direction="up" distance={50} duration={1.4} className="hidden md:block overflow-hidden rounded-3xl border border-stodio-border bg-stodio-surface shadow-sm text-left">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[650px]">
                <thead>
                  <tr className="border-b border-stodio-border bg-white text-stodio-muted text-xs font-mono uppercase tracking-wider">
                    <th className="p-5 sm:p-6 font-semibold w-1/3 text-left">Engagement Model</th>
                    <th className="p-5 sm:p-6 font-semibold w-1/3 text-left">Best for</th>
                    <th className="p-5 sm:p-6 font-semibold w-1/3 text-left">How It Operates</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stodio-border text-xs sm:text-sm text-left">
                  {ENGAGEMENT_MODELS.map((item, idx) => (
                    <tr key={idx} className="hover:bg-white/70 transition-colors">
                      <td className="p-5 sm:p-6 font-semibold text-stodio-white text-left">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono text-stodio-red font-bold">
                            0{idx + 1}
                          </span>
                          <span>{item.model}</span>
                        </div>
                      </td>
                      <td className="p-5 sm:p-6 text-stodio-white font-medium text-left">
                        {item.bestFor}
                      </td>
                      <td className="p-5 sm:p-6 text-stodio-muted leading-relaxed text-left">
                        {item.description}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ScrollDrift>

          {/* Mobile Card View */}
          <div className="md:hidden space-y-4 text-left">
            <StaggerDrift staggerInterval={0.1} className="space-y-4 text-left">
              {ENGAGEMENT_MODELS.map((item, idx) => (
                <StaggerDriftItem key={idx} index={idx} distance={40} duration={1.2}>
                  <ZeroGHoverCard hoverScale={1.02} hoverY={-4} className="p-5 rounded-2xl bg-stodio-card border border-stodio-border space-y-3 text-left">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-stodio-red font-bold">0{idx + 1}</span>
                      <TagPill variant="red">Model</TagPill>
                    </div>
                    <h3 className="text-base font-bold text-stodio-white text-left break-words">{item.model}</h3>
                    <div className="space-y-1 text-xs text-left">
                      <span className="font-mono text-stodio-subtle uppercase block text-left">Best For:</span>
                      <p className="text-stodio-white font-medium text-left break-words">{item.bestFor}</p>
                    </div>
                    <div className="space-y-1 text-xs pt-2 border-t border-stodio-border text-left">
                      <span className="font-mono text-stodio-subtle uppercase block text-left">Operation:</span>
                      <p className="text-stodio-muted leading-relaxed text-left break-words">{item.description}</p>
                    </div>
                  </ZeroGHoverCard>
                </StaggerDriftItem>
              ))}
            </StaggerDrift>
          </div>
        </div>
      </section>

      {/* 4. A NOTE ON TEAM STRUCTURE */}
      <section className="py-12 sm:py-16 md:py-24 border-b border-stodio-dashed border-stodio-border text-left">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-left">
          <ScrollDrift direction="up" distance={50} duration={1.4} className="w-full p-6 sm:p-8 md:p-12 rounded-2xl sm:rounded-3xl bg-stodio-surface border border-stodio-border space-y-3 sm:space-y-4 shadow-card text-left">
            <div className="flex items-center justify-start gap-2 text-xs font-mono uppercase tracking-widest text-stodio-red font-semibold">
              <Users2 className="w-4 h-4" />
              <span>{TEAM_STRUCTURE_NOTE.title}</span>
            </div>
            <p className="text-sm sm:text-base md:text-xl text-stodio-white font-normal leading-relaxed text-left w-full break-words">
              {TEAM_STRUCTURE_NOTE.content}
            </p>
          </ScrollDrift>
        </div>
      </section>

      {/* 5. FINAL CTA */}
      <section className="py-14 sm:py-20 md:py-32 bg-stodio-bg relative overflow-hidden text-left">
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
              <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-7xl font-bold tracking-tighter text-stodio-white leading-[1.12] sm:leading-[1.08] text-left w-full break-words">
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
                  Start a conversation
                </Button>
                <Button href="/work" variant="dark" size="lg" icon="upRight">
                  See our work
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
