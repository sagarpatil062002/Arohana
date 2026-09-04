'use client';

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { EASE_PREMIUM } from '@/lib/motion';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface RevealTextProps {
  children: React.ReactNode;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'div' | 'span';
  mode?: 'words' | 'lines' | 'fade';
  className?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
  once?: boolean;
}

export function RevealText({
  children,
  as: Component = 'div',
  mode = 'words',
  className = '',
  delay = 0,
  stagger = 0.025,
  duration = 0.7,
  once = true,
}: RevealTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, margin: '-10% 0px -10% 0px' });
  const prefersReduced = usePrefersReducedMotion();

  const Comp = Component as React.ElementType;

  // If text is not plain string or reduced motion is preferred, render directly
  if (typeof children !== 'string' || prefersReduced) {
    return <Comp className={className}>{children}</Comp>;
  }

  if (mode === 'words') {
    const words = children.split(' ');

    return (
      <Comp ref={ref} className={`${className} inline-block`}>
        {words.map((word, i) => (
          <span
            key={i}
            className="inline-block overflow-hidden align-top mr-[0.28em] pb-[0.05em]"
          >
            <motion.span
              className="inline-block"
              initial={{ y: '110%', opacity: 0 }}
              animate={isInView ? { y: '0%', opacity: 1 } : { y: '110%', opacity: 0 }}
              transition={{
                duration,
                ease: EASE_PREMIUM,
                delay: delay + i * stagger,
              }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </Comp>
    );
  }

  if (mode === 'lines') {
    return (
      <Comp ref={ref} className={`${className} overflow-hidden`}>
        <motion.div
          initial={{ y: '105%', opacity: 0 }}
          animate={isInView ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
          transition={{
            duration: duration * 1.15,
            ease: EASE_PREMIUM,
            delay,
          }}
        >
          {children}
        </motion.div>
      </Comp>
    );
  }

  return (
    <Comp ref={ref} className={className}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{
          duration,
          ease: EASE_PREMIUM,
          delay,
        }}
      >
        {children}
      </motion.div>
    </Comp>
  );
}
