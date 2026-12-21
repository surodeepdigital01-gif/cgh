import React from 'react';
import { useRouter, Link } from '../router/Router.tsx';
import { ShieldCheck, Scale, CheckCircle2, ArrowRight, FileCheck } from 'lucide-react';

export const CompliancePage: React.FC = () => {
  const { navigate } = useRouter();

  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-[#070D1A] text-[#FAF8F5] pt-24 pb-14 md:pt-28 md:pb-16 border-b border-white/10">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#14B8A6] block">
              Medical Ethics &amp; Regulatory Governance
            </span>
            <h1 className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-serif font-bold text-[#FAF8F5] tracking-tight leading-[1.15]">
              NMC Ethics &amp; Compliance Standards
            </h1>
            <p className="text-[#FAF8F5]/75 text-base sm:text-lg leading-relaxed max-w-[65ch]">
              How Clinic Growth Helpers safeguards physician reputation and maintains strict compliance with National Medical Commission (NMC) professional conduct guidelines and Indian healthcare law.
            </p>
          </div>
        </div>
      </section>

      {/* Main Compliance Body */}
      <section className="py-16 md:py-20 bg-[#F7F3E9] text-[#070D1A]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 text-sm sm:text-base leading-relaxed">
          <div className="p-6 sm:p-8 bg-white rounded-3xl border border-[#070D1A]/10 shadow-sm space-y-3">
            <div className="flex items-center gap-2.5 text-[#070D1A] font-serif font-bold text-xl">
              <Scale className="w-6 h-6 text-[#14B8A6]" />
              <span>Dignity-First Medical Positioning</span>
            </div>
            <p className="text-[#070D1A]/80">
              Healthcare is not e-commerce. Under NMC Registered Medical Practitioner (Professional Conduct) Regulations, soliciting patients through sensationalized cure claims, misleading comparisons, or aggressive discounting violates medical ethics. Every digital touchpoint we build honors clinical dignity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-white rounded-2xl border border-[#070D1A]/10 space-y-3">
              <div className="flex items-center gap-2 font-serif font-bold text-lg text-[#070D1A]">
                <CheckCircle2 className="w-5 h-5 text-[#14B8A6]" />
                <span>What Our Systems Always Enforce</span>
              </div>
              <ul className="space-y-2 text-sm text-[#070D1A]/75">
                <li>• Verified NMC / State Medical Council registration and authentic doctor qualifications.</li>
                <li>• Educational, science-grounded scripts written in the doctor&apos;s clinical voice.</li>
                <li>• Transparent OPD hours, location details, and respectful booking pathways.</li>
                <li>• Explicit patient consent before any educational clinical case discussion.</li>
              </ul>
            </div>

            <div className="p-6 bg-white rounded-2xl border border-[#070D1A]/10 space-y-3">
              <div className="flex items-center gap-2 font-serif font-bold text-lg text-[#070D1A]">
                <ShieldCheck className="w-5 h-5 text-[#14B8A6]" />
                <span>What We Strictly Prohibit</span>
              </div>
              <ul className="space-y-2 text-sm text-[#070D1A]/75">
                <li>• Zero &ldquo;guaranteed cure&rdquo; or guaranteed surgical outcome claims.</li>
                <li>• Zero fabricated reviews, paid testimonial actors, or artificial star ratings.</li>
                <li>• Zero commercial coupon deals or undignified promotional gimmicks.</li>
                <li>• Zero unconsented before/after medical photography.</li>
              </ul>
            </div>
          </div>

          <div className="p-6 sm:p-8 bg-[#0B1324] text-[#FAF8F5] rounded-3xl border border-white/10 space-y-4">
            <div className="flex items-center gap-2 text-[#14B8A6] font-mono text-xs uppercase tracking-widest">
              <FileCheck className="w-4 h-4" />
              <span>Regulatory Alignment</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-serif font-bold">
              DPDP Act 2023 &amp; Meta Cloud API Governance
            </h2>
            <p className="text-sm text-[#FAF8F5]/75 leading-relaxed">
              Our WhatsApp Concierge and AI Voice Receptionist collect only minimum scheduling metadata (name, phone number, preferred OPD time, and general specialty category). Confidential diagnostic files, lab reports, and clinical charts stay inside your clinic&apos;s medical environment.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                href="/privacy"
                className="text-xs font-semibold text-[#14B8A6] hover:underline inline-flex items-center gap-1"
              >
                <span>Read DPDP Privacy Policy</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/terms"
                className="text-xs font-semibold text-[#FAF8F5]/80 hover:text-[#14B8A6] inline-flex items-center gap-1"
              >
                <span>View Service Terms</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#070D1A]/10">
            <p className="text-xs text-[#070D1A]/65">
              Questions for our compliance desk? Write to{' '}
              <a href="mailto:hello@clinicgrowthhelpers.com" className="text-[#0F8F83] font-semibold hover:underline">
                hello@clinicgrowthhelpers.com
              </a>
            </p>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="min-h-[44px] px-6 py-2.5 bg-[#14B8A6] hover:bg-[#10B981] text-[#070D1A] font-semibold rounded-xl text-xs transition-colors cursor-pointer inline-flex items-center gap-2"
            >
              <span>Book Strategy Call</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
