import React, { useEffect, useRef, useState } from 'react';
import { useRouter, Link } from '../router/Router.tsx';
import {
  PricingExperience,
  PRICING_WEBHOOK_URL,
  BillingOptionId,
} from '../components/PricingExperience.tsx';
import { RevenuePredictionSection } from '../components/RevenuePredictionSection.tsx';
import { trackEvent } from '../utils/analytics.ts';
import { submitLeadForm, LeadFormData } from '../utils/formSubmit.ts';
import { FORM_FALLBACK_WHATSAPP } from '../config/siteConfig.ts';
import {
  ShieldCheck,
  ArrowRight,
  Lock,
  Unlock,
  Receipt,
  CheckCircle2,
  Building2,
  Stethoscope,
  MapPin,
  User,
  MessageSquare,
  Mail,
  AlertCircle,
  ExternalLink,
  RotateCcw,
} from 'lucide-react';

export { PRICING_WEBHOOK_URL };

const STORAGE_KEY = 'cgh_pricing_gate_unlocked_v1';

const SPECIALTY_OPTIONS = [
  { id: 'orthopedics', label: 'Orthopedics & Joint Replacement' },
  { id: 'ivf', label: 'IVF & Fertility' },
  { id: 'hair-transplant', label: 'Hair Transplant' },
  { id: 'dental', label: 'Dental Implants & Aligners' },
  { id: 'dermatology', label: 'Aesthetic Dermatology' },
];

interface UnlockedClinicInfo {
  clinic: string;
  nicheId: string;
  nicheLabel: string;
  city: string;
}

