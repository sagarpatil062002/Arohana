'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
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
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'py-3.5 bg-stodio-bg/90 backdrop-blur-xl border-b border-stodio-border shadow-card'
            : 'py-5 md:py-6 bg-stodio-bg/50 backdrop-blur-md'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Stodio Brand Logo */}
          <Link href="/" className="group flex items-center gap-3 focus:outline-none select-none">
            <div className="w-8 h-8 rounded-full bg-stodio-card border border-stodio-border flex items-center justify-center group-hover:border-stodio-red transition-colors">
              <span className="w-2.5 h-2.5 rounded-full bg-stodio-red group-hover:scale-125 transition-transform" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg md:text-xl font-bold tracking-tighter text-stodio-white group-hover:text-stodio-red transition-colors leading-none">
                ĀROHANA
              </span>
              <span className="text-[9px] tracking-widest uppercase text-stodio-muted group-hover:text-stodio-white transition-colors font-mono mt-0.5">
                CONSULTANCY
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1 border border-stodio-border bg-stodio-card/90 backdrop-blur-md px-4 py-1.5 rounded-full shadow-sm">
            {MAIN_NAVIGATION.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium tracking-tight transition-all duration-300 flex items-center gap-1.5 select-none ${
                    isActive
                      ? 'bg-stodio-surface text-stodio-white font-semibold border border-stodio-border'
                      : 'text-stodio-muted hover:text-stodio-white hover:bg-stodio-surface/50'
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
                className="px-3.5 py-1.5 rounded-full text-xs font-medium text-stodio-muted hover:text-stodio-white transition-colors flex items-center gap-1 cursor-pointer focus:outline-none"
              >
                <span>Directory</span>
                <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${pagesDropdownOpen ? 'rotate-180 text-stodio-red' : ''}`} />
              </button>

              {pagesDropdownOpen && (
                <div
                  onMouseLeave={() => setPagesDropdownOpen(false)}
                  className="absolute top-full right-0 mt-3 w-80 p-3 rounded-3xl bg-stodio-card border border-stodio-border shadow-2xl backdrop-blur-2xl z-50 animate-fadeIn"
                >
                  <div className="text-[10px] font-mono text-stodio-subtle uppercase px-3 py-1.5 mb-1">
                    Direct Navigation
                  </div>
                  <div className="space-y-1">
                    <Link
                      href="/army-projects"
                      onClick={() => setPagesDropdownOpen(false)}
                      className="p-2.5 rounded-2xl hover:bg-stodio-surface transition-colors flex items-center justify-between text-xs text-stodio-white group"
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-stodio-red" />
                        <span>Indian Army Projects</span>
                      </div>
                      <ArrowUpRight className="w-3.5 h-3.5 text-stodio-muted group-hover:text-stodio-red" />
                    </Link>

                    <Link
                      href="/tourin"
                      onClick={() => setPagesDropdownOpen(false)}
                      className="p-2.5 rounded-2xl hover:bg-stodio-surface transition-colors flex items-center justify-between text-xs text-stodio-white group"
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-stodio-red" />
                        <span>Tourin Experiential Travel</span>
                      </div>
                      <ArrowUpRight className="w-3.5 h-3.5 text-stodio-muted group-hover:text-stodio-red" />
                    </Link>

                    <Link
                      href="/work"
                      onClick={() => setPagesDropdownOpen(false)}
                      className="p-2.5 rounded-2xl hover:bg-stodio-surface transition-colors flex items-center justify-between text-xs text-stodio-white group"
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-stodio-red" />
                        <span>6 Primary Case Studies</span>
                      </div>
                      <ArrowUpRight className="w-3.5 h-3.5 text-stodio-muted group-hover:text-stodio-red" />
                    </Link>

                    <Link
                      href="/services"
                      onClick={() => setPagesDropdownOpen(false)}
                      className="p-2.5 rounded-2xl hover:bg-stodio-surface transition-colors flex items-center justify-between text-xs text-stodio-white group"
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-stodio-red" />
                        <span>Capabilities vs Retainer</span>
                      </div>
                      <ArrowUpRight className="w-3.5 h-3.5 text-stodio-muted group-hover:text-stodio-red" />
                    </Link>

                    <button
                      onClick={() => {
                        setPagesDropdownOpen(false);
                        window.dispatchEvent(new CustomEvent('arohana:open_admin'));
                      }}
                      className="w-full p-2.5 rounded-2xl bg-stodio-surface/40 hover:bg-stodio-surface transition-colors flex items-center justify-between text-xs text-stodio-white group border border-stodio-red/30 cursor-pointer"
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="font-mono text-stodio-red">Admin & CRM Portal</span>
                      </div>
                      <ArrowUpRight className="w-3.5 h-3.5 text-stodio-muted group-hover:text-stodio-red" />
                    </button>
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
              className="lg:hidden p-2.5 rounded-full border border-stodio-border bg-stodio-card text-stodio-white hover:border-stodio-red transition-colors focus:outline-none"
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
