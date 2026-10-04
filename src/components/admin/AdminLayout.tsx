'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Home,
  Briefcase,
  Layers,
  Compass,
  Shield,
  Users,
  Mail,
  PanelBottom,
  Image as ImageIcon,
  Settings,
  Eye,
  Save,
  UploadCloud,
  LogOut,
  Menu,
  X,
  ExternalLink,
  Check,
  FileText,
} from 'lucide-react';
import PublishDialog from './PublishDialog';
import { useCmsContent } from '@/lib/cms/content-context';

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { content, saveDraft } = useCmsContent();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [isPublishDialogOpen, setIsPublishDialogOpen] = useState(false);
  const [saveToast, setSaveToast] = useState(false);
  const [storageInfo, setStorageInfo] = useState<{
    status: 'healthy' | 'warning' | 'local';
    hasBlobToken: boolean;
    isVercel: boolean;
    message: string;
    instructions: string[];
  } | null>(null);
  const [showStorageModal, setShowStorageModal] = useState(false);

  useEffect(() => {
    fetch('/api/admin/storage-status')
      .then((r) => r.json())
      .then((data) => setStorageInfo(data))
      .catch(() => {});
  }, []);

  // Close mobile nav on route change
  useEffect(() => {
    setMobileNavOpen(false);
  }, [pathname]);

  // Sidebar arranged strictly in the exact order of the frontend Navbar:
  // Home -> Studio/About -> Work -> Case Studies -> Services -> Tourin -> Army Projects -> Contact
  const navItems = [
    { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
    { label: 'Home Page', href: '/admin/home', icon: Home },
    { label: 'Studio / About', href: '/admin/about', icon: Users },
    { label: 'Work Page', href: '/admin/work', icon: Briefcase },
    { label: 'Case Studies', href: '/admin/cases', icon: FileText },
    { label: 'Services', href: '/admin/services', icon: Layers },
    { label: 'Tourin Brand', href: '/admin/tourin', icon: Compass },
    { label: 'Army Projects', href: '/admin/army-projects', icon: Shield },
    { label: 'Contact Info', href: '/admin/contact', icon: Mail },
    { label: 'Footer Settings', href: '/admin/footer', icon: PanelBottom },
    { label: 'Media Library', href: '/admin/media', icon: ImageIcon },
    { label: 'Site Settings', href: '/admin/settings', icon: Settings },
  ];

  const handleLogout = async () => {
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('arohana_admin_session');
    }
    await fetch('/api/auth/login', { method: 'DELETE' });
    router.push('/admin/login');
  };

  const handleTopSave = async () => {
    const sec = pathname?.replace('/admin/', '').replace('/admin', '') || 'home';
    if (sec && content[sec]) {
      await saveDraft(sec, content[sec]);
    }
    triggerSaveNotification();
  };

  const triggerSaveNotification = () => {
    setSaveToast(true);
    setTimeout(() => setSaveToast(false), 2500);
  };

  return (
    <div
      style={{
        display: 'flex',
        minHeight: '100vh',
        backgroundColor: '#F7F7F8',
        fontFamily: 'var(--font-sans, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif)',
        color: '#111113',
      }}
    >
      {/* ─── DESKTOP & MOBILE SIDEBAR ─── */}
      <aside
        className={`admin-sidebar ${mobileNavOpen ? 'mobile-open' : ''}`}
        style={{
          width: '260px',
          backgroundColor: '#111113',
          color: '#FFFFFF',
          display: 'flex',
          flexDirection: 'column',
          flexShrink: 0,
          borderRight: '1px solid rgba(255, 255, 255, 0.08)',
          zIndex: 50,
          position: 'sticky',
          top: 0,
          height: '100vh',
        }}
      >
        {/* Brand Header */}
        <div
          style={{
            padding: '1.75rem 1.5rem',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Link href="/admin" style={{ textDecoration: 'none', color: '#FFFFFF' }}>
            <div style={{ fontSize: '1.15rem', fontWeight: 700, letterSpacing: '0.08em' }}>
              ĀROHANA
            </div>
            <div style={{ fontSize: '0.68rem', color: '#DE322D', letterSpacing: '0.14em', fontWeight: 600 }}>
              ADMIN CRM &bull; CMS
            </div>
          </Link>
          <button
            type="button"
            className="admin-mobile-close"
            onClick={() => setMobileNavOpen(false)}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#FFFFFF',
              cursor: 'pointer',
              display: 'none',
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation Items */}
        <nav
          style={{
            flex: 1,
            padding: '1.25rem 0.85rem',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.25rem',
          }}
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.85rem',
                  padding: '0.65rem 0.85rem',
                  borderRadius: '10px',
                  textDecoration: 'none',
                  fontSize: '0.84rem',
                  fontWeight: isActive ? 600 : 450,
                  color: isActive ? '#FFFFFF' : '#A1A1AA',
                  backgroundColor: isActive ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
                  transition: 'all 0.2s ease',
                }}
              >
                <Icon size={17} color={isActive ? '#DE322D' : 'currentColor'} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Sidebar Footer Actions */}
        <div
          style={{
            padding: '1.25rem',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem',
          }}
        >
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0.55rem 0.85rem',
              borderRadius: '8px',
              backgroundColor: 'rgba(255, 255, 255, 0.06)',
              color: '#D4D4D8',
              fontSize: '0.78rem',
              textDecoration: 'none',
              fontWeight: 500,
            }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Eye size={14} />
              Preview Live Site
            </span>
            <ExternalLink size={12} />
          </a>

          <button
            type="button"
            onClick={handleLogout}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.55rem 0.85rem',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: 'transparent',
              color: '#EF4444',
              fontSize: '0.78rem',
              fontWeight: 500,
              cursor: 'pointer',
              textAlign: 'left',
            }}
          >
            <LogOut size={14} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* ─── MAIN CONTENT AREA ─── */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        {/* Top Sticky Header */}
        <header
          style={{
            height: '68px',
            backgroundColor: '#FFFFFF',
            borderBottom: '1px solid rgba(0, 0, 0, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 1.75rem',
            position: 'sticky',
            top: 0,
            zIndex: 40,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button
              type="button"
              className="admin-mobile-toggle"
              onClick={() => setMobileNavOpen(true)}
              style={{
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                display: 'none',
                color: '#111113',
              }}
            >
              <Menu size={22} />
            </button>
            <div style={{ fontSize: '0.9rem', fontWeight: 600, color: '#111113' }}>
              Ārohana Content Control Panel
            </div>
            {storageInfo && (
              <button
                type="button"
                onClick={() => {
                  if (storageInfo.status === 'warning') setShowStorageModal(true);
                }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  padding: '0.28rem 0.68rem',
                  borderRadius: '9999px',
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  cursor: storageInfo.status === 'warning' ? 'pointer' : 'default',
                  backgroundColor:
                    storageInfo.status === 'healthy'
                      ? '#ECFDF5'
                      : storageInfo.status === 'warning'
                      ? '#FEF3C7'
                      : '#F3F4F6',
                  color:
                    storageInfo.status === 'healthy'
                      ? '#059669'
                      : storageInfo.status === 'warning'
                      ? '#D97706'
                      : '#4B5563',
                  border: `1px solid ${
                    storageInfo.status === 'healthy'
                      ? '#A7F3D0'
                      : storageInfo.status === 'warning'
                      ? '#FDE68A'
                      : '#E5E7EB'
                  }`,
                }}
                title={storageInfo.message}
              >
                <span
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    backgroundColor:
                      storageInfo.status === 'healthy'
                        ? '#10B981'
                        : storageInfo.status === 'warning'
                        ? '#F59E0B'
                        : '#9CA3AF',
                  }}
                />
                {storageInfo.status === 'healthy'
                  ? 'Vercel Blob Active'
                  : storageInfo.status === 'warning'
                  ? '⚠️ Connect Vercel Blob'
                  : 'Local Storage'}
              </button>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button
              type="button"
              onClick={handleTopSave}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.5rem 1rem',
                borderRadius: '9999px',
                border: '1px solid rgba(0, 0, 0, 0.12)',
                backgroundColor: '#FFFFFF',
                color: '#111113',
                fontSize: '0.8rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              <Save size={14} />
              Save Changes
            </button>

            <button
              type="button"
              onClick={() => setIsPublishDialogOpen(true)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.5rem 1.25rem',
                borderRadius: '9999px',
                border: 'none',
                backgroundColor: '#DE322D',
                color: '#FFFFFF',
                fontSize: '0.8rem',
                fontWeight: 600,
                cursor: 'pointer',
                boxShadow: '0 4px 14px rgba(222, 50, 45, 0.25)',
                transition: 'all 0.2s ease',
              }}
            >
              <UploadCloud size={15} />
              Publish
            </button>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <main
          className="admin-main-viewport"
          style={{
            flex: 1,
            padding: '1.25rem 1.5rem',
            overflowY: 'auto',
            height: 'calc(100vh - 65px)',
            boxSizing: 'border-box',
          }}
        >
          {children}
        </main>
      </div>

      {/* Publish Dialog */}
      <PublishDialog
        isOpen={isPublishDialogOpen}
        onClose={() => setIsPublishDialogOpen(false)}
        onPublishSuccess={() => {
          setSaveToast(true);
          setTimeout(() => setSaveToast(false), 3000);
        }}
      />

      {/* Save Draft Toast */}
      {saveToast && (
        <div
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            backgroundColor: '#111113',
            color: '#FFFFFF',
            borderRadius: '9999px',
            padding: '0.65rem 1.25rem',
            fontSize: '0.82rem',
            fontWeight: 500,
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.25)',
            zIndex: 99999,
            animation: 'fadeIn 0.25s ease',
          }}
        >
          <Check size={16} color="#22C55E" />
          Draft saved &amp; ready to preview!
        </div>
      )}

      {/* Vercel Blob Connection Instructions Modal */}
      {showStorageModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.65)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 999999,
            padding: '1.5rem',
          }}
          onClick={() => setShowStorageModal(false)}
        >
          <div
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '20px',
              padding: '2rem',
              maxWidth: '540px',
              width: '100%',
              boxShadow: '0 25px 60px rgba(0,0,0,0.3)',
              position: 'relative',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <span style={{ fontSize: '1.4rem' }}>⚡</span>
                <h3 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 700, color: '#111113' }}>
                  Enable Persistent Storage on Vercel
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowStorageModal(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#71717A',
                  padding: '4px',
                }}
              >
                <X size={20} />
              </button>
            </div>

            <p style={{ fontSize: '0.86rem', color: '#52525B', lineHeight: 1.6, marginBottom: '1.25rem' }}>
              Vercel uses serverless environments with read-only file systems. To ensure images, videos, PDFs, and content edits persist forever on your live site, connect a <strong>free Vercel Blob Store</strong> (takes ~30 seconds):
            </p>

            <ol style={{ paddingLeft: '1.25rem', margin: 0, fontSize: '0.84rem', color: '#27272A', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <li>
                Go to your project dashboard on <strong><a href="https://vercel.com/dashboard" target="_blank" rel="noreferrer" style={{ color: '#DE322D' }}>vercel.com</a></strong>.
              </li>
              <li>
                Click on the <strong>Storage</strong> tab in the top navigation bar.
              </li>
              <li>
                Click <strong>Create Database</strong> → select <strong>Blob</strong> → click <strong>Continue</strong>.
              </li>
              <li>
                Connect the Blob store to this project. Vercel will automatically assign the <code>BLOB_READ_WRITE_TOKEN</code> environment variable.
              </li>
              <li>
                Redeploy your project or click <em>Redeploy</em> in Vercel to activate it.
              </li>
            </ol>

            <div style={{ marginTop: '1.75rem', display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
              <button
                type="button"
                onClick={() => setShowStorageModal(false)}
                style={{
                  padding: '0.6rem 1.4rem',
                  borderRadius: '9999px',
                  backgroundColor: '#111113',
                  color: '#FFFFFF',
                  border: 'none',
                  fontWeight: 600,
                  fontSize: '0.84rem',
                  cursor: 'pointer',
                }}
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx global>{`
        /* ─── Global Admin CRM Scrollbar Enhancements ─── */
        /* Make editor scrollbars prominent, smooth, and effortless to grab */
        .admin-editor-scroll,
        .admin-custom-scroll {
          scrollbar-width: thin;
          scrollbar-color: #94A3B8 #F1F5F9;
          overscroll-behavior: contain;
          scroll-behavior: smooth;
        }

        .admin-editor-scroll::-webkit-scrollbar,
        .admin-custom-scroll::-webkit-scrollbar {
          width: 9px;
          height: 9px;
        }

        .admin-editor-scroll::-webkit-scrollbar-track,
        .admin-custom-scroll::-webkit-scrollbar-track {
          background: #F1F5F9;
          border-radius: 9999px;
        }

        .admin-editor-scroll::-webkit-scrollbar-thumb,
        .admin-custom-scroll::-webkit-scrollbar-thumb {
          background: #94A3B8;
          border-radius: 9999px;
          border: 2px solid #F1F5F9;
        }

        .admin-editor-scroll::-webkit-scrollbar-thumb:hover,
        .admin-custom-scroll::-webkit-scrollbar-thumb:hover {
          background: #475569;
        }

        .admin-editor-scroll::-webkit-scrollbar-thumb:active,
        .admin-custom-scroll::-webkit-scrollbar-thumb:active {
          background: #1E293B;
        }

        /* Completely hide ugly horizontal scrollbar bar in tab rows */
        .admin-tabs-row,
        .no-scrollbar {
          scrollbar-width: none !important;
          -ms-overflow-style: none !important;
        }

        .admin-tabs-row::-webkit-scrollbar,
        .no-scrollbar::-webkit-scrollbar {
          display: none !important;
          width: 0 !important;
          height: 0 !important;
        }

        @media (max-width: 1024px) {
          .admin-split-grid {
            grid-template-columns: 1fr !important;
            height: auto !important;
            min-height: 100% !important;
          }
          .admin-main-viewport {
            height: auto !important;
            min-height: calc(100vh - 65px) !important;
            overflow-y: auto !important;
            padding: 1rem !important;
          }
        }

        @media (max-width: 900px) {
          .admin-sidebar {
            position: fixed !important;
            left: -260px;
            transition: left 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          }
          .admin-sidebar.mobile-open {
            left: 0 !important;
          }
          .admin-mobile-toggle {
            display: block !important;
          }
          .admin-mobile-close {
            display: block !important;
          }
        }
      `}</style>
    </div>
  );
}
