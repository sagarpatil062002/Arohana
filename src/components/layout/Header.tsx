'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, ChevronDown, ArrowUpRight } from 'lucide-react';
import { MAIN_NAVIGATION } from '@/data/navigation';
import { Button } from '@/components/ui/Button';
import { MobileNav } from '@/components/layout/MobileNav';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pagesDropdownOpen, setPagesDropdownOpen] = useState(false);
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
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between">
          {/* Ārohana Official Brand Logo with Pure Maroon #A51E23 Background & #142936 Logo Blue */}
          <Link href="/" className="group flex items-center focus:outline-none select-none shrink-0">
            <div className="bg-[#A51E23] px-3 sm:px-4 py-1.5 sm:py-2 rounded-full inline-flex items-center justify-center shadow-sm group-hover:bg-[#8E171B] transition-all duration-300 ease-editorial active:scale-95 shrink-0">
              <Image
                src="/images/arohana-logo.png"
                alt="Ārohana Consultancy"
                width={110}
                height={20}
                priority
                className="h-4 sm:h-5 md:h-6 w-auto max-h-4 sm:max-h-5 md:max-h-6 max-w-[90px] sm:max-w-[110px] md:max-w-[130px] object-contain"
              />
            </div>
          </Link>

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

            {/* Quick Explore Dropdown */}
            <div className="relative">
              <button
                onClick={() => setPagesDropdownOpen(!pagesDropdownOpen)}
                onMouseEnter={() => setPagesDropdownOpen(true)}
                className="px-3.5 py-1.5 rounded-full text-xs font-medium text-stodio-muted hover:text-stodio-white transition-colors duration-250 ease-editorial flex items-center gap-1 cursor-pointer focus:outline-none"
              >
                <span>Directory</span>
                <ChevronDown className={`w-3 h-3 transition-transform duration-300 ease-editorial ${pagesDropdownOpen ? 'rotate-180 text-stodio-red' : ''}`} />
              </button>

              {pagesDropdownOpen && (
                <div
                  onMouseLeave={() => setPagesDropdownOpen(false)}
                  className="absolute top-full right-0 mt-3 w-80 p-3 rounded-3xl bg-white/95 border border-stodio-border shadow-2xl backdrop-blur-2xl z-50 animate-fadeIn"
                >
                  <div className="text-[10px] font-mono text-stodio-subtle uppercase px-3 py-1.5 mb-1">
                    Direct Navigation
                  </div>
                  <div className="space-y-1">
                    <Link
                      href="/army-projects"
                      onClick={() => setPagesDropdownOpen(false)}
                      className="p-2.5 rounded-2xl hover:bg-stodio-surface transition-colors duration-200 flex items-center justify-between text-xs text-stodio-white group"
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-stodio-red" />
                        <span>Indian Army Projects</span>
                      </div>
                      <ArrowUpRight className="w-3.5 h-3.5 text-stodio-muted group-hover:text-stodio-red transition-colors duration-200" />
                    </Link>

                    <Link
                      href="/tourin"
                      onClick={() => setPagesDropdownOpen(false)}
                      className="p-2.5 rounded-2xl hover:bg-stodio-surface transition-colors duration-200 flex items-center justify-between text-xs text-stodio-white group"
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-stodio-red" />
                        <span>Tourin Experiential Travel</span>
                      </div>
                      <ArrowUpRight className="w-3.5 h-3.5 text-stodio-muted group-hover:text-stodio-red transition-colors duration-200" />
                    </Link>

                    <Link
                      href="/work"
                      onClick={() => setPagesDropdownOpen(false)}
                      className="p-2.5 rounded-2xl hover:bg-stodio-surface transition-colors duration-200 flex items-center justify-between text-xs text-stodio-white group"
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-stodio-red" />
                        <span>6 Primary Case Studies</span>
                      </div>
                      <ArrowUpRight className="w-3.5 h-3.5 text-stodio-muted group-hover:text-stodio-red transition-colors duration-200" />
                    </Link>

                    <Link
                      href="/services"
                      onClick={() => setPagesDropdownOpen(false)}
                      className="p-2.5 rounded-2xl hover:bg-stodio-surface transition-colors duration-200 flex items-center justify-between text-xs text-stodio-white group"
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-stodio-red" />
                        <span>Capabilities vs Retainer</span>
                      </div>
                      <ArrowUpRight className="w-3.5 h-3.5 text-stodio-muted group-hover:text-stodio-red transition-colors duration-200" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Stodio Right CTA Button & Mobile Toggle */}
          <div className="flex items-center gap-3">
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
