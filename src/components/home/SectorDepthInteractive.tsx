'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Layers, Compass, ChevronDown, Plus, Minus } from 'lucide-react';
import { TagPill } from '@/components/ui/TagPill';
import { ScrollDrift } from '@/components/motion/ScrollDrift';

export interface SectorItem {
  id: string;
  number: string;
  title: string;
  count: string;
  description: string;
  capabilities: string[];
  keyClients?: string[];
}

export const SECTORS: SectorItem[] = [
  {
    id: 'hospitality',
    number: '01',
    title: 'Hospitality & F&B',
    count: '06 Engagements',
    description:
      'Restaurant concepts, menu margin engineering, culinary SOPs, staffing, pass operations, and guest acquisition strategies built from commercial food & beverage leadership.',
    capabilities: ['Concept & Menu Design', 'Margin & Food Cost Engineering', 'Kitchen Pass SOPs', 'Guest Acquisition'],
    keyClients: ['Neora Deck', 'Misu Pan-Asian', 'The Blue Door Cafe'],
  },
  {
    id: 'real-estate',
    number: '02',
    title: 'Real Estate & Built Environment',
    count: '04 Engagements',
    description:
      'Industrial manufacturing, luxury modular architecture, residential developments, and investor-grade communication systems that build commercial credibility.',
    capabilities: ['Project Positioning', 'Architectural Visualization', 'Buyer Education', 'Investor Collateral'],
    keyClients: ['Raysons Real Estate', 'Loom Crafts Prefab', 'Raysons Casting'],
  },
  {
    id: 'healthcare',
    number: '03',
    title: 'Healthcare',
    count: '03 Engagements',
    description:
      'Specialised clinical dermatology, doctor-led patient education, ethical medical trust architecture, and practice growth across Tier-1 & Tier-2 cities.',
    capabilities: ['Clinical Reputation Systems', 'Doctor-Led Educational Content', 'Patient Trust Architecture', 'Practice Growth'],
    keyClients: ['RR Skins Dermatology', 'Specialised Clinics'],
  },
  {
    id: 'lifestyle',
    number: '04',
    title: 'Lifestyle & Consumer Brands',
    count: '05 Engagements',
    description:
      'Luxury outdoor living, gourmet retail, packaging identity, retail store launches, and multi-channel brand growth systems built around buyer psychology.',
    capabilities: ['Category Positioning', 'Visual Identity & Packaging', 'Omnichannel Launch', 'Retail Experience'],
    keyClients: ['Loom Crafts Furniture', 'Gourmet Consumer Brands'],
  },
  {
    id: 'entertainment',
    number: '05',
    title: 'Entertainment & Media',
    count: '03 Engagements',
    description:
      'High-altitude mobile digital cinemas, documentary films, cultural impact campaigns, and defence institutional productions in extreme terrains.',
    capabilities: ['High-Altitude Documentary', 'Institutional Films', 'Cultural Campaign Direction', 'Festival Releases'],
    keyClients: ['PictureTime', 'Western Command Indian Army Film'],
  },
  {
    id: 'travel',
    number: '06',
    title: 'Travel & Tourism',
    count: '02 Ventures',
    description:
      'High-altitude Himalayan journeys, lived-experience expeditions, community homestay integration, and mountain logistics executed with regional intimacy.',
    capabilities: ['Expedition Curation', 'Community Homestay Systems', 'High-Altitude Logistics', 'Experiential Branding'],
    keyClients: ['Tourin Ladakh', 'Himalayan Expeditions'],
  },
];

