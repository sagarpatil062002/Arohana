'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Phone, MapPin } from 'lucide-react';
import { MAIN_NAVIGATION, SITE_METADATA } from '@/data/navigation';
import { Button } from '@/components/ui/Button';
import { EASE_PREMIUM } from '@/lib/motion';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const pathname = usePathname();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: EASE_PREMIUM }}
          className="fixed inset-0 h-[100dvh] z-50 lg:hidden flex flex-col bg-white/98 backdrop-blur-2xl overflow-hidden"
        >
          {/* Header Bar */}
          <div className="p-6 flex items-center justify-between border-b border-stodio-border">
            <Link
              href="/"
              onClick={onClose}
              className="flex items-center select-none py-1 hover:opacity-85 transition-opacity"
            >
              <Image
                src="/images/arohana-logo.png"
                alt="Ārohana Consultancy"
                width={130}
                height={26}
                className="h-5 sm:h-6 w-auto max-h-6 max-w-[125px] object-contain"
              />
            </Link>

            <button
              onClick={onClose}
              aria-label="Close navigation"
              className="p-2 rounded-full border border-stodio-border bg-white text-stodio-white hover:border-stodio-red active:scale-95 transition-all shadow-sm"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Nav List with Staggered Entrance */}
          <div className="flex-1 overflow-y-auto px-6 py-8 space-y-3">
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1, duration: 0.4, ease: EASE_PREMIUM }}
              className="text-[10px] font-mono text-stodio-subtle uppercase tracking-widest mb-4"
            >
              Navigation Index
            </motion.div>

            {MAIN_NAVIGATION.map((item, index) => {
              const isActive = pathname === item.href;
              return (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    ease: EASE_PREMIUM,
                    delay: 0.12 + index * 0.05,
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={`p-4 rounded-2xl flex items-center justify-between transition-all duration-300 ease-editorial active:scale-[0.99] ${
                      isActive
                        ? 'bg-stodio-surface border border-stodio-red text-stodio-white font-semibold shadow-sm'
                        : 'bg-stodio-surface/50 border border-stodio-border text-stodio-muted hover:text-stodio-white hover:bg-stodio-surface'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono text-stodio-red">
                        0{index + 1}
                      </span>
                      <span className="text-lg font-medium tracking-tight">
                        {item.label}
                      </span>
                    </div>

                    {item.number && (
                      <span className="text-xs font-mono text-stodio-red">
                        [{item.number}]
                      </span>
                    )}
                    {item.badge && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-stodio-red/10 text-stodio-red border border-stodio-red/30 font-mono">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                </motion.div>
              );
            })}
          </div>

          {/* Footer Info */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.4, ease: EASE_PREMIUM }}
            className="p-6 border-t border-stodio-border bg-stodio-surface/40 space-y-4"
          >
            <div className="space-y-2 text-xs text-stodio-muted">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-stodio-red" />
                <a
                  href={`mailto:${SITE_METADATA.contact.email}`}
                  className="hover:text-stodio-red transition-colors"
                >
                  {SITE_METADATA.contact.email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-stodio-red" />
                <a
                  href={`tel:${SITE_METADATA.contact.phone}`}
                  className="hover:text-stodio-red transition-colors"
                >
                  {SITE_METADATA.contact.displayPhone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-stodio-red" />
                <span>{SITE_METADATA.contact.presence}</span>
              </div>
            </div>

            <Button
              href="/contact"
              variant="red"
              size="md"
              className="w-full"
              onClick={onClose}
            >
              Start a Conversation
            </Button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
