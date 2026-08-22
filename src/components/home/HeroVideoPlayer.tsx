'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';

interface HeroVideoPlayerProps {
  poster: string;
  videoSrc?: string;
  caption: string;
}

export function HeroVideoPlayer({
  poster,
  videoSrc = '/videos/hero-montage.mp4',
  caption,
}: HeroVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <div className="relative rounded-sm border border-borderWarm bg-charcoal-dark overflow-hidden shadow-2xl group">
      <div className="relative aspect-[16/9] md:aspect-[21/9] w-full bg-charcoal-dark">
        {/* HTML5 Video Layer */}
        <video
          ref={videoRef}
          src={videoSrc}
          poster={poster}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        />

        {/* Gradient Overlay for Text Legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark/90 via-charcoal-dark/20 to-transparent pointer-events-none" />

        {/* Video Control Buttons */}
        <div className="absolute top-4 right-4 flex items-center gap-2 z-20">
          <button
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause video' : 'Play video'}
            className="p-2.5 rounded-full bg-charcoal/80 hover:bg-terracotta text-white backdrop-blur-md border border-charcoal-muted transition-colors shadow-subtle"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
          </button>
          <button
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute video' : 'Mute video'}
            className="p-2.5 rounded-full bg-charcoal/80 hover:bg-terracotta text-white backdrop-blur-md border border-charcoal-muted transition-colors shadow-subtle"
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Editorial Montage Captions with Pure White Overlay Typography */}
        <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 z-10">
          <div>
            <span className="text-[10px] font-mono text-terracotta uppercase tracking-widest block mb-1 font-semibold">
              Authentic On-Ground Proof
            </span>
            <p className="text-xs sm:text-sm text-white max-w-lg font-light leading-relaxed">
              {caption}
            </p>
          </div>
          <span className="text-[10px] font-mono text-borderWarm tracking-wider uppercase bg-charcoal/80 px-3 py-1 border border-charcoal-muted rounded-none">
            Sample Visual Montage
          </span>
        </div>
      </div>
    </div>
  );
}
