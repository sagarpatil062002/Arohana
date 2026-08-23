'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, Sliders, Lock, ShieldCheck } from 'lucide-react';
import { useAdminAuth } from '@/lib/auth';
import { AdminModal } from '@/components/admin/AdminModal';

export function AdminFloatingTrigger() {
  const { isAuthenticated } = useAdminAuth();
  const [modalOpen, setModalOpen] = useState(false);

  // Listen to global open event
  useEffect(() => {
    const handleOpenAdmin = () => setModalOpen(true);
    window.addEventListener('arohana:open_admin', handleOpenAdmin);
    return () => window.removeEventListener('arohana:open_admin', handleOpenAdmin);
  }, []);

  return (
    <>
      {/* Floating quick toggle when authenticated */}
      {isAuthenticated && (
        <div className="fixed bottom-6 left-6 z-40 animate-fadeIn">
          <button
            onClick={() => setModalOpen(true)}
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-stodio-card/90 border border-stodio-red/60 text-xs font-mono text-white shadow-2xl backdrop-blur-xl hover:bg-stodio-red transition-all cursor-pointer group"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-semibold text-stodio-red group-hover:text-white transition-colors">
              Admin Mode: Edit Website
            </span>
            <Sliders className="w-3.5 h-3.5 text-stodio-muted group-hover:text-white" />
          </button>
        </div>
      )}

      {/* The Global Admin & Live CMS Modal */}
      <AdminModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}

export function triggerAdminModal() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('arohana:open_admin'));
  }
}
