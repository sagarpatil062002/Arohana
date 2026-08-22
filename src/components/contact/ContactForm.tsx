'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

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

    // Simulate reliable static client submission
    try {
      await new Promise((resolve) => setTimeout(resolve, 900));
      setStatus('success');
      setFormData(INITIAL_FORM);
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="bg-white border border-borderWarm p-6 sm:p-10 md:p-12 relative overflow-hidden shadow-subtle">
      {status === 'success' ? (
        <div className="py-12 text-center max-w-lg mx-auto space-y-6 animate-fadeIn">
          <div className="w-16 h-16 bg-peach border border-terracotta/30 rounded-full flex items-center justify-center mx-auto text-terracotta">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <h3 className="text-2xl sm:text-3xl font-normal text-charcoal editorial-serif">
            Message received.
          </h3>

          <p className="text-sm text-neutralGrey leading-relaxed font-light">
            Thank you for reaching out. We treat every inquiry with direct strategic attention and will respond to schedule a focused initial discussion.
          </p>

          <div className="pt-6 border-t border-borderWarm text-xs text-neutralGrey space-y-1">
            <p>Direct founder contact:</p>
            <p className="text-terracotta font-mono font-medium">founder@byarohana.com · +91 8380092241</p>
          </div>

          <button
            onClick={() => setStatus('idle')}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-terracotta hover:underline pt-4"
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
                className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2 font-mono"
              >
                Your Name <span className="text-terracotta">*</span>
              </label>
              <input
                id="name"
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Anand Sharma"
                className="w-full bg-cream border border-borderWarm px-4 py-3.5 text-sm text-charcoal placeholder:text-neutralGrey focus:outline-none focus:border-terracotta transition-colors"
              />
              {errors.name && (
                <p className="text-[11px] text-red-600 mt-1.5 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.name}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2 font-mono"
              >
                Email Address <span className="text-terracotta">*</span>
              </label>
              <input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="anand@company.com"
                className="w-full bg-cream border border-borderWarm px-4 py-3.5 text-sm text-charcoal placeholder:text-neutralGrey focus:outline-none focus:border-terracotta transition-colors"
              />
              {errors.email && (
                <p className="text-[11px] text-red-600 mt-1.5 flex items-center gap-1">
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
                className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2 font-mono"
              >
                Phone Number <span className="text-terracotta">*</span>
              </label>
              <input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+91 98765 43210"
                className="w-full bg-cream border border-borderWarm px-4 py-3.5 text-sm text-charcoal placeholder:text-neutralGrey focus:outline-none focus:border-terracotta transition-colors"
              />
              {errors.phone && (
                <p className="text-[11px] text-red-600 mt-1.5 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.phone}
                </p>
              )}
            </div>

            {/* Company / Brand */}
            <div>
              <label
                htmlFor="company"
                className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2 font-mono"
              >
                Company / Project
              </label>
              <input
                id="company"
                type="text"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                placeholder="Company or venture name"
                className="w-full bg-cream border border-borderWarm px-4 py-3.5 text-sm text-charcoal placeholder:text-neutralGrey focus:outline-none focus:border-terracotta transition-colors"
              />
            </div>
          </div>

          {/* Service Area */}
          <div>
            <label
              htmlFor="service"
              className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2 font-mono"
            >
              Primary Area of Engagement
            </label>
            <select
              id="service"
              value={formData.service}
              onChange={(e) => setFormData({ ...formData, service: e.target.value })}
              className="w-full bg-cream border border-borderWarm px-4 py-3.5 text-sm text-charcoal focus:outline-none focus:border-terracotta transition-colors"
            >
              <option value="Digital Brand Growth">01 — Digital Brand Growth & Strategy</option>
              <option value="Hospitality Consulting">02 — Hospitality Operations & Consulting</option>
              <option value="Content & Brand Production">03 — Content, Documentary & Film Production</option>
              <option value="Tourin Experiential Journey">Tourin Experiential Travel Journey</option>
              <option value="Hybrid / Complex Brief">Hybrid Engagement / Complex Business Challenge</option>
            </select>
          </div>

          {/* Message */}
          <div>
            <label
              htmlFor="message"
              className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2 font-mono"
            >
              What are you looking to build, fix or change? <span className="text-terracotta">*</span>
            </label>
            <textarea
              id="message"
              rows={5}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Tell us about the current state of the business, the commercial context, or the specific project you have in mind..."
              className="w-full bg-cream border border-borderWarm px-4 py-3.5 text-sm text-charcoal placeholder:text-neutralGrey focus:outline-none focus:border-terracotta transition-colors resize-y"
            />
            {errors.message && (
              <p className="text-[11px] text-red-600 mt-1.5 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {errors.message}
              </p>
            )}
          </div>

          {status === 'error' && (
            <div className="p-4 bg-red-50 border border-red-200 text-xs text-red-700">
              There was an issue sending your message. Please reach us directly at{' '}
              <a href="mailto:founder@byarohana.com" className="underline font-semibold text-terracotta">
                founder@byarohana.com
              </a>{' '}
              or +91 8380092241.
            </div>
          )}

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-charcoal-button text-white font-medium text-sm tracking-wider uppercase hover:bg-terracotta hover:text-white transition-all duration-300 disabled:opacity-50 shadow-subtle"
            >
              {status === 'loading' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Submitting Inquiry...</span>
                </>
              ) : (
                <>
                  <span>Start a Conversation</span>
                  <Send className="w-4 h-4 text-terracotta" />
                </>
              )}
            </button>

            <span className="text-xs text-neutralGrey font-light">
              Direct review by founder · No generic automated sales queues
            </span>
          </div>
        </form>
      )}
    </div>
  );
}
