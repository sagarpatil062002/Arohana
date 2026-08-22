import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SECTORS } from '@/data/projects';

export function SectorBand() {
  return (
    <section className="py-20 md:py-28 border-y border-borderWarm bg-cream-alt/40 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-semibold tracking-widest uppercase text-terracotta mb-3 block">
              Experience Focus
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-normal text-charcoal editorial-serif">
              Where our experience sits.
            </h2>
          </div>
          <p className="text-sm text-neutralGrey max-w-md">
            Deep context across distinct sectors — allowing us to apply tailored operational, strategic, and creative frameworks without forcing generic templates.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-borderWarm border border-borderWarm">
          {SECTORS.map((sector, index) => (
            <Link
              key={sector}
              href={`/work?sector=${encodeURIComponent(sector)}`}
              className="group relative bg-white p-8 sm:p-10 transition-all duration-300 hover:bg-peach flex flex-col justify-between min-h-[160px]"
            >
              <div className="flex items-start justify-between">
                <span className="text-xs font-mono text-terracotta font-medium">
                  {(index + 1).toString().padStart(2, '0')}
                </span>
                <ArrowUpRight className="w-4 h-4 text-neutralGrey group-hover:text-terracotta group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
              </div>

              <div>
                <h3 className="text-lg md:text-xl font-normal text-charcoal group-hover:text-terracotta transition-colors editorial-serif">
                  {sector}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
