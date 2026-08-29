'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, CheckCircle2, ChevronRight, Mail, Phone, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { TagPill } from '@/components/ui/TagPill';
import { EditorialSelector, EditorialAccordion } from '@/components/ui/EditorialSelector';
import { TheStandardInteractive } from '@/components/home/TheStandardInteractive';
import { ScrollDrift } from '@/components/motion/ScrollDrift';
import { ParallaxLayer } from '@/components/motion/ParallaxLayer';
import { ZeroGHoverCard } from '@/components/motion/ZeroGHoverCard';
import { AntigravityFloat } from '@/components/motion/AntigravityFloat';

// Types & Data Structures for Interactive Chapters
interface ChapterOneSubVisual {
  id: string;
  tag: string;
  src: string;
  alt: string;
  caption: string;
}

const CHAPTER_ONE_VISUALS: ChapterOneSubVisual[] = [
  {
    id: 'mother-india',
    tag: 'Mother India Cafe · Kolhapur',
    src: '/images/about/mother-india-cafe.jpg',
    alt: 'Mother India Cafe in Kolhapur',
    caption: 'Entrepreneurship, kitchen SOPs, margins & ground operational realities.',
  },
  {
    id: 'muscat-goa',
    tag: 'Muscat & Goa Foundations',
    src: '/images/about/hospitality-muscat.jpg',
    alt: 'Hospitality Management in Muscat and Goa',
    caption: 'Formal hospitality training, Taj Management Programme & high-pace environments.',
  },
  {
    id: 'passcode-latambarcem',
    tag: 'Passcode & Latambarcem',
    src: '/images/about/passcode-ops.jpg',
    alt: 'Passcode Hospitality and Latambarcem Operations',
    caption: 'Heading operations for Pings Bia Hoi & Jamun; institutional brewery sales across Goa & Delhi.',
  },
];

interface ChapterThreeProject {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  src: string;
}

const CHAPTER_THREE_PROJECTS: ChapterThreeProject[] = [
  {
    id: 'ladakh-field',
    title: 'LADAKH FIELD DIRECTION',
    subtitle: '14,000 ft production',
    description: 'Cinematography and production coordination under extreme climates and high-altitude logistics, direct support for corps HQ operations and strict military protocols.',
    src: '/images/about/ladakh-field.jpg',
  },
  {
    id: 'she-sadbhavana',
    title: 'SHE SADBHAVANA',
    subtitle: 'Community health & hygiene',
    description: 'Empowerment and development systems across remote border communities and villages in Ladakh under Operation Sadbhavana.',
    src: '/images/case-studies/she-hero.jpg',
  },
  {
    id: 'western-command',
    title: 'WESTERN COMMAND',
    subtitle: 'Ceremonial documentation',
    description: 'Direction, scripting, live-action shoot management, sound design and post-production editing for ceremonial event documentation and master films.',
    src: '/images/army/western-command-1.jpg',
  },
];

