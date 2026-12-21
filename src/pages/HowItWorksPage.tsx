import React from 'react';
import { useRouter } from '../router/Router.tsx';
import { TIMELINE_STEPS } from '../data/clinicData.ts';
import {
  CheckCircle2,
  ArrowRight,
  Search,
  Wrench,
  Rocket,
  TrendingUp,
} from 'lucide-react';

export const HowItWorksPage: React.FC = () => {
  const { navigate } = useRouter();

  const phaseNotes = [
    'We audit your phone, WhatsApp, and local Map Pack silently—zero interruption to OPD.',
    'Only 45 minutes of doctor input needed; our engineers build and verify everything else.',
    'Includes one 45-minute remote handoff with your reception team—no complex EHR migration.',
    'Ongoing monthly optimization and attended-patient reconciliation across the full year.',
  ];

  const nicheChips = [
    'Orthopedics: ₹26.4L – ₹1.32 Cr/yr',
    'IVF: ₹21.6L – ₹1.30 Cr/yr',
    'Hair Transplant: ₹18.0L – ₹1.08 Cr/yr',
    'Dental Implants: ₹14.4L – ₹72.0L/yr',
    'Aesthetic Derm: ₹21.6L – ₹75.6L/yr',
  ];

  const phaseIcons = [
    <Search key="1" className="w-6 h-6 text-[#14B8A6]" />,
    <Wrench key="2" className="w-6 h-6 text-[#14B8A6]" />,
    <Rocket key="3" className="w-6 h-6 text-[#14B8A6]" />,
    <TrendingUp key="4" className="w-6 h-6 text-[#14B8A6]" />,
  ];

  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-[#070D1A] text-[#FAF8F5] pt-24 pb-14 md:pt-28 md:pb-16 border-b border-white/10">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="label-eyebrow text-[#14B8A6] block mb-3">
              14-Day Turnkey Playbook
            </span>
            <h1 className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-serif font-bold text-[#FAF8F5] tracking-[-0.01em] leading-[1.15]">
              How We Launch Your Clinic Growth Engine in 14 Days
            </h1>
            <p className="text-[#FAF8F5]/75 text-base sm:text-lg mt-4 leading-[1.6] max-w-[65ch]">
              Total Doctor Time: Only 45 Minutes (plus a separate 45-minute remote handoff for your reception team). Our engineers handle your authority website, official Meta WhatsApp API, and trilingual AI voice receptionist.
            </p>
          </div>
        </div>
      </section>

      {/* 4 Structured Phases */}
      <section className="py-16 md:py-20 bg-[#F7F3E9]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {TIMELINE_STEPS.map((step, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start p-7 sm:p-10 bg-white rounded-3xl border border-[#070D1A]/10 shadow-sm"
            >
              <div className="lg:col-span-4 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-[#0B1324] rounded-xl">{phaseIcons[idx]}</div>
                  <div>
                    <span className="label-eyebrow text-[#0F8F83]">{step.step}</span>
                    <p className="text-sm font-semibold text-[#070D1A] font-mono mt-0.5">
                      {step.timeframe}
                    </p>
                  </div>
                </div>
                <h2 className="text-2xl font-serif font-bold text-[#070D1A] pt-1">
                  {step.title}
                </h2>
                <p className="text-xs text-[#070D1A]/65 leading-normal">
                  {phaseNotes[idx]}
                </p>
              </div>

              <div className="lg:col-span-8 bg-[#FAF8F5] p-6 sm:p-8 rounded-2xl border border-[#070D1A]/10 space-y-6">
                <p className="text-sm sm:text-base text-[#070D1A]/80 leading-relaxed">
                  {step.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {step.deliverables.map((del, dIdx) => (
                    <div
                      key={dIdx}
                      className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-[#070D1A]/10 text-xs text-[#070D1A] font-medium"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#14B8A6] shrink-0" />
                      <span>{del}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 12-Month Revenue Projection Bridge Card (Zero Service Price) */}
      <section className="py-16 md:py-20 bg-[#0B1324] text-[#FAF8F5] border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-[#111B2E] p-8 sm:p-10 rounded-3xl border border-white/10 space-y-6">
          <div className="flex items-center gap-3">
            <TrendingUp className="w-6 h-6 text-[#14B8A6] shrink-0" />
            <h3 className="text-xl sm:text-2xl font-serif font-bold">
              See Your Clinic&apos;s Next 12 Months of Revenue
            </h3>
          </div>
          <p className="text-sm text-[#FAF8F5]/75 leading-relaxed">
            You&apos;ve seen how we launch and scale your clinic. Explore 2026 Kolkata &amp; Indian specialty benchmarks to see your clinic&apos;s projected 12-month growth potential across Orthopedics, IVF, Hair Transplant, Dental Implants, and Aesthetic Dermatology.
          </p>
          <div className="flex flex-wrap gap-2">
            {nicheChips.map((chip) => (
              <span
                key={chip}
                className="px-3 py-1.5 rounded-lg bg-[#0B1324] border border-white/10 text-xs font-mono text-slate-200 whitespace-nowrap"
              >
                {chip}
              </span>
            ))}
          </div>
          <button
            type="button"
            onClick={() => navigate('/12-month-revenue')}
            className="min-h-[48px] px-7 py-3 bg-[#14B8A6] hover:bg-[#10B981] text-[#070D1A] font-semibold rounded-xl text-sm inline-flex items-center gap-2 cursor-pointer transition-colors"
          >
            <span>Explore 12-Month Revenue Potential</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
};
