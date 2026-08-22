'use client';

import React from 'react';
import Link from 'next/link';
import { X, ArrowRight, Phone, Mail, Compass } from 'lucide-react';
import { MAIN_NAVIGATION, SITE_METADATA } from '@/data/navigation';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-cream/98 backdrop-blur-2xl flex flex-col justify-between p-6 sm:p-10 animate-fadeIn overflow-y-auto">
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-borderWarm pb-6">
        <Link href="/" onClick={onClose} className="flex flex-col">
          <span className="text-xl font-normal tracking-wide text-charcoal editorial-serif">
            ĀROHANA
          </span>
          <span className="text-[9px] tracking-widest uppercase text-terracotta font-mono">
            CONSULTANCY
          </span>
        </Link>

        <button
          onClick={onClose}
          aria-label="Close navigation"
          className="p-2.5 rounded-full border border-borderWarm bg-white text-charcoal hover:text-terracotta hover:border-terracotta transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="py-8 space-y-5">
        {MAIN_NAVIGATION.map((item, index) => (
          <div key={item.href} className="border-b border-borderWarm/60 pb-4">
            <Link
              href={item.href}
              onClick={onClose}
              className="group flex items-center justify-between text-2xl sm:text-3xl font-normal text-charcoal hover:text-terracotta transition-colors editorial-serif"
            >
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-terracotta font-medium">
                  {(index + 1).toString().padStart(2, '0')}
                </span>
                <span>{item.label}</span>
              </div>
              <ArrowRight className="w-5 h-5 text-neutralGrey group-hover:text-terracotta group-hover:translate-x-1 transition-all" />
            </Link>
          </div>
        ))}

        {/* Specialized Link: Indian Army Projects */}
        <div className="border-b border-borderWarm/60 pb-4">
          <Link
            href="/indian-army-projects"
            onClick={onClose}
            className="group flex items-center justify-between text-lg sm:text-xl font-normal text-neutralGrey hover:text-terracotta transition-colors editorial-serif"
          >
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-terracotta">07</span>
              <span>Selected Indian Army Projects</span>
            </div>
            <ArrowRight className="w-4 h-4 text-neutralGrey group-hover:text-terracotta" />
          </Link>
        </div>
      </nav>

      {/* Bottom Contact Details & CTA */}
      <div className="pt-6 border-t border-borderWarm space-y-4">
        <Link
          href="/contact"
          onClick={onClose}
          className="w-full flex items-center justify-center gap-2 py-4 bg-charcoal-button text-white font-medium text-xs uppercase tracking-widest hover:bg-terracotta hover:text-white rounded-full transition-colors shadow-subtle"
        >
          <span>Start a Conversation</span>
          <ArrowRight className="w-4 h-4 text-terracotta" />
        </Link>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs text-neutralGrey gap-2 pt-2">
          <a
            href={`mailto:${SITE_METADATA.contact.email}`}
            className="hover:text-terracotta flex items-center gap-2 font-mono"
          >
            <Mail className="w-3.5 h-3.5 text-terracotta" />
            <span>{SITE_METADATA.contact.email}</span>
          </a>
          <a
            href={`tel:${SITE_METADATA.contact.phone}`}
            className="hover:text-terracotta flex items-center gap-2 font-mono"
          >
            <Phone className="w-3.5 h-3.5 text-terracotta" />
            <span>{SITE_METADATA.contact.displayPhone}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
