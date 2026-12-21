import React from 'react';
import { LegalCenterLayout } from '../components/LegalCenterLayout.tsx';
import { Link } from '../router/Router.tsx';
import { Scale, CheckCircle2, ArrowRight } from 'lucide-react';

export const TermsPage: React.FC = () => {
  return (
    <LegalCenterLayout
      eyebrow="Legal Center · Engagement Terms"
      title="Terms of Service"
      subtitle="Commercial terms, ownership guarantees, disclaimer boundaries, and regulatory standards governing Clinic Growth Helpers engagements."
      activePath="/terms"
    >
      <div className="rounded-2xl bg-[#FBF7F0] border border-[#E2E8F0] p-5 sm:p-6 space-y-2">
        <div className="flex items-center gap-2 text-[#0B1220] font-serif font-bold text-lg">
          <Scale className="w-5 h-5 text-[#0D9488] shrink-0" />
          <span>Overview of Services</span>
        </div>
        <p className="text-sm text-[#0B1220]/75 leading-relaxed">
          Clinic Growth Helpers provides website engineering, official Meta WhatsApp Business Cloud API automation, 24/7 trilingual AI voice reception (English, Hindi &amp; Bengali), local SEO, acquisition campaigns, doctor authority content, and front-desk CRM setup. We do not provide medical advice or practice medicine.
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#0B1220]">
          1. Executed Agreement &amp; Charter Govern Deliverables
        </h2>
        <p className="text-sm text-[#0B1220]/80">
          Specific scope, onboarding timelines, monthly growth reviews, and mutual responsibilities are strictly governed by the executed{' '}
          <strong>12-Month Service Agreement</strong> and our written{' '}
          <Link
            href="/12-month-growth-charter"
            className="text-[#0D9488] font-semibold underline underline-offset-2"
          >
            12-Month Clinic Growth Charter
          </Link>
          . In the event of any conflict between website summaries and the signed agreement, the signed agreement prevails.
        </p>
      </section>

      <section className="space-y-3 pt-4 border-t border-[#E2E8F0]">
        <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#0B1220]">
          2. 100% Permanent Clinic Asset Ownership
        </h2>
        <p className="text-sm text-[#0B1220]/80">
          Upon completion of agreed obligations, partner clinics retain <strong>100% permanent ownership</strong> of their custom website source code, domain names, official Meta WhatsApp Business API accounts, Google/Meta ad accounts, and exported patient inquiry logs created for the clinic.
        </p>
      </section>

      <section className="space-y-3 pt-4 border-t border-[#E2E8F0]">
        <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#0B1220]">
          3. Illustrative Revenue Projection Disclaimer
        </h2>
        <p className="text-sm text-[#0B1220]/80">
          Any revenue benchmarks, scenario models, or specialty growth projections published on{' '}
          <code>clinicgrowthhelpers.com</code> (including on <code>/12-month-revenue</code>) are{' '}
          <strong>illustrative educational estimates</strong> based on industry benchmarks — not guaranteed patient numbers or revenue outcomes. Actual performance varies by location, specialty competition, doctor availability, consultation conversion, and clinical eligibility.
        </p>
      </section>

      <section className="space-y-3 pt-4 border-t border-[#E2E8F0]">
        <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#0B1220]">
          4. NMC-Compliant Medical Advertising Standards
        </h2>
        <ul className="space-y-2 text-sm text-[#0B1220]/80">
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-1" />
            <span>Zero claims of guaranteed medical cures or surgical outcomes.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-1" />
            <span>Zero fabricated reviews, misleading discounts, or paid patient testimonials.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-1" />
            <span>Accurate display of verified NMC / State Medical Council registration credentials.</span>
          </li>
        </ul>
      </section>

      <section className="space-y-3 pt-4 border-t border-[#E2E8F0]">
        <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#0B1220]">
          5. Governing Law &amp; Jurisdiction
        </h2>
        <p className="text-sm text-[#0B1220]/80">
          These Terms are governed by and construed in accordance with the <strong>laws of India</strong>, subject to the exclusive jurisdiction of the <strong>competent courts in West Bengal, India</strong>.
        </p>
      </section>

      <div className="pt-4 border-t border-[#E2E8F0] flex flex-wrap gap-3">
        <Link
          href="/12-month-growth-charter"
          className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0D9488] hover:bg-[#10B981] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors"
        >
          <span>Read 12-Month Clinic Growth Charter</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          href="/refund-policy"
          className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#FBF7F0] hover:bg-white border border-[#E2E8F0] text-[#0B1220] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors"
        >
          <span>Refund &amp; Cancellation Policy</span>
          <ArrowRight className="w-4 h-4 text-[#0D9488]" />
        </Link>
      </div>
    </LegalCenterLayout>
  );
};
