import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from '../router/Router.tsx';
import { FORM_FALLBACK_WHATSAPP } from '../config/siteConfig.ts';
import { submitLeadForm, LeadFormData } from '../utils/formSubmit.ts';
import { trackEvent } from '../utils/analytics.ts';
import {
  PhoneCall,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  User,
  MapPin,
  MessageSquare,
  Stethoscope,
  BarChart2,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';

export const FinalCTAForm: React.FC = () => {
  const [doctorClinicName, setDoctorClinicName] = useState('');
  const [formData, setFormData] = useState<LeadFormData>({
    name: '',
    clinic: '',
    city: '',
    whatsapp: '',
    email: '',
    specialty: 'Dermatology (Skin & Hair)',
    monthlyEnquiries: '100 – 300 Inquiries / Month',
    consent: false,
    botcheck: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setFieldErrors({});

    const combined = doctorClinicName.trim();
    const newFieldErrors: Record<string, string> = {};
    if (!combined) newFieldErrors.doctorClinic = 'Please enter Doctor / Clinic Name';
    if (!formData.city.trim()) newFieldErrors.city = 'Please enter your city';

    const cleanDigits = formData.whatsapp.replace(/\D/g, '');
    let local10 = cleanDigits;
    if (cleanDigits.length === 12 && cleanDigits.startsWith('91')) local10 = cleanDigits.slice(2);
    else if (cleanDigits.length === 11 && cleanDigits.startsWith('0')) local10 = cleanDigits.slice(1);

    if (!formData.whatsapp.trim()) {
      newFieldErrors.whatsapp = 'Please provide your Indian mobile or WhatsApp number';
    } else if (local10.length !== 10 || !/^[6-9]\d{9}$/.test(local10)) {
      newFieldErrors.whatsapp = 'Please enter a valid 10-digit Indian phone or WhatsApp number';
    }

    if (!formData.specialty.trim()) newFieldErrors.specialty = 'Please select a specialty';
    if (!formData.consent) newFieldErrors.consent = 'Please agree to be contacted about your audit';

    if (Object.keys(newFieldErrors).length > 0) {
      setFieldErrors(newFieldErrors);
      return;
    }

    const payload: LeadFormData = {
      ...formData,
      name: combined,
      clinic: combined,
    };

    setIsSubmitting(true);
    const result = await submitLeadForm(payload, 'CTA band');
    setIsSubmitting(false);

    if (result.success) {
      trackEvent('audit_booked', { source: 'cta_band', specialty: formData.specialty });
      setIsSuccess(true);
      setErrorMessage(null);
      setDoctorClinicName('');
      setFormData({
        name: '',
        clinic: '',
        city: '',
        whatsapp: '',
        email: '',
        specialty: 'Dermatology (Skin & Hair)',
        monthlyEnquiries: '100 – 300 Inquiries / Month',
        consent: false,
        botcheck: '',
      });
    } else {
      setErrorMessage(result.message || 'Something went wrong. Please message us on WhatsApp instead.');
      if (result.errors) {
        setFieldErrors(result.errors);
      }
    }
  };

  return (
    <section
      id="book-audit"
      className="scroll-mt-24 py-16 md:py-20 lg:py-24 bg-gradient-to-b from-[#070D1A] to-[#0B1324] text-[#FAF8F5] relative overflow-hidden border-t border-white/10"
    >
      {/* Ambient glows */}
      <div className="absolute top-0 right-0 w-[480px] h-[480px] bg-[#14B8A6]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[480px] h-[480px] bg-[#10B981]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#111B2E] border border-[#14B8A6]/25 label-eyebrow text-[#14B8A6]">
              <ShieldCheck className="w-4 h-4 text-[#14B8A6]" />
              <span>8:42 PM Secret-Shopper Clinic Audit</span>
            </div>

            <h2 className="text-[clamp(2rem,3.5vw,3rem)] leading-[1.18] tracking-[-0.01em] font-serif font-bold text-[#FAF8F5]">
              Get Your Free 8:42 PM Secret-Shopper Clinic Audit
            </h2>

            <p className="text-[#FAF8F5]/75 text-base sm:text-lg leading-[1.6] max-w-[65ch] font-sans">
              Within 24 hours, our healthcare systems team will secret-shop your phone &amp; WhatsApp response speed, inspect your local Map Pack rankings, and build a 12-month patient acquisition blueprint.
            </p>

            <div className="space-y-3 pt-2 text-xs sm:text-sm text-[#FAF8F5]/85">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#14B8A6] shrink-0" />
                <span>Real after-hours speed test on your clinic phone &amp; WhatsApp</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#14B8A6] shrink-0" />
                <span>10–15 km catchment breakdown against competing local clinics</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#14B8A6] shrink-0" />
                <span>Zero obligation · 100% Doctor Confidentiality (DPDP Act Ready)</span>
              </div>
            </div>
          </div>

          {/* Right Column: Lead Form */}
          <div className="lg:col-span-6">
            <div className="bg-[#111B2E]/95 backdrop-blur-xl text-[#FAF8F5] rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl border border-white/10">
              <AnimatePresence mode="wait">
                {isSuccess ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-8 space-y-4"
                  >
                    <div className="w-16 h-16 bg-[#14B8A6]/15 text-[#14B8A6] rounded-full flex items-center justify-center mx-auto border border-[#14B8A6]/30">
                      <CheckCircle2 className="w-10 h-10 stroke-[2.2]" />
                    </div>

                    <h3 className="text-2xl font-serif font-bold text-[#FAF8F5]">
                      Audit Request Received
                    </h3>

                    <p className="text-[#FAF8F5]/75 text-sm max-w-md mx-auto leading-relaxed">
                      Thank you. We have received your clinic details and will message you on WhatsApp within 1 business day with your secret-shopper audit timeline.
                    </p>

                    <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center items-center">
                      <a
                        href={`https://wa.me/${FORM_FALLBACK_WHATSAPP}?text=${encodeURIComponent(
                          'Hello Clinic Growth Helpers, I just submitted an audit request on your website and would like to connect.'
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#14B8A6] hover:bg-[#10B981] text-[#070D1A] font-semibold rounded-xl text-xs shadow-md transition-colors cursor-pointer"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>Message us on WhatsApp</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => {
                          setIsSuccess(false);
                          setErrorMessage(null);
                        }}
                        className="text-xs font-semibold text-[#14B8A6] hover:underline cursor-pointer py-2 px-3"
                      >
                        Submit another clinic request
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="space-y-4"
                    initial={{ opacity: 1 }}
                  >
                    <input
                      type="text"
                      name="botcheck"
                      value={formData.botcheck}
                      onChange={(e) => setFormData({ ...formData, botcheck: e.target.value })}
                      className="hidden"
                      style={{ display: 'none' }}
                      tabIndex={-1}
                      autoComplete="off"
                    />

                    <div className="mb-3">
                      <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#FAF8F5]">
                        Claim Your Free Growth Audit
                      </h3>
                      <p className="text-xs text-[#FAF8F5]/65 mt-1">
                        Takes 30 seconds · 100% confidential
                      </p>
                    </div>

                    {errorMessage && (
                      <div className="p-3.5 bg-red-500/10 border border-red-400/30 rounded-xl text-[#FAF8F5] text-xs space-y-2">
                        <div className="flex items-center gap-2 font-medium">
                          <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                          <span>{errorMessage}</span>
                        </div>
                        <a
                          href={`https://wa.me/${FORM_FALLBACK_WHATSAPP}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#14B8A6] text-[#070D1A] rounded-lg font-semibold text-xs hover:bg-[#10B981] transition-colors"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>Message us on WhatsApp</span>
                          <ExternalLink className="w-3 h-3 ml-0.5" />
                        </a>
                      </div>
                    )}

                    {/* Doctor / Clinic Name */}
                    <div>
                      <label className="label-eyebrow text-[#FAF8F5]/80 mb-1.5 flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-[#14B8A6]" />
                        <span>Doctor / Clinic Name *</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={doctorClinicName}
                        onChange={(e) => setDoctorClinicName(e.target.value)}
                        placeholder="e.g. Dr. Sen · Apex Orthopaedic Clinic"
                        className={`w-full min-h-[46px] px-4 py-2.5 rounded-xl border text-sm bg-[#070D1A] text-[#FAF8F5] focus:outline-none focus:ring-2 focus:ring-[#14B8A6] placeholder:text-[#FAF8F5]/35 ${
                          fieldErrors.doctorClinic ? 'border-red-400' : 'border-white/15'
                        }`}
                      />
                      {fieldErrors.doctorClinic && (
                        <p className="text-xs text-red-400 mt-1">{fieldErrors.doctorClinic}</p>
                      )}
                    </div>

                    {/* Grid: Specialty & City */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="label-eyebrow text-[#FAF8F5]/80 mb-1.5 flex items-center gap-1.5">
                          <Stethoscope className="w-3.5 h-3.5 text-[#14B8A6]" />
                          <span>Clinical Specialty *</span>
                        </label>
                        <select
                          value={formData.specialty}
                          onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
                          className="w-full min-h-[46px] px-4 py-2.5 rounded-xl border border-white/15 bg-[#070D1A] text-[#FAF8F5] text-sm focus:outline-none focus:ring-2 focus:ring-[#14B8A6]"
                        >
                          <option value="Dermatology (Skin & Hair)">Dermatology (Skin &amp; Hair)</option>
                          <option value="Dental Clinics & Chains">Dental Clinics &amp; Chains</option>
                          <option value="IVF & Fertility">IVF &amp; Fertility</option>
                          <option value="Orthopaedic & Physiotherapy">Orthopaedic &amp; Physiotherapy</option>
                          <option value="Eye Care & Ophthalmology">Eye Care &amp; Ophthalmology</option>
                          <option value="Multi-Specialty / Other">Multi-Specialty / Other</option>
                        </select>
                      </div>

                      <div>
                        <label className="label-eyebrow text-[#FAF8F5]/80 mb-1.5 flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#14B8A6]" />
                          <span>City *</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.city}
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                          placeholder="e.g. Kolkata / Pune / Delhi"
                          className={`w-full min-h-[46px] px-4 py-2.5 rounded-xl border text-sm bg-[#070D1A] text-[#FAF8F5] focus:outline-none focus:ring-2 focus:ring-[#14B8A6] placeholder:text-[#FAF8F5]/35 ${
                            fieldErrors.city ? 'border-red-400' : 'border-white/15'
                          }`}
                        />
                        {fieldErrors.city && (
                          <p className="text-xs text-red-400 mt-1">{fieldErrors.city}</p>
                        )}
                      </div>
                    </div>

                    {/* Grid: WhatsApp Number & Monthly Inquiry Volume */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="label-eyebrow text-[#FAF8F5]/80 mb-1.5 flex items-center gap-1.5">
                          <MessageSquare className="w-3.5 h-3.5 text-[#14B8A6]" />
                          <span>WhatsApp Number *</span>
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.whatsapp}
                          onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                          placeholder="+91 98765 43210"
                          className={`w-full min-h-[46px] px-4 py-2.5 rounded-xl border text-sm font-mono bg-[#070D1A] text-[#FAF8F5] focus:outline-none focus:ring-2 focus:ring-[#14B8A6] placeholder:text-[#FAF8F5]/35 ${
                            fieldErrors.whatsapp ? 'border-red-400' : 'border-white/15'
                          }`}
                        />
                        {fieldErrors.whatsapp && (
                          <p className="text-xs text-red-400 mt-1">{fieldErrors.whatsapp}</p>
                        )}
                      </div>

                      <div>
                        <label className="label-eyebrow text-[#FAF8F5]/80 mb-1.5 flex items-center gap-1.5">
                          <BarChart2 className="w-3.5 h-3.5 text-[#14B8A6]" />
                          <span>Monthly Inquiry Volume</span>
                        </label>
                        <select
                          value={formData.monthlyEnquiries}
                          onChange={(e) =>
                            setFormData({ ...formData, monthlyEnquiries: e.target.value })
                          }
                          className="w-full min-h-[46px] px-4 py-2.5 rounded-xl border border-white/15 bg-[#070D1A] text-[#FAF8F5] text-sm focus:outline-none focus:ring-2 focus:ring-[#14B8A6]"
                        >
                          <option value="Under 100 Inquiries / Month">Under 100 / month</option>
                          <option value="100 – 300 Inquiries / Month">100 – 300 / month</option>
                          <option value="300 – 750 Inquiries / Month">300 – 750 / month</option>
                          <option value="750+ Inquiries / Month">750+ (Multi-Doctor / Chain)</option>
                        </select>
                      </div>
                    </div>

                    {/* Consent Checkbox */}
                    <div className="pt-1">
                      <label className="flex items-start gap-2.5 cursor-pointer text-xs sm:text-sm text-[#FAF8F5]/85">
                        <input
                          type="checkbox"
                          required
                          checked={formData.consent}
                          onChange={(e) =>
                            setFormData({ ...formData, consent: e.target.checked })
                          }
                          className="mt-1 w-4 h-4 rounded border-white/30 bg-[#070D1A] text-[#14B8A6] focus:ring-[#14B8A6] cursor-pointer"
                        />
                        <span className="leading-snug select-none">
                          I agree to Clinic Growth Helpers contacting me about my audit/pricing request under the{' '}
                          <Link href="/privacy" className="text-[#5EEAD4] underline underline-offset-2 font-medium">
                            Privacy Policy
                          </Link>
                          . *
                        </span>
                      </label>
                      {fieldErrors.consent && (
                        <p className="text-xs text-red-400 mt-1 pl-6">{fieldErrors.consent}</p>
                      )}
                    </div>

                    <div className="pt-2">
                      <button
                        disabled={isSubmitting}
                        type="submit"
                        className="w-full min-h-[48px] py-3.5 px-6 bg-[#14B8A6] hover:bg-[#10B981] text-[#070D1A] font-semibold rounded-xl text-sm shadow-lg transition-colors cursor-pointer flex items-center justify-center gap-2 disabled:opacity-75 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? (
                          <span className="flex items-center gap-2">
                            <span className="w-4 h-4 border-2 border-[#070D1A]/40 border-t-[#070D1A] rounded-full animate-spin" />
                            <span>Sending Audit Request...</span>
                          </span>
                        ) : (
                          <>
                            <PhoneCall className="w-4 h-4" />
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
          </div>
        </div>
      </div>
    </section>
  );
};