// Team Members & Leadership Interface
interface TeamMember {
  id: string;
  prefix?: string;
  name: string;
  role: string;
  division: string;
  category: 'board' | 'creative' | 'strategy' | 'operations';
  image: string;
  bio?: string;
  socials: {
    linkedin?: string;
    twitter?: string;
    email?: string;
  };
  tags: string[];
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'madhura-hawal',
    prefix: 'Ms.',
    name: 'Madhura Hawal',
    role: 'Founder & Principal Consultant',
    division: 'Executive Board & Commercial Strategy',
    category: 'board',
    image: '/images/about/madhura-portrait.jpg',
    socials: {
      linkedin: 'https://linkedin.com',
      twitter: 'https://twitter.com',
      email: 'founder@byarohana.com',
    },
    tags: ['Commercial Strategy', 'Hospitality', 'Military Ops'],
  },
  {
    id: 'aditya-kulkarni',
    prefix: 'Mr.',
    name: 'Aditya Kulkarni',
    role: 'Creative Director & Brand Architect',
    division: 'Brand Systems & Visual Direction',
    category: 'creative',
    image: '/images/about/team-creative-director.jpg',
    socials: {
      linkedin: 'https://linkedin.com',
      twitter: 'https://twitter.com',
    },
    tags: ['Identity Systems', 'Spatial Experience', 'Art Direction'],
  },
  {
    id: 'tanvi-deshmukh',
    prefix: 'Ms.',
    name: 'Tanvi Deshmukh',
    role: 'Head of Strategic Communications',
    division: 'Positioning & Content Strategy',
    category: 'strategy',
    image: '/images/about/team-strategy-lead.jpg',
    socials: {
      linkedin: 'https://linkedin.com',
      twitter: 'https://twitter.com',
    },
    tags: ['Editorial Strategy', 'Brand Positioning', 'PR'],
  },
  {
    id: 'arjun-patel',
    prefix: 'Mr.',
    name: 'Arjun Patel',
    role: 'Lead Cinematographer & Film Director',
    division: 'Film, Sound & Documentary Media',
    category: 'creative',
    image: '/images/about/team-film-director.jpg',
    socials: {
      linkedin: 'https://linkedin.com',
      twitter: 'https://twitter.com',
    },
    tags: ['High-Altitude Films', 'Documentaries', 'Sound Design'],
  },
  {
    id: 'neha-sharma',
    prefix: 'Ms.',
    name: 'Neha Sharma',
    role: 'Director of Operations & Field Logistics',
    division: 'Ground Execution & SOP Systems',
    category: 'operations',
    image: '/images/about/team-ops-director.jpg',
    socials: {
      linkedin: 'https://linkedin.com',
      twitter: 'https://twitter.com',
    },
    tags: ['Field Logistics', 'Operational SOPs', 'Cross-Entity Rollouts'],
  },
];

