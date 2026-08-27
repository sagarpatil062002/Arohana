import React from 'react';
import { Mail, Phone, MapPin, Clock, ShieldCheck, ArrowRight, MessageSquare } from 'lucide-react';
import { ContactForm } from '@/components/contact/ContactForm';
import { TagPill } from '@/components/ui/TagPill';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { FaqAccordion } from '@/components/ui/FaqAccordion';
import { SITE_METADATA } from '@/data/navigation';
import { ScrollReveal } from '@/components/motion/ScrollReveal';

export const metadata = {
  title: SITE_METADATA.seo.contact.title,
  description: SITE_METADATA.seo.contact.description,
};

const CONTACT_FAQS = [
  {
    question: 'How does Ārohana initiate a new client engagement?',
    answer:
      'We start with a diagnostic discussion directly with the founder to understand your core commercial challenge, current bottlenecks, and specific objectives. If there is mutual alignment, we propose a clear scope — whether a monthly retainer, a consulting sprint, or a project production brief.',
  },
  {
    question: 'Do you work with businesses outside Goa and Maharashtra?',
    answer:
      'Yes. Ārohana works with clients across India (Delhi, Bangalore, Ladakh, Mumbai, Goa, Kolhapur) and select international markets. For production and on-ground hospitality consulting, our team deploys on-site anywhere in India.',
  },
  {
    question: 'What is the typical turnaround for project proposals?',
    answer:
      'Following our initial discovery conversation, tailored proposals and scope documents are typically delivered within 48 to 72 business hours.',
  },
  {
    question: 'How do you handle confidential defence or corporate briefs?',
    answer:
      'We operate under strict confidentiality and standard non-disclosure protocols. We have extensive experience delivering sensitive defence communication and high-security projects.',
  },
];

