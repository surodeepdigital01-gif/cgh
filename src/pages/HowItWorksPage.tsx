import React from 'react';
import { useRouter } from '../router/Router.tsx';
import {
  CheckCircle2,
  PhoneCall,
  Search,
  Wrench,
  Rocket,
  TrendingUp,
} from 'lucide-react';

interface LaunchPhase {
  step: string;
  timeframe: string;
  title: string;
  note: string;
  description: string;
  deliverables: string[];
  icon: React.ReactNode;
}

const LAUNCH_PHASES: LaunchPhase[] = [
  {
    step: 'PHASE 1',
    timeframe: 'Days 1–5',
    title: 'Clinic Audit & Infrastructure Build',
    note: "We map your missed-call leaks and register every asset 100% under your clinic's name.",
    description:
      'We audit your current patient journey, identify after-hours call leakages, register your official WhatsApp Business API, and build your fast, mobile-first authority website foundation.',
    deliverables: [
      'Patient leakage audit',
      'Official WhatsApp API setup',
      'Authority website build',
      '100% clinic asset ownership',
    ],
    icon: <Search className="w-6 h-6 text-[#14B8A6]" />,
  },
  {
    step: 'PHASE 2',
    timeframe: 'Days 6–10',
    title: 'AI Call Assistant & Staff Handoff',
    note: 'Zero complex EHR migration — formatted summaries land directly in WhatsApp for Practo, Clinicea, or your register.',
    description:
      'We train and deploy your 24/7 trilingual AI voice receptionist (English, Hindi & Bengali), activate <5s WhatsApp triage, and run one 45-minute remote training call with your front-desk team.',
    deliverables: [
      '24/7 AI voice assistant',
      'WhatsApp triage automation',
      'Practo / Clinicea / register ready',
      '45-minute staff handoff',
    ],
    icon: <Wrench className="w-6 h-6 text-[#14B8A6]" />,
  },
  {
    step: 'PHASE 3',
    timeframe: 'Days 11–14',
    title: 'Go Live & Patient Acquisition',
    note: 'Your clinic goes live capturing after-hours bookings while local search and ad campaigns switch on.',
    description:
      'We launch your website with local SEO and Google Maps optimization, switch on targeted treatment campaigns, and start live call/booking tracking with weekly appointment monitoring.',
    deliverables: [
      'Local SEO & Google Maps launch',
      'Targeted treatment ads live',
      'Call recording & CRM live',
      'Weekly appointment tracking',
    ],
    icon: <Rocket className="w-6 h-6 text-[#14B8A6]" />,
  },
  {
    step: 'PHASE 4',
    timeframe: 'Months 2–12',
    title: 'Compounding Growth & Market Dominance',
    note: 'After the 14-day launch, your growth compounds every month across organic search, recalls, and authority content.',
    description:
      'We scale high-intent patient acquisition, produce monthly doctor authority reels and NMC-compliant carousels, automate past-patient recalls and Google reviews, and run bi-weekly growth reviews.',
    deliverables: [
      'Doctor video scripts & reels',
      'Automated recall & reviews',
      'Continuous SEO compounding',
      'Bi-weekly growth reviews',
    ],
    icon: <TrendingUp className="w-6 h-6 text-[#14B8A6]" />,
  },
];

const NICHE_PREVIEW_PILLS = [
  { id: 'orthopedics', label: 'Orthopedics: ₹26.4L – ₹1.32 Cr/yr' },
  { id: 'ivf', label: 'IVF: ₹21.6L – ₹1.30 Cr/yr' },
  { id: 'hair-transplant', label: 'Hair Transplant: ₹18.0L – ₹1.08 Cr/yr' },
  { id: 'dental', label: 'Dental: ₹14.4L – ₹72.0L/yr' },
  { id: 'dermatology', label: 'Dermatology: ₹21.6L – ₹75.6L/yr' },
];

