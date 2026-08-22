import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, ShieldAlert, Sparkles, Layers, Users } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SERVICE_PILLARS, ENGAGEMENT_MODELS } from '@/data/services';
import { SITE_METADATA } from '@/data/navigation';

export const metadata = {
  title: SITE_METADATA.seo.services.title,
  description: SITE_METADATA.seo.services.description,
};

export default function ServicesPage() {
  return (
    <div className="pb-28 bg-cream">
      {/* 1. HERO SECTION */}
      <section className="pt-8 md:pt-16 pb-20 md:pb-28 border-b border-borderWarm bg-cream relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-4xl">
            <span className="text-xs font-mono text-terracotta uppercase tracking-widest block mb-4 font-semibold">
              Services & Capabilities
            </span>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-normal text-charcoal leading-[1.1] mb-8 editorial-serif text-balance">
              What we do depends on what the business actually needs.
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-neutralGrey font-light leading-relaxed max-w-3xl mb-10">
              Ārohana acts as an ongoing digital partner, hospitality consultant, content and film production house, or a hybrid business and digital strategist. We tailor our engagement models around commercial reality rather than rigid agency templates.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button href="/contact">
                <span>Start a conversation</span>
              </Button>
              <Button href="/work" variant="secondary">
                <span>View verified case studies</span>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE THREE MAJOR SERVICE PILLARS */}
      <section className="py-24 md:py-36 border-b border-borderWarm bg-cream-alt/30">
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-28">
          {SERVICE_PILLARS.map((pillar, index) => (
            <div
              key={pillar.number}
              id={`pillar-${pillar.number}`}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pt-12 border-t border-borderWarm first:border-t-0 first:pt-0"
            >
              {/* Left Column: Title & Description */}
              <div className="lg:col-span-5 space-y-6">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono px-2.5 py-1 bg-white border border-terracotta/40 text-terracotta font-semibold">
                    PILLAR {pillar.number}
                  </span>
                  <span className="text-xs uppercase tracking-widest text-neutralGrey font-mono">
                    Core Capability
                  </span>
                </div>

                <h2 className="text-3xl sm:text-4xl font-normal text-charcoal leading-tight editorial-serif">
                  {pillar.title}
                </h2>

                <p className="text-base sm:text-lg text-neutralGrey font-light leading-relaxed">
                  {pillar.description}
                </p>

                {/* Visual Thumbnail */}
                <div className="relative aspect-[16/10] rounded-sm border border-borderWarm overflow-hidden bg-charcoal mt-6 shadow-subtle">
                  <Image
                    src={pillar.image}
                    alt={pillar.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                </div>

                {/* Proof References */}
                <div className="p-5 bg-white border border-borderWarm rounded-sm space-y-2 shadow-subtle">
                  <span className="text-[11px] font-mono text-terracotta uppercase tracking-wider block font-semibold">
                    Representative Proof & Engagements:
                  </span>
                  <ul className="space-y-1.5 text-xs text-neutralGrey">
                    {pillar.proofReferences.map((ref, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-terracotta font-mono font-bold">·</span>
                        <span>{ref}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Column: Complete Capabilities Breakdown */}
              <div className="lg:col-span-7 bg-white border border-borderWarm p-6 sm:p-10 space-y-8 shadow-subtle">
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-widest text-charcoal mb-6 pb-3 border-b border-borderWarm font-semibold">
                    Specific Specialist Capabilities
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {pillar.capabilities.map((cap) => (
                      <div
                        key={cap}
                        className="flex items-start gap-2.5 p-2 rounded hover:bg-peach/60 transition-colors"
                      >
                        <CheckCircle2 className="w-4 h-4 text-terracotta flex-shrink-0 mt-0.5" />
                        <span className="text-xs sm:text-sm text-charcoal">{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Important Capability Notice for Digital Growth */}
                {pillar.capabilityNotice && (
                  <div className="p-4 bg-cream border-l-2 border-terracotta text-xs text-neutralGrey leading-relaxed">
                    <span className="text-charcoal font-medium block mb-1">
                      Strategic Implementation Scope:
                    </span>
                    {pillar.capabilityNotice}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. HOW ENGAGEMENTS CAN WORK */}
      <section className="py-24 md:py-36 border-b border-borderWarm bg-cream">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <SectionHeading
            number="02"
            tag="Engagement Architecture"
            title="How our engagements can work."
            subtitle="Four flexible models structured to align directly with your operational pace, commercial budget, and milestone requirements."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ENGAGEMENT_MODELS.map((model) => (
              <div
                key={model.name}
                className="p-8 sm:p-10 bg-white hover:bg-peach border border-borderWarm hover:border-terracotta/40 transition-all duration-300 flex flex-col justify-between shadow-subtle"
              >
                <div>
                  <span className="text-[10px] font-mono text-terracotta uppercase tracking-widest block mb-2 font-semibold">
                    Engagement Model
                  </span>
                  <h3 className="text-2xl font-normal text-charcoal mb-4 editorial-serif">
                    {model.name}
                  </h3>
                  <div className="mb-6 p-3 bg-cream border border-borderWarm text-xs text-charcoal">
                    <strong className="text-terracotta font-medium">Best for: </strong>
                    {model.bestFor}
                  </div>
                  <p className="text-sm text-neutralGrey font-light leading-relaxed mb-6">
                    {model.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-borderWarm flex items-center justify-between">
                  <Link
                    href={`/contact?model=${encodeURIComponent(model.name)}`}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-terracotta hover:underline"
                  >
                    <span>Discuss This Model</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Team Structure Philosophy Note */}
          <div className="mt-16 p-8 bg-white border border-borderWarm flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-subtle">
            <div className="flex items-start gap-4">
              <Users className="w-6 h-6 text-terracotta flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-base font-normal text-charcoal editorial-serif mb-1">
                  Flexible Specialist Assembly Around The Brief
                </h4>
                <p className="text-xs sm:text-sm text-neutralGrey font-light max-w-2xl leading-relaxed">
                  We don’t sell bloated, fixed agency org charts. For every engagement, we assemble precisely the right specialists required — brand strategy, high-temperature industrial filming, menu engineering, performance marketing, or publication typography.
                </p>
              </div>
            </div>

            <Button href="/contact" variant="secondary" size="sm" className="whitespace-nowrap">
              <span>Start with your brief</span>
            </Button>
          </div>
        </div>
      </section>

      {/* 4. CLOSING CTA */}
      <section className="py-24 md:py-36 bg-peach/50 text-center">
        <div className="max-w-4xl mx-auto px-6 md:px-12 space-y-8">
          <h2 className="text-3xl sm:text-5xl font-normal text-charcoal leading-tight editorial-serif text-balance">
            “Don’t start with a service. Start with the problem. Tell us what you are trying to build, fix or change.”
          </h2>

          <p className="text-base sm:text-lg text-neutralGrey font-light max-w-xl mx-auto">
            We will listen to the commercial context first, diagnose the root bottleneck, and propose a clean, structured way forward.
          </p>

          <div className="pt-4">
            <Button href="/contact" size="lg">
              <span>Start a conversation</span>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
