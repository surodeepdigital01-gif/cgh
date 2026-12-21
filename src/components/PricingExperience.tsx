import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  CheckCircle2,
  ArrowRight,
  PhoneCall,
  Sparkles,
  ShieldCheck,
  Clock,
  TrendingUp,
  Layers,
  Award,
} from 'lucide-react';
import { useRouter } from '../router/Router.tsx';
import { FORM_FALLBACK_WHATSAPP } from '../config/siteConfig.ts';

/**
 * Retained export for downstream route imports.
 */
export const PRICING_WEBHOOK_URL = 'https://formspree.io/f/YOUR_PRICING_WEBHOOK_ID';

export type BillingOptionId = 'standard' | 'advance';

interface BillingOption {
  id: BillingOptionId;
  label: string;
  badge?: string;
  headlinePrice: string;
  effectiveMonthly: string;
  whatsappContext: string;
}

const SPECIALTY_STRIP = [
  'Orthopedics & Joint Replacement',
  'IVF & Fertility',
  'Hair Transplant',
  'Dental Implants & Aligners',
  'Aesthetic Dermatology',
];

const BILLING_OPTIONS: BillingOption[] = [
  {
    id: 'standard',
    label: 'Standard Annual Plan',
    headlinePrice: '₹20,00,000 / year',
    effectiveMonthly: '₹1.67L / month effective · ₹5L × 4 quarterly or ₹10L × 2 semi-annual',
    whatsappContext: 'Standard Annual Plan (₹20,00,000/yr)',
  },
  {
    id: 'advance',
    label: 'Full Advance Payment',
    badge: '10% OFF · SAVE ₹2,00,000',
    headlinePrice: '₹18,00,000 / year',
    effectiveMonthly: '₹1.50L / month effective · one-time annual payment',
    whatsappContext: 'Full Advance Payment (₹18,00,000/yr · 10% Off, Save ₹2,00,000)',
  },
];

const DELIVERABLES = [
  'Sub-Second Mobile-First Authority Website (100% Clinic-Owned Code)',
  '24/7 Official Meta WhatsApp Business API Concierge (<5s reply & triage)',
  '24/7 Trilingual AI Voice Call Receptionist (English, Hindi & Bengali)',
  'Google Business Profile & Local Map Pack Dominance',
  'Patient Acquisition Ads Engine (Meta + Google Search + high-converting landing pages)',
  'Doctor Authority Studio (monthly scripted reels & NMC-compliant carousels)',
  'Multi-Branch & Multi-Doctor Smart Routing',
  'Automated Patient Recall, No-Show Recovery & Google Review Engine',
  'Lead CRM, Call Recording Dashboard & Reception Handoff Training',
  'Dedicated Growth Engineer + Bi-Weekly Executive ROI Reviews',
  'Full 12 Months of System, Ad Funnel & AI Maintenance Included',
];

const BILLING_TIMELINE = [
  {
    phase: 'Months 1–3',
    badge: '14-Day Turnkey Launch',
    title: 'Full Build & Launch',
    description:
      'Full installation, AI Voice & WhatsApp live, Google/Meta ads activated, Day-90 KPI audit.',
  },
  {
    phase: 'Months 4–6',
    badge: 'Break-Even & Compounding',
    title: 'Velocity & Lower CAC',
    description:
      'High-ticket bookings hit velocity while organic SEO steadily lowers patient acquisition cost.',
  },
  {
    phase: 'Months 7–12',
    badge: 'Full-Velocity Scale & Ownership',
    title: 'Compounding Market Leadership',
    description:
      'Predictable multi-channel patient flow, automated recalls, and 100% permanent ownership of all code, domains, ad accounts, and CRM data.',
  },
];

export interface PricingExperienceProps {
  planId?: BillingOptionId;
  onPlanIdChange?: (id: BillingOptionId) => void;
  onSeeProjection?: () => void;
}

