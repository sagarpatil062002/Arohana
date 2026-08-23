'use client';

import React, { useState, useEffect } from 'react';
import {
  Lock,
  Mail,
  KeyRound,
  Sparkles,
  LogOut,
  X,
  Plus,
  Trash2,
  Download,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  Eye,
  Save,
  Layers,
  FileText,
  Video,
  Compass,
  Shield,
  PhoneCall,
  Sliders,
  FolderKanban,
  Grid,
  Image as ImageIcon,
  Globe,
  Briefcase,
  Search,
  Check,
  Building,
  Edit3,
} from 'lucide-react';
import { useAdminAuth } from '@/lib/auth';
import { useCmsStore } from '@/lib/cmsStore';
import {
  CaseStudyItem,
  WorkDirectoryItem,
  TourinPackageItem,
  ArmyProjectItem,
  ClientLogoItem,
  InquiryStatus,
  CrmInquiry,
  SectorType,
  HomePageSingleton,
  AboutPageSingleton,
  ServicesPageSingleton,
  SeoMetadataCollection,
} from '@/types/cms';

const SECTORS_LIST: SectorType[] = [
  'Hospitality & F&B',
  'Real Estate & Built Environment',
  'Healthcare',
  'Lifestyle & Consumer',
  'Entertainment & Media',
  'Travel & Tourism',
  'Institutional / Community',
];

const STATUS_CONFIG: Record<
  InquiryStatus,
  { label: string; bg: string; text: string; border: string }