export const PricingPage: React.FC = () => {
  const { navigate } = useRouter();
  const unlockedRef = useRef<HTMLDivElement>(null);

  const [unlocked, setUnlocked] = useState<UnlockedClinicInfo | null>(() => {
    if (typeof window === 'undefined') return null;
    try {
      const raw = window.sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as UnlockedClinicInfo;
      if (parsed && parsed.clinic && parsed.nicheLabel && parsed.city) {
        return parsed;
      }
    } catch {
      return null;
    }
    return null;
  });

  const [planId, setPlanId] = useState<BillingOptionId>('advance');

  const [formData, setFormData] = useState<LeadFormData>({
    name: '',
    clinic: '',
    city: '',
    whatsapp: '',
    email: '',
    specialty: SPECIALTY_OPTIONS[0].label,
    consent: false,
    botcheck: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (unlocked) {
      try {
        window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(unlocked));
      } catch {
        // Ignore storage errors
      }
    }
  }, [unlocked]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setFieldErrors({});

    const nextErrors: Record<string, string> = {};
    if (!formData.name.trim()) nextErrors.name = 'Please enter your name';
    if (!formData.clinic.trim()) nextErrors.clinic = 'Please enter your clinic name';
    if (!formData.city.trim()) nextErrors.city = 'Please enter your city';

    const cleanDigits = formData.whatsapp.replace(/\D/g, '');
    let local10 = cleanDigits;
    if (cleanDigits.length === 12 && cleanDigits.startsWith('91')) local10 = cleanDigits.slice(2);
    else if (cleanDigits.length === 11 && cleanDigits.startsWith('0')) local10 = cleanDigits.slice(1);

    if (!formData.whatsapp.trim()) {
      nextErrors.whatsapp = 'Please enter your WhatsApp or mobile number';
    } else if (local10.length !== 10 || !/^[6-9]\d{9}$/.test(local10)) {
      nextErrors.whatsapp = 'Please enter a valid 10-digit Indian phone or WhatsApp number';
    }

    if (!formData.specialty.trim()) nextErrors.specialty = 'Please select your specialty';
    if (formData.email && formData.email.trim()) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
        nextErrors.email = 'Please enter a valid email address';
      }
    }
    if (!formData.consent) nextErrors.consent = 'Please agree to be contacted about your plan';

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      return;
    }

    setIsSubmitting(true);
    const result = await submitLeadForm(formData, 'Pricing unlock gate');
    setIsSubmitting(false);

    if (result.success) {
      const matched =
        SPECIALTY_OPTIONS.find((s) => s.label === formData.specialty) ||
        SPECIALTY_OPTIONS[0];
      trackEvent('pricing_form_submit', {
        specialty: matched.id,
        city: formData.city.trim(),
      });
      setUnlocked({
        clinic: formData.clinic.trim(),
        nicheId: matched.id,
        nicheLabel: matched.label,
        city: formData.city.trim(),
      });
      setErrorMessage(null);
      setTimeout(() => {
        unlockedRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
    } else {
      setErrorMessage(
        result.message || 'Something went wrong. Please message us on WhatsApp instead.'
      );
      if (result.errors) setFieldErrors(result.errors);
    }
  };

  const handleResetGate = () => {
    setUnlocked(null);
    try {
      window.sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const scrollToProjection = () => {
    const el = document.getElementById('revenue-prediction');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-[#070D1A] text-[#FAF8F5] pt-24 pb-14 md:pt-28 md:pb-16 border-b border-white/10">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#14B8A6] block">
              Private Partnership &amp; Asset Ownership
            </span>
            <h1 className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-serif font-bold text-[#FAF8F5] tracking-tight leading-[1.15]">
              Private Annual Partnership Details
            </h1>
            <p className="text-[#FAF8F5]/75 text-base sm:text-lg leading-relaxed max-w-[65ch]">
              Fill in your clinic details to unlock our single all-inclusive 12-month Revenue Dominance System—built for all 5 high-ticket specialties with 100% permanent clinic asset ownership.
            </p>
          </div>
        </div>
      </section>

      {/* Main Lead-Gated Pricing Experience */}
      <section className="py-16 md:py-20 bg-[#F7F3E9] text-[#070D1A]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {!unlocked ? (
            /* FORM-UNLOCK GATE (before submission: pricing & projections remain hidden) */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Info Panel */}
              <div className="lg:col-span-5 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#070D1A] text-[#14B8A6] text-xs font-mono font-bold uppercase tracking-wider">
                  <Lock className="w-3.5 h-3.5" />
                  <span>Clinic Partner Verification</span>
                </div>

                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#070D1A] leading-tight">
                  Unlock Your Turnkey 12-Month Growth Plan
                </h2>

                <p className="text-base text-[#070D1A]/75 leading-relaxed">
                  Share a few quick details about your clinic to immediately reveal our unified annual partnership pricing, full deliverables checklist, billing timeline, and interactive 1-year revenue projections for your specialty.
                </p>

                <ul className="space-y-3.5 pt-2 text-sm text-[#070D1A]/85">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                    <span>Instant access to the single all-inclusive partnership plan</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                    <span>Detailed 12-month growth projections across all 5 specialties</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                    <span>Zero spam — details are strictly used to tailor your clinic blueprint</span>
                  </li>
                </ul>

                {/* Locked Preview Indicator (No Pricing Figures Exposed) */}
                <div className="rounded-2xl bg-white/80 border border-dashed border-[#070D1A]/20 p-5 flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#070D1A]/5 border border-[#070D1A]/10 flex items-center justify-center shrink-0">
                    <Lock className="w-5 h-5 text-[#0F8F83]" />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-sm font-semibold text-[#070D1A]">
                      Pricing Card &amp; Growth Calculator Locked
                    </p>
                    <p className="text-xs text-[#070D1A]/65">
                      Submit the form to unlock your private annual partnership breakdown and 1-year projection model.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Unlock Form Card */}
              <div className="lg:col-span-7">
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-3xl bg-[#070D1A] text-[#FAF8F5] p-6 sm:p-9 lg:p-10 border border-[#14B8A6]/35 shadow-2xl space-y-5"
                >
                  <div className="space-y-1 pb-3 border-b border-white/10">
                    <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#14B8A6]">
                      Step 1 of 1 · Instant Unlock
                    </span>
                    <h3 className="text-2xl font-serif font-bold text-[#FAF8F5]">
                      Enter Your Clinic Details
                    </h3>
                  </div>

                  {/* Honeypot */}
                  <input
                    type="text"
                    name="botcheck"
                    value={formData.botcheck}
                    onChange={(e) => setFormData({ ...formData, botcheck: e.target.value })}
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Your / Doctor Name */}
                    <div className="space-y-1.5">
                      <label htmlFor="gate-name" className="text-xs font-medium text-[#FAF8F5]/85 flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-[#14B8A6]" />
                        <span>Doctor / Your Name *</span>
                      </label>
                      <input
                        id="gate-name"
                        type="text"
                        placeholder="e.g., Dr. A. Banerjee"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={`w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#0B1324] border text-sm text-[#FAF8F5] placeholder:text-[#FAF8F5]/35 focus:outline-none focus:ring-2 focus:ring-[#14B8A6] ${
                          fieldErrors.name ? 'border-rose-400' : 'border-white/15'
                        }`}
                      />
                      {fieldErrors.name && (
                        <p className="text-xs text-rose-300">{fieldErrors.name}</p>
                      )}
                    </div>

                    {/* Clinic Name */}
                    <div className="space-y-1.5">
                      <label htmlFor="gate-clinic" className="text-xs font-medium text-[#FAF8F5]/85 flex items-center gap-1.5">
                        <Building2 className="w-3.5 h-3.5 text-[#14B8A6]" />
                        <span>Clinic Name *</span>
                      </label>
                      <input
                        id="gate-clinic"
                        type="text"
                        placeholder="e.g., Apex Orthopaedic Centre"
                        value={formData.clinic}
                        onChange={(e) => setFormData({ ...formData, clinic: e.target.value })}
                        className={`w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#0B1324] border text-sm text-[#FAF8F5] placeholder:text-[#FAF8F5]/35 focus:outline-none focus:ring-2 focus:ring-[#14B8A6] ${
                          fieldErrors.clinic ? 'border-rose-400' : 'border-white/15'
                        }`}
                      />
                      {fieldErrors.clinic && (
                        <p className="text-xs text-rose-300">{fieldErrors.clinic}</p>
                      )}
                    </div>

                    {/* Specialty / Niche */}
                    <div className="space-y-1.5">
                      <label htmlFor="gate-specialty" className="text-xs font-medium text-[#FAF8F5]/85 flex items-center gap-1.5">
                        <Stethoscope className="w-3.5 h-3.5 text-[#14B8A6]" />
                        <span>Specialty / Niche *</span>
                      </label>
                      <select
                        id="gate-specialty"
                        value={formData.specialty}
                        onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
                        className={`w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#0B1324] border text-sm text-[#FAF8F5] focus:outline-none focus:ring-2 focus:ring-[#14B8A6] ${
                          fieldErrors.specialty ? 'border-rose-400' : 'border-white/15'
                        }`}
                      >
                        {SPECIALTY_OPTIONS.map((spec) => (
                          <option key={spec.id} value={spec.label} className="bg-[#0B1324] text-[#FAF8F5]">
                            {spec.label}
                          </option>
                        ))}
                      </select>
                      {fieldErrors.specialty && (
                        <p className="text-xs text-rose-300">{fieldErrors.specialty}</p>
                      )}
                    </div>

                    {/* City */}
                    <div className="space-y-1.5">
                      <label htmlFor="gate-city" className="text-xs font-medium text-[#FAF8F5]/85 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#14B8A6]" />
                        <span>City *</span>
                      </label>
                      <input
                        id="gate-city"
                        type="text"
                        placeholder="e.g., Kolkata"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className={`w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#0B1324] border text-sm text-[#FAF8F5] placeholder:text-[#FAF8F5]/35 focus:outline-none focus:ring-2 focus:ring-[#14B8A6] ${
                          fieldErrors.city ? 'border-rose-400' : 'border-white/15'
                        }`}
                      />
                      {fieldErrors.city && (
                        <p className="text-xs text-rose-300">{fieldErrors.city}</p>
                      )}
                    </div>

                    {/* WhatsApp / Phone */}
                    <div className="space-y-1.5">
                      <label htmlFor="gate-whatsapp" className="text-xs font-medium text-[#FAF8F5]/85 flex items-center gap-1.5">
                        <MessageSquare className="w-3.5 h-3.5 text-[#14B8A6]" />
                        <span>WhatsApp / Mobile Number *</span>
                      </label>
                      <input
                        id="gate-whatsapp"
                        type="tel"
                        placeholder="e.g., 98765 43210"
                        value={formData.whatsapp}
                        onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                        className={`w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#0B1324] border text-sm text-[#FAF8F5] placeholder:text-[#FAF8F5]/35 focus:outline-none focus:ring-2 focus:ring-[#14B8A6] ${
                          fieldErrors.whatsapp ? 'border-rose-400' : 'border-white/15'
                        }`}
                      />
                      {fieldErrors.whatsapp && (
                        <p className="text-xs text-rose-300">{fieldErrors.whatsapp}</p>
                      )}
                    </div>

                    {/* Email (optional) */}
                    <div className="space-y-1.5">
                      <label htmlFor="gate-email" className="text-xs font-medium text-[#FAF8F5]/85 flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-[#14B8A6]" />
                        <span>Clinic Email (Optional)</span>
                      </label>
                      <input
                        id="gate-email"
                        type="email"
                        placeholder="e.g., director@clinic.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={`w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#0B1324] border text-sm text-[#FAF8F5] placeholder:text-[#FAF8F5]/35 focus:outline-none focus:ring-2 focus:ring-[#14B8A6] ${
                          fieldErrors.email ? 'border-rose-400' : 'border-white/15'
                        }`}
                      />
                      {fieldErrors.email && (
                        <p className="text-xs text-rose-300">{fieldErrors.email}</p>
                      )}
                    </div>
                  </div>

                  {/* Consent */}
                  <div className="space-y-1.5 pt-1">
                    <label className="flex items-start gap-3 cursor-pointer text-xs text-[#FAF8F5]/75 leading-relaxed">
                      <input
                        type="checkbox"
                        checked={formData.consent}
                        onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                        className="mt-0.5 w-4 h-4 rounded border-white/20 accent-[#14B8A6] shrink-0"
                      />
                      <span>
                        I agree to Clinic Growth Helpers contacting me about my audit/pricing request under the{' '}
                        <Link href="/privacy" className="text-[#5EEAD4] underline underline-offset-2 font-medium">
                          Privacy Policy
                        </Link>
                        .
                      </span>
                    </label>
                    {fieldErrors.consent && (
                      <p className="text-xs text-rose-300">{fieldErrors.consent}</p>
                    )}
                  </div>

                  {/* Server Error Fallback */}
                  {errorMessage && (
                    <div className="rounded-xl bg-rose-500/10 border border-rose-400/40 p-4 text-xs text-rose-200 space-y-2">
                      <div className="flex items-center gap-2 font-semibold">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{errorMessage}</span>
                      </div>
                      <a
                        href={`https://wa.me/${FORM_FALLBACK_WHATSAPP}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#5EEAD4] underline underline-offset-2 font-medium"
                      >
                        <span>Message us on WhatsApp</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full min-h-[52px] px-7 py-3.5 rounded-xl bg-[#14B8A6] hover:bg-[#10B981] disabled:opacity-60 text-[#070D1A] font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-colors shadow-[0_12px_30px_rgba(20,184,166,0.3)] cursor-pointer"
                  >
                    <Unlock className="w-4 h-4" />
                    <span>
                      {isSubmitting
                        ? 'Unlocking Your Plan...'
                        : 'Unlock Pricing & 1-Year Growth Plan'}
                    </span>
                    {!isSubmitting && <ArrowRight className="w-4 h-4" />}
                  </button>
                </form>
              </div>
            </div>
          ) : (
            /* UNLOCKED STATE: Status bar + Single Pricing Card + Timeline + ROI Banner + Growth Projections */
            <div ref={unlockedRef} className="space-y-12 scroll-mt-24">
              {/* Unlocked Confirmation Bar */}
              <div className="rounded-2xl bg-[#0B1324] text-[#FAF8F5] border border-[#14B8A6]/45 px-5 sm:px-7 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-md">
                <div className="flex items-start sm:items-center gap-3 text-sm sm:text-[15px]">
                  <span className="w-8 h-8 rounded-lg bg-[#10B981]/20 border border-[#10B981]/40 text-[#5EEAD4] flex items-center justify-center shrink-0">
                    <Unlock className="w-4 h-4" />
                  </span>
                  <p className="leading-snug">
                    <span className="font-semibold text-[#FAF8F5]">
                      Unlocked for {unlocked.clinic} — Here is your turnkey annual growth plan.
                    </span>
                    <span className="hidden sm:inline text-[#14B8A6] mx-2">|</span>
                    <span className="block sm:inline text-[#5EEAD4] font-mono text-xs sm:text-sm">
                      {unlocked.nicheLabel} · {unlocked.city}
                    </span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleResetGate}
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#FAF8F5]/75 hover:text-[#5EEAD4] transition-colors cursor-pointer self-start md:self-auto shrink-0 whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Update Details</span>
                </button>
              </div>

              {/* Single Flagship Pricing Card + Billing Timeline + ROI Break-Even Banner */}
              <PricingExperience
                planId={planId}
                onPlanIdChange={setPlanId}
                onSeeProjection={scrollToProjection}
              />

              {/* Synced 1-Year Revenue Growth Prediction Section */}
              <RevenuePredictionSection
                planId={planId}
                onPlanIdChange={setPlanId}
                showPlanToggle
                initialNicheId={unlocked.nicheId}
                embedded
              />
            </div>
          )}

          {/* Asset Ownership & Direct API Billing Cards (Kept Unchanged) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-3xl p-7 border border-[#070D1A]/10 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#0B1324] text-[#14B8A6] flex items-center justify-center">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-serif font-bold text-[#070D1A]">
                100% Permanent Clinic Asset Ownership
              </h3>
              <p className="text-sm text-[#070D1A]/75 leading-relaxed">
                Every website domain, source code repository, official Meta WhatsApp Business API account, ad account, and patient CRM database is registered under your clinic&apos;s entity—never locked inside agency sub-accounts.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-7 border border-[#070D1A]/10 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#0B1324] text-[#14B8A6] flex items-center justify-center">
                <Receipt className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-serif font-bold text-[#070D1A]">
                Direct Pass-Through Usage &amp; Ad Billing
              </h3>
              <p className="text-sm text-[#070D1A]/75 leading-relaxed">
                Third-party Meta WhatsApp API conversations, AI Voice minutes, and Google/Meta ad spends are paid cleanly at direct provider rates with zero hidden markups.
              </p>
            </div>
          </div>

          {/* 12-Month Clinic Growth Charter Banner */}
          <div className="bg-[#0B1324] text-[#FAF8F5] rounded-3xl p-7 sm:p-9 border border-[#14B8A6]/35 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#14B8A6]">
                <ShieldCheck className="w-4 h-4" />
                <span>Written Operational Target &amp; Remedy</span>
              </div>
              <h3 className="text-2xl font-serif font-bold">
                Backed by Our 12-Month Clinic Growth Charter
              </h3>
              <p className="text-sm text-[#FAF8F5]/75 leading-relaxed">
                100 attended new patients and sustained clinic growth target backed by a written baseline audit and zero-fee service continuation remedy.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/12-month-growth-charter"
                className="min-h-[46px] px-6 py-3 rounded-xl bg-[#14B8A6] hover:bg-[#10B981] text-[#070D1A] font-semibold text-sm inline-flex items-center gap-2 whitespace-nowrap transition-colors"
              >
                <span>Read 12-Month Growth Charter</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="min-h-[46px] px-5 py-3 rounded-xl border border-white/20 hover:border-[#14B8A6] text-[#FAF8F5] font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                Book Strategy Call
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
