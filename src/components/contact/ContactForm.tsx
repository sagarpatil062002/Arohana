'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cmsStore } from '@/lib/cmsStore';

interface FormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
}

const INITIAL_FORM: FormData = {
  name: '',
  email: '',
  phone: '',
  company: '',
  service: 'Digital Brand Growth',
  message: '',
};

export function ContactForm() {
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const validate = (): boolean => {
    const errs: Partial<Record<keyof FormData, string>> = {};

    if (!formData.name.trim()) errs.name = 'Please provide your name.';
    if (!formData.email.trim()) {
      errs.email = 'Please provide your email address.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!formData.phone.trim()) {
      errs.phone = 'Please provide a contact phone number.';
    }
    if (!formData.message.trim()) {
      errs.message = 'Please tell us what you are trying to build, fix, or change.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('loading');

    try {
      // Direct Write-Through persistence to local In-Memory CRM Store
      cmsStore.addInquiry({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        company: formData.company || 'Direct Web Inquiry',
        service: formData.service,
        message: formData.message,
        status: 'new',
      });

      await new Promise((resolve) => setTimeout(resolve, 500));
      setStatus('success');
      setFormData(INITIAL_FORM);
    } catch (err) {
      console.error('[ContactForm] Submission error:', err);
      setStatus('error');
    }
  };

  return (
    <div className="rounded-3xl bg-stodio-card border border-stodio-border p-6 sm:p-10 md:p-12 relative overflow-hidden shadow-2xl">
      {status === 'success' ? (
        <div className="py-12 text-center max-w-lg mx-auto space-y-6 animate-fadeIn">
          <div className="w-16 h-16 bg-stodio-surface border border-stodio-red/50 rounded-full flex items-center justify-center mx-auto text-stodio-red shadow-glow">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <h3 className="text-2xl sm:text-3xl font-bold text-stodio-white tracking-tight">
            Inquiry received.
          </h3>

          <p className="text-sm text-stodio-muted leading-relaxed font-normal">
            Thank you for reaching out. We review every inquiry directly with founder-level strategic attention and will respond within 24 hours to schedule a focused initial discussion.
          </p>

          <div className="pt-6 border-t border-stodio-border text-xs text-stodio-muted space-y-1">
            <p>Direct founder contact:</p>
            <p className="text-stodio-red font-semibold">founder@byarohana.com · +91 8380092241</p>
          </div>

          <button
            onClick={() => setStatus('idle')}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-stodio-red hover:underline pt-4"
          >
            <span>Send another inquiry</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Name */}
            <div>
              <label
                htmlFor="name"
                className="block text-xs uppercase tracking-wider text-stodio-white font-semibold mb-2"
              >
                Your Name <span className="text-stodio-red">*</span>
              </label>
              <input
                id="name"
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Sagar Patil"
                className="w-full rounded-2xl bg-stodio-surface border border-stodio-border px-4 py-3.5 text-sm text-stodio-white placeholder:text-stodio-subtle focus:outline-none focus:border-stodio-red transition-colors"
              />
              {errors.name && (
                <p className="text-[11px] text-stodio-red mt-1.5 flex items-center gap-1 font-medium">
                  <AlertCircle className="w-3 h-3" /> {errors.name}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-xs uppercase tracking-wider text-stodio-white font-semibold mb-2"
              >
                Email Address <span className="text-stodio-red">*</span>
              </label>
              <input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="sagar@company.com"
                className="w-full rounded-2xl bg-stodio-surface border border-stodio-border px-4 py-3.5 text-sm text-stodio-white placeholder:text-stodio-subtle focus:outline-none focus:border-stodio-red transition-colors"
              />
              {errors.email && (
                <p className="text-[11px] text-stodio-red mt-1.5 flex items-center gap-1 font-medium">
                  <AlertCircle className="w-3 h-3" /> {errors.email}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Phone */}
            <div>
              <label
                htmlFor="phone"
                className="block text-xs uppercase tracking-wider text-stodio-white font-semibold mb-2"
              >
                Phone Number <span className="text-stodio-red">*</span>
              </label>
              <input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+91 83800 92241"
                className="w-full rounded-2xl bg-stodio-surface border border-stodio-border px-4 py-3.5 text-sm text-stodio-white placeholder:text-stodio-subtle focus:outline-none focus:border-stodio-red transition-colors"
              />
              {errors.phone && (
                <p className="text-[11px] text-stodio-red mt-1.5 flex items-center gap-1 font-medium">
                  <AlertCircle className="w-3 h-3" /> {errors.phone}
                </p>
              )}
            </div>

            {/* Company / Brand */}
            <div>
              <label
                htmlFor="company"
                className="block text-xs uppercase tracking-wider text-stodio-white font-semibold mb-2"
              >
                Company / Project
              </label>
              <input
                id="company"
                type="text"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                placeholder="Company or venture name"
                className="w-full rounded-2xl bg-stodio-surface border border-stodio-border px-4 py-3.5 text-sm text-stodio-white placeholder:text-stodio-subtle focus:outline-none focus:border-stodio-red transition-colors"
              />
            </div>
          </div>

          {/* Service Area */}
          <div>
            <label
              htmlFor="service"
              className="block text-xs uppercase tracking-wider text-stodio-white font-semibold mb-2"
            >
              Primary Area of Engagement
            </label>
            <select
              id="service"
              value={formData.service}
              onChange={(e) => setFormData({ ...formData, service: e.target.value })}
              className="w-full rounded-2xl bg-stodio-surface border border-stodio-border px-4 py-3.5 text-sm text-stodio-white focus:outline-none focus:border-stodio-red transition-colors cursor-pointer"
            >
              <option value="Digital Brand Growth" className="bg-white text-stodio-white">01 — Digital Brand Growth & Strategy</option>
              <option value="Hospitality Consulting" className="bg-white text-stodio-white">02 — Hospitality Operations & Consulting</option>
              <option value="Content & Brand Production" className="bg-white text-stodio-white">03 — Content, Documentary & Film Production</option>
              <option value="Strategy & Advisory" className="bg-white text-stodio-white">04 — Brand Architecture & GTM Strategy</option>
              <option value="Design & Communication" className="bg-white text-stodio-white">05 — Publications & Visual Identity</option>
              <option value="On-ground Execution" className="bg-white text-stodio-white">06 — On-ground Training & Field Campaigns</option>
              <option value="Tourin Experiential Journey" className="bg-white text-stodio-white">Tourin Experiential Travel Journey</option>
            </select>
          </div>

          {/* Message */}
          <div>
            <label
              htmlFor="message"
              className="block text-xs uppercase tracking-wider text-stodio-white font-semibold mb-2"
            >
              Tell us about your project <span className="text-stodio-red">*</span>
            </label>
            <textarea
              id="message"
              rows={5}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Tell us about the current state of the business, the commercial context, or the specific project you have in mind..."
              className="w-full rounded-2xl bg-stodio-surface border border-stodio-border px-4 py-3.5 text-sm text-stodio-white placeholder:text-stodio-subtle focus:outline-none focus:border-stodio-red transition-colors resize-y"
            />
            {errors.message && (
              <p className="text-[11px] text-stodio-red mt-1.5 flex items-center gap-1 font-medium">
                <AlertCircle className="w-3 h-3" /> {errors.message}
              </p>
            )}
          </div>

          {status === 'error' && (
            <div className="p-4 rounded-2xl bg-stodio-red/10 border border-stodio-red/40 text-xs text-stodio-red font-medium">
              There was an issue sending your message. Please reach us directly at{' '}
              <a href="mailto:founder@byarohana.com" className="underline font-semibold text-stodio-red">
                founder@byarohana.com
              </a>{' '}
              or +91 8380092241.
            </div>
          )}

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-stodio-red text-white font-medium text-sm tracking-tight hover:bg-stodio-redHover hover:rounded-2xl transition-all duration-300 disabled:opacity-50 shadow-glow select-none cursor-pointer"
            >
              {status === 'loading' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Submitting Inquiry...</span>
                </>
              ) : (
                <span className="btn-stodio-text-slide">
                  <span>Start a Conversation</span>
                  <span aria-hidden="true">Start a Conversation</span>
                </span>
              )}
              <Send className="w-4 h-4 ml-1" />
            </button>

            <span className="text-xs text-stodio-subtle font-medium uppercase tracking-wider">
              Direct founder review · No generic automated sales queues
            </span>
          </div>
        </form>
      )}
    </div>
  );
}