export function SectorDepthInteractive() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const active = SECTORS[selectedIndex >= 0 ? selectedIndex : 0];

  return (
    <section className="py-14 sm:py-20 md:py-28 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left relative overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-8 sm:space-y-12 text-left">
        {/* Section Header */}
        <ScrollDrift direction="up" distance={30} duration={1}>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-stodio-border">
            <div className="space-y-2 max-w-2xl text-left">
              <div className="flex items-center gap-2 sm:gap-3">
                <span className="text-xs font-mono text-stodio-red font-bold whitespace-nowrap">
                  05
                </span>
                <TagPill>Sector Depth</TagPill>
              </div>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stodio-white leading-tight break-words">
                Where our experience sits.
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-stodio-muted font-normal max-w-md leading-relaxed">
              Cross-disciplinary capability deployed across 6 core commercial and institutional sectors without generic agency templates.
            </p>
          </div>
        </ScrollDrift>

        {/* DESKTOP INTERACTIVE SPLIT EXPLORER */}
        <div className="hidden lg:grid grid-cols-12 gap-8 items-stretch">
          {/* Left 6-Grid Sector Selectors */}
          <div className="col-span-6 grid grid-cols-2 gap-3.5">
            {SECTORS.map((sector, idx) => {
              const isSelected = selectedIndex === idx;
              return (
                <button
                  key={sector.id}
                  onClick={() => setSelectedIndex(idx)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`p-5 rounded-2xl text-left flex flex-col justify-between transition-all duration-300 ease-editorial border cursor-pointer group ${isSelected
                      ? 'bg-stodio-surface border-stodio-red shadow-sm scale-[1.02]'
                      : 'bg-white border-stodio-border hover:border-stodio-muted/80 hover:bg-stodio-surface/40'
                    }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`text-xs font-mono font-bold transition-colors ${isSelected ? 'text-stodio-red' : 'text-stodio-subtle group-hover:text-stodio-white'
                        }`}
                    >
                      {sector.number}
                    </span>
                    <span
                      className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded-full border transition-colors ${isSelected
                          ? 'bg-white text-stodio-red border-stodio-red/30 font-semibold'
                          : 'bg-stodio-surface text-stodio-muted border-stodio-border'
                        }`}
                    >
                      {sector.count}
                    </span>
                  </div>

                  <h3
                    className={`text-base font-bold tracking-tight transition-colors ${isSelected ? 'text-stodio-white' : 'text-stodio-muted group-hover:text-stodio-white'
                      }`}
                  >
                    {sector.title}
                  </h3>
                </button>
              );
            })}
          </div>

          {/* Right Shared Sector Detail Panel */}
          <div className="col-span-6 flex">
            <div className="w-full rounded-3xl bg-stodio-surface border border-stodio-border p-8 md:p-10 flex flex-col justify-between relative overflow-hidden shadow-card">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-6 flex-1 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      {/* Direct Unboxed Sector Number */}
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-mono text-stodio-red font-extrabold leading-none">
                          {active.number}
                        </span>
                        <span className="text-xs font-mono text-stodio-subtle uppercase tracking-wider font-semibold">
                          · SECTOR
                        </span>
                      </div>
                      <span className="text-xs font-mono text-stodio-white font-semibold uppercase px-3 py-1 rounded-full bg-white border border-stodio-border shadow-sm">
                        {active.count}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-bold text-stodio-white tracking-tight leading-tight">
                      {active.title}
                    </h3>

                    <p className="text-sm sm:text-base text-stodio-muted font-normal leading-relaxed">
                      {active.description}
                    </p>
                  </div>

                  {/* Core Capabilities in Sector */}
                  <div className="space-y-2.5 pt-4 border-t border-stodio-border">
                    <span className="text-[10px] font-mono text-stodio-subtle uppercase tracking-wider block">
                      Core Specialized Capabilities
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {active.capabilities.map((cap, cIdx) => (
                        <span
                          key={cIdx}
                          className="text-[11px] font-mono text-stodio-muted px-2.5 py-1 rounded-full bg-white border border-stodio-border"
                        >
                          {cap}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Link to Work in this Sector */}
                  <div className="pt-4 border-t border-stodio-border flex items-center justify-between">
                    <Link
                      href={`/work#${active.id}`}
                      className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-stodio-white hover:text-stodio-red transition-colors group uppercase tracking-wider"
                    >
                      <span>Explore {active.title} Projects</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transform transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* MOBILE ELEVATED ACCORDION (Screens < lg) */}
        <div className="lg:hidden space-y-3.5">
          {SECTORS.map((sector, idx) => {
            const isExpanded = selectedIndex === idx;
            return (
              <div
                key={sector.id}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isExpanded
                    ? 'bg-stodio-surface border-stodio-red/40 shadow-sm ring-1 ring-stodio-red/15'
                    : 'bg-white border-stodio-border hover:border-stodio-border/80 shadow-2xs'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(isExpanded ? -1 : idx)}
                  className="w-full p-4 sm:p-5 flex items-center justify-between text-left gap-3 focus:outline-none cursor-pointer group"
                  aria-expanded={isExpanded}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`text-xs font-mono font-bold px-2 py-0.5 rounded-full border transition-colors ${
                        isExpanded
                          ? 'bg-stodio-red text-white border-stodio-red shadow-2xs'
                          : 'bg-stodio-surface text-stodio-red border-stodio-red/20'
                      }`}
                    >
                      {sector.number}
                    </span>
                    <div>
                      <h3
                        className={`text-base sm:text-lg font-bold tracking-tight transition-colors ${
                          isExpanded ? 'text-stodio-white' : 'text-stodio-white group-hover:text-stodio-red'
                        }`}
                      >
                        {sector.title}
                      </h3>
                      <span className="text-[10px] font-mono text-stodio-subtle uppercase tracking-wider block">
                        {sector.count}
                      </span>
                    </div>
                  </div>

                  <div
                    className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 shrink-0 ${
                      isExpanded
                        ? 'bg-stodio-red text-white border-stodio-red shadow-glow'
                        : 'bg-stodio-surface text-stodio-muted border-stodio-border group-hover:text-black group-hover:border-black'
                    }`}
                  >
                    {isExpanded ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="px-4 pb-5 sm:px-5 sm:pb-6 space-y-4 border-t border-stodio-border/60 pt-4">
                        <p className="text-xs sm:text-sm text-stodio-muted font-normal leading-relaxed">
                          {sector.description}
                        </p>

                        {sector.keyClients && sector.keyClients.length > 0 && (
                          <div className="p-2.5 rounded-xl bg-white border border-stodio-border text-xs text-stodio-muted flex flex-wrap items-center gap-1.5 shadow-2xs">
                            <span className="font-bold text-stodio-red text-[10px] font-mono uppercase tracking-wider">
                              Key Engagements:
                            </span>
                            <span className="text-stodio-white font-medium text-[11px]">
                              {sector.keyClients.join(' · ')}
                            </span>
                          </div>
                        )}

                        <div className="space-y-2 pt-1">
                          <span className="text-[10px] font-mono text-stodio-subtle uppercase tracking-wider block">
                            Specialized Capabilities:
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {sector.capabilities.map((cap, cIdx) => (
                              <span
                                key={cIdx}
                                className="text-[10px] font-mono text-stodio-muted uppercase px-2.5 py-1 rounded-full bg-white border border-stodio-border shadow-2xs"
                              >
                                {cap}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="pt-2">
                          <Link
                            href={`/work#${sector.id}`}
                            className="inline-flex items-center gap-2 text-xs font-mono font-bold text-stodio-red hover:text-black uppercase tracking-wider transition-colors"
                          >
                            <span>Explore {sector.title} Projects</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
