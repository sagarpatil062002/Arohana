'use client';

import React from 'react';
import { SelectedWork } from './SelectedWork';

export interface CaseStudyItem {
  slug: string;
  clientName?: string;
  title?: string;
  subtitle?: string;
  heroBusinessStatement?: string;
  heroImage?: string;
  heroMedia?: string;
  sector?: string;
  tags?: string[];
  snapshot?: {
    sector?: string;
    location?: string;
    engagementType?: string;
    duration?: string;
    coreCapabilities?: string[];
  };
  theThinking?: string[];
  theSituation?: string[];
  proofOutcomes?: Array<{
    metricOrChange: string;
    description: string;
  }>;
  proof?: {
    verifiedText?: string;
    metricsNote?: string;
  };
}

interface CaseStudyCarouselProps {
  studies: CaseStudyItem[];
}

export function CaseStudyCarousel({ studies }: CaseStudyCarouselProps) {
  return <SelectedWork studies={studies as any} />;
}

export { SelectedWork };
