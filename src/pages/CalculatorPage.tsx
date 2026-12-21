import React from 'react';
import { Calculator } from '../components/Calculator.tsx';
import { useRouter } from '../router/Router.tsx';
import { PhoneCall, HelpCircle } from 'lucide-react';

export const CalculatorPage: React.FC = () => {
  const { navigate } = useRouter();

  return (
    <div className="w-full">
      <section className="bg-[#070D1A] text-[#FAF8F5] pt-24 pb-14 md:pt-28 md:pb-16 border-b border-white/10">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="label-eyebrow text-[#14B8A6] block mb-3">
              Financial Modeling Tool
            </span>
            <h1 className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-serif font-bold text-[#FAF8F5] tracking-[-0.01em] leading-[1.15]">
              Clinic Revenue Leak &amp; Missed-Call Simulator
            </h1>
            <p className="text-[#FAF8F5]/75 text-base sm:text-lg mt-4 leading-[1.6] max-w-[65ch]">
              Model how many consultations your clinic loses each month to unanswered phone calls and slow WhatsApp replies—and quantify the recoverable annual practice value.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-[#0B1324] border-b border-white/10 text-[#FAF8F5]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <Calculator embedded={false} />

          <div className="max-w-5xl mx-auto mt-14 bg-[#111B2E] p-8 sm:p-10 rounded-3xl border border-white/10 space-y-6">
            <div className="flex items-center gap-3">
              <HelpCircle className="w-6 h-6 text-[#14B8A6]" />
              <h3 className="text-xl font-serif font-bold text-[#FAF8F5]">
                How These Projections Are Modeled
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-[#FAF8F5]/75 leading-relaxed">
              <div className="p-4 bg-[#070D1A] rounded-xl border border-white/10 space-y-2">
                <strong className="text-[#14B8A6] block font-semibold">1. Monthly Inquiry Leakage</strong>
                <p>
                  Daily unhandled calls and delayed WhatsApp replies multiplied across a 30-day OPD cycle represent high-intent prospective patients who move to competing nearby listings.
                </p>
              </div>

              <div className="p-4 bg-[#070D1A] rounded-xl border border-white/10 space-y-2">
                <strong className="text-[#14B8A6] block font-semibold">2. Booking Conversion Assumption</strong>
                <p>
                  When answered in under 5 seconds via AI voice or official Meta WhatsApp API, 15%–50% of qualified callers reserve a slot depending on specialty urgency.
                </p>
              </div>

              <div className="p-4 bg-[#070D1A] rounded-xl border border-white/10 space-y-2">
                <strong className="text-[#14B8A6] block font-semibold">3. Treatment LTV Benchmarks</strong>
                <p>
                  Typical Indian private treatment LTV spans ₹3,000–₹1,00,000+ across clinical dermatology, aligners/implants, orthopaedic surgery, LASIK, and IVF pathways.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-[#F7F3E9] text-[#070D1A] text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-[clamp(1.875rem,3.5vw,2.75rem)] font-serif font-bold text-[#070D1A]">
            Want an Exact Secret-Shopper Audit for Your Clinic?
          </h2>
          <p className="text-[#070D1A]/75 text-base sm:text-lg max-w-[65ch] mx-auto leading-[1.6]">
            Book a free 30-minute audit. We test your clinic&apos;s after-hours phone &amp; WhatsApp speed and review your local Map Pack rankings.
          </p>
          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="min-h-[48px] px-8 py-3.5 bg-[#14B8A6] hover:bg-[#10B981] text-[#070D1A] font-semibold rounded-xl text-sm transition-colors shadow-lg inline-flex items-center gap-2 cursor-pointer"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Book Free Clinic Audit</span>
          </button>
        </div>
      </section>
    </div>
  );
};
