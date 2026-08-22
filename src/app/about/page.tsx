import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, CheckCircle2, Flame, Compass, Target, Layers } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { TagPill } from '@/components/ui/TagPill';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SITE_METADATA } from '@/data/navigation';

export const metadata = {
  title: SITE_METADATA.seo.about.title,
  description: SITE_METADATA.seo.about.description,
};

const UNUSUAL_FACTORS = [
  {
    number: '01',
    title: 'Hospitality & P&L Roots',
    description:
      'We ran kitchens, managed restaurant pass lines, controlled food margins, and managed multi-city operations before advising other businesses. We understand how money is actually made and lost.',
  },
  {
    number: '02',
    title: 'Boots-on-the-Ground Execution',
    description:
      'We don’t sit in air-conditioned suites sending PDF decks. We direct documentary shoots in Ladakh at 14,000 feet, stand on factory floors, and train staff inside working commercial kitchens.',
  },
  {
    number: '03',
    title: 'No Generic Agency Jargon',
    description:
      'We eliminate bloated slide decks and superficial marketing buzzwords. We focus on clear commercial diagnosis, operational fixes, and authentic storytelling that converts.',
  },
  {
    number: '04',
    title: 'Integrated Strategy & Production',
    description:
      'The same team designing your positioning writes the film script, directs the shoot, curates the publication, and oversees the rollout — ensuring zero dilution of intent.',
  },
];

const CORE_VALUES = [
  {
    icon: Target,
    title: 'Proof Over Claims',
    description: 'We let verified on-ground work and measurable business changes speak rather than theoretical claims.',
  },
  {
    icon: Compass,
    title: 'Context Over Templates',
    description: 'Every business problem is specific. We never force pre-packaged templates onto complex commercial realities.',
  },
  {
    icon: Layers,
    title: 'Honesty Over Flattery',
    description: 'We tell clients what is actually broken in their operations, messaging, or pricing rather than validating comfort.',
  },
  {
    icon: Flame,
    title: 'Disciplined Craft',
    description: 'Whether it is a military commemorative book or a restaurant menu, we obsess over every typographic detail and line.',
  },
];

const GALLERY_IMAGES = [
  {
    image: '/images/about/madhura-portrait.jpg',
    caption: 'Madhura Hawal directing on-ground in Ladakh',
    category: 'Field Direction',
  },
  {
    image: '/images/about/hospitality-muscat.jpg',
    caption: 'Hospitality operations & management in Muscat & Goa',
    category: 'Hospitality Roots',
  },
  {
    image: '/images/about/mother-india-cafe.jpg',
    caption: 'Mother India Cafe — Building & operating an independent F&B brand',
    category: 'F&B Ownership',
  },
  {
    image: '/images/about/ladakh-field.jpg',
    caption: 'High-altitude community initiatives across 8 remote villages',
    category: 'Himalayan Projects',
  },
  {
    image: '/images/about/army-comm.jpg',
    caption: 'Western Command & 14 Corps video shoots & publication curation',
    category: 'Defence Communication',
  },
];

