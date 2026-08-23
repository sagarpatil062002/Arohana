'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check, X, ChevronDown, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { TagPill } from '@/components/ui/TagPill';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SERVICE_PILLARS, CAPABILITIES_VS_RETAINER } from '@/data/services';
import { useCmsStore } from '@/lib/cmsStore';
import { SEED_SERVICES_PAGE } from '@/data/seed-cms';

export default function ServicesPage() {
  const { services } = useCmsStore();
  const [activeService, setActiveService] = useState<string>('01');
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const currentServices = services || SEED_SERVICES_PAGE;
  const engagementModels = Array.isArray(currentServices?.engagementModels)
    ? currentServices.engagementModels
    : SEED_SERVICES_PAGE.engagementModels;

  return (
    <div className="space-y-0 text-stodio-white">
      {/* 1. HERO SECTION */}
      <section className="pt-8 pb-20 md:pb-28 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-4xl space-y-6">
            <div className="flex items-center gap-3">
              <TagPill variant="red">Commercial Offer & Capabilities</TagPill>
              <span className="text-xs font-mono text-stodio-muted uppercase">
                06 Core Pillars
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tighter text-stodio-white leading-[1.05]">
              Commercial Capabilities & Engagement Models
            </h1>

            <p className="text-lg sm:text-xl md:text-2xl text-stodio-muted font-normal leading-relaxed max-w-3xl">
              We structure our services around what the business actually needs — from full digital brand ecosystems and hands-on kitchen consulting to high-altitude video production and boots-on-the-ground campaigns.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Button href="/contact" variant="red" size="lg" icon="arrow">
                Discuss Your Requirements
              </Button>
              <Button href="#retainer-matrix" variant="dark" size="lg" icon="upRight">
                View Capabilities vs Retainer
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE 6 COMMERCIAL SERVICE PILLARS */}
      <section className="py-24 md:py-36 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <SectionHeading
            number="01"
            tag="Commercial Offer"
            title="Six specialized service pillars."
            subtitle="Explore our detailed capabilities across brand growth, operations, production, advisory, design, and field execution."
          />

          <div className="space-y-6">
            {SERVICE_PILLARS.map((pillar) => {
              const isOpen = activeService === pillar.number;

              // Override capabilities with dynamic CMS items if pillar 01, 02, or 03
              let dynamicCapabilities = pillar.capabilities;
              if (pillar.number === '01' && currentServices?.digitalBrandGrowthItems?.length > 0) {
                dynamicCapabilities = currentServices.digitalBrandGrowthItems;
              } else if (pillar.number === '02' && currentServices?.hospitalityConsultingItems?.length > 0) {
                dynamicCapabilities = currentServices.hospitalityConsultingItems;
              } else if (pillar.number === '03' && currentServices?.contentProductionItems?.length > 0) {
                dynamicCapabilities = currentServices.contentProductionItems;
              }

              return (
                <div
                  key={pillar.number}
                  className={`rounded-3xl border transition-all duration-500 overflow-hidden ${
                    isOpen
                      ? 'bg-stodio-card border-stodio-red/60 shadow-glow'
                      : 'bg-stodio-card/60 border-stodio-border hover:border-stodio-border/90 hover:bg-stodio-card'
                  }`}
                >
                  {/* Header Row */}
                  <button
                    onClick={() => setActiveService(isOpen ? '' : pillar.number)}
                    className="w-full p-6 md:p-10 text-left flex flex-col md:flex-row md:items-center justify-between gap-6 cursor-pointer focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-center gap-6">
                      <span className="w-10 h-10 rounded-full bg-stodio-surface border border-stodio-border text-sm font-mono text-stodio-red flex items-center justify-center font-bold flex-shrink-0">
                        {pillar.number}
                      </span>
                      <div>
                        <h3 className="text-2xl sm:text-3xl font-medium text-stodio-white tracking-tight">
                          {pillar.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-stodio-muted font-normal mt-1">
                          {pillar.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 self-end md:self-auto">
                      <span className="text-xs font-mono text-stodio-subtle uppercase hidden sm:inline">
                        {isOpen ? 'Collapse Details' : 'Expand Scope'}
                      </span>
                      <div className={`w-8 h-8 rounded-full border border-stodio-border flex items-center justify-center transition-transform duration-300 ${isOpen ? 'rotate-180 bg-stodio-red text-white' : 'text-stodio-muted'}`}>
                        <ChevronDown className="w-4 h-4" />
                      </div>
                    </div>
                  </button>

                  {/* Expanded Body */}
                  {isOpen && (
                    <div className="px-6 pb-8 md:px-10 md:pb-10 pt-2 border-t border-stodio-border/60 grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fadeIn">
                      <div className="lg:col-span-6 space-y-4">
                        <p className="text-sm md:text-base text-stodio-muted leading-relaxed">
                          {pillar.description}
                        </p>
                        <div className="pt-2">
                          <Button href="/contact" variant="red" size="sm" icon="arrow">
                            Commission This Pillar
                          </Button>
                        </div>
                      </div>

                      <div className="lg:col-span-6 space-y-3">
                        <span className="text-xs font-mono text-stodio-red uppercase tracking-wider block font-semibold">
                          Detailed Capability Inclusions
                        </span>
                        <ul className="space-y-2">
                          {(dynamicCapabilities || []).map((cap, idx) => (
                            <li key={idx} className="text-xs sm:text-sm text-stodio-white flex items-start gap-2.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-stodio-red mt-2 flex-shrink-0" />
                              <span>{cap}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. ENGAGEMENT MODELS (Dynamic from CMS services.engagementModels) */}
      <section className="py-24 md:py-36 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <SectionHeading
            number="02"
            tag="How We Partner"
            title="Engagement Models"
            subtitle="Structure our collaboration around your operational stage and commercial timeline."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {engagementModels.map((model, idx) => (
              <div
                key={idx}
                className="p-8 rounded-3xl bg-stodio-card border border-stodio-border hover:border-stodio-red/50 hover:bg-stodio-cardHover transition-all duration-300 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <span className="text-xs font-mono text-stodio-red font-semibold">
                    Model 0{idx + 1}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-stodio-white">
                    {model.modelName}
                  </h3>
                  <p className="text-xs sm:text-sm text-stodio-muted font-normal leading-relaxed">
                    {model.bestForDescription}
                  </p>
                  {model.scopeSummary && (
                    <span className="text-[10px] font-mono text-stodio-subtle uppercase block pt-2">
                      {model.scopeSummary}
                    </span>
                  )}
                </div>

                <div className="pt-4 border-t border-stodio-border">
                  <Button href="/contact" variant="dark" size="sm" icon="upRight">
                    Discuss Model Fit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CLOSING CTA */}
      <section className="py-24 md:py-36 bg-stodio-bg text-center">
        <div className="max-w-3xl mx-auto px-6 md:px-12 space-y-8">
          <TagPill variant="red">Get in Touch</TagPill>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tighter text-stodio-white leading-tight">
            Have a project or retainer requirement?
          </h2>
          <p className="text-base sm:text-lg text-stodio-muted">
            Let’s review what you’re trying to build and determine the best commercial fit.
          </p>
          <div className="pt-4 flex items-center justify-center gap-4">
            <Button href="/contact" variant="red" size="lg" icon="arrow">
              Start a Conversation
            </Button>
            <Button href="/work" variant="dark" size="lg" icon="upRight">
              View Verified Work
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
