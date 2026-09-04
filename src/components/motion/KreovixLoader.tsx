'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface KreovixLoaderProps {
  onComplete?: () => void;
}

export function KreovixLoader({ onComplete }: KreovixLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [shouldRender, setShouldRender] = useState(true);
  const prefersReducedMotion = usePrefersReducedMotion();

  // Prevent scroll during loading
  useEffect(() => {
    if (!isFinished && shouldRender) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isFinished, shouldRender]);

  useEffect(() => {
    if (prefersReducedMotion) {
      setIsFinished(true);
      setShouldRender(false);
      onComplete?.();
      return;
    }

    // High-performance smooth counter 0 -> 100% over ~1.5s
    const startTime = performance.now();
    const duration = 1500; // ms

    let rafId: number;
    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const rawProgress = Math.min(1, elapsed / duration);
      
      // Easing curve (easeOutCubic)
      const easeProgress = 1 - Math.pow(1 - rawProgress, 3);
      const currentVal = Math.round(easeProgress * 100);
      
      setProgress(currentVal);

      if (rawProgress < 1) {
        rafId = requestAnimationFrame(animate);
      } else {
        setProgress(100);
        setTimeout(() => {
          setIsFinished(true);
          onComplete?.();
          setTimeout(() => setShouldRender(false), 900);
        }, 280);
      }
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion, onComplete]);

  if (!shouldRender) return null;

  const getStatusText = () => {
    if (progress < 35) return 'INITIALIZING EXPERIENCE';
    if (progress < 75) return 'LOADING CURATED ASSETS';
    return 'ENTERING ĀROHANA';
  };

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          key="kreovix-loader"
          initial={{ opacity: 1 }}
          exit={{
            y: '-100%',
            transition: {
              duration: 0.85,
              ease: [0.76, 0, 0.24, 1], // Cinematic curtain slide upward
            },
          }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-between bg-[#08080A] text-white select-none px-6 py-10 pointer-events-auto overflow-hidden"
        >
          {/* Subtle architectural background grid & radial glow */}
          <div className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#DE322D]/8 rounded-full blur-[120px] pointer-events-none" />

          {/* Top Editorial Label Bar */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 0.7, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-between w-full max-w-5xl text-[10px] font-mono tracking-[0.25em] uppercase text-[#8E8E96]"
          >
            <span>ĀROHANA CONSULTANCY</span>
            <span className="hidden sm:inline">BRANDS · BUSINESSES · EXPERIENCES</span>
            <span>EST. 2020</span>
          </motion.div>

          {/* Central Ārohana Logo Presentation */}
          <div className="relative flex flex-col items-center justify-center my-auto">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex flex-col items-center"
            >
              {/* Logo Presentation */}
              <div className="relative h-16 sm:h-20 md:h-24 w-64 sm:w-80 md:w-96 flex items-center justify-center">
                <Image
                  src="/images/arohana-logo.png"
                  alt="Ārohana Consultancy"
                  fill
                  priority
                  className="object-contain [filter:brightness(0)_invert(1)] drop-shadow-[0_0_35px_rgba(255,255,255,0.25)]"
                />
              </div>

              {/* Sub-tagline with micro line reveal */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.6 }}
                className="mt-6 flex items-center gap-3"
              >
                <div className="w-6 h-[1px] bg-[#DE322D]" />
                <p className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.28em] text-white/75 text-center">
                  Brands · Businesses · Experiences
                </p>
                <div className="w-6 h-[1px] bg-[#DE322D]" />
              </motion.div>
            </motion.div>
          </div>

          {/* Bottom Progress Counter and Minimal Progress Bar */}
          <div className="w-full max-w-5xl flex flex-col items-center gap-3">
            <div className="w-full flex items-center justify-between text-xs font-mono tracking-widest text-[#8E8E96]">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#DE322D] animate-ping" />
                <span className="uppercase text-[10px] text-white/60 tracking-wider">
                  {getStatusText()}
                </span>
              </div>
              <span className="text-white font-medium text-sm tabular-nums font-mono">
                [ {progress.toString().padStart(2, '0')}% ]
              </span>
            </div>

            {/* Minimal High-Tech Line */}
            <div className="w-full h-[1px] bg-white/10 relative overflow-hidden rounded-full">
              <motion.div
                className="absolute top-0 bottom-0 left-0 bg-[#DE322D]"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'linear' }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

