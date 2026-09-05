'use client';

import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

export function CustomCursor() {
  const [isClient, setIsClient] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [cursorType, setCursorType] = useState<'default' | 'view' | 'open' | 'explore' | 'cta'>('default');
  const prefersReduced = usePrefersReducedMotion();

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 350, mass: 0.5 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Only enable on desktop with fine pointer
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (prefersReduced) return;

    setIsClient(true);

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      // Check hovered element
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorTarget = target.closest('[data-cursor]') as HTMLElement | null;
      if (cursorTarget) {
        const val = cursorTarget.getAttribute('data-cursor');
        if (val === 'none' || val === 'hidden') {
          setIsVisible(false);
          return;
        }
        if (val === 'view' || val === 'open' || val === 'explore' || val === 'cta') {
          if (!isVisible) setIsVisible(true);
          setCursorType(val);
          return;
        }
      }

      if (!isVisible) setIsVisible(true);

      // Check if hovering interactive link or button without explicit data-cursor
      const isInteractive = target.closest('a, button, [role="button"]');
      if (isInteractive) {
        setCursorType('cta');
        return;
      }

      setCursorType('default');
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleScroll = () => {
      if (typeof document === 'undefined') return;
      const el = document.elementFromPoint(mouseX.get(), mouseY.get()) as HTMLElement | null;
      if (!el) return;
      const cursorTarget = el.closest('[data-cursor]') as HTMLElement | null;
      if (cursorTarget) {
        const val = cursorTarget.getAttribute('data-cursor');
        if (val === 'none' || val === 'hidden') {
          setIsVisible(false);
          return;
        }
      }
      setIsVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [mouseX, mouseY, isVisible, prefersReduced]);

  if (!isClient || prefersReduced || !isVisible) return null;

  const isExpanded = cursorType !== 'default';

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center will-change-transform"
      style={{
        x: cursorX,
        y: cursorY,
      }}
    >
      <motion.div
        animate={{
          scale: isExpanded ? 1 : 1,
          width: cursorType === 'default' ? 10 : cursorType === 'cta' ? 36 : 64,
          height: cursorType === 'default' ? 10 : cursorType === 'cta' ? 36 : 64,
          backgroundColor:
            cursorType === 'default'
              ? 'rgba(222, 50, 45, 0.9)'
              : cursorType === 'cta'
              ? 'rgba(10, 10, 10, 0.15)'
              : 'rgba(10, 10, 10, 0.88)',
          borderColor:
            cursorType === 'default'
              ? 'transparent'
              : cursorType === 'cta'
              ? 'rgba(222, 50, 45, 0.4)'
              : 'rgba(255, 255, 255, 0.2)',
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 350 }}
        className="rounded-full flex items-center justify-center backdrop-blur-sm border shadow-sm overflow-hidden"
      >
        {cursorType === 'view' && (
          <motion.span
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-[10px] font-mono font-bold tracking-wider text-white uppercase"
          >
            VIEW
          </motion.span>
        )}
        {cursorType === 'open' && (
          <motion.span
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-[10px] font-mono font-bold tracking-wider text-white uppercase"
          >
            OPEN
          </motion.span>
        )}
        {cursorType === 'explore' && (
          <motion.span
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-[9px] font-mono font-bold tracking-widest text-white uppercase"
          >
            EXPLORE
          </motion.span>
        )}
        {cursorType === 'cta' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <ArrowUpRight className="w-3.5 h-3.5 text-[#DE322D]" />
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
}
