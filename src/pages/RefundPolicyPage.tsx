import React from 'react';
import { useRouter } from '../router/Router.tsx';
import { RotateCcw, ArrowRight, ShieldCheck } from 'lucide-react';

export const RefundPolicyPage: React.FC = () => {
  const { navigate } = useRouter();

  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-[#0F172A] text-[#FAF8F5] pt-20 pb-10 sm:pt-24 sm:pb-12 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#14B8A6] block mb-2">
              Commercial Policy
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#FAF8F5] tracking-tight leading-[1.12]">
              Refund &amp; Cancellation Policy
            </h1>
            <p className="text-[#FAF8F5]/75 text-base sm:text-lg mt-4 leading-relaxed">
              Clear, fair terms governing cancellation, asset handover, third-party ad spend, and refund eligibility for annual Clinic Growth Helpers partnerships.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-20 bg-[#FBF7F0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 text-[#0F172A]/80 text-sm sm:text-base leading-relaxed">
          <div className="p-6 bg-white rounded-2xl border border-[#E2E8F0] shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-[#0F172A] font-serif font-bold text-lg">
              <RotateCcw className="w-5 h-5 text-[#0D9488]" />
              <span>Summary of Cancellation &amp; Handover Fairness</span>
            </div>
            <p className="text-[#0F172A]/75 text-sm">
              Every partner clinic retains 100% permanent ownership of its domains, website code, Meta WhatsApp Business API account, ad accounts, and CRM data—regardless of when an engagement concludes.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-serif font-bold text-[#0F172A]">
              1. Pre-Kickoff Cancellation
            </h2>
            <p className="text-sm text-[#0F172A]/75">
              If a clinic elects to cancel its signed agreement in writing before the 14-day technical kickoff call has taken place and before custom engineering work begins, any advance service fee paid (less direct third-party verification fees or payment gateway charges incurred) is eligible for a full refund within 10 business days.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-serif font-bold text-[#0F172A]">
              2. Active 12-Month Partnership Terms
            </h2>
            <ul className="space-y-2 list-disc pl-5 text-[#0F172A]/75 text-sm">
              <li>
                Because bespoke infrastructure (authority website, official Meta WhatsApp Cloud API, trilingual AI voice receptionist, and campaign architecture) is built upfront inside the first 14 days, service fees for completed engineering phases and active billing cycles are non-refundable once delivered.
              </li>
              <li>
                Recurring installment agreements may be paused or cancelled prior to the next scheduled billing cycle with 30 days&apos; written notice to{' '}
                <a
                  href="mailto:hello@clinicgrowthhelpers.com"
                  className="text-[#0D9488] font-semibold hover:underline"
                >
                  hello@clinicgrowthhelpers.com
                </a>
                .
              </li>
              <li>
                Full-term partnerships remain protected by the written zero-fee continuation remedy documented inside our 12-Month Clinic Growth Charter.
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-serif font-bold text-[#0F172A]">
              3. Direct Third-Party Ad Spend &amp; Usage Charges
            </h2>
            <p className="text-sm text-[#0F172A]/75">
              Google Ads budgets, Meta Ads budgets, domain registrations, WhatsApp conversation fees, and telephony/AI voice minutes are billed directly by the respective providers to the clinic&apos;s own accounts at zero agency markup. Clinic Growth Helpers does not hold or refund third-party provider balances.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-serif font-bold text-[#0F172A]">
              4. Clean Asset Transfer Upon Exit
            </h2>
            <div className="p-5 bg-white rounded-2xl border border-[#E2E8F0] flex items-start gap-3 text-sm text-[#0F172A]/80">
              <ShieldCheck className="w-5 h-5 text-[#0D9488] shrink-0 mt-0.5" />
              <p>
                Upon completion or formal cancellation (with all settled invoices cleared), we complete a structured admin transfer of your source code repository, DNS records, Meta Business Manager permissions, and exported CRM lead logs within 7 business days.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-serif font-bold text-[#0F172A]">
              5. Billing &amp; Cancellation Support Desk
            </h2>
            <div className="p-5 bg-white rounded-xl border border-[#E2E8F0] font-mono text-xs text-[#0F172A] space-y-1.5 shadow-2xs">
              <p className="font-semibold">Clinic Growth Helpers — Billing &amp; Partner Desk</p>
              <p>
                Email:{' '}
                <a
                  href="mailto:hello@clinicgrowthhelpers.com"
                  className="text-[#0D9488] font-bold hover:underline"
                >
                  hello@clinicgrowthhelpers.com
                </a>
              </p>
              <p>
                WhatsApp:{' '}
                <a
                  href="https://wa.me/918293471447"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0D9488] font-bold hover:underline"
                >
                  +91 8293471447
                </a>
              </p>
              <p>Jurisdiction: Kolkata, West Bengal, India</p>
            </div>
          </div>

          <div className="pt-6 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => navigate('/12-month-growth-charter')}
              className="text-xs font-semibold text-[#0F172A] hover:text-[#0D9488] underline underline-offset-4 cursor-pointer"
            >
              Read 12-Month Clinic Growth Charter
            </button>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="px-6 py-2.5 bg-[#0D9488] hover:bg-[#10B981] text-white font-semibold rounded-xl text-xs transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <span>Contact Billing Desk</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
