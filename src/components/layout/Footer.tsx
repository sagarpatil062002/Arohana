'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Mail, Phone, MapPin, CheckCircle2 } from 'lucide-react';
import { SITE_METADATA } from '@/data/navigation';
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
    <footer className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pb-6 pt-4 sm:pt-6 text-left">
      {/* Compact Stodio Curved Container */}
      <ScrollReveal variant="slide-up" duration={700} className="w-full rounded-2xl sm:rounded-3xl bg-stodio-surface border border-stodio-border p-6 sm:p-8 md:p-10 relative overflow-hidden shadow-sm text-left">
        {/* Subtle Ambient Radial Glow */}
        <div className="absolute top-0 right-1/4 w-80 h-80 bg-stodio-red/5 rounded-full blur-3xl pointer-events-none" />

        {/* Top Block: Brand Intro & Quick Project Inquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 pb-8 sm:pb-10 border-b border-stodio-dashed border-stodio-border">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2 sm:gap-4">
              <Link href="/" className="inline-flex items-center select-none shrink-0 hover:opacity-85 transition-opacity py-0.5">
                <Image
                  src="/images/arohana-logo.png"
                  alt="Ārohana Consultancy"
                  width={130}
                  height={26}
                  className="h-5 sm:h-6 w-auto max-h-6 max-w-[125px] object-contain"
                />
              </Link>
              <span className="text-[10px] sm:text-[11px] font-mono text-stodio-muted uppercase whitespace-nowrap pl-2 border-l border-stodio-border">
                EST. YR2020
              </span>
            </div>

            <h3 className="text-lg sm:text-2xl md:text-3xl font-semibold tracking-tight text-stodio-white leading-snug break-words">
              We build brands, businesses & experiences.
            </h3>

            <p className="text-xs sm:text-sm text-stodio-muted font-normal leading-relaxed max-w-lg break-words">
              Combining commercial strategy, culinary operations, high-altitude production, and boots-on-the-ground execution across India and beyond.
            </p>

            {/* Direct Contact Pills */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-1">
              <a
                href={`mailto:${SITE_METADATA.contact.email}`}
                className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-white border border-stodio-border text-xs text-stodio-white hover:border-stodio-red hover:bg-stodio-red hover:text-white transition-all duration-300 ease-editorial group shadow-sm active:scale-95 whitespace-nowrap"
              >
                <Mail className="w-3.5 h-3.5 text-stodio-red group-hover:text-white transition-colors shrink-0" />
                <span>{SITE_METADATA.contact.email}</span>
                <ArrowUpRight className="w-3 h-3 text-stodio-muted group-hover:text-white transform transition-transform duration-300 ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
              </a>

              <a
                href={`tel:${SITE_METADATA.contact.phone}`}
                className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-white border border-stodio-border text-xs text-stodio-white hover:border-stodio-red hover:bg-stodio-red hover:text-white transition-all duration-300 ease-editorial group shadow-sm active:scale-95 whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5 text-stodio-red group-hover:text-white transition-colors shrink-0" />
                <span>{SITE_METADATA.contact.displayPhone}</span>
                <ArrowUpRight className="w-3 h-3 text-stodio-muted group-hover:text-white transform transition-transform duration-300 ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
              </a>
            </div>
          </div>

          {/* Quick Inquiry Form */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
            <div>
              <span className="text-xs font-mono text-stodio-red uppercase tracking-wider block mb-1.5 font-semibold">
                Quick Inquiry
              </span>
              <p className="text-xs sm:text-sm text-stodio-muted">
                Have a project or consulting requirement? Leave your email to start a conversation.
              </p>
            </div>

            {submitted ? (
              <div className="p-3.5 rounded-2xl bg-white border border-stodio-red/50 flex items-center gap-2.5 text-xs sm:text-sm text-stodio-white shadow-sm animate-fadeIn">
                <CheckCircle2 className="w-4 h-4 text-stodio-red flex-shrink-0" />
                <span>Thank you. We will reach out within 24 hours.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="relative">
                <div className="flex items-center rounded-full border border-stodio-border bg-white hover:border-stodio-red focus-within:border-stodio-red p-1 transition-all duration-300 ease-editorial shadow-sm">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address..."
                    className="w-full bg-transparent px-4 py-2 text-xs sm:text-sm text-stodio-white placeholder:text-stodio-subtle focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="w-8 sm:w-9 h-8 sm:h-9 rounded-full bg-stodio-red text-white flex items-center justify-center flex-shrink-0 hover:bg-stodio-redHover hover:rotate-45 active:scale-95 transition-all duration-300 ease-editorial shadow-glow"
                    aria-label="Submit inquiry"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}

            <div className="flex items-center gap-4 text-[11px] font-mono text-stodio-subtle uppercase">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Currently accepting select Q3/Q4 engagements
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright, Legal & Presence */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-stodio-subtle">
          <div>
            © {new Date().getFullYear()} Ārohana Consultancy. All rights reserved.
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3 h-3 text-stodio-red" />
              <span>Goa · Kolhapur · Delhi · Ladakh</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-3 gap-y-1.5">
            <Link href="/about" className="hover:text-stodio-white transition-colors duration-200">
              About
            </Link>
            <span>/</span>
            <Link href="/services" className="hover:text-stodio-white transition-colors duration-200">
              Services
            </Link>
            <span>/</span>
            <Link href="/work" className="hover:text-stodio-white transition-colors duration-200">
              Work
            </Link>
            <span>/</span>
            <Link href="/indian-army-projects" className="hover:text-stodio-white transition-colors duration-200">
              Army Work
            </Link>
            <span>/</span>
            <Link href="/tourin" className="hover:text-stodio-white transition-colors duration-200">
              Tourin
            </Link>
            <span>/</span>
            <Link href="/contact" className="hover:text-stodio-white transition-colors duration-200">
              Contact
            </Link>
            <span>/</span>
            <button
              onClick={() => window.dispatchEvent(new CustomEvent('arohana:open_admin'))}
              className="text-stodio-red hover:underline transition-colors duration-200 flex items-center gap-1 font-mono cursor-pointer"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Admin</span>
            </button>
          </div>
        </div>
      </ScrollReveal>
    </footer>
  );
}
