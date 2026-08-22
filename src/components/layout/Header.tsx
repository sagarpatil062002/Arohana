'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, ArrowRight } from 'lucide-react';
import { MAIN_NAVIGATION } from '@/data/navigation';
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
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-cream/90 backdrop-blur-md border-b border-borderWarm py-4 shadow-subtle'
            : 'bg-transparent py-6 md:py-8'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Brand Logo */}
          <Link href="/" className="group flex flex-col items-start focus:outline-none">
            <span className="text-xl sm:text-2xl font-normal tracking-wide text-charcoal group-hover:text-terracotta transition-colors editorial-serif">
              ĀROHANA
            </span>
            <span className="text-[9px] tracking-widest uppercase text-neutralGrey group-hover:text-terracotta transition-colors font-mono">
              CONSULTANCY
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {MAIN_NAVIGATION.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-xs uppercase tracking-widest transition-colors font-medium flex items-center gap-1.5 ${
                    isActive
                      ? 'text-terracotta border-b border-terracotta pb-0.5 font-semibold'
                      : 'text-neutralGrey hover:text-charcoal'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="text-[9px] px-1.5 py-0.2 bg-peach text-terracotta border border-terracotta/30 uppercase tracking-tighter font-semibold">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center space-x-4">
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-2 px-6 py-2.5 text-xs font-medium uppercase tracking-wider bg-charcoal-button text-white hover:bg-terracotta hover:text-white rounded-full transition-all duration-300 shadow-subtle group"
            >
              <span>Start a conversation</span>
              <ArrowRight className="w-3.5 h-3.5 text-terracotta group-hover:text-white transition-colors" />
            </Link>

            <button
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="lg:hidden p-2.5 rounded-sm border border-borderWarm bg-white text-charcoal hover:text-terracotta hover:border-terracotta transition-colors"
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
