import React from 'react';
import { Mail, Phone, MapPin, Clock, ShieldCheck, ArrowRight } from 'lucide-react';
import { ContactForm } from '@/components/contact/ContactForm';
import { SITE_METADATA } from '@/data/navigation';

export const metadata = {
  title: SITE_METADATA.seo.contact.title,
  description: SITE_METADATA.seo.contact.description,
};

export default function ContactPage() {
  return (
    <div className="pb-28 bg-cream">
      {/* 1. HERO SECTION */}
      <section className="pt-8 md:pt-16 pb-16 md:pb-24 border-b border-borderWarm bg-cream relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-3xl">
            <span className="text-xs font-mono text-terracotta uppercase tracking-widest block mb-4 font-semibold">
              Direct Inquiries & Briefs
            </span>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-normal text-charcoal leading-[1.1] mb-6 editorial-serif text-balance">
              Let’s talk about what you’re building.
            </h1>
            <p className="text-lg sm:text-xl text-neutralGrey font-light leading-relaxed">
              Every conversation starts with understanding your business, your commercial bottlenecks, and what actually needs to be created, fixed, or scaled.
            </p>
          </div>
        </div>
      </section>

      {/* 2. CONTACT FORM & DIRECT CHANNELS GRID */}
      <section className="py-20 md:py-28 bg-cream-alt/30">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Interactive Contact Form */}
            <div className="lg:col-span-7">
              <span className="text-xs font-mono text-terracotta uppercase tracking-widest block mb-4 font-semibold">
                Structured Inquiry
              </span>
              <ContactForm />
            </div>

            {/* Right Column: Direct Founder Contacts & Presence */}
            <div className="lg:col-span-5 space-y-8">
              {/* Direct Founder Card */}
              <div className="p-8 bg-white border border-borderWarm rounded-sm space-y-6 shadow-subtle">
                <div>
                  <span className="text-[10px] font-mono text-terracotta uppercase tracking-widest block mb-1 font-semibold">
                    Direct Contact
                  </span>
                  <h3 className="text-xl font-normal text-charcoal editorial-serif">
                    Madhura Hawal
                  </h3>
                  <p className="text-xs text-neutralGrey">Founder & Principal Consultant</p>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-terracotta flex-shrink-0 mt-1" />
                    <div>
                      <span className="text-[10px] uppercase text-neutralGrey block font-mono">Email Directly</span>
                      <a
                        href={`mailto:${SITE_METADATA.contact.email}`}
                        className="text-charcoal hover:text-terracotta font-mono transition-colors font-medium"
                      >
                        {SITE_METADATA.contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-terracotta flex-shrink-0 mt-1" />
                    <div>
                      <span className="text-[10px] uppercase text-neutralGrey block font-mono">Telephone / WhatsApp</span>
                      <a
                        href={`tel:${SITE_METADATA.contact.phone}`}
                        className="text-charcoal hover:text-terracotta font-mono transition-colors font-medium"
                      >
                        {SITE_METADATA.contact.displayPhone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pt-2 border-t border-borderWarm">
                    <MapPin className="w-4 h-4 text-terracotta flex-shrink-0 mt-1" />
                    <div>
                      <span className="text-[10px] uppercase text-neutralGrey block font-mono">Geographic Reach</span>
                      <p className="text-charcoal text-xs font-light">
                        {SITE_METADATA.contact.presence}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Engagement Expectations Card */}
              <div className="p-8 bg-white border border-borderWarm rounded-sm space-y-4 shadow-subtle">
                <div className="flex items-center gap-2 text-xs font-mono text-terracotta uppercase tracking-wider font-semibold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>How We Respond</span>
                </div>
                <ul className="space-y-3 text-xs text-neutralGrey font-light leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="text-terracotta font-bold">·</span>
                    <span className="text-charcoal">Direct founder response within 24–48 business hours.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-terracotta font-bold">·</span>
                    <span className="text-charcoal">No generic sales rep qualification calls — direct strategic discussion.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-terracotta font-bold">·</span>
                    <span className="text-charcoal">Strict non-disclosure on sensitive institutional or private corporate briefs.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
