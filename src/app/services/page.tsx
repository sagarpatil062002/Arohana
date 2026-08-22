'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check, X, ChevronDown, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { TagPill } from '@/components/ui/TagPill';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SERVICE_PILLARS, CAPABILITIES_VS_RETAINER, ENGAGEMENT_MODELS } from '@/data/services';
import { SITE_METADATA } from '@/data/navigation';

export default function ServicesPage() {
  const [activeService, setActiveService] = useState<string>('01');
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const filteredRetainerRows = filterCategory === 'all'
    ? CAPABILITIES_VS_RETAINER
    : CAPABILITIES_VS_RETAINER.filter((row) => row.category === filterCategory);

  const categories = ['all', 'Digital Brand Growth', 'Hospitality Consulting', 'Content Production', 'Strategy & Advisory', 'Design & Communication', 'On-ground Execution'];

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
              {SITE_METADATA.seo.services.h1}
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

      {/* 2. THE 6 COMMERCIAL SERVICE PILLARS (STODIO INTERACTIVE ACCORDION & CARDS) */}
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
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-transform duration-300 ${
                          isOpen
                            ? 'bg-stodio-red text-white rotate-180'
                            : 'bg-stodio-surface border border-stodio-border text-stodio-muted'
                        }`}
                      >
                        <ChevronDown className="w-5 h-5" />
                      </div>
                    </div>
                  </button>

                  {/* Expanded Content Drawer */}
                  {isOpen && (
                    <div className="px-6 md:px-10 pb-10 pt-2 border-t border-stodio-border/50 animate-fadeIn">
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-6">
                        {/* Description & Capabilities */}
                        <div className="lg:col-span-7 space-y-6">
                          <p className="text-base text-stodio-muted leading-relaxed">
                            {pillar.description}
                          </p>

                          <div className="space-y-3">
                            <span className="text-xs font-mono text-stodio-red uppercase tracking-wider block font-semibold">
                              Comprehensive Capabilities List
                            </span>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                              {pillar.capabilities.map((cap, idx) => (
                                <div
                                  key={idx}
                                  className="p-3 rounded-2xl bg-stodio-surface border border-stodio-border flex items-start gap-2.5"
                                >
                                  <span className="w-1.5 h-1.5 rounded-full bg-stodio-red mt-1.5 flex-shrink-0" />
                                  <span className="text-xs text-stodio-white font-medium">
                                    {cap}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {pillar.capabilityNotice && (
                            <div className="p-4 rounded-2xl bg-stodio-surface/50 border border-stodio-dashed border-stodio-border text-xs text-stodio-muted leading-relaxed">
                              {pillar.capabilityNotice}
                            </div>
                          )}
                        </div>

                        {/* Visual & Verified Proof References */}
                        <div className="lg:col-span-5 space-y-6">
                          <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-stodio-border bg-stodio-surface">
                            <Image
                              src={pillar.image}
                              alt={pillar.title}
                              fill
                              className="object-cover"
                              sizes="(max-width: 1024px) 100vw, 40vw"
                            />
                          </div>

                          <div className="p-5 rounded-2xl bg-stodio-surface border border-stodio-border space-y-3">
                            <span className="text-xs font-mono text-stodio-red uppercase tracking-wider block font-semibold">
                              Verified Proof References
                            </span>
                            <ul className="space-y-2">
                              {pillar.proofReferences.map((ref, idx) => (
                                <li
                                  key={idx}
                                  className="text-xs text-stodio-muted flex items-center justify-between"
                                >
                                  <span>{ref}</span>
                                  <ArrowUpRight className="w-3.5 h-3.5 text-stodio-subtle flex-shrink-0" />
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. CAPABILITIES VS RETAINER COMPARISON TABLE */}
      <section id="retainer-matrix" className="py-24 md:py-36 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <SectionHeading
            number="02"
            tag="Clarity & Scoping"
            title="Capabilities vs. Retainer Scope"
            subtitle="Transparent distinction between ongoing monthly retainer inclusions and specialized milestone-based engagements."
          />

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all ${
                  filterCategory === cat
                    ? 'bg-stodio-red text-white'
                    : 'bg-stodio-card border border-stodio-border text-stodio-muted hover:text-white'
                }`}
              >
                {cat === 'all' ? 'All Capabilities' : cat}
              </button>
            ))}
          </div>

          {/* Stodio Dark Table Matrix */}
          <div className="rounded-3xl border border-stodio-border bg-stodio-card overflow-hidden shadow-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-stodio-border bg-stodio-surface text-xs font-mono uppercase text-stodio-muted">
                    <th className="p-5 md:p-6">Capability / Workstream</th>
                    <th className="p-5 md:p-6">Category</th>
                    <th className="p-5 md:p-6 text-center">In Monthly Retainer</th>
                    <th className="p-5 md:p-6">Scoping & Delivery Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stodio-border text-xs sm:text-sm">
                  {filteredRetainerRows.map((row, idx) => (
                    <tr key={idx} className="hover:bg-stodio-cardHover transition-colors">
                      <td className="p-5 md:p-6 font-medium text-stodio-white">
                        {row.capability}
                      </td>
                      <td className="p-5 md:p-6">
                        <span className="text-[10px] font-mono text-stodio-muted uppercase px-2.5 py-1 rounded-full border border-stodio-border bg-stodio-surface">
                          {row.category}
                        </span>
                      </td>
                      <td className="p-5 md:p-6 text-center">
                        {row.inRetainer ? (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-medium">
                            <Check className="w-3.5 h-3.5" /> Included
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stodio-surface text-stodio-muted border border-stodio-border text-xs font-mono">
                            Scoped Project
                          </span>
                        )}
                      </td>
                      <td className="p-5 md:p-6 text-stodio-muted">
                        {row.notes}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ENGAGEMENT MODELS */}
      <section className="py-24 md:py-36 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <SectionHeading
            number="03"
            tag="Collaboration Structures"
            title="Four ways we engage with clients."
            subtitle="Flexible models tailored to ongoing growth, operational interventions, and defined milestone deliveries."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ENGAGEMENT_MODELS.map((model, idx) => (
              <div
                key={idx}
                className="p-8 rounded-3xl bg-stodio-card border border-stodio-border hover:border-stodio-red/50 hover:bg-stodio-cardHover transition-all duration-300 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <span className="text-xs font-mono text-stodio-red font-semibold">
                    0{idx + 1}
                  </span>
                  <h3 className="text-xl font-medium text-stodio-white tracking-tight">
                    {model.name}
                  </h3>
                  <div className="p-3 rounded-2xl bg-stodio-surface border border-stodio-border text-[11px] font-mono text-stodio-muted">
                    <span className="text-stodio-red font-bold">Best For: </span>
                    {model.bestFor}
                  </div>
                  <p className="text-xs text-stodio-muted leading-relaxed">
                    {model.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-stodio-border">
                  <Link
                    href="/contact"
                    className="text-xs font-mono text-stodio-white hover:text-stodio-red flex items-center justify-between group"
                  >
                    <span>Discuss Engagement</span>
                    <ArrowUpRight className="w-4 h-4 text-stodio-muted group-hover:text-stodio-red transition-colors" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CLOSING CTA */}
      <section className="py-24 md:py-36 bg-stodio-bg text-center">
        <div className="max-w-3xl mx-auto px-6 md:px-12 space-y-8">
          <TagPill variant="red">Tailored Solutions</TagPill>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tighter text-stodio-white leading-tight">
            Ready to structure your brand or consulting requirement?
          </h2>
          <p className="text-base sm:text-lg text-stodio-muted">
            Let’s start with a diagnostic conversation to determine the right scope, team structure, and timeline.
          </p>
          <div className="pt-4 flex items-center justify-center gap-4">
            <Button href="/contact" variant="red" size="lg" icon="arrow">
              Start a Conversation
            </Button>
            <Button href="/work" variant="dark" size="lg" icon="upRight">
              See Case Studies
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
