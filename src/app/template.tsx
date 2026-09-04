'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { EASE_PREMIUM } from '@/lib/motion';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface TemplateProps {
  children: React.ReactNode;
}

export default function Template({ children }: TemplateProps) {
  const prefersReduced = usePrefersReducedMotion();

  if (prefersReduced) {
    return <>{children}</>;
  }

  return (
    <>
      {/* 1. Cinematic Brand Curtain Wipe Reveal (Top to Bottom) */}
      <motion.div
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{
          duration: 0.55,
          ease: EASE_PREMIUM,
        }}
        style={{ transformOrigin: 'top' }}
        className="fixed inset-0 z-[999] bg-[#0A0A0A] pointer-events-none"
      />

      {/* 2. Page Content Entrance */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.6,
          ease: EASE_PREMIUM,
          delay: 0.1,
        }}
      >
        {children}
      </motion.div>
    </>
  );
}
