'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ArrowRight, ChevronDown, Plus, Minus } from 'lucide-react';
import { TagPill } from '@/components/ui/TagPill';
import { ScrollDrift } from '@/components/motion/ScrollDrift';

export interface Principle {
  number: string;
  title: string;
  description: string;
  shortTag?: string;
}

export const PRINCIPLES: Principle[] = [
  {
    number: '01',
    title: 'Thinking Beyond Posts',
    description:
      'We do not view marketing as a calendar of social posts. Every communication initiative is tied to positioning, commercial clarity and real business outcomes.',
    shortTag: 'Commercial & Strategic Clarity',
  },
  {
    number: '02',
    title: 'Sector Depth Over Templates',
    description:
      'We understand the distinct operational and margin realities of hospitality, real estate, healthcare, and consumer businesses rather than applying a single formula to everything.',
    shortTag: 'Operational Realities',
  },
  {
    number: '03',
    title: 'Owning Ground Execution',
    description:
      'We bridge strategy and physical execution — directing factory shoots, structuring kitchen pass SOPs, and managing multi-channel rollouts directly.',
    shortTag: 'Boots-on-the-Ground Delivery',
  },
  {
    number: '04',
    title: 'Complex & Long-Term Partnerships',
    description:
      'Equipped for multi-year corporate retainers, fast-paced commercial launches, and cross-functional leadership advisory.',
    shortTag: 'Institutional Trust',
  },
  {
    number: '05',
    title: 'Real, Hard-to-Replicate Proof',
    description:
      'From high-altitude Himalayan documentary productions and defence projects to luxury architectural spaces and fine dining turnarounds.',
    shortTag: 'Verified Track Record',
  },
  {
    number: '06',
    title: 'Direct Decision-Maker Access',
    description:
      'Serious enough for established group businesses, nimble enough to work directly with founders, owners, and leadership teams.',
    shortTag: 'No Agency Bureaucracy',
  },
];

