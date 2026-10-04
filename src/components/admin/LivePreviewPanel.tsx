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
  X,
} from 'lucide-react';

interface LivePreviewPanelProps {
  previewUrl?: string;
  title?: string;
}

export default function LivePreviewPanel({ previewUrl = '/', title }: LivePreviewPanelProps) {
  const [device, setDevice] = useState<'desktop' | 'tablet' | 'mobile'>('mobile');
  const [key, setKey] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [containerDim, setContainerDim] = useState({ width: 600, height: 700 });
  const containerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Effortlessly scroll the preview iframe when mouse wheel scrolls anywhere on the black preview panel
  const handleWheel = (e: React.WheelEvent) => {
    try {
      if (iframeRef.current?.contentWindow) {
        iframeRef.current.contentWindow.scrollBy({ top: e.deltaY, behavior: 'auto' });
      }
    } catch (err) {}
    try {
      iframeRef.current?.contentWindow?.postMessage({ type: 'CMS_SCROLL', deltaY: e.deltaY }, '*');
    } catch (err) {}
  };

  // Prevent admin page from scrolling when mouse wheel is inside the preview area, forwarding scroll to iframe
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      try {
        if (iframeRef.current?.contentWindow) {
          iframeRef.current.contentWindow.scrollBy({ top: e.deltaY, behavior: 'auto' });
        }
      } catch (err) {}
      try {
        iframeRef.current?.contentWindow?.postMessage({ type: 'CMS_SCROLL', deltaY: e.deltaY }, '*');
      } catch (err) {}
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      el.removeEventListener('wheel', onWheel);
    };
  }, []);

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

  // Escape key closes desktop popup and returns to mobile view
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && device === 'desktop') {
        setDevice('mobile');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [device]);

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
        iframeHeight: Math.max(580, ch - 40),
        wrapperStyle: {
          width: `${MOBILE_TARGET_WIDTH}px`,
          height: '100%',
          minHeight: '580px',
          maxHeight: '840px',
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
      onWheel={handleWheel}
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        minHeight: '660px',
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
        onWheel={handleWheel}
        style={{
          flex: 1,
          display: 'flex',
          justifyContent: 'center',
          alignItems: device === 'desktop' ? 'flex-start' : 'center',
          padding: device === 'desktop' ? '0' : '1.25rem 1rem',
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
            ref={iframeRef}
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

      {/* ─── Desktop Fullscreen Popup Modal ─── */}
      {device === 'desktop' && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            width: '100vw',
            height: '100vh',
            backgroundColor: 'rgba(9, 9, 11, 0.92)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            zIndex: 999999,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* Desktop Popup Top Bar */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0.75rem 1.75rem',
              backgroundColor: '#111114',
              borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
              color: '#FFFFFF',
              flexShrink: 0,
              boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
            }}
          >
            {/* Left: Indicator & Title */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <span
                style={{
                  width: '9px',
                  height: '9px',
                  borderRadius: '50%',
                  backgroundColor: '#22C55E',
                  boxShadow: '0 0 10px rgba(34, 197, 94, 0.8)',
                }}
              />
              <span style={{ fontSize: '0.88rem', fontWeight: 700, letterSpacing: '0.04em', color: '#F4F4F5' }}>
                {title || 'CRM LIVE PREVIEW'}
              </span>
              <span
                style={{
                  fontSize: '0.72rem',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  color: '#E4E4E7',
                  padding: '3px 10px',
                  borderRadius: '9999px',
                  fontFamily: 'monospace',
                  fontWeight: 600,
                }}
              >
                DESKTOP FULL VIEW (100% SCALE)
              </span>
            </div>

            {/* Center: Live URL Route */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                backgroundColor: 'rgba(255, 255, 255, 0.06)',
                padding: '0.35rem 1.1rem',
                borderRadius: '9999px',
                fontSize: '0.75rem',
                color: '#A1A1AA',
                fontFamily: 'monospace',
                border: '1px solid rgba(255, 255, 255, 0.06)',
              }}
            >
              <span style={{ color: '#DE322D', fontWeight: 700 }}>Ārohana CRM</span>
              <span>›</span>
              <span style={{ color: '#FFFFFF' }}>{previewUrl}</span>
            </div>

            {/* Right: Actions and CLOSE BUTTON */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <button
                type="button"
                onClick={() => setKey((k) => k + 1)}
                title="Reload Preview Frame"
                style={{
                  background: 'rgba(255, 255, 255, 0.08)',
                  border: 'none',
                  color: '#FFFFFF',
                  cursor: 'pointer',
                  padding: '6px 12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  borderRadius: '8px',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                }}
              >
                <RotateCcw size={13} />
                <span>Reload</span>
              </button>

              <a
                href={normalizedPreviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Open in New Tab"
                style={{
                  background: 'rgba(255, 255, 255, 0.08)',
                  border: 'none',
                  color: '#FFFFFF',
                  cursor: 'pointer',
                  padding: '6px 12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  borderRadius: '8px',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                <ExternalLink size={13} />
                <span>New Tab</span>
              </a>

              {/* Close Button: Reverts back to Mobile Mode */}
              <button
                type="button"
                onClick={() => setDevice('mobile')}
                title="Close Desktop Popup & Return to Mobile Mode"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  padding: '0.45rem 1.15rem',
                  borderRadius: '9999px',
                  border: 'none',
                  backgroundColor: '#DE322D',
                  color: '#FFFFFF',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  boxShadow: '0 4px 14px rgba(222, 50, 45, 0.45)',
                  transition: 'all 0.15s ease',
                }}
              >
                <X size={15} />
                <span>Close to Mobile View</span>
              </button>
            </div>
          </div>

          {/* Desktop Iframe Frame (Full 100% desktop scale) */}
          <div
            style={{
              flex: 1,
              width: '100%',
              height: 'calc(100vh - 60px)',
              backgroundColor: '#0A0A0C',
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <iframe
              key={key}
              src={normalizedPreviewUrl}
              title="Ārohana Desktop Website Preview"
              style={{
                width: '100%',
                maxWidth: '1600px',
                height: '100%',
                border: 'none',
                backgroundColor: '#FFFFFF',
                boxShadow: '0 0 50px rgba(0,0,0,0.5)',
                display: 'block',
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
