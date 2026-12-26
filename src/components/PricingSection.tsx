import React, { useEffect, useState } from 'react';
import { Link } from '../router/Router.tsx';
import { PricingExperience, PRICING_WEBHOOK_URL } from './PricingExperience.tsx';
import { trackEvent } from '../utils/analytics.ts';
import { submitLeadForm, LeadFormData } from '../utils/formSubmit.ts';
import { FORM_FALLBACK_WHATSAPP } from '../config/siteConfig.ts';
import {
  Lock,
  Unlock,
  CheckCircle2,
  ArrowRight,
  User,
  Building2,
  MessageSquare,
  Mail,
  MapPin,
  Stethoscope,
  BarChart3,
  AlertCircle,
  ExternalLink,
  RotateCcw,
} from 'lucide-react';

export { PRICING_WEBHOOK_URL };

export const PRICING_GATE_STORAGE_KEY = 'cgh_pricing_gate_unlocked_v2';

export const PRICING_SPECIALTY_OPTIONS = [
  { id: 'orthopedics', label: 'Orthopedics & Joint Replacement' },
  { id: 'ivf', label: 'IVF & Fertility' },
  { id: 'hair-transplant', label: 'Hair Transplant' },
  { id: 'dental', label: 'Dental Implants & Aligners' },
  { id: 'dermatology', label: 'Aesthetic Dermatology' },
  { id: 'eye-care', label: 'Eye Care & Ophthalmology' },
];

export const MONTHLY_INQUIRY_OPTIONS = [
  'Under 50 / month',
  '50–150 / month',
  '150–300 / month',
  '300–600 / month',
  '600+ / month',
];

export interface UnlockedClinicInfo {
  clinic: string;
  nicheId: string;
  nicheLabel: string;
  city: string;
  monthlyEnquiries: string;
}

export function readUnlockedPricingState(): UnlockedClinicInfo | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(PRICING_GATE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as UnlockedClinicInfo;
    if (parsed && parsed.clinic && parsed.nicheLabel && parsed.city) {
      return parsed;
    }
  } catch {
    return null;
  }
  return null;
}

interface PricingUnlockGateProps {
  onUnlocked: (info: UnlockedClinicInfo) => void;
}

