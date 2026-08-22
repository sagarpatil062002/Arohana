import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Quote } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { PullQuote } from '@/components/ui/PullQuote';
import { SITE_METADATA } from '@/data/navigation';

export const metadata = {
  title: SITE_METADATA.seo.about.title,
  description: SITE_METADATA.seo.about.description,
};

export default function AboutPage() {
  return (
    <article className="pb-28 bg-cream">
      {/* 1. HERO SECTION */}
      <section className="pt-8 md:pt-16 pb-20 md:pb-28 border-b border-borderWarm bg-cream">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-4xl mb-12">
            <span className="text-xs font-mono text-terracotta uppercase tracking-widest block mb-4 font-semibold">
              Founder Profile & Philosophy
            </span>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-normal text-charcoal leading-[1.1] mb-6 editorial-serif">
              I didn’t plan to build Ārohana.
            </h1>
            <p className="text-xl sm:text-2xl text-neutralGrey font-light leading-relaxed editorial-serif">
              “The road to Ārohana was anything but straight.”
            </p>
          </div>

          {/* Full-width Natural Portrait */}
          <div className="relative aspect-[16/9] md:aspect-[21/9] w-full rounded-sm border border-borderWarm overflow-hidden bg-charcoal shadow-2xl">
            <Image
              src="/images/about/madhura-portrait.jpg"
              alt="Madhura Hawal, Founder of Ārohana Consultancy"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 1200px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <span className="text-xs font-mono text-terracotta uppercase tracking-wider block font-semibold">
                  Madhura Hawal
                </span>
                <p className="text-sm text-white font-light">
                  Founder & Principal Consultant, Ārohana Consultancy
                </p>
              </div>
              <span className="text-[11px] text-borderWarm font-mono uppercase bg-charcoal/90 px-3 py-1 border border-charcoal-muted">
                Goa · Kolhapur · Delhi · Ladakh
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL ESSAY BODY */}
      <div className="max-w-4xl mx-auto px-6 md:px-12 pt-20 md:pt-28 space-y-20 md:space-y-28 text-charcoal">
        {/* Section 1: It Started With Hospitality */}
        <section className="space-y-8">
          <div className="border-b border-borderWarm pb-3 flex items-center justify-between">
            <span className="text-xs font-mono text-terracotta uppercase tracking-widest font-semibold">
              Chapter 01
            </span>
            <span className="text-xs text-neutralGrey uppercase font-mono">The Foundations</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-normal text-charcoal leading-snug editorial-serif">
            It Started With Hospitality
          </h2>

          <div className="space-y-6 text-base sm:text-lg text-neutralGrey font-light leading-relaxed">
            <p>
              My foundation was never built in a boardroom or a digital agency bullpen. It was built on the floor of kitchens, hotel banquet halls, and front-of-house service operations.
            </p>
            <p>
              After studying Hospitality Management in Muscat and earning my degree in Goa, I was fortunate to be selected as one of just 16 students across India for the prestigious Taj Management Training Programme. Alongside this, I had the honor of being selected in the Top 13 West Zone for Femina Miss India — an experience that taught me poise and stage presence under pressure, though my true passion remained grounded in operational excellence.
            </p>
            <p>
              Following my tenure in Muscat, I returned to Kolhapur to build and operate Mother India Cafe. Running an independent food and beverage establishment is an intense masterclass in commercial reality. You quickly learn that marketing is meaningless if your food costs are uncontrolled, your prep line is bottlenecked, or your service team cannot handle a rush.
            </p>
            <p>
              Later, I took on the role of Operations Head for Passcode Hospitality, overseeing renowned culinary destinations Ping’s Bia Hoi and Jamun, followed by spearheading institutional business and sales at Latambarcem Brewers across Goa and Delhi.
            </p>
          </div>

          {/* Authentic Visual Pair */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
            <div className="space-y-2">
              <div className="relative aspect-[4/3] rounded-sm border border-borderWarm overflow-hidden bg-white shadow-subtle">
                <Image
                  src="/images/about/hospitality-muscat.jpg"
                  alt="Hospitality roots in Muscat and Taj Management"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <p className="text-[11px] text-neutralGrey italic">
                Early operational training: Learning service choreography and kitchen discipline.
              </p>
            </div>
            <div className="space-y-2">
              <div className="relative aspect-[4/3] rounded-sm border border-borderWarm overflow-hidden bg-white shadow-subtle">
                <Image
                  src="/images/about/mother-india-cafe.jpg"
                  alt="Mother India Cafe Kolhapur"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <p className="text-[11px] text-neutralGrey italic">
                Mother India Cafe: The unvarnished realities of margins, staff management, and suppliers.
              </p>
            </div>
          </div>
        </section>

        {/* Pull Quote 1 */}
        <PullQuote
          quote="Running a kitchen teaches you what spreadsheets never will: margins, staff, supplier negotiations, and the courage to make real-time decisions under pressure."
          author="Madhura Hawal"
          role="Founder"
        />

        {/* Section 2: There Were a Few Unexpected Detours */}
        <section className="space-y-8">
          <div className="border-b border-borderWarm pb-3 flex items-center justify-between">
            <span className="text-xs font-mono text-terracotta uppercase tracking-widest font-semibold">
              Chapter 02
            </span>
            <span className="text-xs text-neutralGrey uppercase font-mono">The Pivot</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-normal text-charcoal leading-snug editorial-serif">
            There Were a Few Unexpected Detours
          </h2>

          <div className="space-y-6 text-base sm:text-lg text-neutralGrey font-light leading-relaxed">
            <p>
              When COVID struck, the hospitality sector ground to an immediate halt. Dining rooms emptied, kitchens closed, and the entire landscape of physical experiences was disrupted overnight.
            </p>
            <p>
              That disruption forced a fundamental reinvention. Business owners began reaching out not just for social media help, but for answers on how to reposition, communicate with customers in crisis, rework menus for delivery, and protect cash flow.
            </p>
            <p>
              What started as advisory support for stressed restaurateurs gradually evolved into a disciplined consultancy practice. I realized that my commercial hospitality background gave me a unique vantage point: I could analyze a business from the cash register and kitchen pass outward, rather than relying on abstract marketing jargon.
            </p>
          </div>

          {/* Understated Personal/Work Visual */}
          <div className="relative aspect-[16/9] rounded-sm border border-borderWarm overflow-hidden bg-white shadow-subtle">
            <Image
              src="/images/about/covid-pivot.jpg"
              alt="Transition from hospitality disruption to strategic advisory"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 800px"
            />
            <div className="absolute bottom-4 left-4 text-[11px] text-white bg-charcoal/90 px-3 py-1 border border-borderWarm">
              2020 Pivot: Rebuilding brand narratives and operational systems from the ground up.
            </div>
          </div>
        </section>

        {/* Section 3: And Then, The Work Got Interesting */}
        <section className="space-y-8">
          <div className="border-b border-borderWarm pb-3 flex items-center justify-between">
            <span className="text-xs font-mono text-terracotta uppercase tracking-widest font-semibold">
              Chapter 03
            </span>
            <span className="text-xs text-neutralGrey uppercase font-mono">Expanding Horizons</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-normal text-charcoal leading-snug editorial-serif">
            And Then, The Work Got Interesting
          </h2>

          <div className="space-y-6 text-base sm:text-lg text-neutralGrey font-light leading-relaxed">
            <p>
              As the practice grew, our engagements rapidly expanded beyond standard digital marketing into restaurants, luxury resorts, real estate developments, healthcare institutions, and consumer brands.
            </p>
            <p>
              Then came the chapter that would deeply define Ārohana’s identity: working in Ladakh and executing specialized communication, publication design, and documentary production connected with 14 Corps, Fire & Fury Corps, Operation Sadbhavana, and Operation Sampark, later extending to Western Command and 12 Rashtriya Rifles under Delta Force.
            </p>
            <p>
              Filming at 14,000 feet, working with border homestay owners, and translating sensitive women’s health programs into bilingual illustrated guides across remote Himalayan villages required an entirely different level of logistical preparation, cultural humility, and narrative discipline.
            </p>
          </div>

          {/* Approved Field Visuals */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
            <div className="space-y-2">
              <div className="relative aspect-[4/3] rounded-sm border border-borderWarm overflow-hidden bg-white shadow-subtle">
                <Image
                  src="/images/about/ladakh-field.jpg"
                  alt="Madhura directing on-ground projects in Ladakh"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <p className="text-[11px] text-neutralGrey italic">
                Ladakh Fieldwork: On-ground documentary filming and community workshops.
              </p>
            </div>
            <div className="space-y-2">
              <div className="relative aspect-[4/3] rounded-sm border border-borderWarm overflow-hidden bg-white shadow-subtle">
                <Image
                  src="/images/about/passcode-ops.jpg"
                  alt="Institutional and production leadership"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <p className="text-[11px] text-neutralGrey italic">
                Production leadership: Managing multifaceted teams across complex physical terrains.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: Where Ārohana Stands Today */}
        <section className="space-y-8">
          <div className="border-b border-borderWarm pb-3 flex items-center justify-between">
            <span className="text-xs font-mono text-terracotta uppercase tracking-widest font-semibold">
              Chapter 04
            </span>
            <span className="text-xs text-neutralGrey uppercase font-mono">Today</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-normal text-charcoal leading-snug editorial-serif">
            Where Ārohana Stands Today
          </h2>

          <div className="space-y-6 text-base sm:text-lg text-neutralGrey font-light leading-relaxed">
            <p>
              Today, Ārohana stands for clear thinking, sector-aware strategy, strong creative work, and disciplined execution.
            </p>
            <p>
              The business category may change — from a multi-vertical industrial casting group to an experiential pan-Asian restaurant, a clinical dermatology practice, or a high-altitude expedition brand — but the fundamental rigor never changes.
            </p>
            <p>
              A client may approach us with a brand question, a commercial bottleneck, or an operational challenge that isn’t working. We assemble the right strategy, communication, creative direction, and production around what the business actually needs to thrive.
            </p>
          </div>

          {/* Third-person Credibility Paragraph */}
          <div className="p-8 bg-white border border-borderWarm rounded-sm space-y-3 mt-8 shadow-subtle">
            <span className="text-[10px] font-mono text-terracotta uppercase tracking-widest block font-semibold">
              Professional Background & Perspective
            </span>
            <p className="text-sm text-neutralGrey font-light leading-relaxed">
              Madhura Hawal brings over a decade of hybrid experience across enterprise hospitality management (Taj Group alumni, Passcode Hospitality, Passcode & Latambarcem sales), independent restaurant entrepreneurship, strategic digital brand growth, and high-altitude documentary film production. She advises founders, family business leaders, and institutions across India on brand positioning, operational systems, and narrative execution.
            </p>
          </div>
        </section>

        {/* 3. CLOSING SECTION */}
        <section className="pt-12 border-t border-borderWarm text-center space-y-8">
          <div className="max-w-2xl mx-auto space-y-4">
            <p className="text-2xl sm:text-3xl font-normal text-charcoal editorial-serif">
              “A brand is only as strong as the thinking behind it.”
            </p>
            <p className="text-neutralGrey text-base font-light">
              If you’re building something worth building, let’s talk.
            </p>
          </div>

          <div>
            <Button href="/contact" size="lg">
              <span>Start a conversation</span>
            </Button>
          </div>
        </section>
      </div>
    </article>
  );
}
