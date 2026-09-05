'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export interface ServiceItem {
  num: string;
  title: string;
  tags: string[];
  image: string;
  alt: string;
  description: string;
  href: string;
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    num: '1',
    title: 'Digital Brand Growth',
    tags: [
      'Brand Systems',
      'Positioning',
      'Website Architecture',
      'Performance Marketing',
      'Conversion Strategy',
    ],
    image: '/images/services/digital-growth.jpg',
    alt: 'Digital brand systems and architecture showcase',
    description:
      'Architecting end-to-end digital infrastructure — brand positioning, visual identity, customer acquisition, content velocity, and revenue pipelines designed for market authority.',
    href: '/services#digital',
  },
  {
    num: '2',
    title: 'Hospitality Consulting',
    tags: [
      'Concept & Narrative',
      'Menu Architecture',
      'Service Journey',
      'Repeat Strategy',
      'Unit Economics',
    ],
    image: '/images/services/hospitality-consulting.jpg',
    alt: 'Hospitality dining and experiential space design',
    description:
      'Transformative advisory for luxury hospitality, boutique resorts, and experiential dining — aligning operational rhythm, menu engineering, and staff culture with emotional narrative.',
    href: '/services#hospitality',
  },
  {
    num: '3',
    title: 'Content & Brand Production',
    tags: [
      'Film Direction',
      'Architectural Stills',
      'Documentary Narratives',
      'Post-Production',
      'Asset Libraries',
    ],
    image: '/images/services/content-production.jpg',
    alt: 'Cinematic brand production and editorial cinematography',
    description:
      'Cinematic brand storytelling, high-precision visual assets, and documentary films designed to alter perception, command cultural credibility, and endure over decades.',
    href: '/services#content',
  },
  {
    num: '4',
    title: 'Special & Field Projects',
    tags: [
      'High-Altitude Fieldwork',
      'Military Documentation',
      'Civic Initiatives',
      'Ladakh Briefs',
      'On-ground Execution',
    ],
    image: '/images/home/strip-army.jpg',
    alt: 'Special field operations with Indian Army and remote communities',
    description:
      'Deploying communication, documentary filmmaking, and operational initiatives across complex and austere environments — including landmark collaborations with the Indian Army.',
    href: '/indian-army-projects',
  },
];

// Backwards-compatible export alias for any legacy imports
export const EDITORIAL_SERVICES = SERVICES_DATA;
export type EditorialService = ServiceItem;

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.service-card-img').forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 1 },
          {
            scale: 1.08,
            ease: 'none',
            scrollTrigger: {
              trigger: el.parentElement,
              start: 'top 85%',
              end: 'bottom 15%',
              scrub: 0.6,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#f5f5f3] py-8 sm:py-12 md:py-16"
      style={{ overflow: 'visible' }}
    >
      <div className="w-full max-w-[1520px] mx-auto px-3 sm:px-6 lg:px-10" style={{ overflow: 'visible' }}>
        <div className="relative w-full bg-black text-white rounded-2xl sm:rounded-3xl lg:rounded-[2.5rem] px-4 py-6 sm:px-8 sm:py-10 md:px-12 md:py-14 lg:px-16 lg:py-16" style={{ overflow: 'visible' }}>
          {/* Section Header */}
          <div className="flex items-center justify-between w-full pb-4 sm:pb-6 border-b border-white/10 mb-6 sm:mb-10 md:mb-12">
            <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium text-white tracking-tight leading-none">
              Services
            </h2>
            <div className="hidden sm:flex items-center justify-between w-[140px] md:w-[220px] lg:w-[320px] text-white/45 text-sm md:text-base select-none">
              <span>×</span>
              <span>×</span>
              <span>×</span>
              <span>×</span>
            </div>
            <div className="text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-mono sm:font-sans font-medium text-white tracking-tight leading-none">
              (04)
            </div>
          </div>

          {/* Sticky stacking cards — overflow:visible required for sticky to work */}
          <div className="flex flex-col w-full relative" style={{ overflow: 'visible' }}>
            {SERVICES_DATA.map((item, idx) => {
              const isLast = idx === SERVICES_DATA.length - 1;
              return (
                <div
                  key={item.num}
                  className="w-full bg-black services-stacking-card"
                  style={{
                    position: 'sticky',
                    top: '18vh',
                    zIndex: idx + 1,
                    paddingTop: '1.5rem',
                    paddingBottom: isLast ? '3rem' : '7rem',
                    boxSizing: 'border-box',
                  }}
                >
                  {/* Top Divider */}
                  <div className="w-full h-px bg-white/[0.08] mb-5 sm:mb-8" />

                  {/* 2-column Grid on Desktop, Single Column Stack on Mobile */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-16 items-start w-full">
                    {/* Left Column: Number, Title, Tags, CTA */}
                    <div className="flex flex-col items-start justify-start w-full">
                      <div className="flex items-start sm:items-center gap-2.5 sm:gap-3.5">
                        <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#f3350c] text-white flex items-center justify-center text-[11px] sm:text-xs font-bold leading-none shrink-0 mt-0.5 sm:mt-0">
                          {item.num}
                        </div>
                        <h3 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-[#f0eee6] tracking-tight leading-snug">
                          {item.title}
                        </h3>
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5 sm:gap-2 max-w-full lg:max-w-[400px] mt-4 sm:mt-6">
                        {item.tags.map((tag) => (
                          <div
                            key={tag}
                            className="px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full bg-[#19191c] text-[#8c8c93] text-xs font-medium border border-white/5 tracking-wide whitespace-nowrap"
                          >
                            {tag}
                          </div>
                        ))}
                      </div>

                      {/* CTA on last card for desktop */}
                      {isLast && (
                        <div className="mt-6 sm:mt-8 hidden lg:block">
                          <Link
                            href="/contact"
                            className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white text-black font-semibold text-xs sm:text-sm tracking-tight shadow-[0_8px_24px_rgba(0,0,0,0.3)] hover:bg-[#f3350c] hover:text-white transition-all duration-200 active:scale-95"
                          >
                            <span>Get in touch</span>
                            <span className="w-1.5 h-1.5 rounded-full bg-[#f3350c] group-hover:bg-white inline-block" />
                          </Link>
                        </div>
                      )}
                    </div>

                    {/* Right Column: Image with Parallax Scale Scrub and Description */}
                    <div className="flex flex-col items-start w-full">
                      <div className="relative w-full max-w-full lg:max-w-[460px] aspect-[16/9] rounded-xl sm:rounded-2xl overflow-hidden bg-[#161618] border border-white/10 shadow-[0_12px_36px_rgba(0,0,0,0.6)] isolate">
                        <Image
                          src={item.image}
                          alt={item.alt}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 460px"
                          className="service-card-img object-cover w-full h-full transition-transform duration-500 ease-out"
                        />
                      </div>
                      <div className="w-full max-w-full lg:max-w-[460px] mt-3 sm:mt-4">
                        <p className="text-xs sm:text-sm text-[#8c8c93] leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      {/* CTA on last card for mobile */}
                      {isLast && (
                        <div className="mt-5 sm:mt-6 block lg:hidden">
                          <Link
                            href="/contact"
                            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white text-black font-semibold text-xs tracking-tight shadow-[0_8px_24px_rgba(0,0,0,0.3)] hover:bg-[#f3350c] hover:text-white transition-all duration-200 active:scale-95"
                          >
                            <span>Get in touch</span>
                            <span className="w-1.5 h-1.5 rounded-full bg-[#f3350c] inline-block" />
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
