/**
 * Ārohana Global Motion System Constants and Variants
 * Standardized easing: cubic-bezier(.16, 1, .3, 1)
 * Principles: REVEAL → MOVE → INTERACT → TRANSITION
 */

export const EASE_PREMIUM = [0.16, 1, 0.3, 1] as const;
export const EASE_CSS = 'cubic-bezier(0.16, 1, 0.3, 1)';
export const EASE_OUT = [0.25, 1, 0.5, 1] as const;
export const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const;

export const DURATION = {
  instant: 0.2,
  fast: 0.4,
  normal: 0.7,
  slow: 0.9,
  cinematic: 1.1,
} as const;

export const transitions = {
  premium: {
    duration: DURATION.normal,
    ease: EASE_PREMIUM,
  },
  cinematic: {
    duration: DURATION.cinematic,
    ease: EASE_PREMIUM,
  },
  fast: {
    duration: DURATION.fast,
    ease: EASE_PREMIUM,
  },
  springSnappy: {
    type: 'spring' as const,
    stiffness: 300,
    damping: 30,
  },
  springGentle: {
    type: 'spring' as const,
    stiffness: 140,
    damping: 22,
  },
};

export const fadeInUpVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: transitions.premium,
  },
};

export const lineMaskVariant = {
  hidden: { y: '105%', opacity: 0 },
  visible: {
    y: '0%',
    opacity: 1,
    transition: transitions.cinematic,
  },
};

export const staggerContainer = (staggerDelay = 0.08, delayChildren = 0.1) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: staggerDelay,
      delayChildren,
    },
  },
});
