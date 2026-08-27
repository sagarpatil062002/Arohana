'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, ArrowRight, Mail, Phone, MapPin, CheckCircle2 } from 'lucide-react';
import { FOOTER_NAVIGATION, SITE_METADATA } from '@/data/navigation';
import { TagPill } from '@/components/ui/TagPill';
import { ScrollReveal } from '@/components/motion/ScrollReveal';

export function Footer() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <footer className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pb-8 pt-8 sm:pt-12 text-left">
      {/* Massive Stodio Curved Light Container */}
      <ScrollReveal variant="slide-up" duration={800} className="w-full rounded-2xl sm:rounded-3xl bg-stodio-surface border border-stodio-border p-6 sm:p-10 md:p-12 lg:p-16 relative overflow-hidden shadow-sm text-left">
        {/* Subtle Ambient Radial Glow */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-stodio-red/5 rounded-full blur-3xl pointer-events-none" />

        {/* Top Block: Brand Intro & Quick Project Inquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 pb-10 sm:pb-14 border-b border-stodio-dashed border-stodio-border">
          <div className="lg:col-span-6 space-y-4 sm:space-y-6">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <div className="bg-[#A51E23] px-3 sm:px-3.5 py-1.5 rounded-full inline-flex items-center justify-center shadow-sm shrink-0">
                <Image
                  src="/images/arohana-logo.png"
                  alt="Ārohana Consultancy"
                  width={110}
                  height={20}
                  className="h-4 sm:h-5 md:h-6 w-auto max-h-4 sm:max-h-5 md:max-h-6 max-w-[90px] sm:max-w-[110px] md:max-w-[130px] object-contain"
                />
              </div>
              <span className="text-[10px] sm:text-[11px] font-mono text-stodio-muted uppercase whitespace-nowrap">
                EST. YR2020
              </span>
            </div>

            <h3 className="text-xl sm:text-3xl md:text-4xl font-normal tracking-tight text-stodio-white leading-snug break-words">
              We build brands, businesses & experiences.
            </h3>

            <p className="text-xs sm:text-base text-stodio-muted font-normal leading-relaxed max-w-lg break-words">
              Combining commercial strategy, culinary operations, high-altitude production, and boots-on-the-ground execution across India and beyond.
            </p>

            {/* Direct Contact Pills */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-2">
              <a
                href={`mailto:${SITE_METADATA.contact.email}`}
                className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white border border-stodio-border text-xs text-stodio-white hover:border-stodio-red hover:bg-stodio-red hover:text-white transition-all duration-300 ease-editorial group shadow-sm active:scale-95 whitespace-nowrap"
              >
                <Mail className="w-3.5 h-3.5 text-stodio-red group-hover:text-white transition-colors shrink-0" />
                <span>{SITE_METADATA.contact.email}</span>
                <ArrowUpRight className="w-3 h-3 text-stodio-muted group-hover:text-white transform transition-transform duration-300 ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
              </a>

              <a
                href={`tel:${SITE_METADATA.contact.phone}`}
                className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white border border-stodio-border text-xs text-stodio-white hover:border-stodio-red hover:bg-stodio-red hover:text-white transition-all duration-300 ease-editorial group shadow-sm active:scale-95 whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5 text-stodio-red group-hover:text-white transition-colors shrink-0" />
                <span>{SITE_METADATA.contact.displayPhone}</span>
                <ArrowUpRight className="w-3 h-3 text-stodio-muted group-hover:text-white transform transition-transform duration-300 ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
              </a>
            </div>
          </div>

          {/* Quick Inquiry Form */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div>
              <span className="text-xs font-mono text-stodio-red uppercase tracking-wider block mb-2 font-semibold">
                Quick Inquiry
              </span>
              <p className="text-sm text-stodio-muted">
                Have a project or consulting requirement? Leave your email to start a conversation.
              </p>
            </div>

            {submitted ? (
              <div className="p-4 rounded-2xl bg-white border border-stodio-red/50 flex items-center gap-3 text-sm text-stodio-white shadow-sm animate-fadeIn">
                <CheckCircle2 className="w-5 h-5 text-stodio-red flex-shrink-0" />
                <span>Thank you. We will reach out within 24 hours.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="relative">
                <div className="flex items-center rounded-full border border-stodio-border bg-white hover:border-stodio-red focus-within:border-stodio-red p-1.5 transition-all duration-300 ease-editorial shadow-sm">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address..."
                    className="w-full bg-transparent px-5 py-2.5 text-xs sm:text-sm text-stodio-white placeholder:text-stodio-subtle focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="w-10 h-10 rounded-full bg-stodio-red text-white flex items-center justify-center flex-shrink-0 hover:bg-stodio-redHover hover:rotate-45 active:scale-95 transition-all duration-300 ease-editorial shadow-glow"
                    aria-label="Submit inquiry"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}

            <div className="flex items-center gap-6 text-xs font-mono text-stodio-subtle uppercase">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Currently accepting select Q3/Q4 engagements
              </span>
            </div>
          </div>
        </div>

        {/* Middle Block: 3-Column Navigation Directory */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14 py-12 border-b border-stodio-dashed border-stodio-border">
          {/* Column 1: Main Pages */}
          <div className="space-y-4 md:border-l md:border-stodio-border md:pl-6">
            <span className="text-[11px] font-mono text-stodio-red uppercase tracking-wider block font-semibold">
              01 / Architecture
            </span>
            <ul className="space-y-2.5">
              {FOOTER_NAVIGATION.primary.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-stodio-muted hover:text-stodio-white hover:translate-x-1 inline-block transition-all duration-250 ease-editorial"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Featured Case Studies */}
          <div className="space-y-4 md:border-l md:border-stodio-border md:pl-6">
            <span className="text-[11px] font-mono text-stodio-red uppercase tracking-wider block font-semibold">
              02 / Featured Proof
            </span>
            <ul className="space-y-2.5">
              {FOOTER_NAVIGATION.caseStudies.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-stodio-muted hover:text-stodio-white hover:translate-x-1 inline-block transition-all duration-250 ease-editorial"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Sectors Covered */}
          <div className="space-y-4 md:border-l md:border-stodio-border md:pl-6">
            <span className="text-[11px] font-mono text-stodio-red uppercase tracking-wider block font-semibold">
              03 / Sectors
            </span>
            <ul className="space-y-2.5">
              {FOOTER_NAVIGATION.sectors.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-stodio-muted hover:text-stodio-white hover:translate-x-1 inline-block transition-all duration-250 ease-editorial"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Massive Stodio Bottom Branding Headline */}
        <div className="pt-8 sm:pt-12 pb-6 sm:pb-8 flex justify-center items-center select-none opacity-20 hover:opacity-40 transition-opacity duration-500 overflow-hidden px-4">
          <Image
            src="/images/arohana-logo.png"
            alt="Ārohana"
            width={640}
            height={115}
            className="h-8 sm:h-12 md:h-16 w-auto max-w-[80vw] max-h-8 sm:max-h-12 md:max-h-16 object-contain pointer-events-none"
          />
        </div>

        {/* Bottom Bar: Copyright, Legal & Presence */}
        <div className="pt-6 border-t border-stodio-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-stodio-subtle">
          <div>
            © {new Date().getFullYear()} Ārohana Consultancy. All rights reserved.
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3 h-3 text-stodio-red" />
              <span>Goa · Kolhapur · Delhi · Ladakh</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/contact" className="hover:text-stodio-white transition-colors duration-200">
              Contact
            </Link>
            <span>/</span>
            <Link href="/army-projects" className="hover:text-stodio-white transition-colors duration-200">
              Army Work
            </Link>
            <span>/</span>
            <Link href="/tourin" className="hover:text-stodio-white transition-colors duration-200">
              Tourin
            </Link>
            <span>/</span>
            <button
              onClick={() => window.dispatchEvent(new CustomEvent('arohana:open_admin'))}
              className="text-stodio-red hover:underline transition-colors duration-200 flex items-center gap-1 font-mono cursor-pointer"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Admin / CRM</span>
            </button>
          </div>
        </div>
      </ScrollReveal>
    </footer>
  );
}
