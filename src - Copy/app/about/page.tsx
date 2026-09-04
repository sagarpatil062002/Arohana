'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, CheckCircle2, ChevronRight, Mail, Phone, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { TagPill } from '@/components/ui/TagPill';
import { TheStandardInteractive } from '@/components/home/TheStandardInteractive';
import { FounderRoadmap } from '@/components/about/FounderRoadmap';
import { ScrollDrift } from '@/components/motion/ScrollDrift';
import { ParallaxLayer } from '@/components/motion/ParallaxLayer';
import { ZeroGHoverCard } from '@/components/motion/ZeroGHoverCard';
import { AntigravityFloat } from '@/components/motion/AntigravityFloat';

// Team Members & Leadership Interface (Paragraphic, No Social Media)
interface TeamMember {
  id: string;
  prefix?: string;
  name: string;
  role: string;
  division: string;
  image: string;
  bio: string;
  focusAreas: string[];
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'madhura-hawal',
    prefix: 'Ms.',
    name: 'Madhura Hawal',
    role: 'Founder & Principal Consultant',
    division: 'Commercial Strategy & Executive Advisory',
    image: '/images/about/madhura-portrait.jpg',
    bio: 'With credentials spanning luxury hospitality management in Muscat and Goa, Taj Management training, standalone cafe ownership, craft brewery distribution, and direct field logistics for Indian Army campaigns in Ladakh, Madhura leads every engagement with rigorous commercial discipline. She bridges the gap between creative ambition and bottom-line margin realities, working directly with founders and leadership teams.',
    focusAreas: ['Commercial Strategy', 'Hospitality Operations', 'Military & Special Projects'],
  },
  {
    id: 'aditya-kulkarni',
    prefix: 'Mr.',
    name: 'Aditya Kulkarni',
    role: 'Creative Director & Brand Architect',
    division: 'Brand Systems & Visual Direction',
    image: '/images/about/team-creative-director.jpg',
    bio: 'Aditya directs identity systems, spatial design, and typography architecture across luxury, retail, and corporate sectors. His approach ensures that brand identity functions not merely as aesthetic styling, but as an operational business asset that establishes distinct market authority and long-term equity across physical environments and digital touchpoints.',
    focusAreas: ['Brand Architecture', 'Spatial Experience', 'Typography Systems'],
  },
  {
    id: 'tanvi-deshmukh',
    prefix: 'Ms.',
    name: 'Tanvi Deshmukh',
    role: 'Head of Strategic Communications',
    division: 'Positioning & Editorial Narrative',
    image: '/images/about/team-strategy-lead.jpg',
    bio: 'Tanvi oversees brand narrative, institutional positioning, and corporate communications. Specializing in high-stakes briefs and legacy enterprise repositioning, she crafts clear, compelling brand messaging rooted in verified proof rather than superficial slogans, ensuring consistent alignment with executive vision.',
    focusAreas: ['Brand Positioning', 'Editorial Architecture', 'Executive Communication'],
  },
  {
    id: 'arjun-patel',
    prefix: 'Mr.',
    name: 'Arjun Patel',
    role: 'Lead Cinematographer & Film Director',
    division: 'Film, Sound & Documentary Media',
    image: '/images/about/team-film-director.jpg',
    bio: 'Arjun directs documentary, film, and multimedia production for commercial campaigns and specialized institutional briefs. Having filmed extensively at 14,000+ feet in high-altitude Himalayan sectors under strict protocols, he brings cinematic precision and storytelling into demanding operational environments.',
    focusAreas: ['High-Altitude Cinematography', 'Master Films', 'Audio Engineering'],
  },
  {
    id: 'neha-sharma',
    prefix: 'Ms.',
    name: 'Neha Sharma',
    role: 'Director of Operations & Ground Logistics',
    division: 'Field Logistics & Execution SOPs',
    image: '/images/about/team-ops-director.jpg',
    bio: 'Neha directs on-ground execution, vendor governance, and standard operating procedures for physical rollouts. Managing complex production schedules across remote theatres and multi-city rollouts, she guarantees that strategic blueprints are materialized with zero operational friction.',
    focusAreas: ['Field Operations', 'Execution SOPs', 'Multi-Vendor Governance'],
  },
];

