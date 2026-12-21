import React from 'react';
import { LegalCenterLayout } from '../components/LegalCenterLayout.tsx';
import { Link } from '../router/Router.tsx';
import { ShieldCheck, CheckCircle2, Mail, ArrowRight } from 'lucide-react';

export const RefundPolicyPage: React.FC = () => {
  return (
    <LegalCenterLayout
      eyebrow="Legal Center · Billing & Remedies"
      title="Refund & Cancellation Policy"
      subtitle="Clear billing, GST, third-party spend, written cancellation, and asset-handover terms for partner clinics across India."
      activePath="/refund-policy"
    >
      <div className="rounded-2xl bg-[#FBF7F0] border border-[#E2E8F0] p-5 sm:p-6 space-y-2">
        <div className="flex items-center gap-2 text-[#0B1220] font-serif font-bold text-lg">
          <ShieldCheck className="w-5 h-5 text-[#0D9488] shrink-0" />
          <span>Fair &amp; Transparent Billing Policy</span>
        </div>
        <p className="text-sm text-[#0B1220]/75 leading-relaxed">
          Because our engineering team immediately starts building custom, clinic-owned websites, official Meta WhatsApp Cloud API flows, and trilingual AI front-desk infrastructure upon onboarding, cancellation and refund terms follow the clear boundaries below.
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#0B1220]">
          1. Implementation &amp; Onboarding Work
        </h2>
        <p className="text-sm text-[#0B1220]/80">
          Fees allocated to <strong>implementation, custom setup, and onboarding work are non-refundable once initiated</strong> (including UI design, website deployment, Meta Business API verification, AI voice script calibration, or ad-funnel creation). If cancellation is requested in writing <em>before</em> kickoff begins, collected fees are refunded minus any non-recoverable payment gateway charges.
        </p>
      </section>

      <section className="space-y-3 pt-4 border-t border-[#E2E8F0]">
        <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#0B1220]">
          2. Taxes (18% GST) &amp; Third-Party Usage Spend
        </h2>
        <ul className="space-y-2.5 text-sm text-[#0B1220]/80">
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-1" />
            <span>
              <strong>GST Exclusion:</strong> Service fees quoted under partnership agreements <strong>exclude 18% GST</strong>, which is invoiced separately as applicable under Indian tax law.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-1" />
            <span>
              <strong>Direct Third-Party Spend:</strong> Direct ad budgets (Google Ads, Meta Ads), official Meta WhatsApp conversation fees, AI telephony minutes, and domain registrar charges are paid directly to those providers and are non-refundable by Clinic Growth Helpers.
            </span>
          </li>
        </ul>
      </section>

      <section className="space-y-3 pt-4 border-t border-[#E2E8F0]">
        <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#0B1220]">
          3. Written Cancellation Process
        </h2>
        <p className="text-sm text-[#0B1220]/80">
          All cancellation or billing review requests must be submitted in writing from the clinic&apos;s authorized email address to{' '}
          <a
            href="mailto:hello@clinicgrowthhelpers.com?subject=Cancellation%20or%20Refund%20Request"
            className="text-[#0D9488] font-semibold underline underline-offset-2"
          >
            hello@clinicgrowthhelpers.com
          </a>
          . Include your clinic name, agreement start date, and billing cycle details. Requests are acknowledged within <strong>72 hours</strong>, and eligible approved refunds are processed back to the original payment method within <strong>7–14 business days</strong>.
        </p>
      </section>

      <section className="space-y-3 pt-4 border-t border-[#E2E8F0]">
        <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#0B1220]">
          4. Zero-Fee Continuation Remedy (12-Month Clinic Growth Charter)
        </h2>
        <p className="text-sm text-[#0B1220]/80">
          Eligible partner clinics that fulfill all mutual operational commitments under their executed agreement are protected by the written <strong>zero-fee service continuation remedy</strong> defined in our{' '}
          <Link
            href="/12-month-growth-charter"
            className="text-[#0D9488] font-semibold underline underline-offset-2"
          >
            12-Month Clinic Growth Charter
          </Link>
          . Your clinic also retains 100% ownership and handover access to its digital assets upon termination.
        </p>
      </section>

      <div className="pt-4 border-t border-[#E2E8F0] flex flex-wrap gap-3">
        <a
          href="mailto:hello@clinicgrowthhelpers.com?subject=Cancellation%20or%20Refund%20Request"
          className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0B1220] hover:bg-[#1E293B] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors"
        >
          <Mail className="w-4 h-4 text-[#10B981]" />
          <span>Email hello@clinicgrowthhelpers.com</span>
        </a>
        <Link
          href="/12-month-growth-charter"
          className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#FBF7F0] hover:bg-white border border-[#E2E8F0] text-[#0B1220] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors"
        >
          <span>View 12-Month Charter</span>
          <ArrowRight className="w-4 h-4 text-[#0D9488]" />
        </Link>
      </div>
    </LegalCenterLayout>
  );
};
