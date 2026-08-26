'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { StaggerContainer, StaggerItem } from '@/components/motion/StaggerContainer';

const SECTORS = [
  {
    id: 'hospitality',
    title: 'Hospitality & F&B',
    count: '06 Engagements',
    description: 'Restaurant concepts, menu margin engineering, culinary SOPs, staffing & guest acquisition.',
  },
  {
    id: 'real-estate',
    title: 'Real Estate & Built Environment',
    count: '04 Engagements',
    description: 'Industrial manufacturing, luxury modular architecture, residential & investor communication.',
  },
  {
    id: 'healthcare',
    title: 'Healthcare',
    count: '03 Engagements',
    description: 'Specialised clinical dermatology, doctor-led patient education & ethical medical trust.',
  },
  {
    id: 'lifestyle',
    title: 'Lifestyle & Consumer Brands',
    count: '05 Engagements',
    description: 'Luxury outdoor living, gourmet retail, packaging identity & multi-channel brand growth.',
  },
  {
    id: 'entertainment',
    title: 'Entertainment & Media',
    count: '03 Engagements',
    description: 'High-altitude mobile digital cinemas, film festivals & cultural impact documentary.',
  },
  {
    id: 'travel',
    title: 'Travel & Tourism',
    count: '02 Ventures',
    description: 'High-altitude Himalayan journeys, lived-experience expeditions & conscious travel.',
  },
];

export function SectorBand() {
  return (
    <StaggerContainer staggerDelay={60} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {SECTORS.map((sector, index) => (
        <StaggerItem key={sector.id} index={index}>
          <Link
            href={`/work#${sector.id}`}
            className="group relative p-6 rounded-3xl bg-stodio-card border border-stodio-border hover:border-stodio-red/50 hover:bg-stodio-cardHover hover:-translate-y-1.5 transition-all duration-300 ease-editorial flex flex-col justify-between h-full shadow-sm hover:shadow-card"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="text-[11px] font-mono text-stodio-red font-semibold uppercase tracking-wider">
                  0{index + 1}
                </span>
                <span className="text-[10px] font-mono text-stodio-muted uppercase px-2 py-0.5 rounded-full border border-stodio-border group-hover:border-stodio-red/30 transition-colors">
                  {sector.count}
                </span>
              </div>
              <h3 className="text-lg font-medium text-stodio-white tracking-tight mb-2 group-hover:text-stodio-red transition-colors">
                {sector.title}
              </h3>
              <p className="text-xs text-stodio-muted font-normal leading-relaxed">
                {sector.description}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between pt-4 border-t border-stodio-border">
              <span className="text-[11px] font-mono text-stodio-subtle uppercase tracking-wider group-hover:text-stodio-white transition-colors">
                Explore Sector
              </span>
              <div className="w-7 h-7 rounded-full bg-stodio-surface border border-stodio-border flex items-center justify-center text-stodio-muted group-hover:bg-stodio-red group-hover:text-white transition-all duration-300">
                <ArrowUpRight className="w-3.5 h-3.5 transform transition-transform duration-300 ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </div>
          </Link>
        </StaggerItem>
      ))}
    </StaggerContainer>
  );
}

