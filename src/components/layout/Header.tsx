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
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isScrolled
            ? 'py-2.5 sm:py-3 bg-white/90 backdrop-blur-xl border-b border-stodio-border/80 shadow-sm'
            : 'py-4 sm:py-6 bg-transparent'
        }`}
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative flex items-center justify-between min-h-[42px] sm:min-h-[46px]">
          {/* Ārohana Official Brand Logo - Left Aligned */}
          <div className="flex items-center shrink-0 z-20">
            <Link
              href="/"
              className="group flex items-center focus:outline-none select-none py-1 transition-transform duration-300 ease-editorial hover:opacity-85 active:scale-95"
            >
              <Image
                src="/images/arohana-logo.png"
                alt="Ārohana Consultancy"
                width={140}
                height={28}
                priority
                className="h-5 sm:h-6 md:h-7 w-auto max-h-5 sm:max-h-6 md:max-h-7 max-w-[110px] sm:max-w-[130px] md:max-w-[145px] object-contain"
              />
            </Link>
          </div>

          {/* Desktop Navigation - Centered Precisely on Screen with Animated Underline Micro-interaction */}
          <nav className="hidden lg:flex absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 items-center space-x-0.5 xl:space-x-1 border border-stodio-border/80 bg-white/85 backdrop-blur-md px-3 xl:px-4 py-1.5 rounded-full shadow-sm z-20 whitespace-nowrap">
            {MAIN_NAVIGATION.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group relative px-3 xl:px-3.5 py-1 xl:py-1.5 rounded-full text-[11px] xl:text-xs font-medium tracking-tight transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] flex items-center gap-1.5 select-none ${
                    isActive
                      ? 'bg-stodio-surface text-stodio-white font-semibold border border-stodio-border shadow-xs'
                      : 'text-stodio-muted hover:text-stodio-white hover:bg-stodio-surface/60'
                  }`}
                >
                  <span className="relative py-0.5 inline-block">
                    {item.label}
                    {/* Animated Underline: WORK ──── */}
                    <span
                      className={`absolute left-0 bottom-0 h-[1.5px] bg-stodio-red transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isActive
                          ? 'w-full opacity-100'
                          : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-100'
                      }`}
                    />
                  </span>

                  {item.number && (
                    <span className="text-[9px] xl:text-[10px] font-mono text-stodio-red font-semibold transition-transform duration-300 group-hover:translate-x-0.5">
                      [{item.number}]
                    </span>
                  )}
                  {item.badge && (
                    <span className="text-[8px] xl:text-[9px] px-1.5 py-0.5 rounded-full bg-stodio-red/10 text-stodio-red border border-stodio-red/30 uppercase tracking-tighter font-mono font-medium">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Stodio Right CTA Button & Mobile Toggle */}
          <div className="flex items-center gap-2.5 sm:gap-3 z-20 shrink-0">
            <Button
              href="/contact"
              variant="red"
              size="sm"
              icon="arrow"
              className="hidden sm:inline-flex text-xs xl:text-sm px-4 xl:px-5 py-2 xl:py-2.5"
            >
              Start a Conversation
            </Button>

            <button
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="lg:hidden p-2 sm:p-2.5 rounded-full border border-stodio-border bg-white text-stodio-white hover:border-stodio-red transition-colors focus:outline-none shadow-sm"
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
