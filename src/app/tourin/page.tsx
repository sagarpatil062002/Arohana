import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ArrowRight, Compass, Shield, Heart, MapPin, CheckCircle2, Star, Mountain } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { TagPill } from '@/components/ui/TagPill';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TOURIN_PHILOSOPHY, TOURIN_EXPERIENCES } from '@/data/tourin';
import { SITE_METADATA } from '@/data/navigation';

export const metadata = {
  title: SITE_METADATA.seo.tourin.title,
  description: SITE_METADATA.seo.tourin.description,
};

export default function TourinPage() {
  return (
    <div className="space-y-0 text-stodio-white">
      {/* 1. HERO SECTION */}
      <section className="pt-8 pb-20 md:pb-28 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-4xl space-y-6 mb-12">
            <div className="flex items-center gap-3">
              <TagPill variant="red">Ārohana-Built Experiential Brand</TagPill>
              <span className="text-xs font-mono text-stodio-muted uppercase">
                Ladakh & High Himalayas
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tighter text-stodio-white leading-[1.05]">
              {TOURIN_PHILOSOPHY.heroHeadline}
            </h1>

            <p className="text-lg sm:text-xl md:text-2xl text-stodio-muted font-normal leading-relaxed">
              {TOURIN_PHILOSOPHY.heroSubheadline}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Button href="/contact" variant="red" size="lg" icon="arrow">
                Plan a Curated Journey
              </Button>
              <Button href="#experiences" variant="dark" size="lg" icon="upRight">
                Explore Sample Journeys
              </Button>
            </div>
          </div>

          {/* Master Himalayan Hero Photo */}
          <div className="relative aspect-[16/9] md:aspect-[21/9] w-full rounded-3xl md:rounded-[2.5rem] border border-stodio-border overflow-hidden bg-stodio-card shadow-2xl group">
            <Image
              src="/images/tourin/tourin-1.jpg"
              alt="Tourin Ladakh Himalayan Journey"
              fill
              priority
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 1200px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stodio-bg via-stodio-bg/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 md:bottom-8 md:left-8 md:right-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <TagPill variant="red">Tourin</TagPill>
                <p className="text-sm text-stodio-white font-medium mt-2">
                  Experiential Ladakh journeys curated by Ārohana
                </p>
              </div>
              <span className="text-xs font-mono text-stodio-muted bg-stodio-card/80 px-4 py-1.5 rounded-full border border-stodio-border backdrop-blur-md">
                15+ Bespoke Expeditions Conducted
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PHILOSOPHY FIRST: WHY TOURIN & WHAT WE BELIEVE */}
      <section className="py-24 md:py-36 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-4xl mx-auto px-6 md:px-12 space-y-16">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-stodio-red font-semibold">[ 01 ]</span>
              <TagPill>Philosophy First</TagPill>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stodio-white leading-tight">
              {TOURIN_PHILOSOPHY.whyTourinHeadline}
            </h2>
            <div className="space-y-6 text-base sm:text-lg text-stodio-muted leading-relaxed font-normal">
              <p>{TOURIN_PHILOSOPHY.whyTourinBody}</p>
              <p>{TOURIN_PHILOSOPHY.whatWeBelieve}</p>
            </div>
          </div>

          {/* Why Ladakh Card */}
          <div className="p-8 md:p-12 rounded-3xl bg-stodio-card border border-stodio-red/50 shadow-glow space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-stodio-red font-semibold">[ 02 ]</span>
              <TagPill variant="red">Why Ladakh First</TagPill>
            </div>
            <h3 className="text-2xl font-bold text-stodio-white">
              Ground knowledge born from years of field project work.
            </h3>
            <p className="text-sm sm:text-base text-stodio-muted leading-relaxed">
              {TOURIN_PHILOSOPHY.whyLadakh}
            </p>
          </div>
        </div>
      </section>

      {/* 3. WHO IS TOURIN FOR */}
      <section className="py-24 md:py-36 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <SectionHeading
            number="03"
            tag="Traveller Profile"
            title="Who is Tourin for?"
            subtitle="Designed for curious travellers who value immersion, safety, regional gastronomy, and unhurried pacing."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TOURIN_PHILOSOPHY.whoItIsFor.map((item, idx) => (
              <div
                key={idx}
                className="p-8 rounded-3xl bg-stodio-card border border-stodio-border hover:border-stodio-red/50 transition-all flex flex-col justify-between space-y-6"
              >
                <span className="text-xs font-mono text-stodio-red font-semibold">
                  0{idx + 1}
                </span>
                <p className="text-sm text-stodio-white font-normal leading-relaxed">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. THE EXPERIENCE PILLARS */}
      <section className="py-24 md:py-36 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <SectionHeading
            number="04"
            tag="The Anatomy"
            title="How a Tourin journey is constructed."
            subtitle="Four core commitments embedded into every bespoke route."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TOURIN_PHILOSOPHY.theExperience.map((exp, idx) => (
              <div
                key={idx}
                className="p-8 rounded-3xl bg-stodio-card border border-stodio-border hover:border-stodio-red/50 transition-all space-y-4"
              >
                <span className="text-xs font-mono text-stodio-red font-semibold">
                  0{idx + 1}
                </span>
                <h3 className="text-lg font-medium text-stodio-white tracking-tight">
                  {exp.title}
                </h3>
                <p className="text-xs text-stodio-muted font-normal leading-relaxed">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PROOF THAT THE IDEA WORKS (15+ BOOKINGS) */}
      <section className="py-16 md:py-20 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="p-8 md:p-12 rounded-3xl bg-stodio-card border border-stodio-border shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-stodio-red font-semibold">[ 05 ]</span>
                <TagPill variant="red">Proof of Concept</TagPill>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-stodio-white">
                Proof that the idea works.
              </h3>
              <p className="text-sm sm:text-base text-stodio-muted leading-relaxed">
                {TOURIN_PHILOSOPHY.proofText}
              </p>
            </div>

            <div className="flex-shrink-0 p-6 rounded-2xl bg-stodio-surface border border-stodio-border text-center space-y-1">
              <span className="text-4xl font-bold text-stodio-red font-mono">15+</span>
              <span className="text-xs font-mono text-stodio-muted uppercase block">
                Bespoke Journeys Completed
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SAMPLE JOURNEYS (LOWER ON PAGE AS REQUESTED IN DIAGRAM) */}
      <section id="experiences" className="py-24 md:py-36 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <SectionHeading
            number="06"
            tag="Curated Routes"
            title="Sample Ladakh journey frameworks."
            subtitle="Every Tourin itinerary is individually customized for your dates, elevation tolerance, and travel group size."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {TOURIN_EXPERIENCES.map((exp) => (
              <div
                key={exp.id}
                className="group rounded-3xl bg-stodio-card border border-stodio-border hover:border-stodio-red/50 hover:bg-stodio-cardHover transition-all duration-300 overflow-hidden flex flex-col justify-between shadow-card"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-stodio-surface">
                  <Image
                    src={exp.image}
                    alt={exp.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute top-4 left-4">
                    <TagPill variant="dark">{exp.region}</TagPill>
                  </div>
                </div>

                <div className="p-8 space-y-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <span className="text-xs font-mono text-stodio-red font-semibold uppercase">
                      {exp.subtitle}
                    </span>
                    <h3 className="text-2xl font-medium text-stodio-white tracking-tight">
                      {exp.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-stodio-muted leading-relaxed">
                      {exp.description}
                    </p>
                  </div>

                  <div className="space-y-2 pt-4 border-t border-stodio-border">
                    <span className="text-[10px] font-mono text-stodio-subtle uppercase tracking-wider block">
                      Route Highlights:
                    </span>
                    <ul className="space-y-1.5">
                      {exp.highlights.map((h, hIdx) => (
                        <li key={hIdx} className="text-xs text-stodio-muted flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-stodio-red mt-1.5 flex-shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-stodio-border flex items-center justify-between">
                    <Button href="/contact" variant="red" size="sm" icon="arrow">
                      Inquire About This Route
                    </Button>
                    <span className="text-xs font-mono text-stodio-subtle uppercase">
                      {exp.pacing}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FROM ĀROHANA TO TOURIN & THE NEXT CHAPTER */}
      <section className="py-24 md:py-36 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-4xl mx-auto px-6 md:px-12 space-y-12">
          <div className="p-8 md:p-12 rounded-3xl bg-stodio-card border border-stodio-border space-y-6">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-stodio-red font-semibold">[ 07 ]</span>
              <TagPill>From Ārohana to Tourin</TagPill>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-stodio-white">
              The exact same instinct: depth over templates.
            </h3>
            <p className="text-sm sm:text-base text-stodio-muted leading-relaxed">
              {TOURIN_PHILOSOPHY.fromArohanaToTourin}
            </p>
            <div className="pt-4 border-t border-stodio-border">
              <span className="text-xs font-mono text-stodio-red uppercase tracking-wider block font-semibold mb-1">
                The Next Chapter
              </span>
              <p className="text-xs sm:text-sm text-stodio-muted">
                {TOURIN_PHILOSOPHY.theNextChapter}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CLOSING CTA */}
      <section className="py-24 md:py-36 bg-stodio-bg text-center">
        <div className="max-w-3xl mx-auto px-6 md:px-12 space-y-8">
          <TagPill variant="red">Travel Slower</TagPill>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tighter text-stodio-white leading-tight">
            Ready to experience Ladakh beyond the standard itinerary?
          </h2>
          <p className="text-base sm:text-lg text-stodio-muted">
            Tell us your travel window, group dynamics, and preferred pacing. We’ll design an unhurried route tailored specifically for you.
          </p>
          <div className="pt-4 flex items-center justify-center gap-4">
            <Button href="/contact" variant="red" size="lg" icon="arrow">
              Talk to Us About Tourin
            </Button>
            <Button href={`tel:${SITE_METADATA.contact.phone}`} variant="dark" size="lg" icon="upRight">
              Call: {SITE_METADATA.contact.displayPhone}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
