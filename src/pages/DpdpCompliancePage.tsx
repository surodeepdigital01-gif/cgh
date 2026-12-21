import React from 'react';
import { LegalCenterLayout } from '../components/LegalCenterLayout.tsx';
import { Link } from '../router/Router.tsx';
import {
  ShieldCheck,
  CheckSquare,
  Minimize2,
  Cookie,
  UserCheck,
  Building2,
  Server,
  Mail,
  ArrowRight,
} from 'lucide-react';

export const DpdpCompliancePage: React.FC = () => {
  const safeguards = [
    {
      title: 'Explicit Unchecked Consent',
      description:
        'Every audit, contact, and private pricing form uses a clear, non-pre-ticked consent checkbox linked to our Privacy Policy. We never bundle marketing consent with essential service requests.',
      icon: CheckSquare,
    },
    {
      title: 'Data Minimization',
      description:
        'Forms request only the fields needed to evaluate your clinic — clinic name, specialty, city, and preferred contact method. We never ask for clinical records, scans, or patient charts on this website.',
      icon: Minimize2,
    },
    {
      title: 'Opt-In Cookie Governance',
      description:
        'Strictly necessary browser storage runs for basic site functionality and preference memory. Analytics (GA4) and marketing tags (Meta Pixel) remain strictly disabled until you click Accept All.',
      icon: Cookie,
    },
    {
      title: 'Easy Rights & Erasure Requests',
      description:
        'Data Principals can request access, correction, erasure, consent withdrawal, nomination, or grievance redressal anytime with a single email — acknowledged within 72 hours.',
      icon: UserCheck,
    },
  ];

  return (
    <LegalCenterLayout
      eyebrow="India DPDP Act, 2023"
      title="DPDP Data Compliance"
      subtitle="Our operational safeguards, clinic-first data ownership model, and clear Fiduciary vs. Processor boundaries under India’s Digital Personal Data Protection Act, 2023."
      activePath="/dpdp-compliance"
    >
      {/* Clinic-First Ownership Callout */}
      <div className="rounded-2xl bg-[#0B1220] text-white p-6 sm:p-7 border border-[#0D9488]/35 space-y-2.5">
        <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#10B981]">
          <ShieldCheck className="w-4 h-4 shrink-0" />
          <span>Clinic-First Ownership Commitment</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-serif font-bold text-white leading-snug">
          Your Clinic Always Owns Its Patient Inquiries &amp; Digital Assets
        </h2>
        <p className="text-sm text-slate-300 leading-relaxed">
          Clinic Growth Helpers never sells, rents, or co-mingles prospective patient data across clinics. Every website domain, official Meta WhatsApp Business Cloud API account, ad account, and CRM contact export stays permanently owned by your practice.
        </p>
      </div>

      {/* 4 Safeguard Cards */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#0B1220]">
          1. Our 4 Core DPDP Safeguards
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {safeguards.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl bg-[#FBF7F0] border border-[#E2E8F0] p-5 space-y-2.5"
              >
                <div className="w-9 h-9 rounded-xl bg-[#0D9488]/12 border border-[#0D9488]/25 flex items-center justify-center">
                  <Icon className="w-4 h-4 text-[#0D9488]" />
                </div>
                <h3 className="font-serif font-bold text-lg text-[#0B1220]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#0B1220]/75 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Role Split: Data Fiduciary vs Data Processor */}
      <section className="space-y-4 pt-2 border-t border-[#E2E8F0]">
        <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#0B1220]">
          2. Data Fiduciary vs. Data Processor Role Split
        </h2>
        <p className="text-sm text-[#0B1220]/80">
          Under India&apos;s DPDP Act, 2023, responsibilities depend on whether data comes from a prospective clinic visiting our website or a patient contacting a contracted partner clinic:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-white border border-[#E2E8F0] p-5 space-y-3">
            <div className="flex items-center gap-2 text-[#0B1220]">
              <Building2 className="w-5 h-5 text-[#0D9488] shrink-0" />
              <h3 className="font-serif font-bold text-lg">Website Inquiries</h3>
            </div>
            <span className="inline-block text-[11px] font-mono font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#0B1220] text-[#5EEAD4]">
              CGH = Data Fiduciary
            </span>
            <p className="text-xs sm:text-sm text-[#0B1220]/75 leading-relaxed">
              When a doctor or clinic director submits an audit, contact, or pricing unlock request on <strong>clinicgrowthhelpers.com</strong>, Clinic Growth Helpers acts as the <strong>Data Fiduciary</strong> determining purpose and retention strictly to fulfill that request.
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-[#E2E8F0] p-5 space-y-3">
            <div className="flex items-center gap-2 text-[#0B1220]">
              <Server className="w-5 h-5 text-[#10B981] shrink-0" />
              <h3 className="font-serif font-bold text-lg">Contracted Partner Clinics</h3>
            </div>
            <span className="inline-block text-[11px] font-mono font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#10B981]/15 text-[#0B1220] border border-[#10B981]/30">
              Clinic = Fiduciary · CGH = Processor
            </span>
            <p className="text-xs sm:text-sm text-[#0B1220]/75 leading-relaxed">
              For patient inquiries handled inside a contracted clinic&apos;s website, Meta WhatsApp Cloud API, or AI front-desk system, the <strong>partner clinic is the Data Fiduciary</strong> and Clinic Growth Helpers acts strictly as a <strong>Data Processor</strong> following documented clinic instructions.
            </p>
          </div>
        </div>
      </section>

      {/* Related Policies + Direct Email Trigger */}
      <section className="space-y-4 pt-2 border-t border-[#E2E8F0]">
        <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#0B1220]">
          3. Submit a DPDP Data Request
        </h2>
        <p className="text-sm text-[#0B1220]/80">
          To exercise your rights of Access, Correction, Erasure, Consent Withdrawal, Nomination, or Grievance Redressal, send an email with the subject line <strong>&ldquo;DPDP Data Request&rdquo;</strong> to our desk. We acknowledge requests within <strong>72 hours</strong> and resolve them within <strong>15 business days</strong>.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href="mailto:hello@clinicgrowthhelpers.com?subject=DPDP%20Data%20Request"
            className="min-h-[46px] px-6 py-3 rounded-xl bg-[#0D9488] hover:bg-[#10B981] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors shadow-xs"
          >
            <Mail className="w-4 h-4" />
            <span>Email &ldquo;DPDP Data Request&rdquo;</span>
          </a>
          <Link
            href="/privacy"
            className="min-h-[46px] px-5 py-3 rounded-xl bg-[#FBF7F0] hover:bg-white border border-[#E2E8F0] text-[#0B1220] text-sm font-semibold inline-flex items-center gap-2 transition-colors"
          >
            <span>Read Privacy Policy</span>
            <ArrowRight className="w-4 h-4 text-[#0D9488]" />
          </Link>
        </div>
      </section>
    </LegalCenterLayout>
  );
};
