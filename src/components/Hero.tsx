import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useRouter, Link } from '../router/Router.tsx';
import { DEMO_SITE_URL, siteConfig, FORM_FALLBACK_WHATSAPP } from '../config/siteConfig.ts';
import { submitLeadForm, LeadFormData } from '../utils/formSubmit.ts';
import { trackEvent } from '../utils/analytics.ts';
import {
  PhoneCall,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Send,
  MessageSquare,
  Lock,
  User,
  Building,
  MapPin,
  Stethoscope,
  Mail,
  AlertCircle,
  ExternalLink,
  X,
  Clock,
  TrendingUp,
} from 'lucide-react';

export const Hero: React.FC = () => {
  const { navigate } = useRouter();

  const headlinePrefix = 'Predictable High-Ticket Patient Growth for';
  const headlineHighlight = 'Specialty Clinics.';

  const [chatStep, setChatStep] = useState(4);
  const [heroTab, setHeroTab] = useState<'demo' | 'audit'>('demo');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState<LeadFormData>({
    name: '',
    clinic: '',
    city: '',
    whatsapp: '',
    email: '',
    specialty: 'Dermatology (Skin & Hair)',
    monthlyEnquiries: '50–150 / month',
    consent: false,
    botcheck: '',
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    const runLoop = () => {
      setChatStep(1);
      timers.push(setTimeout(() => setChatStep(2), 900));
      timers.push(setTimeout(() => setChatStep(3), 2200));
      timers.push(setTimeout(() => setChatStep(4), 3400));
    };

    const initialTimer = setTimeout(runLoop, 1200);
    const interval = setInterval(runLoop, 9500);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
      timers.forEach(clearTimeout);
    };
  }, []);

  const handleHeroSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setFieldErrors({});

    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Please enter your name';
    if (!formData.clinic.trim()) errs.clinic = 'Please enter your clinic name';
    if (!formData.city.trim()) errs.city = 'Please enter your city / state';

    const cleanDigits = formData.whatsapp.replace(/\D/g, '');
    let local10 = cleanDigits;
    if (cleanDigits.length === 12 && cleanDigits.startsWith('91')) local10 = cleanDigits.slice(2);
    else if (cleanDigits.length === 11 && cleanDigits.startsWith('0')) local10 = cleanDigits.slice(1);

    if (!formData.whatsapp.trim()) {
      errs.whatsapp = 'Please provide your Indian mobile or WhatsApp number';
    } else if (local10.length !== 10 || !/^[6-9]\d{9}$/.test(local10)) {
      errs.whatsapp = 'Please enter a valid 10-digit Indian phone or WhatsApp number';
    }

    if (!formData.specialty.trim()) errs.specialty = 'Please select a specialty';
    if (!formData.consent) errs.consent = 'Please agree to be contacted about your audit';

    if (
      formData.email &&
      formData.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      errs.email = 'Please enter a valid email address';
    }

    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs);
      return;
    }

    setIsSubmitting(true);
    const result = await submitLeadForm(formData, 'Hero form');
    setIsSubmitting(false);

    if (result.success) {
      trackEvent('audit_booked', { source: 'hero_form', specialty: formData.specialty });
      setIsSuccess(true);
      setErrorMessage(null);
      setFormData({
        name: '',
        clinic: '',
        city: '',
        whatsapp: '',
        email: '',
        specialty: 'Dermatology (Skin & Hair)',
        monthlyEnquiries: '50–150 / month',
        consent: false,
        botcheck: '',
      });
    } else {
      setErrorMessage(
        result.message || 'Something went wrong. Please message us on WhatsApp instead.'
      );
      if (result.errors) setFieldErrors(result.errors);
    }
  };

  const renderAuditForm = (isInModal = false) => (
    <div
      className={
        isInModal
          ? 'text-[#0B1324]'
          : 'bg-[#111B2E]/90 backdrop-blur-xl text-[#F7F3E9] rounded-3xl p-6 sm:p-7 border border-white/10 shadow-2xl'
      }
    >
      <AnimatePresence mode="wait">
        {isSuccess ? (
          <motion.div
            key="hero-success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="text-center py-6 space-y-4"
          >
            <div className="w-14 h-14 bg-[#14B8A6]/15 text-[#14B8A6] rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3
              className={`font-serif font-bold text-xl ${
                isInModal ? 'text-[#0B1324]' : 'text-[#FAF8F5]'
              }`}
            >
              Audit Request Received
            </h3>
            <p
              className={`text-xs sm:text-sm max-w-sm mx-auto leading-relaxed ${
                isInModal ? 'text-[#0B1324]/75' : 'text-[#F7F3E9]/75'
              }`}
            >
              Thank you. Our team will run your 8:42 PM secret-shopper inquiry audit and message you
              on WhatsApp within 1 business day.
            </p>
            <button
              type="button"
              onClick={() => {
                setIsSuccess(false);
                if (isInModal) setIsModalOpen(false);
              }}
              className="px-4 py-2 bg-[#14B8A6] hover:bg-[#10B981] text-[#070D1A] text-xs font-semibold rounded-lg cursor-pointer transition-colors"
            >
              {isInModal ? 'Close' : 'Submit Another Clinic'}
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="hero-form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleHeroSubmit}
            className="space-y-3"
          >
            <div className="mb-3">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#14B8A6] block">
                Complimentary Secret-Shopper Audit
              </span>
              <h3
                className={`font-serif font-bold text-lg sm:text-xl mt-0.5 ${
                  isInModal ? 'text-[#0B1324]' : 'text-[#FAF8F5]'
                }`}
              >
                Claim Your Free Growth Audit
              </h3>
            </div>

            {errorMessage && (
              <div className="p-2.5 bg-[#14B8A6]/15 border border-[#14B8A6]/40 rounded-xl text-xs space-y-1">
                <div className="flex items-start gap-1.5">
                  <AlertCircle className="w-4 h-4 text-[#14B8A6] shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
                <a
                  href={`https://wa.me/${FORM_FALLBACK_WHATSAPP}?text=Hello%20Clinic%20Growth%20Helpers%2C%20I%20would%20like%20a%20Free%20Growth%20Audit`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#14B8A6] underline text-[11px] ml-5"
                >
                  <span>Message us on WhatsApp instead</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            )}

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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <div className="relative">
                  <User className="w-3.5 h-3.5 text-[#14B8A6] absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    placeholder="Doctor / Owner Name *"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={`w-full min-h-[40px] pl-8 pr-3 py-2 border rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#14B8A6] ${
                      isInModal
                        ? 'bg-[#FAF8F5] text-[#0B1324] border-[#0B1324]/15 placeholder:text-[#0B1324]/45'
                        : 'bg-[#070D1A]/80 text-[#FAF8F5] border-white/15 placeholder:text-[#F7F3E9]/45'
                    }`}
                  />
                </div>
                {fieldErrors.name && (
                  <p className="text-[11px] text-[#14B8A6] mt-0.5">{fieldErrors.name}</p>
                )}
              </div>

              <div>
                <div className="relative">
                  <Building className="w-3.5 h-3.5 text-[#14B8A6] absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    placeholder="Clinic Name *"
                    value={formData.clinic}
                    onChange={(e) => setFormData({ ...formData, clinic: e.target.value })}
                    className={`w-full min-h-[40px] pl-8 pr-3 py-2 border rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#14B8A6] ${
                      isInModal
                        ? 'bg-[#FAF8F5] text-[#0B1324] border-[#0B1324]/15 placeholder:text-[#0B1324]/45'
                        : 'bg-[#070D1A]/80 text-[#FAF8F5] border-white/15 placeholder:text-[#F7F3E9]/45'
                    }`}
                  />
                </div>
                {fieldErrors.clinic && (
                  <p className="text-[11px] text-[#14B8A6] mt-0.5">{fieldErrors.clinic}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <div className="relative">
                  <MapPin className="w-3.5 h-3.5 text-[#14B8A6] absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    placeholder="City (e.g. Kolkata / Pune) *"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className={`w-full min-h-[40px] pl-8 pr-3 py-2 border rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#14B8A6] ${
                      isInModal
                        ? 'bg-[#FAF8F5] text-[#0B1324] border-[#0B1324]/15 placeholder:text-[#0B1324]/45'
                        : 'bg-[#070D1A]/80 text-[#FAF8F5] border-white/15 placeholder:text-[#F7F3E9]/45'
                    }`}
                  />
                </div>
                {fieldErrors.city && (
                  <p className="text-[11px] text-[#14B8A6] mt-0.5">{fieldErrors.city}</p>
                )}
              </div>

              <div>
                <div className="relative">
                  <MessageSquare className="w-3.5 h-3.5 text-[#14B8A6] absolute left-3 top-3" />
                  <input
                    type="tel"
                    required
                    placeholder="WhatsApp (+91) *"
                    value={formData.whatsapp}
                    onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                    className={`w-full min-h-[40px] pl-8 pr-3 py-2 border rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#14B8A6] ${
                      isInModal
                        ? 'bg-[#FAF8F5] text-[#0B1324] border-[#0B1324]/15 placeholder:text-[#0B1324]/45'
                        : 'bg-[#070D1A]/80 text-[#FAF8F5] border-white/15 placeholder:text-[#F7F3E9]/45'
                    }`}
                  />
                </div>
                {fieldErrors.whatsapp && (
                  <p className="text-[11px] text-[#14B8A6] mt-0.5">{fieldErrors.whatsapp}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="relative">
                <Stethoscope className="w-3.5 h-3.5 text-[#14B8A6] absolute left-3 top-3 pointer-events-none" />
                <select
                  value={formData.specialty}
                  onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
                  className={`w-full min-h-[40px] pl-8 pr-2 py-2 border rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#14B8A6] ${
                    isInModal
                      ? 'bg-[#FAF8F5] text-[#0B1324] border-[#0B1324]/15'
                      : 'bg-[#070D1A]/80 text-[#FAF8F5] border-white/15'
                  }`}
                >
                  <option value="Dermatology (Skin & Hair)">Dermatology (Skin & Hair)</option>
                  <option value="Dental Clinics & Chains">Dental Clinics & Chains</option>
                  <option value="IVF & Fertility">IVF & Fertility</option>
                  <option value="Orthopaedic & Physiotherapy">Orthopaedic & Physiotherapy</option>
                  <option value="Eye Care & Ophthalmology">Eye Care & Ophthalmology</option>
                  <option value="Other Medical Specialty">Other Medical Specialty</option>
                </select>
              </div>

              <div className="relative">
                <Mail className="w-3.5 h-3.5 text-[#14B8A6] absolute left-3 top-3" />
                <input
                  type="email"
                  placeholder="Email (optional)"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={`w-full min-h-[40px] pl-8 pr-3 py-2 border rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#14B8A6] ${
                    isInModal
                      ? 'bg-[#FAF8F5] text-[#0B1324] border-[#0B1324]/15 placeholder:text-[#0B1324]/45'
                      : 'bg-[#070D1A]/80 text-[#FAF8F5] border-white/15 placeholder:text-[#F7F3E9]/45'
                  }`}
                />
              </div>
            </div>

            <div className="pt-1">
              <label className="flex items-start gap-2 cursor-pointer text-[11px] leading-snug">
                <input
                  type="checkbox"
                  checked={formData.consent}
                  onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                  className="mt-0.5 rounded border-white/20 text-[#14B8A6] focus:ring-[#14B8A6]"
                />
                <span className={isInModal ? 'text-[#0B1324]/75' : 'text-[#F7F3E9]/75'}>
                  I agree to Clinic Growth Helpers contacting me about my audit/pricing request under the{' '}
                  <Link
                    href="/privacy"
                    className={
                      isInModal
                        ? 'text-[#0D9488] underline underline-offset-2 font-medium'
                        : 'text-[#5EEAD4] underline underline-offset-2 font-medium'
                    }
                  >
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>
              {fieldErrors.consent && (
                <p className="text-[11px] text-[#14B8A6] mt-0.5">{fieldErrors.consent}</p>
              )}
            </div>

            <div className="pt-1">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full min-h-[44px] py-3 px-4 bg-[#14B8A6] hover:bg-[#10B981] text-[#070D1A] font-semibold rounded-xl text-xs shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-[#070D1A] border-t-transparent rounded-full animate-spin" />
                    <span>Sending Audit Request...</span>
                  </>
                ) : (
                  <>
                    <span>Book Free 8:42 PM Audit</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <section
      id="hero"
      className="relative pt-24 pb-14 md:pt-28 md:pb-20 lg:pt-32 lg:pb-24 bg-gradient-to-b from-[#070D1A] via-[#0B1324] to-[#0B1324] text-[#F7F3E9] overflow-hidden"
    >
      {/* Subtle architectural background glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-20 right-0 w-[520px] h-[520px] bg-[#14B8A6]/10 rounded-full blur-[160px]" />
        <div className="absolute bottom-0 left-[-120px] w-[480px] h-[480px] bg-[#10B981]/5 rounded-full blur-[160px]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'radial-gradient(#F7F3E9 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />
      </div>

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start lg:items-start">
          {/* Left Column: Authority Positioning, Cleanly Spaced Headline & Dual CTAs */}
          <div className="lg:col-span-7 space-y-6">
            {/* Eyebrow pill */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111B2E]/90 backdrop-blur-md border border-white/10 text-xs font-medium text-[#14B8A6]"
            >
              <span aria-hidden="true">🏥</span>
              <span>Trusted by 5+ Specialty Clinics Across India • Kolkata • Pune • Pan-India</span>
            </motion.div>

            {/* Cleanly Spaced H1 Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="text-[clamp(2.2rem,4.1vw,3.65rem)] leading-[1.13] tracking-[-0.015em] font-serif font-bold text-[#FAF8F5] max-w-3xl"
            >
              {headlinePrefix}{' '}
              <span className="text-[#14B8A6]">{headlineHighlight}</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="text-base sm:text-lg text-[#F7F3E9]/80 max-w-[65ch] leading-[1.65] font-sans"
            >
              24/7 trilingual AI front desk in English, Hindi &amp; Bengali + clinic-owned acquisition — engineered end-to-end in 14 days.
            </motion.p>

            {/* Dual CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1"
            >
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="group min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#14B8A6] hover:bg-[#10B981] text-[#070D1A] font-semibold rounded-xl text-sm shadow-lg transition-colors duration-200 cursor-pointer whitespace-nowrap"
              >
                <span>Book Free 8:42 PM Audit</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => navigate('/12-month-revenue')}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#111B2E]/80 hover:bg-[#111B2E] border border-white/15 text-[#FAF8F5] hover:border-[#14B8A6] hover:text-[#14B8A6] font-semibold rounded-xl text-sm transition-colors duration-200 cursor-pointer whitespace-nowrap"
              >
                <TrendingUp className="w-4 h-4 text-[#14B8A6] shrink-0" />
                <span>See Your 12 Months of Revenue</span>
              </button>
            </motion.div>

            {/* First-Scroll Proof Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="pt-5 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-3"
            >
              <div className="rounded-xl bg-[#111B2E]/70 border border-white/10 px-3.5 py-2.5">
                <p className="font-mono text-sm sm:text-base font-bold text-[#14B8A6] tabular-nums">
                  3 of 4 bookings
                </p>
                <p className="text-[11px] text-[#F7F3E9]/75 leading-snug">
                  happen after clinic hours
                </p>
              </div>
              <div className="rounded-xl bg-[#111B2E]/70 border border-white/10 px-3.5 py-2.5">
                <p className="font-mono text-sm sm:text-base font-bold text-[#14B8A6] tabular-nums">
                  82% show-up rate
                </p>
                <p className="text-[11px] text-[#F7F3E9]/75 leading-snug">
                  with automated WhatsApp reminders
                </p>
              </div>
              <div className="rounded-xl bg-[#111B2E]/70 border border-white/10 px-3.5 py-2.5">
                <p className="font-mono text-sm sm:text-base font-bold text-[#14B8A6] tabular-nums">
                  4× OPD show-up
                </p>
                <p className="text-[11px] text-[#F7F3E9]/75 leading-snug">
                  benchmark vs manual follow-up
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Live 8:42 PM Demo Card OR Audit Form */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
            <div className="w-full max-w-[400px] flex flex-col items-center">
              {/* View Switcher */}
              <div className="flex items-center gap-1 p-1 bg-[#111B2E] rounded-xl border border-white/10 mb-4 text-xs">
                <button
                  type="button"
                  onClick={() => setHeroTab('demo')}
                  className={`min-h-[40px] sm:min-h-0 px-3.5 py-1.5 rounded-lg transition-colors font-medium cursor-pointer whitespace-nowrap ${
                    heroTab === 'demo'
                      ? 'bg-[#14B8A6] text-[#070D1A] font-semibold shadow-sm'
                      : 'text-[#F7F3E9]/75 hover:text-[#FAF8F5]'
                  }`}
                >
                  Live 8:42 PM Demo
                </button>
                <button
                  type="button"
                  onClick={() => setHeroTab('audit')}
                  className={`min-h-[40px] sm:min-h-0 px-3.5 py-1.5 rounded-lg transition-colors font-medium cursor-pointer whitespace-nowrap ${
                    heroTab === 'audit'
                      ? 'bg-[#14B8A6] text-[#070D1A] font-semibold shadow-sm'
                      : 'text-[#F7F3E9]/75 hover:text-[#FAF8F5]'
                  }`}
                >
                  Quick Audit Request
                </button>
              </div>

              {heroTab === 'audit' ? (
                <motion.div
                  key="hero-tab-audit"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="w-full"
                >
                  {renderAuditForm(false)}
                </motion.div>
              ) : (
                <motion.div
                  key="hero-tab-demo"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.15 }}
                  className="w-full"
                >
                  {/* Frosted Dark Slate Clinic Demo Card */}
                  <div className="bg-[#111B2E]/95 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/10 shadow-[0_24px_60px_rgba(7,13,26,0.75)] flex flex-col">
                    {/* Header */}
                    <div className="shrink-0 bg-[#0B1324] px-4 py-3.5 flex items-center justify-between border-b border-white/10">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-[#14B8A6] flex items-center justify-center font-bold text-[#070D1A] text-xs shrink-0">
                          ASC
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-sans font-semibold text-[#FAF8F5] text-xs">
                              Apex Specialty Clinic
                            </h4>
                            <span className="px-1.5 py-0.5 bg-[#14B8A6]/15 text-[#14B8A6] text-[10px] rounded font-mono font-semibold">
                              DEMO
                            </span>
                          </div>
                          <p className="text-[11px] text-[#10B981] font-medium">
                            24/7 AI Concierge Active
                          </p>
                        </div>
                      </div>
                      <Lock className="w-4 h-4 text-[#F7F3E9]/45" />
                    </div>

                    {/* Chat Thread */}
                    <div className="flex-1 h-[420px] min-h-[420px] max-h-[420px] overflow-y-auto p-4 space-y-3 bg-[#070D1A]/70 flex flex-col justify-end">
                      <div className="shrink-0 flex justify-center">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#111B2E] border border-white/10 text-[10px] text-[#F7F3E9]/70 font-mono">
                          <Clock className="w-3 h-3 text-[#14B8A6]" />
                          8:42 PM (AFTER OPD HOURS)
                        </span>
                      </div>

                      {chatStep >= 1 && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="self-end max-w-[85%] bg-[#14B8A6] text-[#070D1A] font-medium p-3 rounded-2xl rounded-tr-xs text-xs space-y-1"
                        >
                          <p className="leading-snug">
                            Do you have a consultation slot available this Thursday evening?
                          </p>
                          <span className="text-[10px] text-[#070D1A]/75 block text-right font-mono">
                            8:42 PM ✓✓
                          </span>
                        </motion.div>
                      )}

                      {chatStep >= 2 && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="self-start max-w-[90%] bg-[#111B2E] text-[#F7F3E9] p-3 rounded-2xl rounded-tl-xs text-xs space-y-1.5 border border-white/10"
                        >
                          <div className="flex items-center gap-1.5 text-[10px] text-[#14B8A6] font-mono font-semibold">
                            <Sparkles className="w-3 h-3" />
                            <span>AI Concierge answered in 4s</span>
                          </div>
                          <p className="leading-snug text-[#F7F3E9]/90">
                            Hello! Yes, we have an evening OPD slot open at{' '}
                            <strong className="text-[#FAF8F5]">Thursday 4:30 PM</strong>. Shall I
                            reserve this for you?
                          </p>
                        </motion.div>
                      )}

                      {chatStep >= 3 && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="self-end max-w-[85%] bg-[#14B8A6] text-[#070D1A] font-medium p-3 rounded-2xl rounded-tr-xs text-xs space-y-1"
                        >
                          <p className="leading-snug">Yes please, Vikram Patel.</p>
                          <span className="text-[10px] text-[#070D1A]/75 block text-right font-mono">
                            8:43 PM ✓✓
                          </span>
                        </motion.div>
                      )}

                      {chatStep >= 4 && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="p-3 bg-[#111B2E] text-[#FAF8F5] rounded-xl border border-[#14B8A6]/45 space-y-1"
                        >
                          <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#10B981]">
                            <span className="inline-flex items-center gap-1.5">
                              <CheckCircle2 className="w-4 h-4 shrink-0" />
                              <span>OPD Slot Reserved: Thursday 4:30 PM</span>
                            </span>
                          </div>
                          <p className="text-[11px] text-[#F7F3E9]/85">
                            <strong>Vikram Patel</strong> · Appointment Confirmed ✓
                          </p>
                          <div className="flex items-center justify-between text-[10px] text-[#F7F3E9]/60 pt-1 border-t border-white/10 font-mono">
                            <span>Synced to Front Desk</span>
                            <span className="text-[#14B8A6]">Response: 4s</span>
                          </div>
                        </motion.div>
                      )}
                    </div>

                    {/* Footer Input Mock */}
                    <div className="shrink-0 bg-[#0B1324] px-3.5 py-2.5 flex items-center gap-2 border-t border-white/10">
                      <div className="flex-1 bg-[#111B2E] rounded-full px-3.5 py-1.5 text-[11px] text-[#F7F3E9]/70 flex items-center justify-between border border-white/10">
                        <span>Appointment Confirmed ✓</span>
                        <MessageSquare className="w-3.5 h-3.5 text-[#14B8A6]" />
                      </div>
                      <button
                        type="button"
                        onClick={() => setHeroTab('audit')}
                        aria-label="Open audit request form"
                        className="w-8 h-8 rounded-full bg-[#14B8A6] hover:bg-[#10B981] flex items-center justify-center text-[#070D1A] cursor-pointer transition-colors"
                      >
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Live Deployed Demo Site CTA */}
                  <a
                    href={DEMO_SITE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('live_demo_click', { location: 'hero_demo_card' })}
                    className="mt-3 w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#111B2E]/90 hover:bg-[#14B8A6] border border-[#14B8A6]/40 hover:border-[#14B8A6] text-[#14B8A6] hover:text-[#070D1A] text-xs font-semibold transition-colors duration-200 whitespace-nowrap"
                  >
                    <span>Explore Live 5-Pillar Demo</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Modal Dialog for Hero Primary CTA */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#070D1A]/85 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className="relative w-full max-w-lg bg-[#FAF8F5] rounded-3xl p-6 sm:p-8 shadow-2xl border border-white/10 my-8"
            >
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 min-w-[44px] min-h-[44px] p-2 rounded-full text-[#0B1324]/60 hover:text-[#0B1324] hover:bg-[#0B1324]/5 transition-colors cursor-pointer flex items-center justify-center"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>

              {renderAuditForm(true)}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
