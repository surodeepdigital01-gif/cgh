import React from 'react';
import { useRouter } from '../router/Router.tsx';
import { Scale, ArrowRight } from 'lucide-react';

export const TermsPage: React.FC = () => {
  const { navigate } = useRouter();

  return (
    <div className="w-full">
      <section className="bg-[#070D1A] text-[#FAF8F5] pt-20 pb-10 sm:pt-24 sm:pb-12 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#14B8A6] block mb-2">
              Engagement Terms
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#FAF8F5] tracking-tight leading-[1.12]">
              Terms of Service &amp; Medical Advertising Compliance
            </h1>
            <p className="text-[#FAF8F5]/75 text-base sm:text-lg mt-4 leading-relaxed">
              Commercial terms governing the 12-Month Patient Acquisition System, scope boundaries, and regulatory standards.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-[#F7F3E9]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 text-[#070D1A]/80 text-sm leading-relaxed">
          <div className="p-6 bg-white rounded-2xl border border-[#070D1A]/10 shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-[#070D1A] font-serif font-bold text-lg">
              <Scale className="w-5 h-5 text-[#14B8A6]" />
              <span>Summary of Agency Engagement</span>
            </div>
            <p className="text-[#070D1A]/75">
              Clinic Growth Helpers delivers website engineering, official Meta WhatsApp Business Cloud API triage, 24/7 AI voice reception, doctor authority content, and revenue attribution. We do not practice medicine.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-serif font-bold text-[#070D1A]">
              1. The 12-Month System Engagement
            </h2>
            <p>
              The complete system is deployed as a 12-month structured partnership encompassing infrastructure setup in 14 days, AI voice calibration, front-desk orientation, and monthly growth reviews.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-serif font-bold text-[#070D1A]">
              2. Strict Adherence to NMC Ethics
            </h2>
            <ul className="space-y-2 list-disc pl-5 text-[#070D1A]/75">
              <li>Zero claims of guaranteed medical cures or surgical outcomes.</li>
              <li>Zero fabricated reviews or paid patient testimonials.</li>
              <li>Verified State Medical Council / NMC doctor registration numbers displayed accurately.</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-serif font-bold text-[#070D1A]">
              3. 100% Permanent Asset Ownership
            </h2>
            <p>
              Your clinic retains 100% ownership of custom website code, domain names, Meta WhatsApp Business API accounts, and patient contact records produced during our engagement.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-serif font-bold text-[#070D1A]">
              4. Governing Law
            </h2>
            <p>
              Governed by the laws of India, with exclusive jurisdiction of competent courts in <strong>Kolkata, West Bengal</strong>.
            </p>
          </div>

          <div className="pt-6 border-t border-[#070D1A]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => navigate('/12-month-growth-charter')}
              className="text-xs font-semibold text-[#070D1A] hover:text-[#0F8F83] underline underline-offset-4 cursor-pointer"
            >
              View 12-Month Clinic Growth Charter
            </button>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="px-6 py-2.5 bg-[#14B8A6] hover:bg-[#10B981] text-[#070D1A] font-semibold rounded-xl text-xs transition-colors cursor-pointer flex items-center gap-1.5"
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
