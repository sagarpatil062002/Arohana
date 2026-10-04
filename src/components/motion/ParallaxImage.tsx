'use client';

import React, { useRef, useEffect } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

export interface ParallaxImageProps {
  src?: string;
  alt?: string;
  aspectRatio?: string;
  borderRadius?: string;
  style?: React.CSSProperties;
  className?: string;
  priority?: boolean;
  speed?: number; // percentage shift or decimal
  maxOffset?: number;
  children?: React.ReactNode;
}

export function ParallaxImage({
  src,
  alt = '',
  aspectRatio,
  borderRadius,
  style = {},
  className = '',
  priority = false,
  speed = 10,
  maxOffset,
  children,
}: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const container = containerRef.current;
    const imgEl = imageRef.current;
    if (!container || !imgEl) return;

    const shiftAmount = maxOffset !== undefined ? maxOffset : (speed < 1 ? speed * 100 : speed);

    gsap.fromTo(
      imgEl,
      { yPercent: -shiftAmount },
      {
        yPercent: shiftAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: container,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      }
    );
  }, [speed, maxOffset]);

  if (children) {
    return (
      <div
        ref={containerRef}
        style={{
          position: 'relative',
          width: '100%',
          overflow: 'hidden',
          ...style,
        }}
        className={className}
      >
        <div
          ref={imageRef}
          style={{
            position: 'relative',
            width: '100%',
            willChange: 'transform',
          }}
        >
          {children}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        width: '100%',
        aspectRatio: aspectRatio || '16/10',
        borderRadius: borderRadius || '24px',
        overflow: 'hidden',
        ...style,
      }}
      className={className}
    >
      <div
        ref={imageRef}
        style={{
          position: 'absolute',
          inset: '-10% 0',
          width: '100%',
          height: '120%',
          willChange: 'transform',
        }}
      >
        {src && (
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            style={{ objectFit: 'cover' }}
          />
        )}
      </div>
    </div>
  );
}

export default ParallaxImage;
