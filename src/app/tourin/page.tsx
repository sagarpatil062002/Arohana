import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Compass, CheckCircle2, ArrowRight, Heart, Sparkles, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { PullQuote } from '@/components/ui/PullQuote';
import { TourinExperienceCard } from '@/components/tourin/TourinExperienceCard';
import { TOURIN_PHILOSOPHY, TOURIN_EXPERIENCES } from '@/data/tourin';
import { SITE_METADATA } from '@/data/navigation';

export const metadata = {
  title: SITE_METADATA.seo.tourin.title,
  description: SITE_METADATA.seo.tourin.description,
};

export default function TourinPage() {
  return (
    <div className="pb-28 bg-cream">
      {/* 1. HERO SECTION */}
      <section className="pt-8 md:pt-16 pb-20 md:pb-28 border-b border-borderWarm bg-cream relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-4xl mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-peach border border-terracotta/30 text-[11px] font-mono text-terracotta uppercase tracking-widest font-semibold rounded-full mb-6">
              <Compass className="w-3.5 h-3.5" />
              <span>An Ārohana-Built Experiential Brand</span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-normal text-charcoal leading-[1.08] mb-8 editorial-serif text-balance">
              Travel beyond the itinerary.
            </h1>

            <p className="text-lg sm:text-xl md:text-2xl text-neutralGrey font-light leading-relaxed max-w-3xl mb-10">
              Some places are better experienced when you stop trying to see everything. Tourin creates thoughtful, experiential journeys for travellers who want more than a checklist of sights — beginning with Ladakh.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button href="#experiences">
                <span>View Ladakh Experiences</span>
              </Button>
              <Button href="/contact?interest=tourin" variant="secondary">
                <span>Talk to us about a journey</span>
              </Button>
            </div>
          </div>

          {/* Hero Visual: Exceptional Human Photograph */}
          <div className="relative aspect-[16/9] md:aspect-[21/9] w-full rounded-sm border border-borderWarm overflow-hidden bg-charcoal shadow-2xl">
            <Image
              src="/images/tourin/tourin-hero.jpg"
              alt="Lived-in moment in Ladakh: local hospitality and quiet mountain landscape"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 1200px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <p className="text-xs sm:text-sm text-white italic font-light max-w-lg">
                Beyond the tourist circuit: Local connection, warm Ladakhi homes, and the silence behind the mountains.
              </p>
              <span className="text-[10px] font-mono text-terracotta uppercase tracking-wider bg-charcoal/90 px-3 py-1 border border-charcoal-muted">
                Experiential Ladakh Journeys
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PHILOSOPHY: WHY TOURIN & WHAT WE BELIEVE */}
      <section className="py-24 md:py-36 border-b border-borderWarm bg-cream-alt/30">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Why Tourin */}
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-mono text-terracotta uppercase tracking-widest block font-semibold">
                01 / The Premise
              </span>
              <h2 className="text-3xl sm:text-4xl font-normal text-charcoal leading-tight editorial-serif">
                Why Tourin
              </h2>
              <p className="text-base sm:text-lg text-neutralGrey font-light leading-relaxed">
                {TOURIN_PHILOSOPHY.whyTourinBody}
              </p>
            </div>

            {/* What We Believe */}
            <div className="lg:col-span-6 space-y-6 lg:border-l lg:border-borderWarm lg:pl-12">
              <span className="text-xs font-mono text-terracotta uppercase tracking-widest block font-semibold">
                02 / Our Belief
              </span>
              <h2 className="text-3xl sm:text-4xl font-normal text-charcoal leading-tight editorial-serif">
                What We Believe
              </h2>
              <p className="text-base sm:text-lg text-neutralGrey font-light leading-relaxed">
                {TOURIN_PHILOSOPHY.whatWeBelieve}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHY LADAKH & WHO TOURIN IS FOR */}
      <section className="py-24 md:py-36 border-b border-borderWarm bg-cream">
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-20">
          <div className="max-w-3xl space-y-6">
            <span className="text-xs font-mono text-terracotta uppercase tracking-widest block font-semibold">
              03 / The Destination
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-charcoal editorial-serif">
              Why Ladakh
            </h2>
            <p className="text-base sm:text-lg text-neutralGrey font-light leading-relaxed">
              {TOURIN_PHILOSOPHY.whyLadakh}
            </p>
          </div>

          {/* Who Tourin Is For */}
          <div className="p-8 sm:p-12 bg-white border border-borderWarm rounded-sm space-y-8 shadow-subtle">
            <div>
              <span className="text-xs font-mono text-terracotta uppercase tracking-widest block mb-2 font-semibold">
                04 / The Travellers
              </span>
              <h3 className="text-2xl sm:text-3xl font-normal text-charcoal editorial-serif">
                Who Tourin Is For
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {TOURIN_PHILOSOPHY.whoItIsFor.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 p-4 bg-cream rounded-sm border border-borderWarm">
                  <CheckCircle2 className="w-5 h-5 text-terracotta flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-charcoal font-light leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. THE EXPERIENCE PILLARS */}
      <section className="py-24 md:py-36 border-b border-borderWarm bg-cream-alt/30">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <SectionHeading
            number="05"
            tag="The Anatomy"
            title="The Experience"
            subtitle="Carefully chosen stays, local culinary immersion, living culture, and meticulous high-altitude planning. Every element has a distinct reason to be there."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TOURIN_PHILOSOPHY.theExperience.map((exp, idx) => (
              <div
                key={exp.title}
                className="p-6 sm:p-8 bg-white hover:bg-peach border border-borderWarm hover:border-terracotta/40 transition-all duration-300 flex flex-col justify-between shadow-subtle"
              >
                <div>
                  <span className="text-xs font-mono text-terracotta uppercase block mb-3 font-semibold">
                    0{idx + 1}
                  </span>
                  <h4 className="text-lg font-normal text-charcoal mb-3 editorial-serif">
                    {exp.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-neutralGrey font-light leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PROOF & VISUAL GALLERY */}
      <section className="py-24 md:py-36 border-b border-borderWarm bg-cream">
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-12">
          <div className="max-w-3xl">
            <span className="text-xs font-mono text-terracotta uppercase tracking-widest block mb-2 font-semibold">
              06 / Verified Proof
            </span>
            <h2 className="text-3xl sm:text-4xl font-normal text-charcoal editorial-serif mb-4">
              Lived-in moments across the mountains.
            </h2>
            <div className="p-4 bg-white border-l-2 border-terracotta text-sm text-charcoal font-light shadow-subtle">
              <strong className="text-charcoal font-medium">Proven Track Record: </strong>
              {TOURIN_PHILOSOPHY.proofText}
            </div>
          </div>

          {/* 6 Images Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <div key={num} className="group relative aspect-[4/3] rounded-sm border border-borderWarm overflow-hidden bg-white shadow-subtle">
                <Image
                  src={`/images/tourin/tourin-gallery-${num}.jpg`}
                  alt={`Tourin experiential journey visual ${num}`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FROM AROHANA TO TOURIN & THE NEXT CHAPTER */}
      <section className="py-24 md:py-36 border-b border-borderWarm bg-cream-alt/40">
        <div className="max-w-4xl mx-auto px-6 md:px-12 space-y-16">
          <div className="space-y-6">
            <span className="text-xs font-mono text-terracotta uppercase tracking-widest block font-semibold">
              07 / Brand Lineage
            </span>
            <h2 className="text-3xl sm:text-4xl font-normal text-charcoal editorial-serif">
              From Ārohana to Tourin
            </h2>
            <p className="text-base sm:text-lg text-neutralGrey font-light leading-relaxed">
              {TOURIN_PHILOSOPHY.fromArohanaToTourin}
            </p>
          </div>

          <div className="space-y-6 pt-10 border-t border-borderWarm">
            <span className="text-xs font-mono text-terracotta uppercase tracking-widest block font-semibold">
              08 / The Horizon
            </span>
            <h2 className="text-2xl sm:text-3xl font-normal text-charcoal editorial-serif">
              The Next Chapter
            </h2>
            <p className="text-base sm:text-lg text-neutralGrey font-light leading-relaxed">
              {TOURIN_PHILOSOPHY.theNextChapter}
            </p>
          </div>
        </div>
      </section>

      {/* 7. CURATED EXPERIENCES / PACKAGES */}
      <section id="experiences" className="py-24 md:py-36 border-b border-borderWarm bg-cream">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <SectionHeading
            number="09"
            tag="Curated Routes"
            title="Selected Ladakh Experiences"
            subtitle="Thoughtfully paced sample itineraries. Every journey is custom-calibrated around your travel dates, physical preferences, and personal interests."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TOURIN_EXPERIENCES.map((exp) => (
              <TourinExperienceCard key={exp.id} experience={exp} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. CLOSING CTA */}
      <section className="py-24 md:py-36 bg-peach/50 text-center">
        <div className="max-w-4xl mx-auto px-6 md:px-12 space-y-8">
          <h2 className="text-4xl sm:text-6xl font-normal text-charcoal leading-tight editorial-serif">
            “Come travel differently.”
          </h2>
          <p className="text-base sm:text-lg text-neutralGrey font-light max-w-xl mx-auto">
            Tell us when you’d like to travel, who you are traveling with, and what kind of Ladakh you hope to discover.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="#experiences">
              <span>View Ladakh Experiences</span>
            </Button>
            <Button href="/contact?interest=tourin" variant="secondary">
              <span>Talk to us about a journey</span>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