export default function AboutPage() {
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

      {/* 3. FOUNDER JOURNEY ROADMAP (CLEAR ROADMAP FORMAT & HIGH-VISIBILITY CONTROLS) */}
      <section className="py-14 sm:py-20 md:py-28 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left relative overflow-hidden">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-10 sm:space-y-12 text-left">
          {/* Section Header */}
          <ScrollDrift direction="up" distance={30} duration={1}>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-stodio-border text-left">
              <div className="space-y-2 text-left">
                <div className="flex items-center gap-2 sm:gap-3">
                  <span className="text-xs font-mono font-bold text-white bg-stodio-red px-2.5 py-0.5 rounded-full shadow-sm">
                    02
                  </span>
                  <TagPill variant="red">FOUNDER ROADMAP</TagPill>
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-stodio-white tracking-tight leading-tight">
                  The Founder Journey
                </h2>
              </div>
              <p className="text-xs font-mono text-stodio-muted max-w-md">
                From luxury hospitality operations and five-star Taj management to high-altitude military documentation and founding Ārohana.
              </p>
            </div>
          </ScrollDrift>

          {/* Interactive Milestone Roadmap Component */}
          <FounderRoadmap />
        </div>
      </section>

      {/* 4. TEAM MEMBERS & LEADERSHIP SECTION (PARAGRAPHIC FORMAT, NO SOCIAL MEDIA) */}
      <section className="py-16 sm:py-20 md:py-28 border-b border-stodio-dashed border-stodio-border bg-stodio-bg text-left relative overflow-hidden">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-12 sm:space-y-16 text-left">
          {/* Section Header */}
          <div className="space-y-4 max-w-4xl text-left">
            <ScrollDrift direction="up" distance={20} duration={0.8} delay={0.05}>
              <div className="flex flex-wrap items-center justify-start gap-2 sm:gap-3">
                <span className="text-xs font-mono font-bold text-white bg-stodio-red px-2.5 py-0.5 rounded-full shadow-sm">
                  03
                </span>
                <TagPill variant="red">Leadership Collective</TagPill>
              </div>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={30} duration={1} delay={0.15}>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-stodio-white leading-[1.08] text-left">
                Brand is only as strong as the thinking behind it.
              </h2>
            </ScrollDrift>

            <ScrollDrift direction="up" distance={25} duration={1} delay={0.25}>
              <p className="text-base sm:text-lg md:text-xl text-stodio-muted font-normal leading-relaxed text-left max-w-3xl">
                Behind Ārohana is an interdisciplinary collective of operators, commercial strategists, filmmakers, and creative architects who have built, run, and scaled systems on the ground.
              </p>
            </ScrollDrift>
          </div>

          {/* Team Members Grid — Rich Paragraphic Format */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {TEAM_MEMBERS.map((member, idx) => (
              <ScrollDrift key={member.id} direction="up" distance={25} duration={0.8} delay={idx * 0.08}>
                <div className="h-full rounded-3xl bg-stodio-surface border border-stodio-border overflow-hidden hover:border-stodio-red/40 transition-all duration-300 flex flex-col justify-between hover:shadow-card group">
                  {/* Portrait Header */}
                  <div className="relative aspect-[16/11] w-full bg-[#EAEDF1] overflow-hidden">
                    <Image
                      src={member.image}
                      alt={`${member.name}, ${member.role}`}
                      fill
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-103"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    
                    {/* Position Label in Top Left */}
                    <div className="absolute top-3.5 left-3.5">
                      <span className="text-[10px] font-mono font-bold text-white bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/20 uppercase">
                        0{idx + 1}
                      </span>
                    </div>

                    {/* Name in Bottom Left of Portrait */}
                    <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white">
                      <div className="flex items-baseline gap-1.5">
                        {member.prefix && (
                          <span className="text-xs font-semibold text-white/70">{member.prefix}</span>
                        )}
                        <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white">
                          {member.name}
                        </h3>
                      </div>
                      <p className="text-xs font-semibold text-stodio-red">
                        {member.role}
                      </p>
                    </div>
                  </div>

                  {/* Paragraphic Body & Details (No Social Media) */}
                  <div className="p-6 sm:p-7 flex flex-col justify-between flex-1 space-y-5 bg-white text-left">
                    <div className="space-y-3">
                      <div className="pb-3 border-b border-stodio-border/60">
                        <span className="text-[11px] font-mono font-bold text-stodio-muted uppercase tracking-wider block">
                          {member.division}
                        </span>
                      </div>

                      {/* Rich Paragraphic Narrative */}
                      <p className="text-xs sm:text-sm text-stodio-muted font-normal leading-relaxed text-justify sm:text-left">
                        {member.bio}
                      </p>
                    </div>

                    {/* Domain Focus Badges */}
                    <div className="pt-4 border-t border-stodio-border/60 space-y-2">
                      <span className="text-[10px] font-mono font-bold text-stodio-subtle uppercase tracking-wider block">
                        Core Competencies
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {member.focusAreas.map((area) => (
                          <span
                            key={area}
                            className="text-[10px] font-mono font-medium text-stodio-muted bg-stodio-surface border border-stodio-border px-2.5 py-1 rounded-md"
                          >
                            {area}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollDrift>
            ))}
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
