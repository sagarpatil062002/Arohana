'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';
import { EASE_PREMIUM } from '@/lib/motion';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface StaggerRevealProps {
  children: React.ReactNode;
  as?: React.ElementType;
  className?: string;
  delay?: number;
  stagger?: number;
  id?: string;
}

const containerVariants = (stagger: number, delay: number): Variants => ({
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: delay,
      staggerChildren: stagger,
    },
  },
});

export function StaggerReveal({
  children,
  as: Component = 'div',
  className = '',
  delay = 0.1,
  stagger = 0.12,
  id,
}: StaggerRevealProps) {
  const prefersReduced = usePrefersReducedMotion();
  const Comp = Component as React.ElementType;

  if (prefersReduced) {
    return (
      <Comp id={id} className={className}>
        {children}
      </Comp>
    );
  }

  return (
    <Comp id={id} className={className}>
      <motion.div
        variants={containerVariants(stagger, delay)}
        initial="hidden"
        animate="visible"
        className="w-full flex flex-col justify-between flex-1 space-y-8 sm:space-y-10 my-auto"
      >
        {children}
      </motion.div>
    </Comp>
  );
}

interface StaggerRevealHeadlineProps {
  children: string | string[];
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'div';
  className?: string;
  ariaLabel?: string;
  id?: string;
  style?: React.CSSProperties;
}

const headlineLineVariant: Variants = {
  hidden: {
    y: '115%',
    opacity: 0,
  },
  visible: {
    y: '0%',
    opacity: 1,
    transition: {
      duration: 0.88,
      ease: EASE_PREMIUM,
    },
  },
};

export function StaggerRevealHeadline({
  children,
  as: Component = 'h1',
  className = '',
  ariaLabel,
  id,
  style,
}: StaggerRevealHeadlineProps) {
  const prefersReduced = usePrefersReducedMotion();
  const Comp = Component as React.ElementType;

  const rawText = Array.isArray(children) ? children.join(' ') : children;
  const lines = Array.isArray(children)
    ? children
    : children.includes('\n')
    ? children.split('\n')
    : children.includes(',')
    ? [children.split(',')[0] + ',', children.split(',').slice(1).join(',').trim()]
    : [children];

  if (prefersReduced) {
    return (
      <Comp id={id} className={className} style={style} aria-label={ariaLabel || rawText}>
        {lines.map((line, idx) => (
          <span key={idx} className="block">
            {line}
          </span>
        ))}
      </Comp>
    );
  }

  return (
    <Comp id={id} className={className} style={style} aria-label={ariaLabel || rawText}>
      {lines.map((line, idx) => (
        <span key={idx} className="block overflow-hidden pb-1">
          <motion.span
            className="block"
            variants={headlineLineVariant}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Comp>
  );
}

interface StaggerRevealItemProps {
  children: React.ReactNode;
  as?: React.ElementType;
  className?: string;
  id?: string;
  travel?: number;
  style?: React.CSSProperties;
}

export function StaggerRevealItem({
  children,
  as: Component = 'div',
  className = '',
  id,
  travel = 28,
  style,
}: StaggerRevealItemProps) {
  const prefersReduced = usePrefersReducedMotion();
  const Comp = Component as React.ElementType;

  const itemVariants: Variants = {
    hidden: {
      y: travel,
      opacity: 0,
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.72,
        ease: EASE_PREMIUM,
      },
    },
  };

  if (prefersReduced) {
    return (
      <Comp id={id} className={className} style={style}>
        {children}
      </Comp>
    );
  }

  return (
    <motion.div variants={itemVariants} className={className} id={id} style={style}>
      {children}
    </motion.div>
  );
}
