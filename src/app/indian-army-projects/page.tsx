import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ArrowRight, Shield, Award, BookOpen, Video, Users, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { TagPill } from '@/components/ui/TagPill';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ARMY_PROJECTS, ARMY_PROJECTS_INTRO } from '@/data/army-projects';
import { SITE_METADATA } from '@/data/navigation';

export const metadata = {
  title: SITE_METADATA.seo.army.title,
  description: SITE_METADATA.seo.army.description,
};

export default function IndianArmyProjectsPage() {
  return (
    <div className="space-y-0 text-stodio-white">
      {/* 1. HERO SECTION */}
      <section className="pt-8 pb-20 md:pb-28 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-4xl space-y-6">
            <div className="flex items-center gap-3">
              <TagPill variant="red">Institutional & Defence Practice</TagPill>
              <span className="text-xs font-mono text-stodio-muted uppercase">
                Western Command · 14 Corps · Fire & Fury
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tighter text-stodio-white leading-[1.05]">
              {ARMY_PROJECTS_INTRO.headline}
            </h1>

            <p className="text-lg sm:text-xl md:text-2xl text-stodio-muted font-normal leading-relaxed max-w-3xl">
              {ARMY_PROJECTS_INTRO.editorialLead}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Button href="/contact" variant="red" size="lg" icon="arrow">
                Discuss an Institutional Brief
              </Button>
              <Button href="#army-showcase" variant="dark" size="lg" icon="upRight">
                Explore Selected Projects
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CONSOLIDATED CAPABILITY SUMMARY */}
      <section className="py-16 md:py-20 border-b border-stodio-dashed border-stodio-border bg-stodio-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="p-8 md:p-12 rounded-3xl bg-stodio-card border border-stodio-border space-y-6 shadow-card">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-stodio-red font-semibold">[ 01 ]</span>
              <TagPill>Capability Scope</TagPill>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-stodio-white">
              Communication with precision, dignity & operational respect.
            </h2>
            <p className="text-base text-stodio-muted leading-relaxed max-w-4xl">
              {ARMY_PROJECTS_INTRO.consolidatedCapability}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-stodio-border">
              <div className="p-4 rounded-2xl bg-stodio-surface border border-stodio-border space-y-1">
                <span className="text-xs font-mono text-stodio-red block">01</span>
                <span className="text-sm font-medium text-stodio-white">Investitures & Ceremonials</span>
              </div>
              <div className="p-4 rounded-2xl bg-stodio-surface border border-stodio-border space-y-1">
                <span className="text-xs font-mono text-stodio-red block">02</span>
                <span className="text-sm font-medium text-stodio-white">Archival Book Design</span>
              </div>
              <div className="p-4 rounded-2xl bg-stodio-surface border border-stodio-border space-y-1">
                <span className="text-xs font-mono text-stodio-red block">03</span>
                <span className="text-sm font-medium text-stodio-white">Corps Documentaries</span>
              </div>
              <div className="p-4 rounded-2xl bg-stodio-surface border border-stodio-border space-y-1">
                <span className="text-xs font-mono text-stodio-red block">04</span>
                <span className="text-sm font-medium text-stodio-white">Border Community Outreach</span>
              </div>
            </div>
          </div>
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
            {ARMY_PROJECTS.map((project, index) => (
              <div
                key={project.id}
                className="p-8 md:p-12 rounded-3xl md:rounded-[2.5rem] bg-stodio-card border border-stodio-border hover:border-stodio-red/50 transition-all duration-300 shadow-card space-y-8"
              >
                {/* Project Header */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-stodio-border">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono text-stodio-red font-semibold">
                        0{index + 1}
                      </span>
                      {project.unitOrContext && (
                        <span className="text-[11px] font-mono text-stodio-muted uppercase px-3 py-1 rounded-full border border-stodio-border bg-stodio-surface">
                          {project.unitOrContext}
                        </span>
                      )}
                    </div>
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-stodio-white">
                      {project.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-mono text-stodio-subtle uppercase px-2.5 py-1 rounded-full bg-stodio-surface border border-stodio-border"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Project Description */}
                <p className="text-base sm:text-lg text-stodio-muted font-normal leading-relaxed max-w-4xl">
                  {project.description}
                </p>

                {/* Project Media Grid (if images exist) */}
                {project.images && project.images.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                    {project.images.map((img, iIdx) => (
                      <div
                        key={iIdx}
                        className="group rounded-2xl overflow-hidden border border-stodio-border bg-stodio-surface space-y-3"
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden">
                          <Image
                            src={img.image}
                            alt={img.caption}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            sizes="(max-width: 768px) 100vw, 50vw"
                          />
                        </div>
                        <div className="p-4 pt-0">
                          <p className="text-xs text-stodio-muted">
                            {img.caption}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Confidential Project Notice */}
                {project.confidentialNotice && (
                  <div className="p-5 rounded-2xl bg-stodio-surface border border-stodio-dashed border-stodio-border text-xs font-mono text-stodio-subtle flex items-center gap-3">
                    <Shield className="w-5 h-5 text-stodio-red flex-shrink-0" />
                    <span>{project.confidentialNotice}</span>
                  </div>
                )}

                {/* Case Study Link if available */}
                {project.linkToCaseStudy && (
                  <div className="pt-2">
                    <Button href={project.linkToCaseStudy} variant="red" size="sm" icon="arrow">
                      Read In-Depth Case Study
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CLOSING STATEMENT & CTA */}
      <section className="py-24 md:py-36 bg-stodio-bg text-center">
        <div className="max-w-3xl mx-auto px-6 md:px-12 space-y-8">
          <TagPill variant="red">Rigorous Standards</TagPill>
          <blockquote className="text-2xl sm:text-4xl font-normal tracking-tight text-stodio-white leading-snug">
            “{ARMY_PROJECTS_INTRO.closingQuote}”
          </blockquote>
          <p className="text-base text-stodio-muted">
            Ārohana brings the same discipline, confidentiality, and high-standard craft to all institutional engagements.
          </p>
          <div className="pt-4 flex items-center justify-center gap-4">
            <Button href="/contact" variant="red" size="lg" icon="arrow">
              Start a Conversation
            </Button>
            <Button href="/work" variant="dark" size="lg" icon="upRight">
              View All Work
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
