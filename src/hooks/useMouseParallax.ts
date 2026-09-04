'use client';

import { useState, useEffect } from 'react';
import { useMotionValue, useSpring } from 'framer-motion';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface MouseParallaxOptions {
  intensity?: number; // max pixel displacement (default: 8px)
  stiffness?: number;
  damping?: number;
}

export function useMouseParallax(options: MouseParallaxOptions = {}) {
  const { intensity = 8, stiffness = 120, damping = 20 } = options;
  const [isDesktop, setIsDesktop] = useState(false);
  const prefersReduced = usePrefersReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness, damping });
  const springY = useSpring(mouseY, { stiffness, damping });

  useEffect(() => {
    // Only enable on desktop pointer devices
    const isTouch =
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0 ||
      window.innerWidth < 1024;

    setIsDesktop(!isTouch && !prefersReduced);

    if (isTouch || prefersReduced) return;

    const handleMouseMove = (e: MouseEvent) => {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      const normalizedX = (e.clientX - centerX) / centerX;
      const normalizedY = (e.clientY - centerY) / centerY;

      mouseX.set(normalizedX * intensity);
      mouseY.set(normalizedY * intensity);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [intensity, mouseX, mouseY, prefersReduced]);

  if (!isDesktop || prefersReduced) {
    return { x: 0, y: 0 };
  }

  return { x: springX, y: springY };
}
