import React from 'react';
import { BRANDS_WORKED_WITH } from '@/data/projects';

export function LogoStrip() {
  return (
    <section className="py-20 md:py-24 border-b border-borderWarm bg-cream">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold tracking-widest uppercase text-terracotta mb-2 block font-mono">
            Selected Relationships
          </span>
          <h3 className="text-xl sm:text-2xl font-normal text-charcoal editorial-serif">
            Brands and organisations we’ve worked with
          </h3>
          <p className="text-xs text-neutralGrey mt-2 tracking-wide uppercase">
            From regional market leaders and emerging hospitality brands to cultural & community initiatives
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
          {BRANDS_WORKED_WITH.map((brand) => (
            <div
              key={brand.name}
              className="flex flex-col items-center justify-center p-5 rounded-sm border border-borderWarm bg-white hover:bg-peach hover:border-terracotta/40 transition-all duration-300 group text-center shadow-subtle"
            >
              <span className="text-xs font-mono font-bold tracking-widest text-terracotta mb-1.5 transition-colors">
                {brand.initials}
              </span>
              <span className="text-sm font-medium text-charcoal group-hover:text-terracotta transition-colors leading-tight">
                {brand.name}
              </span>
              <span className="text-[10px] text-neutralGrey group-hover:text-charcoal transition-colors mt-1 tracking-wider uppercase">
                {brand.sector}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
