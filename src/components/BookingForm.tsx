import React, { useState, useEffect } from 'react';
import { useRouter, Link } from '../router/Router.tsx';
import { FORM_FALLBACK_WHATSAPP } from '../config/siteConfig.ts';
import { submitLeadForm, LeadFormData } from '../utils/formSubmit.ts';
import { trackEvent } from '../utils/analytics.ts';
import {
  CheckCircle2,
  PhoneCall,
  Clock,
  MapPin,
  Building2,
  User,
  MessageSquare,
  ArrowRight,
  ShieldCheck,
  Mail,
  AlertCircle,
  ExternalLink,
  BarChart2,
} from 'lucide-react';

interface BookingFormProps {
  title?: string;
  subtitle?: string;
  initialSpecialty?: string;
}

export const BookingForm: React.FC<BookingFormProps> = ({
  title = 'Book Your Free 30-Minute Clinic Growth Strategy Call',
  subtitle = 'We will review your current patient inquiry journey, analyze your missed-call leakage, and scope a 12-month system for your specialty.',
  initialSpecialty = '',
}) => {
  const { query } = useRouter();

  const [formData, setFormData] = useState<
    LeadFormData & {
      preferredTime: string;
      notes: string;
    }
  >({
    name: '',
    clinic: '',
    city: '',
    whatsapp: '',
    email: '',
    specialty: initialSpecialty || query.specialty || 'Dermatology (Skin & Hair)',
    monthlyEnquiries: query.monthlyPatients
      ? `${query.monthlyPatients} lost patients/mo`
      : '100 – 300 Inquiries / Month',
    consent: false,
    botcheck: '',
    preferredTime: 'Morning (10:00 AM – 1:00 PM)',
    notes: query.estimatedRecovery
      ? `Calculated monthly leak estimate: ₹${query.estimatedRecovery}`
      : query.notes || '',
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (query.specialty || query.notes || query.monthlyPatients || query.estimatedRecovery) {
      setFormData((prev) => ({
        ...prev,
        specialty: query.specialty || prev.specialty,
        monthlyEnquiries: query.monthlyPatients
          ? `${query.monthlyPatients} lost patients/mo`
          : prev.monthlyEnquiries,
        notes: query.estimatedRecovery
          ? `Calculated monthly leak estimate: ₹${query.estimatedRecovery}`
          : query.notes || prev.notes,
      }));
    }
  }, [query]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setFieldErrors({});

    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Please enter your name or doctor designation';
    if (!formData.clinic.trim()) errs.clinic = 'Please enter your clinic or hospital name';
    if (!formData.city.trim()) errs.city = 'Please enter your clinic city';

    const cleanDigits = formData.whatsapp.replace(/\D/g, '');
    let local10 = cleanDigits;
    if (cleanDigits.length === 12 && cleanDigits.startsWith('91')) local10 = cleanDigits.slice(2);
    else if (cleanDigits.length === 11 && cleanDigits.startsWith('0')) local10 = cleanDigits.slice(1);

    if (!formData.whatsapp.trim()) {
      errs.whatsapp = 'Please provide your Indian mobile or WhatsApp number';
    } else if (local10.length !== 10 || !/^[6-9]\d{9}$/.test(local10)) {
      errs.whatsapp = 'Please enter a valid 10-digit Indian phone or WhatsApp number';
    }

    if (!formData.specialty.trim()) errs.specialty = 'Please select your clinic specialty';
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
    const result = await submitLeadForm(formData, 'Contact page');
    setIsSubmitting(false);

    if (result.success) {
      trackEvent('audit_booked', { source: 'contact_page', specialty: formData.specialty });
      setIsSuccess(true);
      setErrorMessage(null);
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
        preferredTime: 'Morning (10:00 AM – 1:00 PM)',
        notes: '',
      });
    } else {
      setErrorMessage(result.message || 'Something went wrong. Please message us on WhatsApp instead.');
      if (result.errors) {
        setFieldErrors(result.errors);
      }
    }
  };

  if (isSuccess) {
    return (
      <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#070D1A]/10 shadow-xl text-center max-w-2xl mx-auto">
        <div className="w-16 h-16 bg-[#14B8A6]/15 text-[#0F8F83] rounded-full flex items-center justify-center mx-auto mb-5">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h3 className="text-2xl font-serif font-bold text-[#070D1A] mb-2">
          Request Received
        </h3>
        <p className="text-[#070D1A]/75 text-sm max-w-lg mx-auto mb-6 leading-relaxed">
          Thank you. We have received your request and will contact you on WhatsApp within 1 business day.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
          <a
            href={`https://wa.me/${FORM_FALLBACK_WHATSAPP}?text=${encodeURIComponent(
              'Hello Clinic Growth Helpers, I just submitted a contact form request for my clinic.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="py-3 px-6 bg-[#14B8A6] hover:bg-[#10B981] text-[#070D1A] font-semibold rounded-xl text-xs flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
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
            className="py-3 px-6 bg-transparent border border-[#070D1A]/20 hover:bg-[#070D1A]/5 text-[#070D1A] font-semibold rounded-xl text-xs transition-colors cursor-pointer"
          >
            Submit Another Clinic Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl border border-[#070D1A]/10 shadow-xl overflow-hidden max-w-3xl mx-auto">
      <div className="bg-[#0B1324] text-[#FAF8F5] p-6 sm:p-8 border-b border-white/10">
        <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#FAF8F5] mb-2">
          {title}
        </h3>
        <p className="text-sm text-[#FAF8F5]/75 leading-relaxed">
          {subtitle}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">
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

        {errorMessage && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-[#070D1A] text-xs space-y-2">
            <div className="flex items-center gap-2 font-medium text-red-700">
              <AlertCircle className="w-4 h-4 shrink-0" />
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

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="text-xs font-semibold text-[#070D1A] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-[#0F8F83]" />
              <span>Doctor / Owner Name *</span>
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Dr. Rajesh Verma"
              className={`w-full min-h-[44px] px-4 py-2.5 bg-white text-[#070D1A] border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#14B8A6] placeholder:text-[#070D1A]/40 ${
                fieldErrors.name ? 'border-red-500' : 'border-[#070D1A]/15'
              }`}
            />
            {fieldErrors.name && <p className="text-xs text-red-600 mt-1">{fieldErrors.name}</p>}
          </div>

          <div>
            <label className="text-xs font-semibold text-[#070D1A] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-[#0F8F83]" />
              <span>Clinic / Practice Name *</span>
            </label>
            <input
              type="text"
              required
              value={formData.clinic}
              onChange={(e) => setFormData({ ...formData, clinic: e.target.value })}
              placeholder="e.g. Apex Specialty Clinic"
              className={`w-full min-h-[44px] px-4 py-2.5 bg-white text-[#070D1A] border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#14B8A6] placeholder:text-[#070D1A]/40 ${
                fieldErrors.clinic ? 'border-red-500' : 'border-[#070D1A]/15'
              }`}
            />
            {fieldErrors.clinic && <p className="text-xs text-red-600 mt-1">{fieldErrors.clinic}</p>}
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#070D1A] uppercase tracking-wider mb-1.5">
              Clinical Specialty *
            </label>
            <select
              value={formData.specialty}
              onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
              className="w-full min-h-[44px] px-4 py-2.5 bg-white text-[#070D1A] border border-[#070D1A]/15 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#14B8A6]"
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
            <label className="text-xs font-semibold text-[#070D1A] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#0F8F83]" />
              <span>City / Location *</span>
            </label>
            <input
              type="text"
              required
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              placeholder="e.g. Kolkata / Pune / Delhi NCR"
              className={`w-full min-h-[44px] px-4 py-2.5 bg-white text-[#070D1A] border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#14B8A6] placeholder:text-[#070D1A]/40 ${
                fieldErrors.city ? 'border-red-500' : 'border-[#070D1A]/15'
              }`}
            />
            {fieldErrors.city && <p className="text-xs text-red-600 mt-1">{fieldErrors.city}</p>}
          </div>

          <div>
            <label className="text-xs font-semibold text-[#070D1A] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <PhoneCall className="w-3.5 h-3.5 text-[#0F8F83]" />
              <span>Indian Phone / WhatsApp *</span>
            </label>
            <input
              type="tel"
              required
              value={formData.whatsapp}
              onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
              placeholder="+91 98765 43210"
              className={`w-full min-h-[44px] px-4 py-2.5 bg-white text-[#070D1A] border rounded-xl text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#14B8A6] placeholder:text-[#070D1A]/40 ${
                fieldErrors.whatsapp ? 'border-red-500' : 'border-[#070D1A]/15'
              }`}
            />
            {fieldErrors.whatsapp && <p className="text-xs text-red-600 mt-1">{fieldErrors.whatsapp}</p>}
          </div>

          <div>
            <label className="text-xs font-semibold text-[#070D1A] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <BarChart2 className="w-3.5 h-3.5 text-[#0F8F83]" />
              <span>Monthly Inquiry Volume</span>
            </label>
            <select
              value={formData.monthlyEnquiries}
              onChange={(e) => setFormData({ ...formData, monthlyEnquiries: e.target.value })}
              className="w-full min-h-[44px] px-4 py-2.5 bg-white text-[#070D1A] border border-[#070D1A]/15 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#14B8A6]"
            >
              <option value="Under 100 Inquiries / Month">Under 100 / month</option>
              <option value="100 – 300 Inquiries / Month">100 – 300 / month</option>
              <option value="300 – 750 Inquiries / Month">300 – 750 / month</option>
              <option value="750+ Inquiries / Month">750+ (Multi-Doctor / Chain)</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-[#070D1A] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-[#0F8F83]" />
              <span>Email Address (Optional)</span>
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="doctor@clinic.com"
              className="w-full min-h-[44px] px-4 py-2.5 bg-white text-[#070D1A] border border-[#070D1A]/15 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#14B8A6] placeholder:text-[#070D1A]/40"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-[#070D1A] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#0F8F83]" />
              <span>Best Time for Strategy Call</span>
            </label>
            <select
              value={formData.preferredTime}
              onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
              className="w-full min-h-[44px] px-4 py-2.5 bg-white text-[#070D1A] border border-[#070D1A]/15 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#14B8A6]"
            >
              <option value="Morning (10:00 AM – 1:00 PM)">Morning (10:00 AM – 1:00 PM)</option>
              <option value="Afternoon (1:00 PM – 4:00 PM)">Afternoon (1:00 PM – 4:00 PM)</option>
              <option value="Evening (4:00 PM – 7:30 PM)">Evening (4:00 PM – 7:30 PM)</option>
              <option value="Post-Clinic (After 8:00 PM)">Post-Clinic (After 8:00 PM)</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#070D1A] uppercase tracking-wider mb-1.5">
            Optional Notes or Branches
          </label>
          <textarea
            rows={2}
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            placeholder="Tell us about your clinic setup, branches, or specific inquiries..."
            className="w-full px-4 py-2.5 bg-white text-[#070D1A] border border-[#070D1A]/15 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#14B8A6] placeholder:text-[#070D1A]/40"
          />
        </div>

        <div className="pt-1">
          <label className="flex items-start gap-2.5 cursor-pointer text-xs text-[#070D1A]">
            <input
              type="checkbox"
              required
              checked={formData.consent}
              onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
              className="mt-0.5 w-4 h-4 rounded border-[#070D1A]/30 text-[#14B8A6] focus:ring-[#14B8A6] cursor-pointer"
            />
            <span className="leading-snug select-none">
              I agree to Clinic Growth Helpers contacting me about my audit/pricing request under the{' '}
              <Link href="/privacy" className="text-[#0D9488] font-semibold underline underline-offset-2">
                Privacy Policy
              </Link>
              . *
            </span>
          </label>
          {fieldErrors.consent && (
            <p className="text-xs text-red-600 mt-1 pl-6">{fieldErrors.consent}</p>
          )}
        </div>

        <div className="pt-2 space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            <button
              type="submit"
              disabled={isSubmitting}
              className="md:col-span-7 w-full min-h-[48px] py-3.5 px-6 bg-[#14B8A6] hover:bg-[#10B981] disabled:opacity-75 disabled:cursor-not-allowed text-[#070D1A] font-semibold rounded-xl shadow-md transition-colors text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-[#070D1A]/40 border-t-[#070D1A] rounded-full animate-spin" />
                  <span>Booking 8:42 PM Audit...</span>
                </span>
              ) : (
                <>
                  <span>Book Free 8:42 PM Audit</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
            <div className="md:col-span-5 rounded-xl bg-[#FBF7F0] border border-[#E2E8F0] px-3.5 py-2.5 text-[11px] text-[#0F172A]/80 leading-snug">
              <strong className="text-[#0F172A] block font-semibold">What happens next:</strong>
              We run your 8:42 PM test call and send your custom leakage report within 24 hours.
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-[#070D1A]/60 gap-2 pt-2 border-t border-[#070D1A]/10">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#14B8A6]" />
              <span>100% Confidential · Zero aggressive sales pitch</span>
            </span>
            <span>DPDP Act 2023 compliant · Data minimized</span>
          </div>
        </div>
      </form>
    </div>
  );
};
