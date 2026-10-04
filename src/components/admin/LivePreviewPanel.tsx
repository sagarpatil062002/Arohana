'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Monitor,
  Tablet,
  Smartphone,
  RotateCcw,
  ExternalLink,
  Maximize2,
  Minimize2,
  Sliders,
} from 'lucide-react';

interface LivePreviewPanelProps {
  previewUrl?: string;
  title?: string;
}

export default function LivePreviewPanel({ previewUrl = '/', title }: LivePreviewPanelProps) {
  const [device, setDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [key, setKey] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [containerDim, setContainerDim] = useState({ width: 600, height: 700 });
  const containerRef = useRef<HTMLDivElement>(null);

  // Measure container dimensions for responsive scaling
  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const { clientWidth, clientHeight } = containerRef.current;
        if (clientWidth > 0 && clientHeight > 0) {
          setContainerDim({ width: clientWidth, height: clientHeight });
        }
      }
    };

    updateDimensions();

    const resizeObserver = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(updateDimensions)
      : null;

    if (containerRef.current && resizeObserver) {
      resizeObserver.observe(containerRef.current);
    }
    window.addEventListener('resize', updateDimensions);

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener('resize', updateDimensions);
    };
  }, [isFullscreen]);

  // Ensure normalized URL always carries preview=true so CmsProvider loads Centralized Draft Store
  const normalizedPreviewUrl = useMemo(() => {
    if (!previewUrl) return '/?preview=true';
    if (previewUrl.includes('preview=true')) return previewUrl;
    return previewUrl.includes('?') ? `${previewUrl}&preview=true` : `${previewUrl}?preview=true`;
  }, [previewUrl]);

  // Viewport definitions
  const DESKTOP_TARGET_WIDTH = 1280;
  const TABLET_TARGET_WIDTH = 768;
  const MOBILE_TARGET_WIDTH = 375;

  // Compute scaling factor and dimensions based on device mode
  const { targetWidth, scale, iframeHeight, wrapperStyle, frameBorder } = useMemo(() => {
    const cw = containerDim.width || 600;
    const ch = containerDim.height || 700;

    if (device === 'desktop') {
      const s = Math.min(1, Math.max(0.25, cw / DESKTOP_TARGET_WIDTH));
      const effHeight = Math.round(ch / s);
      return {
        targetWidth: DESKTOP_TARGET_WIDTH,
        scale: s,
        iframeHeight: effHeight,
        wrapperStyle: {
          width: `${DESKTOP_TARGET_WIDTH}px`,
          height: `${effHeight}px`,
          transform: `scale(${s})`,
          transformOrigin: 'top left',
        },
        frameBorder: 'none',
      };
    } else if (device === 'tablet') {
      if (cw < TABLET_TARGET_WIDTH) {
        const s = Math.min(1, Math.max(0.3, cw / TABLET_TARGET_WIDTH));
        const effHeight = Math.round(ch / s);
        return {
          targetWidth: TABLET_TARGET_WIDTH,
          scale: s,
          iframeHeight: effHeight,
          wrapperStyle: {
            width: `${TABLET_TARGET_WIDTH}px`,
            height: `${effHeight}px`,
            transform: `scale(${s})`,
            transformOrigin: 'top left',
          },
          frameBorder: '2px solid #33333A',
        };
      } else {
        return {
          targetWidth: TABLET_TARGET_WIDTH,
          scale: 1,
          iframeHeight: ch - 40,
          wrapperStyle: {
            width: `${TABLET_TARGET_WIDTH}px`,
            height: '100%',
            transform: 'none',
            transformOrigin: 'top center',
          },
          frameBorder: '6px solid #282830',
        };
      }
    } else {
      // Mobile
      return {
        targetWidth: MOBILE_TARGET_WIDTH,
        scale: 1,
        iframeHeight: ch - 40,
        wrapperStyle: {
          width: `${MOBILE_TARGET_WIDTH}px`,
          height: '100%',
          transform: 'none',
          transformOrigin: 'top center',
        },
        frameBorder: '8px solid #24242A',
      };
    }
  }, [device, containerDim]);

  const scalePercent = Math.round(scale * 100);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        backgroundColor: '#16161A',
        borderRadius: isFullscreen ? 0 : '16px',
        overflow: 'hidden',
        border: isFullscreen ? 'none' : '1px solid rgba(255, 255, 255, 0.1)',
        position: isFullscreen ? 'fixed' : 'relative',
        top: isFullscreen ? 0 : undefined,
        left: isFullscreen ? 0 : undefined,
        right: isFullscreen ? 0 : undefined,
        bottom: isFullscreen ? 0 : undefined,
        zIndex: isFullscreen ? 99999 : 1,
      }}
    >
      {/* ─── Top Preview Controls Bar ─── */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0.65rem 1.25rem',
          backgroundColor: '#111114',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          color: '#FFFFFF',
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <span
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: '#22C55E',
              boxShadow: '0 0 8px rgba(34, 197, 94, 0.8)',
            }}
          />
          <span style={{ fontSize: '0.78rem', fontWeight: 650, letterSpacing: '0.06em', color: '#F4F4F5' }}>
            {title || 'CRM DRAFT PREVIEW'}
          </span>
          <span
            style={{
              fontSize: '0.68rem',
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              color: '#A1A1AA',
              padding: '2px 8px',
              borderRadius: '4px',
              fontFamily: 'monospace',
            }}
          >
            {device === 'desktop' ? `1280px · ${scalePercent}% fit` : device === 'tablet' ? '768px · Tablet' : '375px · Mobile'}
          </span>
        </div>

        {/* ─── Device Switcher ─── */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            backgroundColor: 'rgba(255, 255, 255, 0.08)',
            borderRadius: '9999px',
            padding: '2px',
            gap: '2px',
          }}
        >
          <button
            type="button"
            onClick={() => setDevice('desktop')}
            title="Desktop Mode (True 1280px Breakpoint)"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              padding: '0.3rem 0.75rem',
              borderRadius: '9999px',
              border: 'none',
              backgroundColor: device === 'desktop' ? '#FFFFFF' : 'transparent',
              color: device === 'desktop' ? '#111113' : '#A1A1AA',
              fontSize: '0.72rem',
              fontWeight: 650,
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          >
            <Monitor size={13} />
            Desktop
          </button>
          <button
            type="button"
            onClick={() => setDevice('tablet')}
            title="Tablet Mode (768px Breakpoint)"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              padding: '0.3rem 0.75rem',
              borderRadius: '9999px',
              border: 'none',
              backgroundColor: device === 'tablet' ? '#FFFFFF' : 'transparent',
              color: device === 'tablet' ? '#111113' : '#A1A1AA',
              fontSize: '0.72rem',
              fontWeight: 650,
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          >
            <Tablet size={13} />
            Tablet
          </button>
          <button
            type="button"
            onClick={() => setDevice('mobile')}
            title="Mobile Mode (375px Breakpoint)"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              padding: '0.3rem 0.75rem',
              borderRadius: '9999px',
              border: 'none',
              backgroundColor: device === 'mobile' ? '#FFFFFF' : 'transparent',
              color: device === 'mobile' ? '#111113' : '#A1A1AA',
              fontSize: '0.72rem',
              fontWeight: 650,
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          >
            <Smartphone size={13} />
            Mobile
          </button>
        </div>

        {/* ─── Actions: Refresh, Fullscreen, Pop-out ─── */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <button
            type="button"
            onClick={() => setKey((k) => k + 1)}
            title="Reload Preview Frame"
            style={{
              background: 'transparent',
              border: 'none',
              color: '#A1A1AA',
              cursor: 'pointer',
              padding: '5px',
              display: 'flex',
              alignItems: 'center',
              borderRadius: '4px',
            }}
          >
            <RotateCcw size={14} />
          </button>

          <button
            type="button"
            onClick={() => setIsFullscreen(!isFullscreen)}
            title={isFullscreen ? 'Exit Fullscreen' : 'Expand Preview'}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#A1A1AA',
              cursor: 'pointer',
              padding: '5px',
              display: 'flex',
              alignItems: 'center',
              borderRadius: '4px',
            }}
          >
            {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
          </button>

          <a
            href={normalizedPreviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Open Draft Preview in New Tab"
            style={{
              background: 'transparent',
              border: 'none',
              color: '#A1A1AA',
              cursor: 'pointer',
              padding: '5px',
              display: 'flex',
              alignItems: 'center',
              textDecoration: 'none',
              borderRadius: '4px',
            }}
          >
            <ExternalLink size={14} />
          </a>
        </div>
      </div>

      {/* ─── Viewport Frame Container ─── */}
      <div
        ref={containerRef}
        style={{
          flex: 1,
          display: 'flex',
          justifyContent: 'center',
          alignItems: device === 'desktop' ? 'flex-start' : 'center',
          padding: device === 'desktop' ? '0' : '1.5rem',
          overflow: 'hidden',
          backgroundColor: '#0F0F12',
          position: 'relative',
        }}
      >
        <div
          style={{
            ...wrapperStyle,
            backgroundColor: '#F5F5F3',
            borderRadius: device === 'desktop' ? '0' : '18px',
            overflow: 'hidden',
            boxShadow: device === 'desktop' ? 'none' : '0 24px 60px rgba(0, 0, 0, 0.7)',
            border: frameBorder,
            transition: 'width 0.25s ease, transform 0.25s ease',
            position: 'relative',
          }}
        >
          <iframe
            key={key}
            src={normalizedPreviewUrl}
            title="Ārohana Draft Website Preview"
            style={{
              width: '100%',
              height: '100%',
              border: 'none',
              backgroundColor: '#F5F5F3',
              display: 'block',
            }}
          />
        </div>
      </div>
    </div>
  );
}
