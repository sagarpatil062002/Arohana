import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Compass, Shield, Flame } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SectorBand } from '@/components/ui/SectorBand';
import { LogoStrip } from '@/components/ui/LogoStrip';
import { CaseStudyCard } from '@/components/work/CaseStudyCard';
import { HeroVideoPlayer } from '@/components/home/HeroVideoPlayer';
import { CASE_STUDIES } from '@/data/case-studies';
import { SERVICE_PILLARS } from '@/data/services';
import { TOURIN_PHILOSOPHY } from '@/data/tourin';
import { SITE_METADATA } from '@/data/navigation';

export const metadata = {
  title: SITE_METADATA.seo.home.title,
  description: SITE_METADATA.seo.home.description,
};

export default function HomePage() {
  return (
    <div className="space-y-0">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center justify-center pb-20 md:pb-28 pt-8 md:pt-16 border-b border-borderWarm bg-cream overflow-hidden">
        {/* Subtle Warm Gradient & Grid */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-peach/60 via-cream to-cream-alt/40 pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#E5E0D840_1px,transparent_1px),linear-gradient(to_bottom,#E5E0D840_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
          <div className="max-w-4xl">
            {/* Superhead Tag */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-white/90 border border-borderWarm rounded-full mb-8 shadow-subtle">
              <span className="w-2 h-2 rounded-full bg-terracotta animate-pulse" />
              <span className="text-[11px] font-mono tracking-widest uppercase text-charcoal font-medium">
                Strategy · Production · Hospitality · Execution
              </span>
            </div>

            {/* Master H1 Headline */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-normal tracking-tight text-charcoal leading-[1.08] mb-8 editorial-serif text-balance">
              We build brands, businesses & experiences.
            </h1>

            {/* Supporting Copy */}
            <p className="text-lg sm:text-xl md:text-2xl text-neutralGrey font-light leading-relaxed mb-10 max-w-3xl">
              Ārohana brings together business thinking, creative communication and execution — from digital brand growth and content to hospitality consulting and complex on-ground projects.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Button href="/contact" size="lg">
                <span>Start a conversation</span>
              </Button>
              <Button href="/work" variant="secondary" size="lg">
                <span>See our work</span>
              </Button>
            </div>
          </div>

          {/* Hero Media Showcase: Interactive Looping Montage Video with Mobile Fallback */}
          <div className="mt-16 md:mt-24">
            <HeroVideoPlayer
              poster="/images/home/hero-poster.jpg"
              videoSrc="/videos/hero-montage.mp4"
              caption="Documentary filmmaking in Ladakh · Industrial casting facilities · Pan-Asian dining operations · Regimental publications · Experiential tourism."
            />
          </div>
        </div>
      </section>

      {/* 2. SECTION: A POINT OF VIEW */}
      <section className="py-24 md:py-36 border-b border-borderWarm bg-cream-alt/40">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Column: Editorial Point of View */}
            <div className="lg:col-span-7 space-y-8">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-terracotta uppercase tracking-widest font-semibold">
                <span>01</span>
                <span className="text-borderWarm">/</span>
                <span>Our Point of View</span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-charcoal leading-tight editorial-serif">
                “Some businesses need better marketing. Others need a better way of thinking about the business itself.”
              </h2>

              <div className="space-y-5 text-base md:text-lg text-neutralGrey font-light leading-relaxed">
                <p>
                  Most creative agencies start and end with campaigns, posts, and aesthetic treatments. But when a restaurant is bleeding margins, an industrial group has confusing vertical messaging, or a high-altitude initiative requires sensitive local adoption, marketing templates fall apart.
                </p>
                <p>
                  Ārohana works at the intersection where commercial reality and creative execution meet. We combine business-side hospitality experience, sector-specific insight, and disciplined on-ground production to solve root challenges — making businesses clearer, more credible, and commercially resilient.
                </p>
              </div>

              <div className="pt-4">
                <Button href="/about" variant="editorial" size="sm">
                  <span>Read the founder story & philosophy</span>
                </Button>
              </div>
            </div>

            {/* Right Column: Founder / Field Editorial Visual */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] rounded-sm overflow-hidden border border-borderWarm bg-white group shadow-subtle">
                <Image
                  src="/images/home/madhura-editorial.jpg"
                  alt="Madhura Hawal directing on-ground in the field"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-5 left-5 right-5">
                  <span className="text-[10px] font-mono text-terracotta uppercase tracking-widest block mb-1 font-semibold">
                    Madhura Hawal · Founder
                  </span>
                  <p className="text-xs text-white italic font-light">
                    On-ground direction and field execution across remote Himalayan and commercial environments.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SECTION: THREE WAYS WE WORK */}
      <section className="py-24 md:py-36 border-b border-borderWarm bg-cream">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <SectionHeading
            number="02"
            tag="Core Offerings"
            title="Three ways we work with businesses."
            subtitle="Tailored specialist capability structured around the actual commercial requirement — from continuous brand growth to operational consulting and standalone film production."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICE_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="group bg-white hover:bg-peach border border-borderWarm hover:border-terracotta/50 transition-all duration-500 flex flex-col justify-between overflow-hidden shadow-subtle hover:shadow-hover"
              >
                {/* Visual Thumbnail */}
                <div className="relative aspect-[16/10] overflow-hidden bg-charcoal">
                  <Image
                    src={pillar.image}
                    alt={pillar.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute top-4 left-4 bg-white/95 px-3 py-1 border border-borderWarm text-xs font-mono text-terracotta font-semibold">
                    {pillar.number}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-8 flex flex-col flex-grow justify-between">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-normal text-charcoal mb-3 group-hover:text-terracotta transition-colors editorial-serif">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-neutralGrey font-light leading-relaxed mb-6">
                      {pillar.description}
                    </p>

                    {/* Snapshot Capabilities */}
                    <div className="space-y-2 mb-6">
                      <span className="text-[10px] font-mono text-terracotta uppercase tracking-widest block font-semibold">
                        Key Capabilities:
                      </span>
                      <ul className="text-xs text-charcoal space-y-1">
                        {pillar.capabilities.slice(0, 5).map((cap) => (
                          <li key={cap} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-terracotta" />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-borderWarm">
                    <Link
                      href="/services"
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-charcoal group-hover:text-terracotta transition-colors"
                    >
                      <span>Explore Capabilities & Engagement</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-terracotta" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SECTION: SELECTED WORK */}
      <section className="py-24 md:py-36 border-b border-borderWarm bg-cream-alt/30">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="text-xs font-mono text-terracotta uppercase tracking-widest mb-3 block font-semibold">
                03 / Proven Outcomes
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-charcoal editorial-serif">
                A few businesses we’ve helped shape, communicate or build.
              </h2>
            </div>
            <Button href="/work" variant="secondary" size="md">
              <span>View all projects & directory</span>
            </Button>
          </div>

          {/* 6 Case Study Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CASE_STUDIES.map((cs, idx) => (
              <CaseStudyCard key={cs.slug} caseStudy={cs} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. SECTION: WHERE OUR EXPERIENCE SITS (SECTOR BAND) */}
      <SectorBand />

      {/* 6. SECTION: BRANDS AND ORGANISATIONS WE'VE WORKED WITH */}
      <LogoStrip />

      {/* 7. SECTION: THE WORK THAT DOESN'T FIT A STANDARD AGENCY BOX */}
      <section className="py-24 md:py-36 border-b border-borderWarm bg-cream-alt/50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-3xl mb-16">
            <span className="text-xs font-mono text-terracotta uppercase tracking-widest mb-3 block font-semibold">
              Specialist Frontiers
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-charcoal leading-tight editorial-serif mb-6">
              The work that doesn’t fit a standard agency box.
            </h2>
            <p className="text-base sm:text-lg text-neutralGrey font-light leading-relaxed">
              From remote-community initiatives in Ladakh to films and communication projects for the Indian Army, where environment, audience and responsibility required fundamentally different preparation, confidentiality, and on-ground discipline.
            </p>
          </div>

          {/* 3-Image Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="group bg-white hover:bg-peach border border-borderWarm overflow-hidden shadow-subtle transition-all">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/home/strip-she.jpg"
                  alt="SHE Community Initiative Ladakh"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-4 border-t border-borderWarm">
                <span className="text-[10px] font-mono text-terracotta uppercase block mb-1 font-semibold">
                  Community Health & Naming
                </span>
                <p className="text-sm font-medium text-charcoal">SHE Initiative — 8 Remote Villages</p>
              </div>
            </div>

            <div className="group bg-white hover:bg-peach border border-borderWarm overflow-hidden shadow-subtle transition-all">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/home/strip-sampark.jpg"
                  alt="Operation Sampark Border Homestays"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-4 border-t border-borderWarm">
                <span className="text-[10px] font-mono text-terracotta uppercase block mb-1 font-semibold">
                  Hospitality Capacity Building
                </span>
                <p className="text-sm font-medium text-charcoal">Operation Sampark — Homestay Training</p>
              </div>
            </div>

            <div className="group bg-white hover:bg-peach border border-borderWarm overflow-hidden shadow-subtle transition-all">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/home/strip-army.jpg"
                  alt="Indian Army Publication & Shoot"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-4 border-t border-borderWarm">
                <span className="text-[10px] font-mono text-terracotta uppercase block mb-1 font-semibold">
                  Ceremony Shoot & Publications
                </span>
                <p className="text-sm font-medium text-charcoal">Western Command & Regimental Books</p>
              </div>
            </div>
          </div>

          <div>
            <Button href="/indian-army-projects" variant="primary" size="md">
              <span>Explore selected Indian Army projects</span>
            </Button>
          </div>
        </div>
      </section>

      {/* 8. SECTION: TOURIN PREVIEW */}
      <section className="py-24 md:py-36 border-b border-borderWarm bg-cream relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-peach border border-terracotta/30 text-[11px] font-mono text-terracotta uppercase tracking-widest font-semibold rounded-full">
                <Compass className="w-3.5 h-3.5" />
                <span>Owned Brand</span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-charcoal leading-tight editorial-serif">
                And then there is Tourin.
              </h2>

              <p className="text-base sm:text-lg text-neutralGrey font-light leading-relaxed">
                Tourin creates thoughtful, experiential journeys for travellers who want more than a checklist of sights — beginning with Ladakh. Built from lived experience, cultural familiarity, and unhurried pacing rather than generic tourist circuits.
              </p>

              <div className="p-4 bg-white border border-borderWarm text-xs text-neutralGrey font-light leading-relaxed shadow-subtle">
                <span className="text-terracotta font-mono font-semibold block mb-1">
                  Verified Track Record:
                </span>
                {TOURIN_PHILOSOPHY.proofText}
              </div>

              <div className="pt-2 flex flex-wrap gap-4">
                <Button href="/tourin" variant="primary">
                  <span>Explore Tourin</span>
                </Button>
                <Button href="/contact?interest=tourin" variant="secondary">
                  <span>Talk to us about a journey</span>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="relative aspect-[3/4] overflow-hidden rounded-sm border border-borderWarm shadow-subtle">
                  <Image
                    src="/images/tourin/tourin-hero.jpg"
                    alt="Tourin Ladakh human landscape"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </div>
                <div className="relative aspect-[3/4] overflow-hidden rounded-sm border border-borderWarm mt-8 shadow-subtle">
                  <Image
                    src="/images/tourin/tourin-1.jpg"
                    alt="Tourin Ladakh mountain culture"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA SECTION */}
      <section className="py-24 md:py-36 bg-peach/50 border-t border-borderWarm relative">
        <div className="max-w-5xl mx-auto px-6 md:px-12 text-center space-y-8">
          <span className="text-xs font-mono text-terracotta uppercase tracking-widest block font-semibold">
            Let’s Build Together
          </span>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-normal text-charcoal leading-editorial editorial-serif max-w-3xl mx-auto text-balance">
            If you’re building something serious, let’s talk about what it actually needs.
          </h2>

          <p className="text-base sm:text-lg text-neutralGrey font-light max-w-2xl mx-auto leading-relaxed">
            Whether you need ongoing digital brand direction, hospitality menu and operational turnaround, high-impact film production, or a hybrid partnership.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="/contact" size="lg">
              <span>Start a conversation</span>
            </Button>
            <Button href={`mailto:${SITE_METADATA.contact.email}`} variant="secondary" size="lg">
              <span>Email the founder directly</span>
            </Button>
          </div>

          <div className="pt-8 text-xs font-mono text-neutralGrey">
            <span>Direct Inquiries: </span>
            <a href={`mailto:${SITE_METADATA.contact.email}`} className="text-terracotta hover:underline font-medium">
              {SITE_METADATA.contact.email}
            </a>
            <span className="mx-2">·</span>
            <a href={`tel:${SITE_METADATA.contact.phone}`} className="text-charcoal hover:text-terracotta font-medium">
              {SITE_METADATA.contact.displayPhone}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
