import React from 'react';
import { LegalCenterLayout } from '../components/LegalCenterLayout.tsx';
import { Link } from '../router/Router.tsx';
import { ShieldCheck, Lock, FileText, Mail, ArrowRight } from 'lucide-react';

export const PrivacyPolicyPage: React.FC = () => {
  const dataCategories = [
    {
      category: 'Clinic Identity & Contact Info',
      details:
        'Clinic name, doctor or director name, specialty, city, Indian mobile / WhatsApp number, and optional work email submitted via forms.',
    },
    {
      category: 'Communications & Requests',
      details:
        'Notes, preferred call times, secret-shopper audit context, and messages you share with our desk over email, phone, or WhatsApp.',
    },
    {
      category: 'Opt-In Technical Data',
      details:
        'Essential browser storage for cookie preference memory and session unlock state. Optional analytics/marketing tags run only after you click Accept All.',
    },
  ];

  const dpdpRights = [
    { title: 'Access', desc: 'Request a summary of personal data we process about you.' },
    { title: 'Correction', desc: 'Update inaccurate or incomplete clinic contact details.' },
    { title: 'Erasure', desc: 'Request deletion of your inquiry data when no longer needed.' },
    {
      title: 'Consent Withdrawal',
      desc: 'Withdraw consent anytime via email, WhatsApp STOP, or Cookie Policy settings.',
    },
    {
      title: 'Grievance Redressal',
      desc: 'Raise complaints with our Grievance Officer prior to approaching the Data Protection Board of India.',
    },
    {
      title: 'Nominate',
      desc: 'Nominate another individual to exercise these rights on your behalf in case of incapacity or death.',
    },
  ];

  return (
    <LegalCenterLayout
      eyebrow="Legal Center · India DPDP Act, 2023"
      title="Privacy Policy"
      subtitle="How Clinic Growth Helpers collects, uses, secures, retains, and respects personal data submitted on clinicgrowthhelpers.com."
      activePath="/privacy"
    >
      {/* 1. Data Fiduciary */}
      <section className="space-y-3">
        <div className="flex items-center gap-2.5 text-[#0B1220]">
          <ShieldCheck className="w-5 h-5 text-[#0D9488] shrink-0" />
          <h2 className="text-xl sm:text-2xl font-serif font-bold">
            1. Data Fiduciary for Website Inquiries
          </h2>
        </div>
        <p className="text-sm text-[#0B1220]/80">
          For personal data collected through inquiry, audit, contact, and pricing unlock forms on{' '}
          <strong>clinicgrowthhelpers.com</strong>, Clinic Growth Helpers operates as the{' '}
          <strong>Data Fiduciary</strong> under India&apos;s Digital Personal Data Protection Act, 2023.
        </p>
        <div className="rounded-2xl bg-[#FBF7F0] border border-[#E2E8F0] p-4 sm:p-5 font-mono text-xs space-y-1.5 text-[#0B1220]">
          <p className="font-semibold">Legal Entity: [Legal Entity Name]</p>
          <p>Registered Address: [Registered Address]</p>
          <p>Grievance Officer: [Grievance Officer Name]</p>
          <p>
            Official Desk:{' '}
            <a
              href="mailto:hello@clinicgrowthhelpers.com"
              className="text-[#0D9488] font-bold hover:underline"
            >
              hello@clinicgrowthhelpers.com
            </a>
          </p>
        </div>
        <p className="text-xs sm:text-sm text-[#0B1220]/75">
          We never request or collect patient medical histories, diagnostic reports, scans, prescriptions, or payment card numbers via this website.
        </p>
      </section>

      {/* 2. Data Collected */}
      <section className="space-y-4 pt-4 border-t border-[#E2E8F0]">
        <div className="flex items-center gap-2.5 text-[#0B1220]">
          <FileText className="w-5 h-5 text-[#0D9488] shrink-0" />
          <h2 className="text-xl sm:text-2xl font-serif font-bold">
            2. Personal Data We Collect
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {dataCategories.map((item) => (
            <div
              key={item.category}
              className="rounded-2xl bg-[#FBF7F0] border border-[#E2E8F0] p-4 space-y-2"
            >
              <h3 className="font-serif font-bold text-base text-[#0B1220]">
                {item.category}
              </h3>
              <p className="text-xs text-[#0B1220]/75 leading-relaxed">
                {item.details}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Granular Purposes */}
      <section className="space-y-3 pt-4 border-t border-[#E2E8F0]">
        <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#0B1220]">
          3. Granular Purposes &amp; No Bundled Consent
        </h2>
        <ul className="space-y-2 text-sm text-[#0B1220]/80 list-disc pl-5">
          <li>
            <strong>Audit &amp; Consultation Requests:</strong> Perform your requested 8:42 PM secret-shopper clinic audit and deliver your custom leakage report.
          </li>
          <li>
            <strong>Private Pricing Verification:</strong> Verify your clinic inquiry and unlock annual partnership details on <code>/pricing</code>.
          </li>
          <li>
            <strong>Direct Support &amp; Scheduling:</strong> Respond to inquiries sent to <code>hello@clinicgrowthhelpers.com</code> or WhatsApp.
          </li>
          <li>
            <strong>Optional Site Measurement:</strong> Anonymous analytics or ad attribution tags run strictly when you click <strong>Accept All</strong> on our Cookie &amp; Privacy Notice.
          </li>
        </ul>
        <p className="text-sm font-semibold text-[#0B1220]">
          We never bundle unrelated marketing consent with essential service requests, and we never sell personal data to third parties.
        </p>
      </section>

      {/* 4. Retention & Security */}
      <section className="space-y-3 pt-4 border-t border-[#E2E8F0]">
        <div className="flex items-center gap-2.5 text-[#0B1220]">
          <Lock className="w-5 h-5 text-[#0D9488] shrink-0" />
          <h2 className="text-xl sm:text-2xl font-serif font-bold">
            4. Retention Period &amp; Security Safeguards
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="rounded-2xl bg-[#FBF7F0] border border-[#E2E8F0] p-4 space-y-1.5">
            <h3 className="font-serif font-bold text-base text-[#0B1220]">Retention</h3>
            <p className="text-xs sm:text-sm text-[#0B1220]/75 leading-relaxed">
              Unconverted website inquiries are retained for <strong>up to 24 months</strong> from last interaction, or deleted sooner upon an erasure request. Contracted partner clinic data follows the executed 12-Month Service Agreement.
            </p>
          </div>
          <div className="rounded-2xl bg-[#FBF7F0] border border-[#E2E8F0] p-4 space-y-1.5">
            <h3 className="font-serif font-bold text-base text-[#0B1220]">Security Controls</h3>
            <p className="text-xs sm:text-sm text-[#0B1220]/75 leading-relaxed">
              All pages and form submissions use <strong>HTTPS/TLS encryption</strong>, strict role-based <strong>access control</strong>, honeypot <strong>spam protection</strong>, and zero public client exposure of private credentials.
            </p>
          </div>
        </div>
      </section>

      {/* 5. DPDP Rights */}
      <section className="space-y-4 pt-4 border-t border-[#E2E8F0]">
        <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#0B1220]">
          5. Your Rights Under India&apos;s DPDP Act, 2023
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {dpdpRights.map((r) => (
            <div
              key={r.title}
              className="rounded-xl bg-white border border-[#E2E8F0] p-4 space-y-1"
            >
              <h3 className="font-serif font-bold text-base text-[#0D9488]">{r.title}</h3>
              <p className="text-xs text-[#0B1220]/75 leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Grievance Officer */}
      <section className="space-y-4 pt-4 border-t border-[#E2E8F0]">
        <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#0B1220]">
          6. Grievance Officer &amp; Response SLA
        </h2>
        <p className="text-sm text-[#0B1220]/80">
          To exercise any DPDP right or raise a privacy grievance, email our Grievance Officer at{' '}
          <a
            href="mailto:hello@clinicgrowthhelpers.com?subject=DPDP%20Privacy%20Grievance"
            className="text-[#0D9488] font-semibold underline underline-offset-2"
          >
            hello@clinicgrowthhelpers.com
          </a>
          . Every request receives a <strong>72-hour acknowledgment</strong> and is resolved within{' '}
          <strong>15 business days</strong>.
        </p>

        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href="mailto:hello@clinicgrowthhelpers.com?subject=DPDP%20Data%20Request"
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0B1220] hover:bg-[#1E293B] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors"
          >
            <Mail className="w-4 h-4 text-[#10B981]" />
            <span>Submit DPDP Request</span>
          </a>
          <Link
            href="/dpdp-compliance"
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#FBF7F0] hover:bg-white border border-[#E2E8F0] text-[#0B1220] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors"
          >
            <span>View DPDP Data Compliance</span>
            <ArrowRight className="w-4 h-4 text-[#0D9488]" />
          </Link>
        </div>
      </section>
    </LegalCenterLayout>
  );
};
