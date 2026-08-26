'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ArrowRight, Shield, Award, BookOpen, Video, Users, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { TagPill } from '@/components/ui/TagPill';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ArmyProjectBlock } from '@/components/army/ArmyProjectBlock';
import { useCmsStore } from '@/lib/cmsStore';
import { SEED_ARMY_PROJECTS } from '@/data/seed-cms';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { StaggerContainer, StaggerItem } from '@/components/motion/StaggerContainer';

export function ArmyProjectsView() {
  const { armyProjects } = useCmsStore();

  const list = Array.isArray(armyProjects) && armyProjects.length > 0 ? armyProjects : SEED_ARMY_PROJECTS;

  return (
    <div className="space-y-0 text-stodio-white">
      {/* 1. HERO SECTION */}
      <section className="pt-8 pb-20 md:pb-28 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <ScrollReveal variant="slide-up" duration={750} className="max-w-4xl space-y-6">
            <div className="flex items-center gap-3">
              <TagPill variant="red">Institutional & Defence Practice</TagPill>
              <span className="text-xs font-mono text-stodio-muted uppercase">
                Western Command · 14 Corps · Fire & Fury
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tighter text-stodio-white leading-[1.05]">
              Selected Indian Army Projects
            </h1>

            <p className="text-lg sm:text-xl md:text-2xl text-stodio-muted font-normal leading-relaxed max-w-3xl">
              From high-altitude corps headquarters and historical regimental commemorations to sensitive border community outreach and ceremonial documentation, Ārohana has delivered specialised communication, publication design, and documentary production tailored to rigorous operational environments.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Button href="/contact" variant="red" size="lg" icon="arrow">
                Discuss an Institutional Brief
              </Button>
              <Button href="#army-showcase" variant="dark" size="lg" icon="upRight">
                Explore Selected Projects
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. CONSOLIDATED CAPABILITY SUMMARY */}
      <section className="py-16 md:py-20 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <ScrollReveal variant="slide-up" duration={700} className="p-8 md:p-12 rounded-3xl bg-stodio-surface border border-stodio-border space-y-6 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-stodio-red font-semibold">[ 01 ]</span>
              <TagPill>Capability Scope</TagPill>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-stodio-white">
              Communication with precision, dignity & operational respect.
            </h2>
            <p className="text-base text-stodio-muted leading-relaxed max-w-4xl font-normal">
              Across these diverse engagements, Ārohana has contributed across strategic communication, publication design, coffee-table book curation, documentary and video production, scripting, voice-over direction, sound engineering, editing, and disciplined on-ground execution.
            </p>
            <StaggerContainer staggerDelay={80} className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-stodio-border">
              <StaggerItem index={0}>
                <div className="p-4 rounded-2xl bg-white border border-stodio-border space-y-1 shadow-sm hover:border-stodio-red/40 hover:-translate-y-1 transition-all duration-300 ease-editorial">
                  <span className="text-xs font-mono text-stodio-red block">01</span>
                  <span className="text-sm font-medium text-stodio-white">Investitures & Ceremonials</span>
                </div>
              </StaggerItem>
              <StaggerItem index={1}>
                <div className="p-4 rounded-2xl bg-white border border-stodio-border space-y-1 shadow-sm hover:border-stodio-red/40 hover:-translate-y-1 transition-all duration-300 ease-editorial">
                  <span className="text-xs font-mono text-stodio-red block">02</span>
                  <span className="text-sm font-medium text-stodio-white">Archival Book Design</span>
                </div>
              </StaggerItem>
              <StaggerItem index={2}>
                <div className="p-4 rounded-2xl bg-white border border-stodio-border space-y-1 shadow-sm hover:border-stodio-red/40 hover:-translate-y-1 transition-all duration-300 ease-editorial">
                  <span className="text-xs font-mono text-stodio-red block">03</span>
                  <span className="text-sm font-medium text-stodio-white">Corps Documentaries</span>
                </div>
              </StaggerItem>
              <StaggerItem index={3}>
                <div className="p-4 rounded-2xl bg-white border border-stodio-border space-y-1 shadow-sm hover:border-stodio-red/40 hover:-translate-y-1 transition-all duration-300 ease-editorial">
                  <span className="text-xs font-mono text-stodio-red block">04</span>
                  <span className="text-sm font-medium text-stodio-white">Border Community Outreach</span>
                </div>
              </StaggerItem>
            </StaggerContainer>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. PROJECT SECTIONS (ALL ENGAGEMENTS) */}
      <section id="army-showcase" className="py-24 md:py-36 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16">
          <SectionHeading
            number="02"
            tag="Selected Engagements"
            title="Projects delivered across commands & corps."
            subtitle="Explore ceremonial films, publications, and border community initiatives across the Western and Northern theatres."
          />

          <div className="space-y-12">
            {list.map((project, index) => (
              <div
                key={project.id || index}
                id={project.id}
                className="scroll-mt-32"
              >
                <ArmyProjectBlock
                  project={project}
                  index={index}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CONFIDENTIALITY & OPERATIONAL NOTICE */}
      <section className="py-24 md:py-36 bg-stodio-bg">
        <div className="max-w-4xl mx-auto px-6 md:px-12 text-center space-y-8">
          <ScrollReveal variant="slide-up" duration={800} className="p-8 md:p-14 rounded-3xl md:rounded-[2.5rem] bg-stodio-surface border border-stodio-border space-y-6 shadow-sm">
            <div className="w-12 h-12 rounded-full bg-white border border-stodio-border flex items-center justify-center mx-auto text-stodio-red shadow-sm">
              <Shield className="w-6 h-6" />
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold text-stodio-white tracking-tight">
              Operational Protocols & Confidentiality
            </h3>

            <p className="text-sm sm:text-base text-stodio-muted max-w-2xl mx-auto leading-relaxed font-normal">
              Ārohana executes institutional defence projects under formal authorization and strict information sensitivity standards. Media published on this portal reflects publicly cleared ceremonial, commemorative, and community initiatives only.
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <Button href="/contact" variant="red" size="lg" icon="arrow">
                Initiate Official Conversation
              </Button>
              <Button href="/work" variant="dark" size="lg" icon="upRight">
                View Corporate Case Studies
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