export const PricingUnlockGate: React.FC<PricingUnlockGateProps> = ({ onUnlocked }) => {
  const [formData, setFormData] = useState<LeadFormData>({
    name: '',
    clinic: '',
    whatsapp: '',
    email: '',
    city: '',
    specialty: PRICING_SPECIALTY_OPTIONS[0].label,
    monthlyEnquiries: MONTHLY_INQUIRY_OPTIONS[1],
    consent: false,
    botcheck: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setFieldErrors({});

    const nextErrors: Record<string, string> = {};
    if (!formData.name.trim()) nextErrors.name = 'Please enter the doctor or director name';
    if (!formData.clinic.trim()) nextErrors.clinic = 'Please enter your clinic name';

    const cleanDigits = formData.whatsapp.replace(/\D/g, '');
    let local10 = cleanDigits;
    if (cleanDigits.length === 12 && cleanDigits.startsWith('91')) local10 = cleanDigits.slice(2);
    else if (cleanDigits.length === 11 && cleanDigits.startsWith('0')) local10 = cleanDigits.slice(1);

    if (!formData.whatsapp.trim()) {
      nextErrors.whatsapp = 'Please enter your phone or WhatsApp number';
    } else if (local10.length !== 10 || !/^[6-9]\d{9}$/.test(local10)) {
      nextErrors.whatsapp = 'Please enter a valid 10-digit Indian phone or WhatsApp number';
    }

    if (!formData.email || !formData.email.trim()) {
      nextErrors.email = 'Please enter your clinic email address';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address';
    }

    if (!formData.city.trim()) nextErrors.city = 'Please enter your city';
    if (!formData.specialty.trim()) nextErrors.specialty = 'Please select your specialty';
    if (!formData.monthlyEnquiries?.trim()) {
      nextErrors.monthlyEnquiries = 'Please select your monthly inquiry volume';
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
        PRICING_SPECIALTY_OPTIONS.find((s) => s.label === formData.specialty) ||
        PRICING_SPECIALTY_OPTIONS[0];
      trackEvent('pricing_form_submit', {
        specialty: matched.id,
        city: formData.city.trim(),
        monthly_enquiries: formData.monthlyEnquiries || '',
      });
      const unlockedInfo: UnlockedClinicInfo = {
        clinic: formData.clinic.trim(),
        nicheId: matched.id,
        nicheLabel: matched.label,
        city: formData.city.trim(),
        monthlyEnquiries: formData.monthlyEnquiries || MONTHLY_INQUIRY_OPTIONS[1],
      };
      try {
        window.sessionStorage.setItem(PRICING_GATE_STORAGE_KEY, JSON.stringify(unlockedInfo));
      } catch {
        // Ignore storage errors
      }
      onUnlocked(unlockedInfo);
      setErrorMessage(null);
    } else {
      setErrorMessage(
        result.message || 'Something went wrong. Please message us on WhatsApp instead.'
      );
      if (result.errors) setFieldErrors(result.errors);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Info Panel */}
      <div className="lg:col-span-5 space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#070D1A] text-[#14B8A6] text-xs font-mono font-bold uppercase tracking-wider">
          <Lock className="w-3.5 h-3.5" />
          <span>Clinic Partner Verification</span>
        </div>

        <h3 className="text-3xl sm:text-4xl font-serif font-bold text-[#070D1A] leading-tight">
          Unlock All 3 Turnkey Partnership Plans
        </h3>

        <p className="text-base text-[#070D1A]/75 leading-relaxed">
          Share your clinic profile below to immediately unlock transparent setup fees, monthly retainers, included AI Voice Receptionist minutes, Official Meta WhatsApp Bot limits, and our Fair Billing comparison table.
        </p>

        <ul className="space-y-3.5 pt-1 text-sm text-[#070D1A]/85">
          <li className="flex items-start gap-3">
            <CheckCircle2 className="w-4 h-4 text-[#14B8A6] shrink-0 mt-0.5" />
            <span>Instant access to Starter, Growth Max &amp; Enterprise plans</span>
          </li>
          <li className="flex items-start gap-3">
            <CheckCircle2 className="w-4 h-4 text-[#14B8A6] shrink-0 mt-0.5" />
            <span>Side-by-side AI Voice &amp; WhatsApp usage limits breakdown</span>
          </li>
          <li className="flex items-start gap-3">
            <CheckCircle2 className="w-4 h-4 text-[#14B8A6] shrink-0 mt-0.5" />
            <span>Zero spam — details stay confidential under India&apos;s DPDP Act</span>
          </li>
        </ul>

        {/* Locked Preview Indicator (No Pricing Figures Exposed) */}
        <div className="rounded-2xl bg-white/85 border border-dashed border-[#070D1A]/20 p-5 flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-[#070D1A]/5 border border-[#070D1A]/10 flex items-center justify-center shrink-0">
            <Lock className="w-5 h-5 text-[#0F8F83]" />
          </div>
          <div className="space-y-0.5">
            <p className="text-sm font-semibold text-[#070D1A]">
              3-Tier Pricing &amp; Fair Billing Table Locked
            </p>
            <p className="text-xs text-[#070D1A]/65">
              Complete the quick form to reveal every tier, included AI minutes, and ownership terms.
            </p>
          </div>
        </div>
      </div>

      {/* Right Lead-Gate Form Card */}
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
            <h4 className="text-2xl font-serif font-bold text-[#FAF8F5]">
              Enter Your Clinic Details
            </h4>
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
            {/* Doctor Name */}
            <div className="space-y-1.5">
              <label
                htmlFor="gate-name"
                className="text-xs font-medium text-[#FAF8F5]/85 flex items-center gap-1.5"
              >
                <User className="w-3.5 h-3.5 text-[#14B8A6]" />
                <span>Doctor Name *</span>
              </label>
              <input
                id="gate-name"
                type="text"
                placeholder="e.g., Dr. A. Banerjee"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className={`w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#111B2E] border text-sm text-[#FAF8F5] placeholder:text-[#FAF8F5]/35 focus:outline-none focus:ring-2 focus:ring-[#14B8A6] ${
                  fieldErrors.name ? 'border-rose-400' : 'border-white/15'
                }`}
              />
              {fieldErrors.name && (
                <p className="text-xs text-rose-300">{fieldErrors.name}</p>
              )}
            </div>

            {/* Clinic Name */}
            <div className="space-y-1.5">
              <label
                htmlFor="gate-clinic"
                className="text-xs font-medium text-[#FAF8F5]/85 flex items-center gap-1.5"
              >
                <Building2 className="w-3.5 h-3.5 text-[#14B8A6]" />
                <span>Clinic Name *</span>
              </label>
              <input
                id="gate-clinic"
                type="text"
                placeholder="e.g., Apex Orthopaedic Centre"
                value={formData.clinic}
                onChange={(e) => setFormData({ ...formData, clinic: e.target.value })}
                className={`w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#111B2E] border text-sm text-[#FAF8F5] placeholder:text-[#FAF8F5]/35 focus:outline-none focus:ring-2 focus:ring-[#14B8A6] ${
                  fieldErrors.clinic ? 'border-rose-400' : 'border-white/15'
                }`}
              />
              {fieldErrors.clinic && (
                <p className="text-xs text-rose-300">{fieldErrors.clinic}</p>
              )}
            </div>

            {/* Phone */}
            <div className="space-y-1.5">
              <label
                htmlFor="gate-whatsapp"
                className="text-xs font-medium text-[#FAF8F5]/85 flex items-center gap-1.5"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#14B8A6]" />
                <span>Phone / WhatsApp *</span>
              </label>
              <input
                id="gate-whatsapp"
                type="tel"
                placeholder="e.g., 98765 43210"
                value={formData.whatsapp}
                onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                className={`w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#111B2E] border text-sm text-[#FAF8F5] placeholder:text-[#FAF8F5]/35 focus:outline-none focus:ring-2 focus:ring-[#14B8A6] ${
                  fieldErrors.whatsapp ? 'border-rose-400' : 'border-white/15'
                }`}
              />
              {fieldErrors.whatsapp && (
                <p className="text-xs text-rose-300">{fieldErrors.whatsapp}</p>
              )}
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label
                htmlFor="gate-email"
                className="text-xs font-medium text-[#FAF8F5]/85 flex items-center gap-1.5"
              >
                <Mail className="w-3.5 h-3.5 text-[#14B8A6]" />
                <span>Email *</span>
              </label>
              <input
                id="gate-email"
                type="email"
                placeholder="e.g., director@clinic.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className={`w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#111B2E] border text-sm text-[#FAF8F5] placeholder:text-[#FAF8F5]/35 focus:outline-none focus:ring-2 focus:ring-[#14B8A6] ${
                  fieldErrors.email ? 'border-rose-400' : 'border-white/15'
                }`}
              />
              {fieldErrors.email && (
                <p className="text-xs text-rose-300">{fieldErrors.email}</p>
              )}
            </div>

            {/* City */}
            <div className="space-y-1.5">
              <label
                htmlFor="gate-city"
                className="text-xs font-medium text-[#FAF8F5]/85 flex items-center gap-1.5"
              >
                <MapPin className="w-3.5 h-3.5 text-[#14B8A6]" />
                <span>City *</span>
              </label>
              <input
                id="gate-city"
                type="text"
                placeholder="e.g., Kolkata"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                className={`w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#111B2E] border text-sm text-[#FAF8F5] placeholder:text-[#FAF8F5]/35 focus:outline-none focus:ring-2 focus:ring-[#14B8A6] ${
                  fieldErrors.city ? 'border-rose-400' : 'border-white/15'
                }`}
              />
              {fieldErrors.city && (
                <p className="text-xs text-rose-300">{fieldErrors.city}</p>
              )}
            </div>

            {/* Specialty */}
            <div className="space-y-1.5">
              <label
                htmlFor="gate-specialty"
                className="text-xs font-medium text-[#FAF8F5]/85 flex items-center gap-1.5"
              >
                <Stethoscope className="w-3.5 h-3.5 text-[#14B8A6]" />
                <span>Specialty *</span>
              </label>
              <select
                id="gate-specialty"
                value={formData.specialty}
                onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
                className={`w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#111B2E] border text-sm text-[#FAF8F5] focus:outline-none focus:ring-2 focus:ring-[#14B8A6] ${
                  fieldErrors.specialty ? 'border-rose-400' : 'border-white/15'
                }`}
              >
                {PRICING_SPECIALTY_OPTIONS.map((spec) => (
                  <option key={spec.id} value={spec.label} className="bg-[#0B1324] text-[#FAF8F5]">
                    {spec.label}
                  </option>
                ))}
              </select>
              {fieldErrors.specialty && (
                <p className="text-xs text-rose-300">{fieldErrors.specialty}</p>
              )}
            </div>

            {/* Monthly Inquiries (full width on sm+) */}
            <div className="space-y-1.5 sm:col-span-2">
              <label
                htmlFor="gate-inquiries"
                className="text-xs font-medium text-[#FAF8F5]/85 flex items-center gap-1.5"
              >
                <BarChart3 className="w-3.5 h-3.5 text-[#14B8A6]" />
                <span>Monthly Inquiries *</span>
              </label>
              <select
                id="gate-inquiries"
                value={formData.monthlyEnquiries}
                onChange={(e) => setFormData({ ...formData, monthlyEnquiries: e.target.value })}
                className={`w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#111B2E] border text-sm text-[#FAF8F5] focus:outline-none focus:ring-2 focus:ring-[#14B8A6] ${
                  fieldErrors.monthlyEnquiries ? 'border-rose-400' : 'border-white/15'
                }`}
              >
                {MONTHLY_INQUIRY_OPTIONS.map((option) => (
                  <option key={option} value={option} className="bg-[#0B1324] text-[#FAF8F5]">
                    {option}
                  </option>
                ))}
              </select>
              {fieldErrors.monthlyEnquiries && (
                <p className="text-xs text-rose-300">{fieldErrors.monthlyEnquiries}</p>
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
              {isSubmitting ? 'Unlocking Your Plans...' : 'Unlock Pricing & Plan Comparison'}
            </span>
            {!isSubmitting && <ArrowRight className="w-4 h-4" />}
          </button>
        </form>
      </div>
    </div>
  );
};

export const PricingSection: React.FC = () => {
  const [unlocked, setUnlocked] = useState<UnlockedClinicInfo | null>(readUnlockedPricingState);

  useEffect(() => {
    if (unlocked) {
      try {
        window.sessionStorage.setItem(PRICING_GATE_STORAGE_KEY, JSON.stringify(unlocked));
      } catch {
        // Ignore storage errors
      }
    }
  }, [unlocked]);

  const handleReset = () => {
    setUnlocked(null);
    try {
      window.sessionStorage.removeItem(PRICING_GATE_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <section
      id="pricing"
      className="scroll-mt-24 py-16 md:py-20 lg:py-24 bg-[#F7F3E9] text-[#070D1A] border-t border-[#070D1A]/10"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#070D1A] text-[#14B8A6] text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-[#14B8A6] shrink-0" aria-hidden="true" />
            <span>12-MONTH GROWTH PARTNERSHIP • 100% CLINIC ASSET OWNERSHIP</span>
          </div>

          <h2 className="text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.15] tracking-[-0.015em] font-serif font-bold text-[#070D1A]">
            Predictable Investment. Zero Heavy Upfront Shock.
          </h2>

          <p className="text-[#070D1A]/75 text-base sm:text-lg leading-[1.6] max-w-[65ch] mx-auto font-sans">
            Start with a transparent one-time setup fee and an easy monthly plan — core AI Voice Receptionist minutes and Official Meta WhatsApp Bot limits included inside every tier.
          </p>
        </div>

        {!unlocked ? (
          <PricingUnlockGate onUnlocked={setUnlocked} />
        ) : (
          <div className="space-y-8">
            <div className="rounded-2xl bg-[#070D1A] text-[#FAF8F5] border border-[#14B8A6]/45 px-5 sm:px-7 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-md">
              <div className="flex items-start sm:items-center gap-3 text-sm sm:text-[15px]">
                <span className="w-8 h-8 rounded-lg bg-[#14B8A6]/20 border border-[#14B8A6]/40 text-[#5EEAD4] flex items-center justify-center shrink-0">
                  <Unlock className="w-4 h-4" />
                </span>
                <p className="leading-snug">
                  <span className="font-semibold text-[#FAF8F5]">
                    Unlocked for {unlocked.clinic} — Compare all 3 turnkey plans below.
                  </span>
                  <span className="hidden sm:inline text-[#14B8A6] mx-2">|</span>
                  <span className="block sm:inline text-[#5EEAD4] font-mono text-xs sm:text-sm">
                    {unlocked.nicheLabel} · {unlocked.city}
                    {unlocked.monthlyEnquiries ? ` · ${unlocked.monthlyEnquiries}` : ''}
                  </span>
                </p>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#FAF8F5]/75 hover:text-[#5EEAD4] transition-colors cursor-pointer self-start md:self-auto shrink-0 whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Update Details</span>
              </button>
            </div>

            <PricingExperience
              clinicName={unlocked.clinic}
              specialtyLabel={unlocked.nicheLabel}
              city={unlocked.city}
            />
          </div>
        )}
      </div>
    </section>
  );
};