export function TheStandardInteractive() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const active = PRINCIPLES[selectedIndex >= 0 ? selectedIndex : 0];

  return (
    <section className="py-14 sm:py-20 md:py-28 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left relative overflow-hidden">
      {/* Subtle background ambient blur */}
      <div className="absolute top-1/2 -left-24 w-80 h-80 bg-stodio-red/5 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-8 sm:space-y-12 text-left">
        {/* Section Header */}
        <ScrollDrift direction="up" distance={30} duration={1}>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-stodio-border">
            <div className="space-y-2 max-w-2xl text-left">
              <div className="flex items-center gap-2 sm:gap-3">
                <span className="text-xs font-mono text-stodio-red font-bold whitespace-nowrap">
                  02
                </span>
                <TagPill>The Standard</TagPill>
              </div>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stodio-white leading-tight break-words">
                What we bring to every engagement.
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-stodio-muted font-normal max-w-md leading-relaxed">
              The rare combination of business-side hospitality experience, digital creative capability, sector-specific execution, and boots-on-the-ground delivery.
            </p>
          </div>
        </ScrollDrift>

        {/* DESKTOP SPLIT INTERACTIVE WITH STICKY STORYTELLING */}
        <div className="hidden lg:grid grid-cols-12 gap-8 items-start relative">
          {/* Left Column: Interactive Principle Navigation List (Sticky during scroll) */}
          <div className="col-span-5 sticky top-28 flex flex-col justify-between space-y-2 pr-2">
            <div className="space-y-2">
              {PRINCIPLES.map((item, idx) => {
                const isSelected = selectedIndex === idx;
                return (
                  <button
                    key={item.number}
                    onClick={() => setSelectedIndex(idx)}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    className={`w-full text-left p-4 rounded-2xl transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] flex items-center justify-between group cursor-pointer border ${
                      isSelected
                        ? 'bg-stodio-surface border-stodio-red shadow-sm translate-x-1'
                        : 'bg-transparent border-transparent hover:bg-stodio-surface/60 hover:border-stodio-border'
                    }`}
                  >
                    {/* Active Accent Bar */}
                    {isSelected && (
                      <motion.div
                        layoutId="standardActiveIndicator"
                        className="absolute left-0 top-3 bottom-3 w-1.5 bg-stodio-red rounded-r-full"
                        transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                      />
                    )}

                    <div className="flex items-center gap-3.5 pl-2">
                      <span
                        className={`text-xs font-mono font-bold transition-colors duration-200 ${
                          isSelected ? 'text-stodio-red' : 'text-stodio-subtle group-hover:text-stodio-white'
                        }`}
                      >
                        {item.number}
                      </span>
                      <span
                        className={`text-sm font-semibold tracking-tight transition-colors duration-200 ${
                          isSelected ? 'text-stodio-white' : 'text-stodio-muted group-hover:text-stodio-white'
                        }`}
                      >
                        {item.title}
                      </span>
                    </div>

                    <ArrowRight
                      className={`w-4 h-4 transition-all duration-200 transform ${
                        isSelected
                          ? 'text-stodio-red translate-x-0 opacity-100'
                          : 'text-stodio-subtle -translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="pt-4 border-t border-stodio-border flex items-center justify-between text-[11px] font-mono text-stodio-subtle uppercase">
              <span>Interactive Principle Index</span>
              <span>01 — 06</span>
            </div>
          </div>

          {/* Right Column: Large Dynamic Editorial Content Panel */}
          <div className="col-span-7 flex">
            <div className="w-full rounded-3xl bg-stodio-surface border border-stodio-border p-8 sm:p-10 md:p-12 flex flex-col justify-between relative overflow-hidden shadow-card min-h-[420px]">
              {/* Subtle watermarked background number */}
              <div className="absolute right-6 -bottom-6 text-[160px] font-bold font-mono text-black/[0.03] select-none pointer-events-none leading-none">
                {active.number}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={active.number}
                  initial={{ opacity: 0, y: 16, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -16, scale: 0.98 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-6 flex-1 flex flex-col justify-between relative z-10"
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between gap-4">
                      {/* Direct Unboxed Principle Number */}
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-mono text-stodio-red font-extrabold leading-none">
                          {active.number}
                        </span>
                        <span className="text-xs font-mono text-stodio-subtle uppercase tracking-wider font-semibold">
                          · PRINCIPLE
                        </span>
                      </div>
                      {active.shortTag && (
                        <span className="text-[11px] font-mono text-stodio-muted uppercase px-2.5 py-0.5 rounded-full border border-stodio-border bg-white/70">
                          {active.shortTag}
                        </span>
                      )}
                    </div>

                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-stodio-white tracking-tight leading-tight break-words">
                      {active.title}
                    </h3>

                    <p className="text-base sm:text-lg text-stodio-muted font-normal leading-relaxed break-words">
                      {active.description}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-stodio-border flex items-center justify-between text-xs font-mono text-stodio-subtle">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-stodio-red flex-shrink-0" />
                      <span className="text-stodio-white font-semibold uppercase tracking-wider">
                        Ārohana Principle
                      </span>
                    </div>
                    <span className="text-stodio-muted">
                      Commitment to execution & clarity
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* MOBILE ELEVATED ACCORDION (Visible on screens < lg) */}
        <div className="lg:hidden space-y-3.5">
          {PRINCIPLES.map((item, idx) => {
            const isExpanded = selectedIndex === idx;
            return (
              <div
                key={item.number}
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
                      {item.number}
                    </span>
                    <div>
                      <h3
                        className={`text-base sm:text-lg font-bold tracking-tight transition-colors ${
                          isExpanded ? 'text-stodio-white' : 'text-stodio-white group-hover:text-stodio-red'
                        }`}
                      >
                        {item.title}
                      </h3>
                      {item.shortTag && (
                        <span className="text-[10px] font-mono text-stodio-subtle uppercase tracking-wider block">
                          {item.shortTag}
                        </span>
                      )}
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
                          {item.description}
                        </p>
                        <div className="flex items-center gap-2 text-[10px] font-mono uppercase p-2.5 rounded-xl bg-white border border-stodio-border text-stodio-subtle shadow-2xs">
                          <CheckCircle2 className="w-3.5 h-3.5 text-stodio-red shrink-0" />
                          <span className="text-stodio-white font-semibold">
                            Ārohana Foundation Principle
                          </span>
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
