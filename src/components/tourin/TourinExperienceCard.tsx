import React from 'react';
import Image from 'next/image';
import { Compass, Check } from 'lucide-react';
import { TourinExperience } from '@/types';
import { Button } from '@/components/ui/Button';

interface TourinExperienceCardProps {
  experience: TourinExperience;
}

export function TourinExperienceCard({ experience }: TourinExperienceCardProps) {
  return (
    <div className="group bg-white hover:bg-peach border border-borderWarm hover:border-terracotta/50 transition-all duration-500 overflow-hidden flex flex-col shadow-subtle">
      {/* Image & Header */}
      <div className="relative aspect-[16/10] overflow-hidden bg-charcoal">
        <Image
          src={experience.image}
          alt={experience.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent opacity-90" />

        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
          <span className="bg-white/95 backdrop-blur-md px-3 py-1 border border-borderWarm text-[11px] font-mono font-medium text-terracotta uppercase tracking-wider">
            {experience.region}
          </span>
        </div>

        <div className="absolute bottom-4 left-4 right-4">
          <span className="text-[11px] uppercase tracking-widest text-borderWarm block mb-1">
            {experience.pacing}
          </span>
          <h3 className="text-xl font-normal text-white leading-snug editorial-serif">
            {experience.title}
          </h3>
        </div>
      </div>

      {/* Body & Highlights */}
      <div className="p-6 sm:p-8 flex flex-col flex-grow justify-between">
        <div>
          <p className="text-xs font-mono text-terracotta mb-4 tracking-wide uppercase font-semibold">
            {experience.subtitle}
          </p>

          <p className="text-sm text-neutralGrey leading-relaxed mb-6 font-light">
            {experience.description}
          </p>

          <div className="space-y-2.5 mb-8">
            <span className="text-xs font-semibold uppercase tracking-wider text-charcoal block mb-3">
              Journey Highlights
            </span>
            {experience.highlights.map((highlight, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-xs text-charcoal">
                <Check className="w-3.5 h-3.5 text-terracotta flex-shrink-0 mt-0.5" />
                <span>{highlight}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="p-3 bg-cream border border-borderWarm text-[11px] text-neutralGrey leading-relaxed mb-6 italic">
            {experience.sampleNotice}
          </div>

          <Button
            href={`/contact?interest=tourin&journey=${encodeURIComponent(experience.title)}`}
            variant="secondary"
            size="sm"
            className="w-full justify-between"
          >
            <span>Plan This Journey With Tourin</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