export const PricingExperience: React.FC<PricingExperienceProps> = ({
  planId: controlledPlanId,
  onPlanIdChange,
  onSeeProjection,
}) => {
  const { navigate } = useRouter();
  const [internalOption, setInternalOption] = useState<BillingOptionId>('advance');

  const selectedOption: BillingOptionId = controlledPlanId ?? internalOption;
  const setSelectedOption = (id: BillingOptionId) => {
    if (onPlanIdChange) onPlanIdChange(id);
    else setInternalOption(id);
  };

  const activeOption =
    BILLING_OPTIONS.find((opt) => opt.id === selectedOption) || BILLING_OPTIONS[1];

  const claimWhatsAppUrl = `https://wa.me/${FORM_FALLBACK_WHATSAPP}?text=${encodeURIComponent(
    `Hello Clinic Growth Helpers, I would like to claim the Revenue Dominance System 12-Month Partnership on the ${activeOption.whatsappContext} plan.`
  )}`;

  const handleProjectionClick = () => {
    if (onSeeProjection) {
      onSeeProjection();
    } else {
      navigate('/#revenue-prediction');
    }
  };

  return (
    <div className="space-y-12">
      {/* Flagship Single All-Inclusive Pricing Card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-3xl bg-[#070D1A] text-[#FAF8F5] border-2 border-[#14B8A6]/60 shadow-[0_24px_64px_rgba(7,13,26,0.32)] overflow-hidden"
      >
        {/* Top Accent Strip: One Price For All 5 Specialties */}
        <div className="px-6 sm:px-10 py-5 bg-[#0B1324] border-b border-white/10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.08em] text-[#14B8A6] shrink-0">
              <Sparkles className="w-3.5 h-3.5" />
              <span>One Price For All 5 Specialties</span>
            </span>

            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs sm:text-[13px] text-[#FAF8F5]/80 font-sans">
              {SPECIALTY_STRIP.map((spec, idx) => (
                <React.Fragment key={spec}>
                  {idx > 0 && (
                    <span className="text-[#14B8A6]/70" aria-hidden="true">
                      ·
                    </span>
                  )}
                  <span className="whitespace-nowrap font-medium">{spec}</span>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        {/* Main Card Body */}
        <div className="p-6 sm:p-10 lg:p-12 space-y-9">
          {/* Header & Title */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/10">
            <div className="space-y-2.5 max-w-2xl">
              <span className="label-eyebrow text-[#14B8A6] block">
                All-Inclusive 12-Month Partnership
              </span>
              <h3 className="text-3xl sm:text-4xl font-serif font-bold text-[#FAF8F5] tracking-tight leading-tight">
                Revenue Dominance System
              </h3>
              <p className="text-sm sm:text-base text-[#FAF8F5]/75 leading-relaxed font-sans">
                Complete patient acquisition infrastructure, 24/7 trilingual AI front desk, paid ads engine, doctor authority studio, and dedicated growth engineering under one unified annual fee.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#14B8A6]/15 border border-[#14B8A6]/35 text-xs font-mono font-semibold text-[#5EEAD4] self-start lg:self-auto shrink-0 whitespace-nowrap">
              <Award className="w-4 h-4 text-[#14B8A6]" />
              <span>12 Months Maintenance Included</span>
            </div>
          </div>

          {/* Interactive 2-Option Payment Toggle */}
          <div className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 p-1.5 rounded-2xl bg-[#0B1324] border border-white/10">
              {BILLING_OPTIONS.map((option) => {
                const isSelected = selectedOption === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSelectedOption(option.id)}
                    aria-pressed={isSelected}
                    className={`relative rounded-xl p-5 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6] ${
                      isSelected ? 'text-[#070D1A]' : 'text-[#FAF8F5] hover:bg-white/[0.04]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="unified-pricing-option"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 bg-[#14B8A6] rounded-xl shadow-md"
                      />
                    )}
                    <div className="relative z-10 space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-sans font-bold text-sm sm:text-base">
                          {option.label}
                        </span>
                        {option.badge && (
                          <span
                            className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded whitespace-nowrap ${
                              isSelected
                                ? 'bg-[#070D1A] text-[#5EEAD4]'
                                : 'bg-[#10B981]/20 text-[#5EEAD4]'
                            }`}
                          >
                            {option.badge}
                          </span>
                        )}
                      </div>
                      <p
                        className={`font-mono text-xl sm:text-2xl font-bold tabular-nums ${
                          isSelected ? 'text-[#070D1A]' : 'text-[#5EEAD4]'
                        }`}
                      >
                        {option.headlinePrice}
                      </p>
                      <p
                        className={`text-xs font-sans leading-relaxed ${
                          isSelected ? 'text-[#070D1A]/85 font-medium' : 'text-[#FAF8F5]/65'
                        }`}
                      >
                        {option.effectiveMonthly}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Price Spotlight Box */}
            <div className="rounded-2xl bg-[#111B2E]/90 border border-[#14B8A6]/35 p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#14B8A6]">
                    {activeOption.label}
                  </span>
                  {activeOption.badge && (
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-[#10B981] text-[#070D1A]">
                      {activeOption.badge}
                    </span>
                  )}
                </div>
                <p className="font-mono text-3xl sm:text-4xl lg:text-5xl font-bold tabular-nums text-[#FAF8F5] tracking-tight">
                  {activeOption.headlinePrice}
                </p>
                <p className="text-sm text-[#5EEAD4] font-medium font-mono tabular-nums">
                  {activeOption.effectiveMonthly}
                </p>
                <p className="text-xs text-[#FAF8F5]/60 pt-1 leading-relaxed max-w-2xl">
                  Excludes 18% GST and direct Google/Meta ad spend (paid directly to platforms with zero agency markup).
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-3 shrink-0">
                <a
                  href={claimWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group min-h-[50px] px-7 py-3.5 rounded-xl bg-[#14B8A6] hover:bg-[#10B981] text-[#070D1A] font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors shadow-[0_10px_28px_rgba(20,184,166,0.28)] whitespace-nowrap"
                >
                  <span>Claim Annual Partnership →</span>
                </a>

                <button
                  type="button"
                  onClick={() =>
                    navigate('/contact', {
                      notes: `Inquiry for Revenue Dominance System — ${activeOption.whatsappContext}`,
                    })
                  }
                  className="min-h-[50px] px-6 py-3.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-[#FAF8F5] border border-white/20 font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <PhoneCall className="w-4 h-4 text-[#14B8A6]" />
                  <span>Book Free Clinic Audit</span>
                </button>
              </div>
            </div>
          </div>

          {/* All-Inclusive Deliverables (Clean 2-Column Checklist) */}
          <div className="pt-2 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
              <span className="label-eyebrow text-[#14B8A6]">
                All-Inclusive Deliverables Included Inside One Partnership
              </span>
              <span className="text-xs font-mono text-[#FAF8F5]/60">
                100% Done-For-You · Zero Hidden Tiers
              </span>
            </div>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 text-sm sm:text-[15px] text-[#FAF8F5]/90">
              {DELIVERABLES.map((item) => (
                <li key={item} className="flex items-start gap-3 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>

      {/* 12-Month Partnership Billing & ROI Timeline */}
      <div className="rounded-3xl bg-white border border-[#070D1A]/10 shadow-sm p-6 sm:p-8 lg:p-10 space-y-8 text-[#070D1A]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#070D1A]/10 pb-6">
          <div>
            <span className="label-eyebrow text-[#0F8F83] block mb-2">
              Zero Billing Surprises
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#070D1A]">
              12-Month Partnership Billing &amp; ROI Timeline
            </h3>
          </div>
          <span className="text-xs font-mono text-[#070D1A]/65 bg-[#F7F3E9] px-3 py-1.5 rounded-lg border border-[#070D1A]/10 self-start md:self-auto">
            Revenue Dominance System · 100% Ownership
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {BILLING_TIMELINE.map((stage, idx) => (
            <div
              key={stage.phase}
              className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#070D1A]/10 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0F8F83] flex items-center gap-1.5">
                    {idx === 0 ? (
                      <Clock className="w-3.5 h-3.5 text-[#14B8A6]" />
                    ) : idx === 1 ? (
                      <TrendingUp className="w-3.5 h-3.5 text-[#14B8A6]" />
                    ) : (
                      <Layers className="w-3.5 h-3.5 text-[#14B8A6]" />
                    )}
                    <span>{stage.phase}</span>
                  </span>
                  <span className="text-[11px] font-mono font-semibold text-[#070D1A] bg-[#14B8A6]/15 border border-[#14B8A6]/30 px-2.5 py-0.5 rounded">
                    {stage.badge}
                  </span>
                </div>

                <h4 className="text-lg font-serif font-bold text-[#070D1A] leading-snug">
                  {stage.title}
                </h4>

                <p className="text-sm text-[#070D1A]/75 leading-relaxed font-sans">
                  {stage.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Real-World ROI Break-Even Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#070D1A] text-[#FAF8F5] border border-[#14B8A6]/35 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#14B8A6]">
            <ShieldCheck className="w-4 h-4" />
            <span>Real-World ROI Break-Even</span>
          </div>
          <p className="text-base sm:text-lg font-serif font-medium text-[#FAF8F5] leading-relaxed">
            <strong className="text-[#14B8A6]">Why Your Revenue Dominance System Pays for Itself:</strong>{' '}
            For high-ticket specialties (Orthopedics, IVF, Hair Transplant, Dental Implants), capturing just{' '}
            <strong className="text-[#FAF8F5] font-semibold">~1 extra case per month</strong> covers your ₹1.50L/month effective Full Advance investment—turning every additional patient into high-margin clinic revenue.
          </p>
        </div>

        <button
          type="button"
          onClick={handleProjectionClick}
          className="min-h-[48px] px-6 py-3.5 rounded-xl bg-[#14B8A6] hover:bg-[#10B981] text-[#070D1A] font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors shrink-0 cursor-pointer whitespace-nowrap shadow-md"
        >
          <span>See 12-Month ROI Projection</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