export const HowItWorksPage: React.FC = () => {
  const { navigate } = useRouter();

  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-[#070D1A] text-[#FAF8F5] pt-20 pb-10 sm:pt-24 sm:pb-12 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="label-eyebrow text-[#14B8A6] block mb-3">
              14-DAY TURNKEY PLAYBOOK
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#FAF8F5] tracking-[-0.01em] leading-[1.12]">
              How We Launch Your Clinic Growth Engine in 14 Days
            </h1>
            <p className="text-[#FAF8F5]/75 text-base sm:text-lg mt-4 leading-[1.6] max-w-[65ch]">
              Total Doctor Time: Only 45 Minutes (plus a separate 45-minute remote handoff for your reception team). Our team handles your authority website, official Meta WhatsApp API, and trilingual AI voice receptionist.
            </p>
          </div>
        </div>
      </section>

      {/* 4 Structured Phases (Days 1–5, Days 6–10, Days 11–14, Months 2–12) */}
      <section className="py-16 md:py-20 bg-[#F7F3E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {LAUNCH_PHASES.map((phase) => (
            <div
              key={phase.step}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start p-6 lg:p-8 bg-white rounded-3xl border border-[#070D1A]/10 shadow-sm"
            >
              <div className="lg:col-span-4 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-[#0B1324] rounded-xl shrink-0">
                    {phase.icon}
                  </div>
                  <div>
                    <span className="label-eyebrow text-[#0F8F83]">{phase.step}</span>
                    <p className="text-sm font-semibold text-[#070D1A] font-mono mt-0.5">
                      {phase.timeframe}
                    </p>
                  </div>
                </div>
                <h2 className="text-2xl font-serif font-bold text-[#070D1A] pt-1">
                  {phase.title}
                </h2>
                <p className="text-xs text-[#070D1A]/65 leading-relaxed">
                  {phase.note}
                </p>
              </div>

              <div className="lg:col-span-8 bg-[#FAF8F5] p-6 sm:p-8 rounded-2xl border border-[#070D1A]/10 space-y-6">
                <p className="text-sm sm:text-base text-[#070D1A]/80 leading-relaxed">
                  {phase.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {phase.deliverables.map((del) => (
                    <div
                      key={del}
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

      {/* 12-Month Revenue Projection Callout */}
      <section className="py-16 md:py-20 bg-[#0B1324] text-[#FAF8F5] border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#111B2E] p-8 sm:p-10 rounded-3xl border border-white/10 space-y-6">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-6 h-6 text-[#14B8A6] shrink-0" />
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#FAF8F5]">
                See Your Clinic&apos;s Next 12 Months of Revenue
              </h3>
            </div>

            <p className="text-sm sm:text-base text-[#FAF8F5]/75 leading-relaxed">
              Now that you see how we launch in 14 days and scale over 12 months, explore 2026 Kolkata &amp; Indian specialty benchmarks to see your clinic&apos;s projected growth potential.
            </p>

            {/* Compact 5-Niche Snapshot Pills (pure growth ranges) */}
            <div className="flex flex-wrap gap-2.5 pt-1">
              {NICHE_PREVIEW_PILLS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate('/12-month-revenue', { niche: item.id })}
                  className="px-3.5 py-2 rounded-xl bg-[#070D1A]/70 hover:bg-[#070D1A] border border-white/10 hover:border-[#14B8A6]/50 text-xs font-mono text-[#5EEAD4] tabular-nums transition-colors cursor-pointer max-w-full whitespace-normal sm:whitespace-nowrap text-left"
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate('/12-month-revenue')}
                className="min-h-[48px] px-5 sm:px-7 py-3 bg-[#14B8A6] hover:bg-[#10B981] text-[#070D1A] font-semibold rounded-xl text-sm inline-flex items-center justify-center gap-2 text-center transition-colors cursor-pointer whitespace-normal sm:whitespace-nowrap shadow-md"
              >
                <span>See Your 12 Months of Future Revenue →</span>
              </button>

              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="min-h-[48px] px-6 py-3 bg-white/[0.05] hover:bg-white/[0.1] text-[#FAF8F5] border border-white/15 hover:border-[#14B8A6]/45 font-medium rounded-xl text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
              >
                <PhoneCall className="w-4 h-4 text-[#14B8A6]" />
                <span>Book Free Clinic Audit</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
