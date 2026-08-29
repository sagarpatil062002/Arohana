'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, ArrowUpRight } from 'lucide-react';
import { MAIN_NAVIGATION } from '@/data/navigation';
import { Button } from '@/components/ui/Button';
import { MobileNav } from '@/components/layout/MobileNav';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ease-editorial ${
          isScrolled
            ? 'py-2.5 sm:py-3 bg-white/92 backdrop-blur-xl border-b border-stodio-border shadow-sm'
            : 'py-4 sm:py-5 md:py-6 bg-white/70 backdrop-blur-md'
        }`}
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-6 xl:px-8 relative flex items-center justify-between min-h-[40px] sm:min-h-[44px]">
          {/* Ārohana Official Brand Logo - Shifted more to the left on desktop, centered on mobile */}
          <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 lg:static lg:translate-x-0 lg:translate-y-0 lg:-ml-1.5 z-10 flex items-center">
            <Link href="/" className="group flex items-center focus:outline-none select-none shrink-0 py-1 transition-transform duration-300 ease-editorial hover:opacity-85 active:scale-95">
              <Image
                src="/images/arohana-logo.png"
                alt="Ārohana Consultancy"
                width={140}
                height={28}
                priority
                className="h-5 sm:h-6 md:h-7 w-auto max-h-5 sm:max-h-6 md:max-h-7 max-w-[110px] sm:max-w-[135px] md:max-w-[155px] object-contain"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1 border border-stodio-border bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full shadow-sm">
            {MAIN_NAVIGATION.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium tracking-tight transition-all duration-250 ease-editorial flex items-center gap-1.5 select-none ${
                    isActive
                      ? 'bg-stodio-surface text-stodio-white font-semibold border border-stodio-border shadow-sm'
                      : 'text-stodio-muted hover:text-stodio-white hover:bg-stodio-surface/70'
                  }`}
                >
                  <span>{item.label}</span>

                  {item.number && (
                    <span className="text-[10px] font-mono text-stodio-red font-semibold">
                      [{item.number}]
                    </span>
                  )}
                  {item.badge && (
                    <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-stodio-red/10 text-stodio-red border border-stodio-red/30 uppercase tracking-tighter font-mono font-medium">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Stodio Right CTA Button & Mobile Toggle */}
          <div className="ml-auto flex items-center gap-3 z-10">
            <Button
              href="/contact"
              variant="red"
              size="sm"
              icon="arrow"
              className="hidden sm:inline-flex"
            >
              Start a Conversation
            </Button>

            <button
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="lg:hidden p-2.5 rounded-full border border-stodio-border bg-white text-stodio-white hover:border-stodio-red transition-colors focus:outline-none shadow-sm"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileNav
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  );
}
