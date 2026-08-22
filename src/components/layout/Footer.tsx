'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUp, ArrowUpRight, Mail, Phone, MapPin } from 'lucide-react';
import { FOOTER_NAVIGATION, SITE_METADATA } from '@/data/navigation';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-cream-alt border-t border-borderWarm text-neutralGrey pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Brand Master Pitch & Primary Conversion Callout */}
        <div className="pb-16 border-b border-borderWarm grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <span className="text-xs font-mono text-terracotta uppercase tracking-widest block mb-3 font-semibold">
              Ārohana Consultancy
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-charcoal tracking-tight leading-tight editorial-serif max-w-2xl">
              We build brands, businesses & experiences.
            </h2>
            <p className="text-sm md:text-base text-neutralGrey mt-4 max-w-xl font-light leading-relaxed">
              Combining commercial thinking, sector experience, digital execution, hospitality consulting, and on-ground production across India and high-altitude frontiers.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-charcoal-button text-white text-xs font-medium uppercase tracking-widest hover:bg-terracotta hover:text-white rounded-full transition-all duration-300 shadow-subtle group"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight className="w-4 h-4 text-terracotta group-hover:text-white transition-colors" />
            </Link>
            <Link
              href="/work"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white border border-borderWarm text-charcoal text-xs font-medium uppercase tracking-widest hover:bg-peach hover:border-terracotta/40 rounded-full transition-all duration-300"
            >
              <span>Explore Selected Work</span>
            </Link>
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 border-b border-borderWarm">
          {/* Column 1: Core Navigation */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-charcoal mb-6 font-mono">
              Navigation
            </h4>
            <ul className="space-y-3">
              {FOOTER_NAVIGATION.primary.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-xs text-neutralGrey hover:text-terracotta transition-colors flex items-center gap-1 group"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3 h-3 text-terracotta opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Featured Case Studies */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-charcoal mb-6 font-mono">
              Featured Case Studies
            </h4>
            <ul className="space-y-3">
              {FOOTER_NAVIGATION.caseStudies.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-xs text-neutralGrey hover:text-terracotta transition-colors flex items-center gap-1 group"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3 h-3 text-terracotta opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Sector Experience */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-charcoal mb-6 font-mono">
              Sector Expertise
            </h4>
            <ul className="space-y-3">
              {FOOTER_NAVIGATION.sectors.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-xs text-neutralGrey hover:text-terracotta transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Direct Contact & Office Presence */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-charcoal mb-6 font-mono">
              Direct Contact
            </h4>
            <div className="space-y-4 text-xs text-neutralGrey">
              <div>
                <span className="text-[10px] text-neutralGrey uppercase tracking-wider block mb-1">
                  Inquiries & Strategy
                </span>
                <a
                  href={`mailto:${SITE_METADATA.contact.email}`}
                  className="text-charcoal hover:text-terracotta transition-colors flex items-center gap-2 font-mono"
                >
                  <Mail className="w-3.5 h-3.5 text-terracotta" />
                  <span>{SITE_METADATA.contact.email}</span>
                </a>
              </div>

              <div>
                <span className="text-[10px] text-neutralGrey uppercase tracking-wider block mb-1">
                  Telephone
                </span>
                <a
                  href={`tel:${SITE_METADATA.contact.phone}`}
                  className="text-charcoal hover:text-terracotta transition-colors flex items-center gap-2 font-mono"
                >
                  <Phone className="w-3.5 h-3.5 text-terracotta" />
                  <span>{SITE_METADATA.contact.displayPhone}</span>
                </a>
              </div>

              <div className="pt-2">
                <span className="text-[10px] text-neutralGrey uppercase tracking-wider block mb-1">
                  Operational Presence
                </span>
                <p className="flex items-center gap-2 text-charcoal">
                  <MapPin className="w-3.5 h-3.5 text-terracotta flex-shrink-0" />
                  <span>{SITE_METADATA.contact.presence}</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-neutralGrey gap-4">
          <p>
            © {new Date().getFullYear()} Ārohana Consultancy. All rights reserved. Proprietary Static Portfolio.
          </p>

          <div className="flex items-center gap-6">
            <Link href="/indian-army-projects" className="hover:text-terracotta transition-colors">
              Army Engagements
            </Link>
            <Link href="/tourin" className="hover:text-terracotta transition-colors">
              Tourin
            </Link>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 text-charcoal hover:text-terracotta transition-colors font-medium"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5 text-terracotta" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