export default function AboutPage() {
  return (
    <div className="space-y-0 text-stodio-white">
      {/* 1. HERO SECTION */}
      <section className="relative pt-8 pb-20 md:pb-28 border-b border-stodio-dashed border-stodio-border bg-stodio-bg overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-4xl space-y-6 mb-12 md:mb-16">
            <div className="flex items-center gap-3">
              <TagPill variant="red">Founder Profile & Philosophy</TagPill>
              <span className="text-xs font-mono text-stodio-muted uppercase">
                Madhura Hawal
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tighter text-stodio-white leading-[1.05]">
              The story, thinking and experience behind Ārohana.
            </h1>

            <p className="text-lg sm:text-xl md:text-2xl text-stodio-muted font-normal leading-relaxed">
              “I didn’t plan to build an agency. The road to Ārohana was built across working kitchens, hotel operations, factory floors, and high-altitude Himalayan mountain passes.”
            </p>
          </div>

          {/* Master Founder Portrait Card */}
          <div className="relative aspect-[16/9] md:aspect-[21/9] w-full rounded-3xl md:rounded-[2.5rem] border border-stodio-border overflow-hidden bg-stodio-card shadow-2xl group">
            <Image
              src="/images/about/madhura-portrait.jpg"
              alt="Madhura Hawal, Founder of Ārohana Consultancy"
              fill
              priority
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 1200px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stodio-bg via-stodio-bg/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 md:bottom-8 md:left-8 md:right-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <TagPill variant="red">Madhura Hawal</TagPill>
                <p className="text-sm text-stodio-white font-medium mt-2">
                  Founder & Principal Consultant, Ārohana Consultancy
                </p>
              </div>
              <span className="text-xs font-mono text-stodio-muted bg-stodio-card/80 px-4 py-1.5 rounded-full border border-stodio-border backdrop-blur-md">
                Goa · Kolhapur · Delhi · Ladakh
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE FOUNDER STORY (MADHURA HAWAL) */}
      <section className="py-24 md:py-36 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-4xl mx-auto px-6 md:px-12 space-y-12">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-stodio-red font-semibold">[ 01 ]</span>
            <TagPill>Founder Story</TagPill>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stodio-white leading-tight">
            It Started With Hospitality & Hard Ground Reality
          </h2>

          <div className="space-y-6 text-base sm:text-lg text-stodio-muted font-normal leading-relaxed">
            <p>
              My foundation was never built in a corporate boardroom or a digital agency bullpen. It was built on the floor of kitchens, hotel banquet halls, and front-of-house service operations.
            </p>
            <p>
              After studying Hospitality Management in Muscat and earning my degree in Goa, I was selected as one of just 16 students across India for the prestigious Taj Management Training Programme. Alongside this, I had the honor of being selected in the Top 13 West Zone for Femina Miss India — an experience that taught me poise and stage presence under pressure, though my true passion remained grounded in operational excellence.
            </p>
            <p>
              Following my tenure in Muscat, I returned to Kolhapur to build and operate Mother India Cafe. Running an independent food and beverage establishment is an intense masterclass in commercial reality. You quickly learn that marketing is meaningless if your food costs are uncontrolled, your prep line is bottlenecked, or your service team cannot handle a rush.
            </p>
            <p>
              Later, I took on the role of Operations Head for Passcode Hospitality, overseeing renowned culinary destinations Ping’s Bia Hoi and Jamun, followed by spearheading institutional business and sales at Latambarcem Brewers across Goa and Delhi.
            </p>
          </div>

          {/* Visual Highlight Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
            <div className="rounded-3xl bg-stodio-card border border-stodio-border p-6 space-y-4">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-stodio-surface">
                <Image
                  src="/images/about/hospitality-muscat.jpg"
                  alt="Hospitality roots in Muscat and Taj Management"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <span className="text-xs font-mono text-stodio-red uppercase tracking-wider block font-semibold">
                Hospitality & Operations
              </span>
              <p className="text-xs text-stodio-muted">
                Early culinary and operational training across Muscat, Goa, and Taj Management.
              </p>
            </div>

            <div className="rounded-3xl bg-stodio-card border border-stodio-border p-6 space-y-4">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-stodio-surface">
                <Image
                  src="/images/about/mother-india-cafe.jpg"
                  alt="Mother India Cafe Kolhapur"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <span className="text-xs font-mono text-stodio-red uppercase tracking-wider block font-semibold">
                Independent F&B Ownership
              </span>
              <p className="text-xs text-stodio-muted">
                Founding and managing Mother India Cafe — hands-on P&L and kitchen systems.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHAT MAKES ĀROHANA UNUSUAL */}
      <section className="py-24 md:py-36 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <SectionHeading
            number="02"
            tag="The Difference"
            title="What makes Ārohana unusual."
            subtitle="Why founders, group chairmen, and defence institutions trust us over generic creative agencies."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {UNUSUAL_FACTORS.map((factor) => (
              <div
                key={factor.number}
                className="p-8 md:p-10 rounded-3xl bg-stodio-card border border-stodio-border hover:border-stodio-red/50 hover:bg-stodio-cardHover transition-all duration-300 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-stodio-red font-semibold">
                    {factor.number}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-stodio-red" />
                </div>
                <h3 className="text-xl sm:text-2xl font-medium tracking-tight text-stodio-white">
                  {factor.title}
                </h3>
                <p className="text-sm text-stodio-muted font-normal leading-relaxed">
                  {factor.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. HOW WE THINK & CORE VALUES */}
      <section className="py-24 md:py-36 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <SectionHeading
            number="03"
            tag="Guiding Principles"
            title="How we think & our core values."
            subtitle="The fundamental standards that govern every brief, client engagement, and field deployment."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_VALUES.map((val, idx) => {
              const Icon = val.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-3xl bg-stodio-card border border-stodio-border hover:border-stodio-red/50 transition-all flex flex-col justify-between space-y-6"
                >
                  <div className="w-10 h-10 rounded-2xl bg-stodio-surface border border-stodio-border flex items-center justify-center text-stodio-red">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-stodio-white tracking-tight mb-2">
                      {val.title}
                    </h3>
                    <p className="text-xs text-stodio-muted font-normal leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. THE JOURNEY IN IMAGES (GALLERY SHOWCASE) */}
      <section className="py-24 md:py-36 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <SectionHeading
            number="04"
            tag="Visual Archive"
            title="The journey in images."
            subtitle="Snapshots from kitchens, industrial foundries, army investitures, and high-altitude Ladakh field deployments."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GALLERY_IMAGES.map((item, idx) => (
              <div
                key={idx}
                className="group relative rounded-3xl bg-stodio-card border border-stodio-border overflow-hidden hover:border-stodio-red/50 transition-all duration-300"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-stodio-surface">
                  <Image
                    src={item.image}
                    alt={item.caption}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="text-[10px] font-mono text-stodio-white uppercase px-2.5 py-1 rounded-full bg-stodio-bg/80 backdrop-blur-md border border-stodio-border">
                      {item.category}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-xs text-stodio-muted font-normal">
                    {item.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CLOSING CALLOUT & CTA */}
      <section className="py-24 md:py-36 bg-stodio-bg text-center">
        <div className="max-w-3xl mx-auto px-6 md:px-12 space-y-8">
          <TagPill variant="red">Long-Term Partnerships</TagPill>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tighter text-stodio-white leading-tight">
            We don’t pitch generic decks. We build long-term relationships.
          </h2>
          <p className="text-base sm:text-lg text-stodio-muted">
            Whether you need a restaurant turnaround, an industrial group positioning, or high-altitude film production, let’s talk.
          </p>
          <div className="pt-4 flex items-center justify-center gap-4">
            <Button href="/contact" variant="red" size="lg" icon="arrow">
              Start a Conversation
            </Button>
            <Button href="/work" variant="dark" size="lg" icon="upRight">
              See Our Work
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
