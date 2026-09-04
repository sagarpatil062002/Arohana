'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { TagPill } from '@/components/ui/TagPill';
import { Button } from '@/components/ui/Button';

export interface ServicePillarItem {
  number: string;
  id: string;
  title: string;
  description: string;
  image: string;
  capabilities: string[];
}

export const SERVICE_PILLARS_DATA: ServicePillarItem[] = [
  {
    number: '01',
    id: 'digital-growth',
    title: 'Digital Brand Growth',
    description:
      'Brand and communication strategy, social ecosystems, content, creative direction, production, performance and platform execution.',
    image: '/images/services/digital-growth.jpg',
    capabilities: ['Strategy & Planning', 'Social Ecosystems', 'Creative Direction', 'Reels & Video', 'Performance'],
  },
  {
    number: '02',
    id: 'hospitality-consulting',
    title: 'Hospitality Consulting',
    description:
      'Restaurant concept, menu development, food cost, pricing, SOPs, staffing, kitchen control, revenue optimisation and marketing.',
    image: '/images/services/hospitality-consulting.jpg',
    capabilities: ['Concept & Menu', 'Food Cost & Margin', 'Kitchen Pass SOPs', 'Staff Training', 'Guest Growth'],
  },
  {
    number: '03',
    id: 'brand-production',
    title: 'Content & Brand Production',
    description:
      'Films, documentaries, corporate/institutional videos, campaign content, scripting, shoots and post-production in challenging environments.',
    image: '/images/services/brand-production.jpg',
    capabilities: ['Documentary Films', 'Corporate Videos', 'Scripting & Directing', 'High-Altitude Shoots', 'Post-Production'],
  },
];

/**
 * Pokopia Modal entrance animation
 * Inspired by https://motion.dev/examples/react-pokopia-modal
 * Cards animate in with staggered spring physics on scroll into view.
 */
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: {
    y: 60,
    opacity: 0,
    scale: 0.88,
    rotateX: 8,
  },
  visible: {
    y: 0,
    opacity: 1,
    scale: 1,
    rotateX: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 260,
      damping: 20,
      mass: 0.8,
    },
  },
};

export function ThreeWaysWeWork() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <section
      ref={sectionRef}
      className="py-14 sm:py-20 md:py-28 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left relative overflow-hidden"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-8 sm:space-y-12 text-left">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-stodio-border"
        >
          <div className="space-y-2 max-w-2xl text-left">
            <div className="flex items-center gap-2 sm:gap-3">
              <span className="text-xs font-mono text-stodio-red font-semibold whitespace-nowrap">
                [ 03 ]
              </span>
              <TagPill>Three Ways We Work</TagPill>
            </div>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stodio-white leading-tight break-words">
              Three ways we work.
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <Button href="/services" variant="dark" size="md" icon="upRight">
              Explore All Services
            </Button>
          </div>
        </motion.div>

        {/* DESKTOP — Pokopia Modal entrance: 3-column cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="hidden md:grid grid-cols-3 gap-6 items-stretch"
          style={{ perspective: '1200px' }}
        >
          {SERVICE_PILLARS_DATA.map((service) => (
            <motion.div
              key={service.id}
              variants={cardVariants}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <Link
                href={`/services#${service.id}`}
                className="group rounded-3xl bg-stodio-surface border border-stodio-border hover:border-stodio-red/50 transition-all duration-400 ease-editorial flex flex-col justify-between overflow-hidden shadow-card hover:shadow-zero-g h-full block relative"
              >
                {/* Visual Thumbnail */}
                <div className="relative aspect-[16/10] overflow-hidden bg-stodio-card border-b border-stodio-border">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute top-3.5 left-3.5">
                    <span className="w-8 h-8 rounded-full bg-white/95 backdrop-blur-md border border-stodio-border text-xs font-mono text-stodio-red flex items-center justify-center font-bold shadow-sm">
                      {service.number}
                    </span>
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-6 lg:p-7 flex flex-col justify-between flex-1 space-y-6">
                  <div className="space-y-3">
                    <h3 className="text-xl lg:text-2xl font-bold tracking-tight text-stodio-white group-hover:text-stodio-red transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-stodio-muted font-normal leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  {/* Core Capabilities */}
                  <div className="space-y-2 pt-4 border-t border-stodio-border">
                    <span className="text-[10px] font-mono text-stodio-subtle uppercase tracking-wider block">
                      Core Capabilities
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {service.capabilities.map((cap, cIdx) => (
                        <span
                          key={cIdx}
                          className="text-[10px] font-mono text-stodio-muted uppercase px-2 py-0.5 rounded-full border border-stodio-border bg-white group-hover:border-stodio-red/30 transition-colors"
                        >
                          {cap}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Action Footer */}
                  <div className="pt-2 flex items-center justify-between text-xs font-mono font-semibold text-stodio-white group-hover:text-stodio-red uppercase tracking-wider">
                    <span>Explore Pillar</span>
                    <div className="w-7 h-7 rounded-full bg-white border border-stodio-border flex items-center justify-center text-stodio-white group-hover:bg-stodio-red group-hover:text-white group-hover:border-stodio-red transition-all duration-300 shadow-sm">
                      <ArrowUpRight className="w-3.5 h-3.5 transform transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* MOBILE ACCORDION */}
        <div className="md:hidden divide-y divide-stodio-border border-t border-b border-stodio-border">
          {SERVICE_PILLARS_DATA.map((service, idx) => (
            <MobileAccordionItem key={service.id} service={service} defaultOpen={idx === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}

function MobileAccordionItem({
  service,
  defaultOpen,
}: {
  service: ServicePillarItem;
  defaultOpen?: boolean;
}) {
  const [isExpanded, setIsExpanded] = React.useState(defaultOpen ?? false);

  return (
    <div className="py-1 transition-colors duration-300">
      <button
        onClick={() => setIsExpanded((p) => !p)}
        className="w-full py-5 flex items-center justify-between text-left gap-3 focus:outline-none cursor-pointer"
      >
        <div className="flex items-center gap-4">
          <span
            className={`text-xs font-mono font-bold transition-colors ${
              isExpanded ? 'text-stodio-red' : 'text-stodio-subtle'
            }`}
          >
            {service.number}
          </span>
          <span
            className={`text-base font-bold tracking-tight transition-colors ${
              isExpanded ? 'text-stodio-red' : 'text-stodio-white'
            }`}
          >
            {service.title}
          </span>
        </div>
        <ChevronDown
          className={`w-4 h-4 transition-transform duration-300 ${
            isExpanded ? 'rotate-180 text-stodio-red' : 'text-stodio-subtle'
          }`}
        />
      </button>

      <motion.div
        initial={false}
        animate={isExpanded ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="overflow-hidden"
      >
        <div className="pb-5 pt-1 space-y-4 pr-4">
          <p className="text-xs sm:text-sm text-stodio-muted leading-relaxed">
            {service.description}
          </p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {service.capabilities.map((cap, cIdx) => (
              <span
                key={cIdx}
                className="text-[10px] font-mono text-stodio-muted px-2.5 py-1 rounded-full bg-white border border-stodio-border"
              >
                {cap}
              </span>
            ))}
          </div>
          <div className="pt-2">
            <Link
              href={`/services#${service.id}`}
              className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-stodio-red uppercase tracking-wider"
            >
              <span>Explore Pillar Details</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
