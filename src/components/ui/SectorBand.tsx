import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const SECTORS = [
  {
    id: 'hospitality',
    title: 'Hospitality & F&B',
    count: '06 Projects',
    description: 'Restaurants, cafés, menu margin engineering, resort distribution & pass SOPs.',
  },
  {
    id: 'real-estate',
    title: 'Real Estate & Built Environment',
    count: '04 Projects',
    description: 'Architectural documentation, luxury prefab outdoor systems & investor narrative.',
  },
  {
    id: 'healthcare',
    title: 'Healthcare & Clinical',
    count: '03 Projects',
    description: 'Dermatology clinics, doctor-led patient education & institutional trust.',
  },
  {
    id: 'lifestyle',
    title: 'Lifestyle & Consumer',
    count: '05 Projects',
    description: 'Craft breweries, gourmet retail, packaging identity & omnichannel digital growth.',
  },
  {
    id: 'entertainment',
    title: 'Entertainment & Cultural Media',
    count: '03 Projects',
    description: 'Mobile high-altitude digital cinemas, film festivals & regional storytelling.',
  },
  {
    id: 'travel',
    title: 'Travel & Tourism',
    count: '02 Brands',
    description: 'Bespoke Himalayan journeys, heritage homestay circuits & border tourism.',
  },
  {
    id: 'institutional',
    title: 'Institutional & Community',
    count: '08 Projects',
    description: 'Indian Army Corps publications, women’s health initiatives & remote village training.',
  },
];

export function SectorBand() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {SECTORS.map((sector, index) => (
        <Link
          key={sector.id}
          href={`/work#${sector.id}`}
          className="group relative p-6 rounded-3xl bg-stodio-card border border-stodio-border hover:border-stodio-red/50 hover:bg-stodio-cardHover transition-all duration-300 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="text-[11px] font-mono text-stodio-red font-semibold uppercase tracking-wider">
                0{index + 1}
              </span>
              <span className="text-[10px] font-mono text-stodio-muted uppercase px-2 py-0.5 rounded-full border border-stodio-border">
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
            <div className="w-7 h-7 rounded-full bg-stodio-surface border border-stodio-border flex items-center justify-center text-stodio-muted group-hover:bg-stodio-red group-hover:text-white transition-all">
              <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