> = {
  new: { label: 'New Lead', bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/30' },
  contacted: { label: 'Contacted', bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/30' },
  proposal_sent: { label: 'Proposal Sent', bg: 'bg-sky-500/10', text: 'text-sky-400', border: 'border-sky-500/30' },
  closed: { label: 'Closed / Won', bg: 'bg-purple-500/10', text: 'text-purple-400', border: 'border-purple-500/30' },
  archived: { label: 'Archived', bg: 'bg-zinc-500/10', text: 'text-zinc-400', border: 'border-zinc-500/30' },
};

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: string;
}

export function AdminModal({ isOpen, onClose, initialTab = 'caseStudies' }: AdminModalProps) {
  const { user, isAuthenticated, login, logout } = useAdminAuth();
  const cms = useCmsStore();

  const [activeTab, setActiveTab] = useState<string>(initialTab);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Case Studies Edit State
  const [selectedCaseStudySlug, setSelectedCaseStudySlug] = useState<string>(
    cms.caseStudies[0]?.slug || 'raysons-group'
  );
  const [caseStudyDraft, setCaseStudyDraft] = useState<CaseStudyItem | null>(null);

  // Work Directory Edit State
  const [editingWorkItem, setEditingWorkItem] = useState<WorkDirectoryItem | null>(null);

  // Tourin Package Edit State
  const [editingTourinPkg, setEditingTourinPkg] = useState<TourinPackageItem | null>(null);

  // Army Project Edit State
  const [editingArmyProject, setEditingArmyProject] = useState<ArmyProjectItem | null>(null);

  // Client Logo Edit State
  const [newLogoName, setNewLogoName] = useState('');
  const [newLogoSector, setNewLogoSector] = useState('Hospitality & F&B');

  // Singletons Drafts
  const [homeDraft, setHomeDraft] = useState<HomePageSingleton>(cms.home);
  const [aboutDraft, setAboutDraft] = useState<AboutPageSingleton>(cms.about);
  const [servicesDraft, setServicesDraft] = useState<ServicesPageSingleton>(cms.services);
  const [seoDraft, setSeoDraft] = useState<SeoMetadataCollection>(cms.seo);

  // CRM state
  const [crmSearch, setCrmSearch] = useState('');
  const [crmStatusFilter, setCrmStatusFilter] = useState('all');

  // Sync draft when selected case study changes or modal opens
  useEffect(() => {
    if (isOpen) {
      const current = cms.caseStudies.find((c) => c.slug === selectedCaseStudySlug);
      if (current) {
        setCaseStudyDraft(JSON.parse(JSON.stringify(current)));
      } else if (cms.caseStudies[0]) {
        setSelectedCaseStudySlug(cms.caseStudies[0].slug);
        setCaseStudyDraft(JSON.parse(JSON.stringify(cms.caseStudies[0])));
      }
      setHomeDraft(JSON.parse(JSON.stringify(cms.home)));
      setAboutDraft(JSON.parse(JSON.stringify(cms.about)));
      setServicesDraft(JSON.parse(JSON.stringify(cms.services)));
      setSeoDraft(JSON.parse(JSON.stringify(cms.seo)));
    }
  }, [isOpen, selectedCaseStudySlug]);

  if (!isOpen) return null;

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    const result = login(loginEmail, loginPassword);
    if (!result.success) {
      setAuthError(result.error || 'Invalid credentials');
    } else {
      showToast('Authenticated as Administrator. CMS active.');
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-fadeIn">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-6 right-6 z-[110] animate-bounce">
          <div className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-emerald-500 text-white font-mono text-xs shadow-2xl border border-white/20">
            <CheckCircle2 className="w-4 h-4" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}

      {/* Main Studio Card */}
      <div className="w-full max-w-6xl rounded-3xl bg-stodio-card border border-stodio-border shadow-2xl overflow-hidden flex flex-col max-h-[94vh]">
        {/* Top Header */}
        <div className="p-4 sm:p-5 border-b border-stodio-border flex items-center justify-between bg-stodio-surface/50">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-stodio-card border border-stodio-border flex items-center justify-center text-stodio-red">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-stodio-white tracking-tight">
                  Ārohana Content Management Studio
                </span>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-full hidden sm:inline">
                  Dynamic Real-Time Data Layer
                </span>
              </div>
              <p className="text-[11px] text-stodio-muted font-mono">
                {isAuthenticated ? `Signed in as ${user?.email}` : 'Secure Administrator Authentication'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isAuthenticated && (
              <button
                onClick={() => {
                  logout();
                  showToast('Logged out of Admin Studio.');
                }}
                className="px-3 py-1.5 rounded-full bg-stodio-red/10 border border-stodio-red/30 text-[11px] font-mono text-stodio-red hover:bg-stodio-red hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <LogOut className="w-3 h-3" />
                <span>Log Out</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-stodio-surface border border-stodio-border text-stodio-muted hover:text-white hover:border-stodio-red transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 1. NOT AUTHENTICATED: LOGIN SCREEN */}
        {!isAuthenticated ? (
          <div className="p-8 sm:p-14 overflow-y-auto flex items-center justify-center">
            <div className="w-full max-w-md space-y-6">
              <div className="text-center space-y-2">
                <div className="w-12 h-12 rounded-2xl bg-stodio-surface border border-stodio-border flex items-center justify-center mx-auto text-stodio-red shadow-glow">
                  <Lock className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-stodio-white">Administrator Access</h3>
                <p className="text-xs text-stodio-muted">
                  Enter your credentials to modify case studies, packages, copy, and client leads.
                </p>
              </div>

              {authError && (
                <div className="p-3.5 rounded-2xl bg-stodio-red/10 border border-stodio-red/30 text-xs text-stodio-red flex items-center gap-2 font-mono">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-stodio-muted mb-1">
                    Email / ID
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="admin@arohana.com"
                      className="w-full rounded-2xl bg-stodio-surface border border-stodio-border px-4 py-3 text-xs sm:text-sm text-stodio-white placeholder:text-stodio-subtle focus:outline-none focus:border-stodio-red pl-10"
                    />
                    <Mail className="w-4 h-4 text-stodio-subtle absolute left-3.5 top-3.5" />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-stodio-muted mb-1">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type="password"
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full rounded-2xl bg-stodio-surface border border-stodio-border px-4 py-3 text-xs sm:text-sm text-stodio-white placeholder:text-stodio-subtle focus:outline-none focus:border-stodio-red pl-10"
                    />
                    <KeyRound className="w-4 h-4 text-stodio-subtle absolute left-3.5 top-3.5" />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-stodio-red text-white text-xs font-mono uppercase tracking-wider font-semibold hover:bg-stodio-redHover hover:rounded-2xl transition-all shadow-glow cursor-pointer"
                >
                  Authorize & Open Studio
                </button>
              </form>
            </div>
          </div>
        ) : (
          /* 2. AUTHENTICATED: FULL CMS STUDIO */
          <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
            {/* Sidebar Navigation */}
            <div className="w-full md:w-64 border-b md:border-b-0 md:border-r border-stodio-border bg-stodio-surface/40 p-3 space-y-1 overflow-y-auto flex-shrink-0">
              <div className="text-[10px] font-mono text-stodio-subtle uppercase tracking-wider px-3 py-1.5">
                Dynamic Collections
              </div>

              {[
                { id: 'caseStudies', label: 'Case Studies (/work/[slug])', icon: FolderKanban, count: cms.caseStudies.length },
                { id: 'workDirectory', label: 'Work Directory Grid (/work)', icon: Grid, count: cms.workDirectory.length },
                { id: 'tourinPackages', label: 'Tourin Itineraries (/tourin)', icon: Compass, count: cms.tourinPackages.length },
                { id: 'armyProjects', label: 'Army Projects (/army)', icon: Shield, count: cms.armyProjects.length },
                { id: 'clientLogos', label: 'Client Logos Marquee', icon: ImageIcon, count: cms.clientLogos.length },
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full px-3 py-2 rounded-2xl text-xs font-medium flex items-center justify-between transition-all cursor-pointer ${
                      isActive
                        ? 'bg-stodio-red text-white shadow-glow'
                        : 'text-stodio-muted hover:text-white hover:bg-stodio-card'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      <Icon className="w-3.5 h-3.5 flex-shrink-0" />
                      <span className="truncate">{tab.label}</span>
                    </div>
                    <span className="px-1.5 py-0.2 rounded-full bg-black/40 text-[10px] font-mono">
                      {tab.count}
                    </span>
                  </button>
                );
              })}

              <div className="text-[10px] font-mono text-stodio-subtle uppercase tracking-wider px-3 pt-3 pb-1.5">
                Page-Level Singletons
              </div>

              {[
                { id: 'homeSingleton', label: 'Home Page Copy (/)', icon: Video },
                { id: 'aboutSingleton', label: 'About Page & Story (/about)', icon: FileText },
                { id: 'servicesSingleton', label: 'Services & Pillars (/services)', icon: Layers },
                { id: 'seoSettings', label: 'Global SEO & Metadata', icon: Globe },
                { id: 'crmPipeline', label: 'Leads CRM Pipeline', icon: Briefcase, count: cms.inquiries.length },
                { id: 'factoryReset', label: 'Reset & Diagnostics', icon: RotateCcw },
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full px-3 py-2 rounded-2xl text-xs font-medium flex items-center justify-between transition-all cursor-pointer ${
                      isActive
                        ? 'bg-stodio-red text-white shadow-glow'
                        : 'text-stodio-muted hover:text-white hover:bg-stodio-card'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      <Icon className="w-3.5 h-3.5 flex-shrink-0" />
                      <span className="truncate">{tab.label}</span>
                    </div>
                    {tab.count !== undefined && (
                      <span className="px-1.5 py-0.2 rounded-full bg-black/40 text-[10px] font-mono">
                        {tab.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Workspace Content */}
            <div className="flex-1 p-6 overflow-y-auto bg-stodio-bg">
              {/* TAB 1: CASE STUDIES */}
              {activeTab === 'caseStudies' && caseStudyDraft && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stodio-border pb-4">
                    <div>
                      <h4 className="text-base font-bold text-stodio-white">Case Studies Collection</h4>
                      <p className="text-xs text-stodio-muted">Manage full narrative case studies rendered on `/work/[slug]`.</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <select
                        value={selectedCaseStudySlug}
                        onChange={(e) => {
                          const slug = e.target.value;
                          setSelectedCaseStudySlug(slug);
                          const found = cms.caseStudies.find((c) => c.slug === slug);
                          if (found) setCaseStudyDraft(JSON.parse(JSON.stringify(found)));
                        }}
                        className="rounded-2xl bg-stodio-surface border border-stodio-border px-3 py-1.5 text-xs text-white focus:outline-none focus:border-stodio-red cursor-pointer"
                      >
                        {cms.caseStudies.map((c) => (
                          <option key={c.slug} value={c.slug} className="bg-stodio-card">
                            {c.clientName} ({c.slug})
                          </option>
                        ))}
                      </select>

                      <button
                        type="button"
                        onClick={() => {
                          cms.saveCaseStudy(caseStudyDraft);
                          showToast(`Saved "${caseStudyDraft.clientName}" case study.`);
                        }}
                        className="px-4 py-1.5 rounded-full bg-stodio-red text-white text-xs font-mono font-semibold hover:bg-stodio-redHover flex items-center gap-1.5 shadow-glow cursor-pointer"
                      >
                        <Save className="w-3.5 h-3.5" />
                        <span>Publish Case Study</span>
                      </button>
                    </div>
                  </div>

                  {/* Case Study Form Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-stodio-muted mb-1">Client Name *</label>
                      <input
                        type="text"
                        value={caseStudyDraft.clientName}
                        onChange={(e) => setCaseStudyDraft({ ...caseStudyDraft, clientName: e.target.value })}
                        className="w-full rounded-2xl bg-stodio-surface border border-stodio-border px-3 py-2 text-xs text-white focus:outline-none focus:border-stodio-red"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-stodio-muted mb-1">URL Slug</label>
                      <input
                        type="text"
                        value={caseStudyDraft.slug}
                        onChange={(e) => setCaseStudyDraft({ ...caseStudyDraft, slug: e.target.value })}
                        className="w-full rounded-2xl bg-stodio-surface border border-stodio-border px-3 py-2 text-xs text-white focus:outline-none focus:border-stodio-red font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase text-stodio-muted mb-1">Hero Headline / Business Statement</label>
                    <textarea
                      rows={2}
                      value={caseStudyDraft.heroBusinessStatement}
                      onChange={(e) => setCaseStudyDraft({ ...caseStudyDraft, heroBusinessStatement: e.target.value })}
                      className="w-full rounded-2xl bg-stodio-surface border border-stodio-border px-3 py-2 text-sm text-white font-bold focus:outline-none focus:border-stodio-red"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-stodio-muted mb-1">Hero Image Path</label>
                      <input
                        type="text"
                        value={caseStudyDraft.heroMedia}
                        onChange={(e) => setCaseStudyDraft({ ...caseStudyDraft, heroMedia: e.target.value })}
                        className="w-full rounded-2xl bg-stodio-surface border border-stodio-border px-3 py-2 text-xs text-white font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-stodio-muted mb-1">Sector</label>
                      <input
                        type="text"
                        value={caseStudyDraft.snapshot.sector}
                        onChange={(e) => setCaseStudyDraft({ ...caseStudyDraft, snapshot: { ...caseStudyDraft.snapshot, sector: e.target.value } })}
                        className="w-full rounded-2xl bg-stodio-surface border border-stodio-border px-3 py-2 text-xs text-white"
                      />
                    </div>
                  </div>

                  {/* Situation, Challenge, Thinking */}
                  <div className="space-y-3">
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-stodio-muted mb-1">The Situation</label>
                      <textarea
                        rows={3}
                        value={(caseStudyDraft.theSituation || []).join('\n\n')}
                        onChange={(e) => setCaseStudyDraft({ ...caseStudyDraft, theSituation: e.target.value.split('\n\n') })}
                        className="w-full rounded-2xl bg-stodio-surface border border-stodio-border px-3 py-2 text-xs text-white leading-relaxed"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-stodio-muted mb-1">The Real Challenge</label>
                      <textarea
                        rows={3}
                        value={(caseStudyDraft.theRealChallenge || []).join('\n\n')}
                        onChange={(e) => setCaseStudyDraft({ ...caseStudyDraft, theRealChallenge: e.target.value.split('\n\n') })}
                        className="w-full rounded-2xl bg-stodio-surface border border-stodio-border px-3 py-2 text-xs text-white leading-relaxed"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-stodio-muted mb-1">The Thinking</label>
                      <textarea
                        rows={3}
                        value={(caseStudyDraft.theThinking || []).join('\n\n')}
                        onChange={(e) => setCaseStudyDraft({ ...caseStudyDraft, theThinking: e.target.value.split('\n\n') })}
                        className="w-full rounded-2xl bg-stodio-surface border border-stodio-border px-3 py-2 text-xs text-white leading-relaxed"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: WORK DIRECTORY */}
              {activeTab === 'workDirectory' && (
                <div className="space-y-4 animate-fadeIn">
                  <div className="flex items-center justify-between border-b border-stodio-border pb-3">
                    <div>
                      <h4 className="text-base font-bold text-stodio-white">Work Directory Grid (`/work`)</h4>
                      <p className="text-xs text-stodio-muted">Manage lighter portfolio project cards across 7 sectors.</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const newId = `proj-${Date.now()}`;
                        cms.saveWorkDirectoryItem({
                          id: newId,
                          projectTitle: 'New Project Initiative',
                          client: 'Client Name',
                          sector: 'Hospitality & F&B',
                          shortDescription: 'Operational turnaround and brand development.',
                          thumbnail: '/images/work/misu-thumb.jpg',
                          tags: ['Brand Strategy', 'Operations'],
                        });
                        showToast('Added new directory item.');
                      }}
                      className="px-3.5 py-1.5 rounded-full bg-stodio-red text-white text-xs font-mono font-medium hover:bg-stodio-redHover flex items-center gap-1 shadow-glow cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Project</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-3">
                    {cms.workDirectory.map((item) => (
                      <div key={item.id} className="p-4 rounded-2xl bg-stodio-surface/40 border border-stodio-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="space-y-1 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-white">{item.projectTitle}</span>
                            <span className="text-[10px] font-mono text-stodio-red bg-stodio-red/10 px-2 py-0.5 rounded-full border border-stodio-red/30">
                              {item.sector}
                            </span>
                          </div>
                          <p className="text-xs text-stodio-muted">{item.shortDescription}</p>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              const newTitle = prompt('Edit Project Title:', item.projectTitle);
                              if (newTitle) {
                                cms.saveWorkDirectoryItem({ ...item, projectTitle: newTitle });
                                showToast('Updated project title.');
                              }
                            }}
                            className="px-3 py-1 rounded-full bg-stodio-surface text-xs font-mono text-stodio-muted hover:text-white"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`Delete ${item.projectTitle}?`)) {
                                cms.deleteWorkDirectoryItem(item.id);
                                showToast('Deleted project.');
                              }
                            }}
                            className="p-1.5 text-stodio-subtle hover:text-stodio-red"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 3: TOURIN PACKAGES */}
              {activeTab === 'tourinPackages' && (
                <div className="space-y-4 animate-fadeIn">
                  <div className="flex items-center justify-between border-b border-stodio-border pb-3">
                    <div>
                      <h4 className="text-base font-bold text-stodio-white">Tourin Travel Packages (`/tourin`)</h4>
                      <p className="text-xs text-stodio-muted">Configure curated Ladakh journeys and day-by-day itineraries.</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {cms.tourinPackages.map((pkg) => (
                      <div key={pkg.id} className="p-4 rounded-2xl bg-stodio-surface/40 border border-stodio-border space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-white">{pkg.title}</span>
                            <span className="text-[10px] font-mono text-stodio-red">{pkg.pacingStyle}</span>
                          </div>
                          <span className="text-xs font-mono text-stodio-subtle">Order: #{pkg.displayOrder}</span>
                        </div>
                        <p className="text-xs text-stodio-muted leading-relaxed">{pkg.overview}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 4: ARMY PROJECTS */}
              {activeTab === 'armyProjects' && (
                <div className="space-y-4 animate-fadeIn">
                  <div className="flex items-center justify-between border-b border-stodio-border pb-3">
                    <div>
                      <h4 className="text-base font-bold text-stodio-white">Indian Army Projects Collection</h4>
                      <p className="text-xs text-stodio-muted">Manage defence projects with confidential `isTextOnly` toggle.</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {cms.armyProjects.map((proj) => (
                      <div key={proj.id} className="p-4 rounded-2xl bg-stodio-surface/40 border border-stodio-border flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div className="space-y-1.5 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-white">{proj.title}</span>
                            {proj.isTextOnly && (
                              <span className="text-[10px] font-mono text-amber-400 bg-amber-500/10 border border-amber-500/30 px-2 py-0.5 rounded-full">
                                🔒 Text Only (Confidential)
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-stodio-muted leading-relaxed">{proj.narrative}</p>
                        </div>

                        <div>
                          <button
                            onClick={() => {
                              cms.saveArmyProject({ ...proj, isTextOnly: !proj.isTextOnly });
                              showToast(`Toggled confidentiality for ${proj.title}`);
                            }}
                            className={`px-3 py-1 rounded-full text-xs font-mono border cursor-pointer ${
                              proj.isTextOnly
                                ? 'border-amber-500 text-amber-400 bg-amber-500/10'
                                : 'border-stodio-border text-stodio-muted hover:text-white'
                            }`}
                          >
                            {proj.isTextOnly ? 'Make Public Gallery' : 'Set Confidential'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 5: CLIENT LOGOS */}
              {activeTab === 'clientLogos' && (
                <div className="space-y-4 animate-fadeIn">
                  <div className="flex items-center justify-between border-b border-stodio-border pb-3">
                    <div>
                      <h4 className="text-base font-bold text-stodio-white">Client Logos & Partners</h4>
                      <p className="text-xs text-stodio-muted">Only logos with `isPublicApproved` enabled render in the public marquee.</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {cms.clientLogos.map((logo) => (
                      <div key={logo.id} className="p-3.5 rounded-2xl bg-stodio-surface/40 border border-stodio-border flex items-center justify-between">
                        <div>
                          <span className="text-xs font-bold text-white">{logo.brandName}</span>
                          <span className="text-[10px] font-mono text-stodio-muted block">{logo.logoFile}</span>
                        </div>
                        <button
                          onClick={() => {
                            cms.toggleLogoApproval(logo.id);
                            showToast(`Toggled approval for ${logo.brandName}`);
                          }}
                          className={`px-3 py-1 rounded-full text-xs font-mono cursor-pointer ${
                            logo.isPublicApproved
                              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                              : 'bg-zinc-800 text-zinc-500 border border-zinc-700'
                          }`}
                        >
                          {logo.isPublicApproved ? '✓ Approved' : 'Hidden'}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 6: HOME PAGE SINGLETON */}
              {activeTab === 'homeSingleton' && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    cms.updateHomePage(homeDraft);
                    showToast('Home page singleton saved & published!');
                  }}
                  className="space-y-4 animate-fadeIn"
                >
                  <div className="flex items-center justify-between border-b border-stodio-border pb-3">
                    <div>
                      <h4 className="text-base font-bold text-stodio-white">Home Page Singleton Copy (/)</h4>
                      <p className="text-xs text-stodio-muted">Hero video, Point of View narrative, and contact details.</p>
                    </div>
                    <button
                      type="submit"
                      className="px-4 py-1.5 rounded-full bg-stodio-red text-white text-xs font-mono font-semibold hover:bg-stodio-redHover flex items-center gap-1.5 shadow-glow cursor-pointer"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>Save Home Page</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-stodio-muted mb-1">Hero Tagline</label>
                      <input
                        type="text"
                        value={homeDraft.heroTagline || ''}
                        onChange={(e) => setHomeDraft({ ...homeDraft, heroTagline: e.target.value })}
                        className="w-full rounded-2xl bg-stodio-surface border border-stodio-border px-3 py-2 text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-stodio-muted mb-1">Hero Video URL</label>
                      <input
                        type="text"
                        value={homeDraft.heroVideoUrl || ''}
                        onChange={(e) => setHomeDraft({ ...homeDraft, heroVideoUrl: e.target.value })}
                        className="w-full rounded-2xl bg-stodio-surface border border-stodio-border px-3 py-2 text-xs text-white font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase text-stodio-muted mb-1">Main H1 Headline</label>
                    <textarea
                      rows={2}
                      value={homeDraft.heroHeadline || ''}
                      onChange={(e) => setHomeDraft({ ...homeDraft, heroHeadline: e.target.value })}
                      className="w-full rounded-2xl bg-stodio-surface border border-stodio-border px-3 py-2 text-sm text-white font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase text-stodio-muted mb-1">Hero Description</label>
                    <textarea
                      rows={2}
                      value={homeDraft.heroDescription || ''}
                      onChange={(e) => setHomeDraft({ ...homeDraft, heroDescription: e.target.value })}
                      className="w-full rounded-2xl bg-stodio-surface border border-stodio-border px-3 py-2 text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase text-stodio-muted mb-1">Point of View Headline</label>
                    <textarea
                      rows={2}
                      value={homeDraft.povSection?.headline || ''}
                      onChange={(e) =>
                        setHomeDraft({
                          ...homeDraft,
                          povSection: { ...homeDraft.povSection, headline: e.target.value },
                        })
                      }
                      className="w-full rounded-2xl bg-stodio-surface border border-stodio-border px-3 py-2 text-sm text-white"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-stodio-muted mb-1">Contact Email</label>
                      <input
                        type="email"
                        value={homeDraft.contactDetails?.email || ''}
                        onChange={(e) =>
                          setHomeDraft({
                            ...homeDraft,
                            contactDetails: { ...homeDraft.contactDetails, email: e.target.value },
                          })
                        }
                        className="w-full rounded-2xl bg-stodio-surface border border-stodio-border px-3 py-2 text-xs text-white font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-stodio-muted mb-1">Contact Phone</label>
                      <input
                        type="text"
                        value={homeDraft.contactDetails?.displayPhone || ''}
                        onChange={(e) =>
                          setHomeDraft({
                            ...homeDraft,
                            contactDetails: { ...homeDraft.contactDetails, displayPhone: e.target.value },
                          })
                        }
                        className="w-full rounded-2xl bg-stodio-surface border border-stodio-border px-3 py-2 text-xs text-white font-mono"
                      />
                    </div>
                  </div>
                </form>
              )}

              {/* TAB 7: ABOUT PAGE SINGLETON */}
              {activeTab === 'aboutSingleton' && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    cms.updateAboutPage(aboutDraft);
                    showToast('About page copy published!');
                  }}
                  className="space-y-4 animate-fadeIn"
                >
                  <div className="flex items-center justify-between border-b border-stodio-border pb-3">
                    <div>
                      <h4 className="text-base font-bold text-stodio-white">About Page Singleton (/about)</h4>
                      <p className="text-xs text-stodio-muted">Founder quotes, 4-part narrative story, and portraits.</p>
                    </div>
                    <button
                      type="submit"
                      className="px-4 py-1.5 rounded-full bg-stodio-red text-white text-xs font-mono font-semibold hover:bg-stodio-redHover flex items-center gap-1.5 shadow-glow cursor-pointer"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>Save About Page</span>
                    </button>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase text-stodio-muted mb-1">Main Hero Quote</label>
                    <textarea
                      rows={3}
                      value={aboutDraft.heroQuote || ''}
                      onChange={(e) => setAboutDraft({ ...aboutDraft, heroQuote: e.target.value })}
                      className="w-full rounded-2xl bg-stodio-surface border border-stodio-border px-3 py-2 text-sm text-white font-medium"
                    />
                  </div>

                  <div className="space-y-3">
                    <span className="text-xs font-bold text-white block">Founder Story Sections</span>
                    {(aboutDraft.founderStory || []).map((sec, idx) => (
                      <div key={idx} className="p-3 rounded-2xl bg-stodio-surface/40 border border-stodio-border space-y-1.5">
                        <span className="text-xs font-bold text-stodio-red font-mono">{sec.title}</span>
                        <textarea
                          rows={3}
                          value={sec.content || ''}
                          onChange={(e) => {
                            const copy = [...aboutDraft.founderStory];
                            copy[idx].content = e.target.value;
                            setAboutDraft({ ...aboutDraft, founderStory: copy });
                          }}
                          className="w-full rounded-xl bg-stodio-surface border border-stodio-border px-3 py-2 text-xs text-white leading-relaxed"
                        />
                      </div>
                    ))}
                  </div>
                </form>
              )}

              {/* TAB 8: SERVICES PAGE SINGLETON */}
              {activeTab === 'servicesSingleton' && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    cms.updateServicesPage(servicesDraft);
                    showToast('Services capabilities published!');
                  }}
                  className="space-y-4 animate-fadeIn"
                >
                  <div className="flex items-center justify-between border-b border-stodio-border pb-3">
                    <div>
                      <h4 className="text-base font-bold text-stodio-white">Services Page Singleton (/services)</h4>
                      <p className="text-xs text-stodio-muted">Capability lists & engagement models.</p>
                    </div>
                    <button
                      type="submit"
                      className="px-4 py-1.5 rounded-full bg-stodio-red text-white text-xs font-mono font-semibold hover:bg-stodio-redHover flex items-center gap-1.5 shadow-glow cursor-pointer"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>Save Services</span>
                    </button>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-stodio-muted mb-1">Digital Brand Growth Items (One per line)</label>
                      <textarea
                        rows={4}
                        value={(servicesDraft.digitalBrandGrowthItems || []).join('\n')}
                        onChange={(e) => setServicesDraft({ ...servicesDraft, digitalBrandGrowthItems: e.target.value.split('\n') })}
                        className="w-full rounded-2xl bg-stodio-surface border border-stodio-border px-3 py-2 text-xs text-white font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-stodio-muted mb-1">Hospitality Consulting Items (One per line)</label>
                      <textarea
                        rows={4}
                        value={(servicesDraft.hospitalityConsultingItems || []).join('\n')}
                        onChange={(e) => setServicesDraft({ ...servicesDraft, hospitalityConsultingItems: e.target.value.split('\n') })}
                        className="w-full rounded-2xl bg-stodio-surface border border-stodio-border px-3 py-2 text-xs text-white font-mono"
                      />
                    </div>
                  </div>
                </form>
              )}

              {/* TAB 9: GLOBAL SEO & METADATA */}
              {activeTab === 'seoSettings' && (
                <div className="space-y-4 animate-fadeIn">
                  <div className="flex items-center justify-between border-b border-stodio-border pb-3">
                    <div>
                      <h4 className="text-base font-bold text-stodio-white">Global SEO & Metadata</h4>
                      <p className="text-xs text-stodio-muted">Configure Meta Title, Meta Description, and OG Image per route.</p>
                    </div>
                  </div>

                  {Object.entries(seoDraft || {}).map(([pageKey, seoData]) => (
                    <div key={pageKey} className="p-4 rounded-2xl bg-stodio-surface/40 border border-stodio-border space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold font-mono text-stodio-red uppercase">/{pageKey}</span>
                        <button
                          onClick={() => {
                            cms.updateSeo(pageKey as any, seoData);
                            showToast(`Updated SEO for /${pageKey}`);
                          }}
                          className="text-[11px] font-mono text-stodio-white hover:text-stodio-red cursor-pointer"
                        >
                          Save /{pageKey}
                        </button>
                      </div>
                      <input
                        type="text"
                        value={seoData?.metaTitle || ''}
                        onChange={(e) => setSeoDraft({ ...seoDraft, [pageKey]: { ...seoData, metaTitle: e.target.value } })}
                        placeholder="Meta Title"
                        className="w-full rounded-xl bg-stodio-surface border border-stodio-border px-3 py-1.5 text-xs text-white"
                      />
                      <textarea
                        rows={2}
                        value={seoData?.metaDescription || ''}
                        onChange={(e) => setSeoDraft({ ...seoDraft, [pageKey]: { ...seoData, metaDescription: e.target.value } })}
                        placeholder="Meta Description"
                        className="w-full rounded-xl bg-stodio-surface border border-stodio-border px-3 py-1.5 text-xs text-stodio-muted"
                      />
                    </div>
                  ))}
                </div>
              )}

              {/* TAB 10: LEADS CRM PIPELINE */}
              {activeTab === 'crmPipeline' && (
                <div className="space-y-4 animate-fadeIn">
                  <div className="flex items-center justify-between border-b border-stodio-border pb-3">
                    <div>
                      <h4 className="text-base font-bold text-stodio-white">Customer Leads & Inquiries Pipeline</h4>
                      <p className="text-xs text-stodio-muted">Track contact form submissions and update lead status.</p>
                    </div>
                    <button
                      onClick={() => {
                        const csv = cms.exportCsv();
                        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `arohana_crm_${Date.now()}.csv`;
                        a.click();
                        showToast('CSV downloaded.');
                      }}
                      className="px-3.5 py-1.5 rounded-full bg-stodio-surface border border-stodio-border text-xs font-mono text-white hover:border-stodio-red flex items-center gap-1 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Export CSV</span>
                    </button>
                  </div>

                  <div className="divide-y divide-stodio-border rounded-2xl border border-stodio-border overflow-hidden bg-stodio-surface/30">
                    {(cms.inquiries || []).map((inq) => {
                      const cfg = STATUS_CONFIG[inq.status] || STATUS_CONFIG.new;
                      return (
                        <div key={inq.id} className="p-3.5 flex items-center justify-between gap-3 hover:bg-stodio-surface/50">
                          <div>
                            <span className="text-xs font-bold text-white">{inq.name}</span>
                            <span className="text-[11px] text-stodio-muted font-mono block">{inq.company} · {inq.email}</span>
                          </div>
                          <select
                            value={inq.status}
                            onChange={(e) => {
                              cms.updateInquiry(inq.id, { status: e.target.value as InquiryStatus });
                              showToast(`Status updated to ${e.target.value}`);
                            }}
                            className={`text-[10px] font-mono uppercase px-2.5 py-1 rounded-full border ${cfg.bg} ${cfg.text} ${cfg.border} cursor-pointer`}
                          >
                            <option value="new" className="bg-stodio-card text-emerald-400">New</option>
                            <option value="contacted" className="bg-stodio-card text-amber-400">Contacted</option>
                            <option value="proposal_sent" className="bg-stodio-card text-sky-400">Proposal</option>
                            <option value="closed" className="bg-stodio-card text-purple-400">Closed</option>
                            <option value="archived" className="bg-stodio-card text-zinc-400">Archived</option>
                          </select>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* TAB 11: RESET & DIAGNOSTICS */}
              {activeTab === 'factoryReset' && (
                <div className="space-y-4 animate-fadeIn">
                  <div className="border-b border-stodio-border pb-3">
                    <h4 className="text-base font-bold text-stodio-white">Factory Reset & Data Health</h4>
                    <p className="text-xs text-stodio-muted">Restore default case studies, packages, and copy.</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-stodio-surface border border-stodio-border space-y-3">
                    <div className="flex items-center gap-2 text-xs font-bold text-stodio-white">
                      <RotateCcw className="w-4 h-4 text-stodio-red" />
                      <span>Restore Clean Factory Seed State</span>
                    </div>
                    <p className="text-xs text-stodio-muted leading-relaxed">
                      Resets all dynamic collections (Case Studies, Work Directory, Tourin, Army Projects, Logos) and singletons back to default factory mock values.
                    </p>
                    <button
                      onClick={() => {
                        if (confirm('Reset entire CMS back to original factory defaults?')) {
                          cms.resetToDefaults();
                          showToast('CMS restored to factory state.');
                        }
                      }}
                      className="px-5 py-2.5 rounded-full bg-stodio-red/10 border border-stodio-red/30 text-xs font-mono uppercase text-stodio-red hover:bg-stodio-red hover:text-white transition-all cursor-pointer font-semibold"
                    >
                      Reset Everything to Default
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