export default function AboutPage() {
  const [activeChapter, setActiveChapter] = useState(0);
  const [selectedTeamCategory, setSelectedTeamCategory] = useState<'all' | 'board' | 'strategy' | 'creative' | 'operations'>('all');

  // Filter team members based on tab
  const filteredTeamMembers = selectedTeamCategory === 'all'
    ? TEAM_MEMBERS
    : TEAM_MEMBERS.filter((m) => m.category === selectedTeamCategory);

  // Chapter 1 sub-visual selection state
  const [c1VisualIdx, setC1VisualIdx] = useState(0);
  const activeC1Visual = CHAPTER_ONE_VISUALS[c1VisualIdx];

  // Chapter 3 project selection state
  const [c3ProjectIdx, setC3ProjectIdx] = useState(0);
  const activeC3Project = CHAPTER_THREE_PROJECTS[c3ProjectIdx];

  return (
    <article className="space-y-0 text-stodio-white bg-stodio-bg selection:bg-stodio-red selection:text-white text-left">
      {/* 1. HERO SECTION — FOUNDER STORY & PHILOSOPHY */}
      <section className="py-12 sm:py-16 md:py-24 border-b border-stodio-dashed border-stodio-border bg-stodio-bg relative overflow-hidden text-left">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-left">
          {/* Left Column (Hero Content) */}
          <div className="space-y-6 text-left">
            <ScrollDrift direction="up" distance={20} duration={0.8} delay={0.05}>
              <div className="flex flex-wrap items-center justify-start gap-2">
                <span className="text-xs font-mono text-stodio-red font-semibold whitespace-nowrap">[ 01 ]</span>
                <TagPill variant="red">Founder Story & Philosophy</TagPill>
              </div>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={30} duration={1} delay={0.15}>
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-stodio-white leading-[1.12] text-left w-full break-words">
                The road to Ārohana was anything but straight.
              </h1>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={25} duration={1} delay={0.25}>
              <div className="space-y-4 text-sm sm:text-base md:text-lg text-stodio-muted font-normal leading-relaxed text-left w-full break-words">
                <p className="text-left">
                  I built it after spending years inside businesses — learning what makes them work, what makes them struggle, and what people see only after they become responsible for the whole thing.
                </p>
                <p className="text-stodio-white font-medium text-left">
                  Today, Ārohana brings together that experience with strategy, communication, creativity and execution — for businesses that are serious about what they are building.
                </p>
              </div>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={20} duration={1} delay={0.35}>
              <div className="pt-2 flex flex-wrap items-center justify-start gap-3 sm:gap-4">
                <Button href="/contact" variant="red" size="md" icon="arrow">
                  Start A Conversation
                </Button>
                <Button href="/work" variant="dark" size="md" icon="upRight">
                  See Our Work
                </Button>
              </div>
            </ScrollDrift>
          </div>

          {/* Right Column: Mini-statement / visual anchor */}
          <div className="text-left space-y-4 lg:pl-8">
            <ScrollDrift direction="up" distance={25} duration={1.2} delay={0.2}>
              <div className="p-6 sm:p-8 rounded-2xl bg-stodio-surface border border-stodio-border space-y-3">
                <span className="text-[10px] font-mono text-stodio-red uppercase tracking-wider block font-semibold">
                  Philosophy
                </span>
                <p className="text-base sm:text-lg text-stodio-white font-medium leading-relaxed">
                  We believe that communication and commercial strategy are inseparable. Effective design and digital positioning should stem directly from operations and margin realities.
                </p>
              </div>
            </ScrollDrift>
          </div>
        </div>
      </section>

      {/* 2. FOUNDER PROFILE SECTION */}
      <section className="py-12 sm:py-16 md:py-24 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-left">
          {/* Left: Founder Portrait (No generic rounded card look, premium frame) */}
          <div className="lg:col-span-5 w-full">
            <ScrollDrift direction="up" distance={40} duration={1.2}>
              <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden border border-stodio-border bg-stodio-card group shadow-sm">
                <Image
                  src="/images/about/madhura-portrait.jpg"
                  alt="Madhura Hawal, Founder of Ārohana"
                  fill
                  priority
                  className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-102"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>
            </ScrollDrift>
          </div>

          {/* Right: Profile Details */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <ScrollDrift direction="up" distance={30} duration={1.2} delay={0.1}>
              <div className="space-y-1.5">
                <span className="text-xs font-mono text-stodio-red uppercase tracking-wider font-semibold">
                  Principal Leadership
                </span>
                <h2 className="text-3xl font-bold text-stodio-white tracking-tight">
                  Madhura Hawal
                </h2>
                <p className="text-sm font-semibold text-stodio-muted">
                  Founder & Principal Consultant · Ārohana Consultancy
                </p>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {['Goa', 'Kolhapur', 'Delhi', 'Ladakh'].map((loc) => (
                    <span key={loc} className="text-[10px] font-mono text-stodio-muted uppercase px-2 py-0.5 bg-stodio-surface border border-stodio-border rounded-full">
                      {loc}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={25} duration={1.2} delay={0.2}>
              <div className="space-y-4 text-sm sm:text-base text-stodio-muted font-normal leading-relaxed">
                <p>
                  Madhura Hawal brings hands-on entrepreneurial expertise and strategic insight to every client brief. With credentials spanning luxury hospitality management, large-scale event operations, craft brewery sales, and special logistics for military campaigns in Northern India, her consultative framework is rooted in ground execution.
                </p>
                <p>
                  At Ārohana, she works directly with business owners, hospitality founders, and institutional leads to bridge the gap between creative strategy and commercial performance.
                </p>
              </div>
            </ScrollDrift>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE FOUNDER JOURNEY SECTION */}
      <section className="py-14 sm:py-20 md:py-28 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left relative overflow-hidden">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-8 sm:space-y-12 text-left">
          {/* Header */}
          <ScrollDrift direction="up" distance={30} duration={1}>
            <div className="pb-6 border-b border-stodio-border">
              <span className="text-xs font-mono text-stodio-red font-semibold uppercase tracking-wider block mb-2">
                [ 02 / Biography ]
              </span>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-stodio-white tracking-tight leading-tight">
                The Founder Journey
              </h2>
            </div>
          </ScrollDrift>

          {/* Journey Selector - Desktop split layout */}
          <EditorialSelector
            items={[
              { num: '01', title: 'It Started With Hospitality' },
              { num: '02', title: 'Unexpected Detours' },
              { num: '03', title: 'The Work Got Interesting' },
              { num: '04', title: 'Where We Stand Today' },
            ].map((chap) => ({ number: chap.num, title: chap.title }))}
            activeIndex={activeChapter}
            onSelect={setActiveChapter}
            layoutId="aboutJourneyActiveIndicator"
            footnoteLabel="Chronological Chapter Explorer"
          >
            {/* Chapter 1 content */}
            {activeChapter === 0 && (
              <div className="space-y-6">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-mono text-stodio-red font-bold px-3 py-1 rounded-full bg-white border border-stodio-border inline-block shadow-sm">
                    CHAPTER ONE
                  </span>
                  <span className="text-[10px] font-mono text-stodio-muted uppercase">Muscat · Goa · Taj Programme</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-stodio-white tracking-tight">
                  It Started With Hospitality
                </h3>

                <div className="text-xs sm:text-sm md:text-base text-stodio-muted space-y-4 leading-relaxed">
                  <p>
                    My first world was hospitality. I studied Hospitality Management in Muscat before completing my degree in Goa. During my university years, I was selected as a Top 13 finalist for Femina Miss India (West Zone) — a detour that built confidence under pressure. Shortly after, I qualified as one of just 16 trainees nationwide for the Taj Management Training Programme.
                  </p>
                  <p>
                    Moving back to Kolhapur, I founded <strong>Mother India Cafe</strong>. Operating a cafe firsthand teaches you margin realities and the fact that every decision manifests in the ledger.
                  </p>
                  <p>
                    Later, I headed operations for Passcode Hospitality in Goa, directing the rollouts of Pings Bia Hoi and Jamun. This was followed by institutional beer sales for Latambarcem Brewers across Delhi and Goa, solidifying my strategic commercial understanding.
                  </p>
                </div>

                {/* Interactive Visual sub-selector to avoid tall vertical stack */}
                <div className="pt-4 border-t border-stodio-border space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {CHAPTER_ONE_VISUALS.map((item, idx) => (
                      <button
                        key={item.id}
                        onClick={() => setC1VisualIdx(idx)}
                        className={`px-3 py-1.5 rounded-full text-xs font-mono font-semibold border transition-all cursor-pointer ${c1VisualIdx === idx
                            ? 'bg-stodio-red border-stodio-red text-white'
                            : 'bg-white border-stodio-border text-stodio-muted hover:text-stodio-white hover:border-stodio-muted'
                          }`}
                      >
                        {item.tag.split(' · ')[0]}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center bg-white border border-stodio-border p-4 rounded-2xl">
                    <div className="md:col-span-4 relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-stodio-surface border border-stodio-border">
                      <Image
                        src={activeC1Visual.src}
                        alt={activeC1Visual.alt}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="md:col-span-8 space-y-1">
                      <span className="text-[10px] font-mono text-stodio-red font-semibold block uppercase">
                        {activeC1Visual.tag}
                      </span>
                      <p className="text-xs text-stodio-muted leading-relaxed">
                        {activeC1Visual.caption}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Chapter 2 content */}
            {activeChapter === 1 && (
              <div className="space-y-6">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-mono text-stodio-red font-bold px-3 py-1 rounded-full bg-white border border-stodio-border inline-block shadow-sm">
                    CHAPTER TWO
                  </span>
                  <span className="text-[10px] font-mono text-stodio-muted uppercase">The Transition & Pivot</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-stodio-white tracking-tight">
                  Unexpected Detours
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  <div className="md:col-span-7 text-xs sm:text-sm md:text-base text-stodio-muted space-y-4 leading-relaxed">
                    <p>
                      Like it did for so many businesses, COVID-19 brought complete operational disruption. The cafe had to close, and ongoing operations came to a halt.
                    </p>
                    <p>
                      This detour led to a critical realization: many companies have high-quality brands but face operational bottlenecks, and what looks like marketing failure is frequently a business-model issue.
                    </p>
                    <p className="text-stodio-white font-medium">
                      This prompted a pivot into principal strategy and consulting — mapping and fixing systems on-ground, which laid the foundation for Ārohana.
                    </p>
                  </div>

                  <div className="md:col-span-5 relative aspect-[4/5] w-full rounded-2xl overflow-hidden border border-stodio-border bg-stodio-card">
                    <Image
                      src="/images/about/covid-pivot.jpg"
                      alt="Strategic pivot"
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 300px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  </div>
                </div>
              </div>
            )}

            {/* Chapter 3 content */}
            {activeChapter === 2 && (
              <div className="space-y-6">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-mono text-stodio-red font-bold px-3 py-1 rounded-full bg-white border border-stodio-border inline-block shadow-sm">
                    CHAPTER THREE
                  </span>
                  <span className="text-[10px] font-mono text-stodio-muted uppercase">Defence & Specialized Projects</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-stodio-white tracking-tight">
                  The Work Got Interesting
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
                  <div className="md:col-span-6 text-xs sm:text-sm md:text-base text-stodio-muted space-y-4 leading-relaxed">
                    <p>
                      Strategy briefs soon expanded across hospitality, resorts, real estate, clinical healthcare, and high-altitude entertainment projects.
                    </p>
                    <p>
                      In Ladakh, we collaborated on projects for the Indian Army, including the 14 Corps, Fire & Fury Corps, Western Command, and Operation Sadbhavana/Sampark.
                    </p>
                    <p className="text-stodio-white font-medium">
                      These engagements demanded strict military protocol, operational discipline in extreme weather, and deep cultural sensitivity.
                    </p>
                  </div>

                  {/* Interactive Project Selector inside Detail panel */}
                  <div className="md:col-span-6 flex flex-col justify-between bg-white border border-stodio-border p-4.5 rounded-2xl space-y-4">
                    <span className="text-[10px] font-mono text-stodio-subtle uppercase tracking-wider block">
                      Select Special Experience
                    </span>

                    <div className="flex flex-wrap gap-1.5">
                      {CHAPTER_THREE_PROJECTS.map((item, idx) => (
                        <button
                          key={item.id}
                          onClick={() => setC3ProjectIdx(idx)}
                          className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-semibold border transition-all cursor-pointer ${c3ProjectIdx === idx
                              ? 'bg-stodio-white border-stodio-white text-white'
                              : 'bg-stodio-surface border-stodio-border text-stodio-muted hover:text-stodio-white'
                            }`}
                        >
                          {item.title.split(' ')[0]}
                        </button>
                      ))}
                    </div>

                    <div className="space-y-1.5">
                      <h4 className="text-xs font-bold text-stodio-white tracking-wide">
                        {activeC3Project.title}
                      </h4>
                      <p className="text-[11px] font-mono text-stodio-red">
                        {activeC3Project.subtitle}
                      </p>
                      <p className="text-xs text-stodio-muted leading-relaxed">
                        {activeC3Project.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Chapter 4 content */}
            {activeChapter === 3 && (
              <div className="space-y-6">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-mono text-stodio-red font-bold px-3 py-1 rounded-full bg-white border border-stodio-border inline-block shadow-sm">
                    CHAPTER FOUR
                  </span>
                  <span className="text-[10px] font-mono text-stodio-muted uppercase">Ārohana Today</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  <div className="md:col-span-6 space-y-3">
                    <h3 className="text-lg font-mono text-stodio-red font-bold uppercase tracking-wider">
                      Disciplined Execution
                    </h3>
                    <h4 className="text-xl sm:text-2xl md:text-3xl font-bold text-stodio-white tracking-tight leading-tight">
                      Intersection of brand, business operations & execution.
                    </h4>
                  </div>

                  <div className="md:col-span-6 text-xs sm:text-sm text-stodio-muted space-y-4 leading-relaxed">
                    <p>
                      We align positioning with operational strategy to ensure relevance and long-term value. We partner with founders when standard agency packages are insufficient.
                    </p>
                    <p>
                      No shortcuts or template checklists. Simple, clear thinking backed by sector expertise.
                    </p>
                    <div className="pt-2">
                      <Link
                        href="/services"
                        className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-stodio-white hover:text-stodio-red transition-colors uppercase"
                      >
                        <span>Explore capabilities</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Footer bar inside right panel */}
            <div className="pt-4 border-t border-stodio-border flex items-center justify-between text-[10px] font-mono text-stodio-subtle uppercase">
              <span>Chapter 0{activeChapter + 1} / 04</span>
              <span>Verified Founder History</span>
            </div>
          </EditorialSelector>

          {/* Mobile Accordion */}
          <EditorialAccordion
            items={[
              { number: '01', title: 'It Started With Hospitality' },
              { number: '02', title: 'Unexpected Detours' },
              { number: '03', title: 'The Work Got Interesting' },
              { number: '04', title: 'Where We Stand Today' },
            ]}
            activeIndex={activeChapter}
            onSelect={setActiveChapter}
          >
            {[
              <div key="ch1" className="space-y-4">
                <h3 className="text-lg font-bold text-stodio-white">It Started With Hospitality</h3>
                <div className="text-xs sm:text-sm text-stodio-muted space-y-3 leading-relaxed">
                  <p>My first world was hospitality. I studied Hospitality Management in Muscat before completing my degree in Goa. During my university years, I was selected as a Top 13 finalist for Femina Miss India (West Zone) — a detour that built confidence under pressure.</p>
                  <p>Moving back to Kolhapur, I founded <strong>Mother India Cafe</strong>. Operating a cafe firsthand teaches you margin realities and the fact that every decision manifests in the ledger.</p>
                </div>
              </div>,
              <div key="ch2" className="space-y-4">
                <h3 className="text-lg font-bold text-stodio-white">Unexpected Detours</h3>
                <div className="text-xs sm:text-sm text-stodio-muted space-y-3 leading-relaxed">
                  <p>Like it did for so many businesses, COVID-19 brought complete operational disruption. The cafe had to close, and ongoing operations came to a halt.</p>
                  <p className="text-stodio-white font-medium">This prompted a pivot into principal strategy and consulting — mapping and fixing systems on-ground, which laid the foundation for Ārohana.</p>
                </div>
              </div>,
              <div key="ch3" className="space-y-4">
                <h3 className="text-lg font-bold text-stodio-white">The Work Got Interesting</h3>
                <div className="text-xs sm:text-sm text-stodio-muted space-y-3 leading-relaxed">
                  <p>Strategy briefs soon expanded across hospitality, resorts, real estate, clinical healthcare, and high-altitude entertainment projects.</p>
                  <p>In Ladakh, we collaborated on projects for the Indian Army, including the 14 Corps, Fire & Fury Corps, Western Command, and Operation Sadbhavana/Sampark.</p>
                  <p className="text-stodio-white font-medium">These engagements demanded strict military protocol, operational discipline in extreme weather, and deep cultural sensitivity.</p>
                </div>
              </div>,
              <div key="ch4" className="space-y-4">
                <h3 className="text-lg font-bold text-stodio-white">Where We Stand Today</h3>
                <div className="text-xs sm:text-sm text-stodio-muted space-y-3 leading-relaxed">
                  <p>We align positioning with operational strategy to ensure relevance and long-term value. We partner with founders when standard agency packages are insufficient.</p>
                  <p>No shortcuts or template checklists. Simple, clear thinking backed by sector expertise.</p>
                  <Link href="/services" className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-stodio-red">
                    <span>Explore capabilities</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>,
            ]}
          </EditorialAccordion>
        </div>
      </section>

      {/* 4. TEAM MEMBERS & LEADERSHIP SECTION (Modeled after executive leadership grid) */}
      <section className="py-16 sm:py-20 md:py-28 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left relative overflow-hidden">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-10 sm:space-y-12 text-left">
          {/* Header Block with requested anchor keyword */}
          <div className="space-y-4 max-w-4xl text-left">
            <ScrollDrift direction="up" distance={20} duration={0.8} delay={0.05}>
              <div className="flex flex-wrap items-center justify-start gap-2">
                <span className="text-xs font-mono text-stodio-red font-semibold whitespace-nowrap">[ 04 / Team & Leadership ]</span>
                <TagPill variant="red">Leadership Collective</TagPill>
              </div>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={30} duration={1} delay={0.15}>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-stodio-white leading-[1.1] text-left">
                Brand is only as strong as the thinking behind it.
              </h2>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={25} duration={1} delay={0.25}>
              <p className="text-sm sm:text-base md:text-lg text-stodio-muted font-normal leading-relaxed text-left max-w-3xl">
                Behind Ārohana is a multi-disciplinary collective of business operators, strategists, filmmakers, and creative directors who have built, run, and scaled systems on the ground.
              </p>
            </ScrollDrift>
          </div>

          {/* Sub-navigation / Category Filter (Mahindra Leadership Style) */}
          <ScrollDrift direction="up" distance={20} duration={0.9} delay={0.2}>
            <div className="flex items-center justify-start overflow-x-auto no-scrollbar gap-2 sm:gap-3 pb-2 border-b border-stodio-border">
              {[
                { key: 'all', label: 'All Leadership' },
                { key: 'board', label: 'Executive Board' },
                { key: 'strategy', label: 'Strategy & Positioning' },
                { key: 'creative', label: 'Creative & Film' },
                { key: 'operations', label: 'Operations & Logistics' },
              ].map((tab) => {
                const isActive = selectedTeamCategory === tab.key;
                return (
                  <button
                    key={tab.key}
                    onClick={() => setSelectedTeamCategory(tab.key as any)}
                    className={`relative px-4 py-2 text-xs sm:text-sm font-medium tracking-tight whitespace-nowrap transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'text-stodio-red font-semibold'
                        : 'text-stodio-muted hover:text-stodio-white'
                    }`}
                  >
                    <span>{tab.label}</span>
                    {isActive && (
                      <motion.div
                        layoutId="activeTeamTab"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-stodio-red"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </ScrollDrift>

          {/* Team Members Grid (3 Columns Responsive) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <AnimatePresence mode="popLayout">
              {filteredTeamMembers.map((member, idx) => (
                <motion.div
                  key={member.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="group rounded-2xl bg-white border border-stodio-border overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                >
                  {/* Portrait Area (Soft Neutral Studio Backdrop) */}
                  <div className="relative aspect-[4/5] w-full bg-[#EAEDF1] overflow-hidden">
                    <Image
                      src={member.image}
                      alt={`${member.name}, ${member.role}`}
                      fill
                      className="object-cover object-top transition-transform duration-700 ease-editorial group-hover:scale-104"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>

                  {/* Card Content (Clean Executive Details) */}
                  <div className="p-5 sm:p-6 flex flex-col justify-between flex-1 space-y-4 bg-white text-left">
                    <div className="space-y-1.5 text-left">
                      <div className="flex items-baseline gap-1.5">
                        {member.prefix && (
                          <span className="text-sm font-semibold text-gray-500">{member.prefix}</span>
                        )}
                        <h3 className="text-lg sm:text-xl font-bold text-gray-950 tracking-tight">
                          {member.name}
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm font-medium text-[#DE322D] leading-snug">
                        {member.role}
                      </p>
                      <p className="text-[11px] font-mono text-gray-500 uppercase tracking-wider pt-0.5">
                        {member.division}
                      </p>
                    </div>

                    {/* Sector / Focus Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {member.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-mono text-gray-600 bg-gray-100 border border-gray-200 px-2 py-0.5 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Social / Action Links (X and LinkedIn) */}
                    <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {member.socials.twitter && (
                          <a
                            href={member.socials.twitter}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${member.name} on X`}
                            className="w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-900 hover:text-white text-gray-800 flex items-center justify-center transition-all duration-200"
                          >
                            <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                            </svg>
                          </a>
                        )}

                        {member.socials.linkedin && (
                          <a
                            href={member.socials.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${member.name} on LinkedIn`}
                            className="w-7 h-7 rounded-full bg-gray-100 hover:bg-[#0077B5] hover:text-white text-gray-800 flex items-center justify-center transition-all duration-200"
                          >
                            <span className="font-bold text-[11px] font-mono leading-none">in</span>
                          </a>
                        )}

                        {member.socials.email && (
                          <a
                            href={`mailto:${member.socials.email}`}
                            aria-label={`Email ${member.name}`}
                            className="w-7 h-7 rounded-full bg-gray-100 hover:bg-[#DE322D] hover:text-white text-gray-800 flex items-center justify-center transition-all duration-200"
                          >
                            <Mail className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>

                      <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">
                        Ārohana
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 5. THE STANDARD (Reusing Homepage visual standard selector interaction style) */}
      <TheStandardInteractive />

      {/* 6. CLOSING & CALL TO ACTION */}
      <section className="py-14 sm:py-20 md:py-28 bg-stodio-bg relative overflow-hidden text-left">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-left">
          {/* Left Column (Text & Action Area) */}
          <div className="space-y-6 sm:space-y-8 text-left">
            <ScrollDrift direction="up" distance={25} duration={1} delay={0.05}>
              <div className="flex flex-wrap items-center justify-start gap-2 sm:gap-3">
                <span className="text-xs font-mono text-stodio-red font-semibold whitespace-nowrap shrink-0">[ 06 ]</span>
                <AntigravityFloat amplitude={4} duration={6}>
                  <TagPill variant="red">Partnership</TagPill>
                </AntigravityFloat>
              </div>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={45} duration={1.2} delay={0.15}>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-stodio-white leading-[1.12] text-balance text-left w-full break-words">
                If you’re building something worth building, let’s talk.
              </h2>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={35} duration={1.2} delay={0.25}>
              <div className="space-y-4 w-full text-left">
                <p className="text-sm sm:text-base md:text-lg text-stodio-muted font-normal leading-relaxed text-left break-words">
                  Our collective brings years of operational grit, creative agility, and strategic clarity. We work directly with founders and leadership teams who value rigorous execution.
                </p>
                <p className="text-base sm:text-lg md:text-xl text-stodio-white font-medium pt-2 text-left break-words">
                  Direct engagement. No outsourced layers.
                </p>
              </div>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={25} duration={1.2} delay={0.35}>
              <div className="pt-2 sm:pt-4 flex flex-wrap items-center justify-start gap-3 sm:gap-4">
                <Button href="/contact" variant="red" size="lg" icon="arrow">
                  Start A Conversation
                </Button>
                <Button href="/work" variant="dark" size="lg" icon="upRight">
                  See Our Work
                </Button>
              </div>
            </ScrollDrift>
          </div>

          {/* Right Column (Direct Founder engagement card) */}
          <div className="w-full">
            <ScrollDrift direction="up" distance={50} duration={1.3} delay={0.2}>
              <ParallaxLayer speed={0.12}>
                <ZeroGHoverCard
                  enableMagneticTilt={true}
                  maxTilt={4}
                  hoverScale={1.02}
                  hoverY={-6}
                  idleFloat={true}
                  idleAmplitude={4}
                  idleDuration={6.5}
                >
                  <div className="p-6 sm:p-8 md:p-10 rounded-3xl bg-stodio-surface border border-stodio-border space-y-6 shadow-2xl text-left relative overflow-hidden">
                    <div className="space-y-2">
                      <span className="text-xs font-mono text-stodio-red uppercase tracking-wider block font-semibold">
                        Direct Engagement
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold text-stodio-white tracking-tight break-words">
                        Work Directly With Leadership
                      </h3>
                      <p className="text-xs sm:text-sm text-stodio-muted font-normal leading-relaxed break-words">
                        No account management layers or outsourced junior delegates. Direct access to principal leadership across strategy, production, and rollout.
                      </p>
                    </div>

                    <div className="space-y-3 pt-4 border-t border-stodio-border">
                      <div className="flex items-center gap-3 text-xs sm:text-sm text-stodio-white font-medium break-all">
                        <Mail className="w-4 h-4 text-stodio-red flex-shrink-0" />
                        <a href="mailto:founder@byarohana.com" className="hover:text-stodio-red transition-colors">
                          founder@byarohana.com
                        </a>
                      </div>
                      <div className="flex items-center gap-3 text-xs sm:text-sm text-stodio-white font-medium">
                        <Phone className="w-4 h-4 text-stodio-red flex-shrink-0" />
                        <a href="tel:+918380092241" className="hover:text-stodio-red transition-colors">
                          +91 8380092241
                        </a>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-stodio-border flex flex-wrap gap-2 text-[10px] sm:text-[11px] font-mono text-stodio-muted uppercase">
                      <span className="px-2.5 py-1 rounded-full bg-white border border-stodio-border whitespace-nowrap">
                        Direct Founder Access
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-white border border-stodio-border whitespace-nowrap">
                        Founder-Led Advisory
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-white border border-stodio-border whitespace-nowrap">
                        Proof Over Claims
                      </span>
                    </div>
                  </div>
                </ZeroGHoverCard>
              </ParallaxLayer>
            </ScrollDrift>
          </div>
        </div>
      </section>
    </article>
  );
}