export default function ContactPage() {
  return (
    <div className="space-y-0 text-stodio-white text-left">
      {/* 1. HERO SECTION */}
      <section className="pt-8 pb-20 md:pb-28 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left">
        <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-left">
          <div className="w-full space-y-6 text-left">
            <ScrollReveal variant="slide-up" duration={700} className="flex items-center justify-start gap-3">
              <TagPill variant="red">Direct Inquiries & Briefs</TagPill>
              <span className="text-xs font-mono text-stodio-muted uppercase">
                Direct Founder Access
              </span>
            </ScrollReveal>

            <ScrollReveal variant="slide-up" delay={50} duration={750}>
              <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tighter text-stodio-white leading-[1.05] text-left w-full">
                {SITE_METADATA.seo.contact.h1}
              </h1>
            </ScrollReveal>

            <ScrollReveal variant="slide-up" delay={100} duration={700}>
              <p className="text-lg sm:text-xl md:text-2xl text-stodio-muted font-normal leading-relaxed w-full text-left">
                Every conversation starts with understanding your business, your commercial reality, and what actually needs to be created, fixed, or scaled.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 2. CONTACT FORM & DIRECT CHANNELS GRID */}
      <section className="py-20 md:py-32 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left">
        <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start text-left">
            {/* Left Column: Interactive Stodio Contact Form */}
            <ScrollReveal variant="slide-up" duration={700} className="lg:col-span-7 space-y-6 text-left">
              <div className="flex items-center justify-start gap-3">
                <span className="text-xs font-mono text-stodio-red font-semibold">[ 01 ]</span>
                <TagPill>Structured Inquiry</TagPill>
              </div>
              <ContactForm />
            </ScrollReveal>

            {/* Right Column: Direct Founder Contacts, Hours & Trust Indicators */}
            <ScrollReveal variant="slide-up" delay={150} duration={750} className="lg:col-span-5 space-y-6 text-left">
              <div className="flex items-center justify-start gap-3">
                <span className="text-xs font-mono text-stodio-red font-semibold">[ 02 ]</span>
                <TagPill>Direct Channels</TagPill>
              </div>

              {/* Direct Founder Card */}
              <div className="p-8 rounded-3xl bg-stodio-card border border-stodio-border space-y-6 shadow-card text-left">
                <div className="text-left">
                  <TagPill variant="red">Founder Contact</TagPill>
                  <h3 className="text-2xl font-bold text-stodio-white mt-3 text-left">
                    Madhura Hawal
                  </h3>
                  <p className="text-xs text-stodio-muted font-mono uppercase mt-0.5 text-left">
                    Founder & Principal Consultant
                  </p>
                </div>

                <div className="space-y-4 text-sm text-left">
                  {/* Email */}
                  <a
                    href={`mailto:${SITE_METADATA.contact.email}`}
                    className="p-4 rounded-2xl bg-stodio-surface border border-stodio-border hover:border-stodio-red flex items-center justify-between group transition-all duration-300 ease-editorial text-left"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-stodio-card flex items-center justify-center text-stodio-red">
                        <Mail className="w-4 h-4" />
                      </div>
                      <div className="text-left">
                        <span className="text-[10px] font-mono text-stodio-subtle uppercase block text-left">Email Address</span>
                        <span className="text-xs sm:text-sm font-medium text-stodio-white group-hover:text-stodio-red transition-colors duration-200 text-left">
                          {SITE_METADATA.contact.email}
                        </span>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-stodio-muted group-hover:text-stodio-red group-hover:translate-x-1 transition-all duration-200 ease-editorial" />
                  </a>

                  {/* Phone */}
                  <a
                    href={`tel:${SITE_METADATA.contact.phone}`}
                    className="p-4 rounded-2xl bg-stodio-surface border border-stodio-border hover:border-stodio-red flex items-center justify-between group transition-all duration-300 ease-editorial text-left"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-stodio-card flex items-center justify-center text-stodio-red">
                        <Phone className="w-4 h-4" />
                      </div>
                      <div className="text-left">
                        <span className="text-[10px] font-mono text-stodio-subtle uppercase block text-left">Telephone / WhatsApp</span>
                        <span className="text-xs sm:text-sm font-medium text-stodio-white group-hover:text-stodio-red transition-colors duration-200 text-left">
                          {SITE_METADATA.contact.displayPhone}
                        </span>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-stodio-muted group-hover:text-stodio-red group-hover:translate-x-1 transition-all duration-200 ease-editorial" />
                  </a>

                  {/* Hours */}
                  <div className="p-4 rounded-2xl bg-stodio-surface border border-stodio-border flex items-center gap-3 text-left">
                    <div className="w-8 h-8 rounded-full bg-stodio-card flex items-center justify-center text-stodio-red">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div className="text-left">
                      <span className="text-[10px] font-mono text-stodio-subtle uppercase block text-left">Business Hours</span>
                      <span className="text-xs text-stodio-white text-left">
                        {SITE_METADATA.contact.hours}
                      </span>
                    </div>
                  </div>

                  {/* Geographic Presence */}
                  <div className="p-4 rounded-2xl bg-stodio-surface border border-stodio-border flex items-center gap-3 text-left">
                    <div className="w-8 h-8 rounded-full bg-stodio-card flex items-center justify-center text-stodio-red">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div className="text-left">
                      <span className="text-[10px] font-mono text-stodio-subtle uppercase block text-left">Geographic Reach</span>
                      <span className="text-xs text-stodio-white text-left">
                        {SITE_METADATA.contact.presence}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Trust Indicators Card */}
              <div className="p-8 rounded-3xl bg-stodio-card border border-stodio-border space-y-4 shadow-card text-left">
                <div className="flex items-center justify-start gap-2 text-xs font-mono text-stodio-red uppercase font-semibold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>How We Respond</span>
                </div>
                <ul className="space-y-2.5 text-xs text-stodio-muted leading-relaxed text-left">
                  <li className="flex items-start gap-2 text-left">
                    <span className="text-stodio-red font-bold">·</span>
                    <span>Direct founder review within 24 business hours.</span>
                  </li>
                  <li className="flex items-start gap-2 text-left">
                    <span className="text-stodio-red font-bold">·</span>
                    <span>No generic sales qualification calls — direct strategic discussion.</span>
                  </li>
                  <li className="flex items-start gap-2 text-left">
                    <span className="text-stodio-red font-bold">·</span>
                    <span>Strict non-disclosure on sensitive institutional or private briefs.</span>
                  </li>
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 3. FREQUENTLY ASKED QUESTIONS (STODIO ACCORDION) */}
      <section className="py-20 md:py-32 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left">
        <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-12 text-left">
          <SectionHeading
            number="03"
            tag="FAQ"
            title="Frequently Asked Questions"
            subtitle="Everything you need to know about working with Ārohana Consultancy."
            align="left"
          />

          <ScrollReveal variant="slide-up" duration={750} className="w-full text-left">
            <FaqAccordion items={CONTACT_FAQS} />
          </ScrollReveal>
        </div>
      </section>

      {/* 4. CLOSING STATEMENT */}
      <section className="py-20 md:py-32 bg-stodio-bg relative overflow-hidden text-left">
        <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-left">
          <ScrollReveal variant="slide-up" duration={800} className="w-full rounded-3xl bg-stodio-surface border border-stodio-border p-8 md:p-14 lg:p-16 space-y-6 relative overflow-hidden shadow-card text-left">
            <div className="flex items-center justify-start gap-3">
              <TagPill variant="red">Quick Note</TagPill>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-stodio-white text-left w-full">
              “Tell us about your project.”
            </h2>
            <p className="text-base sm:text-lg text-stodio-muted font-normal w-full text-left">
              We look forward to understanding what you are building.
            </p>
            <div className="pt-2">
              <a
                href={`mailto:${SITE_METADATA.contact.email}`}
                className="inline-flex items-center gap-2 text-sm font-mono text-stodio-red hover:underline"
              >
                <span>{SITE_METADATA.contact.email}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
