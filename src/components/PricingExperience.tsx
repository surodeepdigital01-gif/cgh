import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  CheckCircle2,
  PhoneCall,
  MessageSquare,
  Sparkles,
  ShieldCheck,
  Building2,
  Zap,
  Globe,
  Clock,
  Lock,
} from 'lucide-react';
import { useRouter } from '../router/Router.tsx';
import { trackEvent } from '../utils/analytics.ts';

/**
 * Retained export for downstream route imports.
 */
export const PRICING_WEBHOOK_URL = 'https://formspree.io/f/YOUR_PRICING_WEBHOOK_ID';

export type BillingOptionId = 'starter' | 'growth-max' | 'enterprise';

interface PlanUsageItem {
  label: string;
  value: string;
  note?: string;
  icon: 'phone' | 'whatsapp' | 'info';
}

interface PricingPlan {
  id: BillingOptionId;
  eyebrow: string;
  name: string;
  badge: string;
  isPopular?: boolean;
  setupLabel: string;
  setupPrice: string;
  setupMeta: string;
  retainerPrice: string;
  retainerMeta: string;
  annualPill: string;
  usageBoxTitle: string;
  usageItems: PlanUsageItem[];
  deliverablesLead?: string;
  deliverables: string[];
  ctaLabel: string;
  contactNotes: string;
}

const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    eyebrow: 'Plan 01 · Starter',
    name: 'Starter Growth System',
    badge: 'Best for Solo & Single-Location Clinics',
    setupLabel: 'One-Time Setup',
    setupPrice: '₹45,000',
    setupMeta: '+ 18% GST',
    retainerPrice: '₹22,000 / month',
    retainerMeta: '+ 18% GST • 12-Month Contract',
    annualPill: 'Total 1-Year Value: ₹3,09,000 (+ GST)',
    usageBoxTitle: 'Included Monthly AI Usage Limits',
    usageItems: [
      {
        label: 'AI Call Receptionist:',
        value: 'Up to 400 mins / month',
        note: '≈ 200–250 average patient calls',
        icon: 'phone',
      },
      {
        label: 'AI WhatsApp Bot:',
        value: 'Up to 3,000 conversations / month',
        note: 'Official Meta Cloud API',
        icon: 'whatsapp',
      },
      {
        label: 'Extra Usage:',
        value: 'Billed strictly at actuals (no markup)',
        icon: 'info',
      },
    ],
    deliverables: [
      'Sub-Second Mobile-First Authority Website (100% Clinic-Owned Code)',
      '24/7 Official WhatsApp Business API Concierge (<5s triage & booking)',
      '24/7 Bilingual AI Voice Call Receptionist (English, Hindi & Bengali)',
      'Google Business Profile & Local Map Pack Optimization',
      'Lead CRM, Call Recordings & 45-Min Reception Handoff Training',
    ],
    ctaLabel: 'Start Starter Plan →',
    contactNotes: 'Interested in Plan 1: Starter Growth System (₹45,000 setup + ₹22,000/mo + GST)',
  },
  {
    id: 'growth-max',
    eyebrow: 'Plan 02 · Growth Max',
    name: 'Growth Max Engine',
    badge: 'For High-Ticket Derm, Dental, Ortho & IVF (1–2 Branches)',
    isPopular: true,
    setupLabel: 'One-Time Setup',
    setupPrice: '₹95,000',
    setupMeta: '+ 18% GST',
    retainerPrice: '₹42,000 / month',
    retainerMeta: '+ 18% GST • 12-Month Contract',
    annualPill: 'Total 1-Year Value: ₹5,99,000 (+ GST) • Targeting 40% Lift',
    usageBoxTitle: 'Included Monthly AI Usage Limits',
    usageItems: [
      {
        label: 'AI Call Receptionist:',
        value: 'Up to 1,000 mins / month',
        note: '≈ 500–650 average patient calls',
        icon: 'phone',
      },
      {
        label: 'AI WhatsApp Bot:',
        value: 'Up to 10,000 conversations / month',
        note: 'Official Meta Cloud API',
        icon: 'whatsapp',
      },
      {
        label: 'Extra Usage:',
        value: 'Billed strictly at actuals (no markup)',
        icon: 'info',
      },
    ],
    deliverablesLead: 'Everything in Starter, PLUS:',
    deliverables: [
      'Meta & Google Search Ads Management + Treatment Landing Pages (ad spend paid directly to Meta/Google)',
      'Doctor Authority Studio (Monthly NMC-compliant scripted reels & carousels)',
      'Automated 6-Month Patient Recall & Google Review Engine',
      'Dedicated Growth Engineer + Monthly Executive ROI Reviews',
    ],
    ctaLabel: 'Claim Growth Max Partnership →',
    contactNotes: 'Interested in Plan 2: Growth Max Engine (₹95,000 setup + ₹42,000/mo + GST)',
  },
  {
    id: 'enterprise',
    eyebrow: 'Plan 03 · Enterprise',
    name: 'Enterprise / Multi-Branch',
    badge: 'For 3+ Branches, Chains & Specialty Hospitals',
    setupLabel: 'One-Time Setup',
    setupPrice: 'Starting ₹1,50,000',
    setupMeta: '+ 18% GST',
    retainerPrice: 'Starting ₹85,000 / month',
    retainerMeta: '+ 18% GST • Custom SLA',
    annualPill: 'Custom ₹12L–₹20L / year Infrastructure',
    usageBoxTitle: 'Included Monthly AI Usage Limits',
    usageItems: [
      {
        label: 'AI Call Receptionist:',
        value: 'Custom Pool (2,500+ mins / month)',
        icon: 'phone',
      },
      {
        label: 'AI WhatsApp Bot:',
        value: 'Custom Pool (25,000+ conversations / month)',
        icon: 'whatsapp',
      },
      {
        label: 'Routing:',
        value: 'Multi-branch smart call & specialty routing',
        icon: 'info',
      },
    ],
    deliverables: [
      'Everything in Growth Max across multiple locations',
      'Custom EHR / Clinic Management Software API Integration',
      'Dedicated Account Director & Priority Engineering Support',
      'Custom AI Voice Personas & Regional Languages',
    ],
    ctaLabel: 'Request Custom Proposal →',
    contactNotes:
      'Interested in Plan 3: Enterprise / Multi-Branch (Starting ₹1,50,000 setup + ₹85,000/mo + GST)',
  },
];

const FAIR_BILLING_ROWS = [
  {
    resource: 'AI Call Receptionist Minutes',
    starter: '400 mins/mo',
    growthMax: '1,000 mins/mo',
    enterprise: '2,500+ mins/mo',
  },
  {
    resource: 'AI WhatsApp Bot Conversations',
    starter: '3,000/mo',
    growthMax: '10,000/mo',
    enterprise: '25,000+/mo',
  },
  {
    resource: 'Overage Billing (If Exceeded)',
    starter: 'Actual Telecom/API Cost',
    growthMax: 'Actual Telecom/API Cost',
    enterprise: 'Custom Volume Rate',
  },
  {
    resource: 'Meta / Google Ad Spend',
    starter: 'Optional (Direct)',
    growthMax: 'Paid Direct by Clinic',
    enterprise: 'Paid Direct by Clinic',
  },
  {
    resource: 'Website & CRM Data Ownership',
    starter: '100% Clinic Owned',
    growthMax: '100% Clinic Owned',
    enterprise: '100% Clinic Owned',
  },
];

export interface PricingExperienceProps {
  clinicName?: string;
  specialtyLabel?: string;
  city?: string;
  onSeeProjection?: () => void;
}

export const PricingExperience: React.FC<PricingExperienceProps> = ({
  clinicName,
  specialtyLabel,
  city,
}) => {
  const { navigate } = useRouter();
  const [hoveredPlanId, setHoveredPlanId] = useState<BillingOptionId | null>(null);

  const handlePlanSelect = (plan: PricingPlan) => {
    trackEvent('pricing_form_submit', {
      plan: plan.id,
      specialty: specialtyLabel || 'unspecified',
      city: city || 'unspecified',
    });
    const clinicContext = clinicName ? ` for ${clinicName}` : '';
    const locationContext = city ? ` (${city})` : '';
    navigate('/contact', {
      specialty: specialtyLabel || '',
      notes: `${plan.contactNotes}${clinicContext}${locationContext}`,
    });
  };

  const handleAuditScroll = () => {
    const auditEl = document.getElementById('book-audit');
    if (auditEl) {
      auditEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      navigate('/contact', {
        notes: 'Requested Free 8:42 PM Secret-Shopper Clinic Audit from Pricing',
      });
    }
  };

  return (
    <div className="space-y-10">
      {/* Three Turnkey Plan Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {PRICING_PLANS.map((plan, idx) => {
          const isPopular = Boolean(plan.isPopular);
          const isHovered = hoveredPlanId === plan.id;

          return (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={() => setHoveredPlanId(plan.id)}
              onMouseLeave={() => setHoveredPlanId(null)}
              className={`relative rounded-3xl flex flex-col h-full overflow-hidden transition-all duration-300 ${
                isPopular
                  ? 'bg-[#070D1A] text-[#FAF8F5] border-2 border-[#14B8A6] shadow-[0_0_52px_rgba(20,184,166,0.22)] lg:-translate-y-1'
                  : `bg-[#111B2E] text-[#FAF8F5] border ${
                      isHovered ? 'border-[#14B8A6]/60' : 'border-white/10'
                    } shadow-[0_20px_50px_rgba(7,13,26,0.22)]`
              }`}
            >
              {/* Subtle Top Glow Strip for Growth Max */}
              {isPopular && (
                <div className="bg-[#14B8A6] px-5 py-2 flex items-center justify-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-[0.12em] text-[#070D1A]">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>MOST POPULAR</span>
                </div>
              )}

              <div className="p-6 sm:p-7 flex flex-col flex-1 gap-6">
                {/* Plan Title & Badge */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#14B8A6]">
                      {plan.id === 'starter' ? (
                        <Zap className="w-3.5 h-3.5 shrink-0" />
                      ) : plan.id === 'growth-max' ? (
                        <Globe className="w-3.5 h-3.5 shrink-0" />
                      ) : (
                        <Building2 className="w-3.5 h-3.5 shrink-0" />
                      )}
                      <span>{plan.eyebrow}</span>
                    </span>
                  </div>

                  <h3 className="text-2xl font-serif font-bold text-[#FAF8F5] tracking-tight leading-tight">
                    {plan.name}
                  </h3>

                  <p className="inline-flex items-center px-3 py-1.5 rounded-lg bg-white/[0.06] border border-white/10 text-xs font-medium text-[#FAF8F5]/85 leading-snug">
                    {plan.badge}
                  </p>
                </div>

                {/* Pricing Figures */}
                <div className="space-y-4 pb-5 border-b border-white/10">
                  <div className="space-y-1">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#FAF8F5]/55 block">
                      {plan.setupLabel}
                    </span>
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <span className="font-mono text-2xl sm:text-[26px] font-bold tabular-nums text-[#FAF8F5]">
                        {plan.setupPrice}
                      </span>
                      <span className="text-xs italic text-[#FAF8F5]/60">
                        ({plan.setupMeta})
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#FAF8F5]/55 block">
                      Monthly Retainer
                    </span>
                    <p
                      className={`font-mono text-xl sm:text-2xl font-bold tabular-nums ${
                        isPopular ? 'text-[#14B8A6]' : 'text-[#5EEAD4]'
                      }`}
                    >
                      {plan.retainerPrice}
                    </p>
                    <p className="text-xs italic text-[#FAF8F5]/60">{plan.retainerMeta}</p>
                  </div>

                  {/* Total Annual Pill */}
                  <div
                    className={`rounded-xl px-3.5 py-2 text-xs font-mono font-semibold tabular-nums leading-snug ${
                      isPopular
                        ? 'bg-[#14B8A6]/15 border border-[#14B8A6]/45 text-[#5EEAD4]'
                        : 'bg-[#070D1A]/80 border border-white/10 text-[#FAF8F5]/90'
                    }`}
                  >
                    {plan.annualPill}
                  </div>
                </div>

                {/* Highlighted AI Usage Limits Box */}
                <div
                  className={`rounded-2xl p-4 space-y-2.5 border ${
                    isPopular
                      ? 'bg-[#111B2E]/90 border-[#14B8A6]/45'
                      : 'bg-[#070D1A]/70 border-[#14B8A6]/30'
                  }`}
                >
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#14B8A6] block">
                    {plan.usageBoxTitle}
                  </span>

                  <ul className="space-y-2.5 text-xs leading-relaxed">
                    {plan.usageItems.map((item) => (
                      <li key={item.label} className="flex items-start gap-2">
                        {item.icon === 'phone' ? (
                          <PhoneCall className="w-3.5 h-3.5 text-[#14B8A6] shrink-0 mt-0.5" />
                        ) : item.icon === 'whatsapp' ? (
                          <MessageSquare className="w-3.5 h-3.5 text-[#14B8A6] shrink-0 mt-0.5" />
                        ) : (
                          <Clock className="w-3.5 h-3.5 text-[#14B8A6] shrink-0 mt-0.5" />
                        )}
                        <div className="min-w-0">
                          <span className="text-[#FAF8F5]/75">{item.label} </span>
                          <strong className="text-[#FAF8F5] font-semibold">{item.value}</strong>
                          {item.note && (
                            <span className="block text-[11px] italic text-[#FAF8F5]/55">
                              ({item.note})
                            </span>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Deliverables */}
                <div className="space-y-3 flex-1">
                  {plan.deliverablesLead && (
                    <p className="text-xs font-mono font-bold uppercase tracking-wider text-[#14B8A6]">
                      {plan.deliverablesLead}
                    </p>
                  )}
                  <ul className="space-y-2.5 text-sm text-[#FAF8F5]/85 leading-snug">
                    {plan.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#14B8A6] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Pinned to Bottom */}
                <button
                  type="button"
                  onClick={() => handlePlanSelect(plan)}
                  className={`mt-auto w-full min-h-[50px] px-5 py-3.5 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer text-center ${
                    isPopular
                      ? 'bg-[#14B8A6] hover:bg-[#10B981] text-[#070D1A] shadow-[0_10px_28px_rgba(20,184,166,0.3)]'
                      : 'bg-white/[0.08] hover:bg-[#14B8A6] text-[#FAF8F5] hover:text-[#070D1A] border border-white/15 hover:border-[#14B8A6]'
                  }`}
                >
                  <span>{plan.ctaLabel}</span>
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* AI Usage & Fair Billing Comparison Bar */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.16 }}
        className="rounded-3xl bg-[#070D1A] text-[#FAF8F5] border border-white/10 shadow-[0_20px_50px_rgba(7,13,26,0.22)] overflow-hidden"
      >
        <div className="px-6 sm:px-8 py-5 bg-[#0B1324] border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#14B8A6] block mb-1">
              Transparent Usage Quotas
            </span>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#FAF8F5]">
              AI Usage &amp; Fair Billing
            </h3>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#5EEAD4] bg-[#14B8A6]/10 border border-[#14B8A6]/30 px-3 py-1.5 rounded-lg self-start sm:self-auto whitespace-nowrap">
            <Lock className="w-3.5 h-3.5 text-[#14B8A6]" />
            <span>Zero Markup on Actuals</span>
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-[#111B2E]/60">
                <th className="py-3.5 px-6 font-mono text-[11px] font-bold uppercase tracking-wider text-[#FAF8F5]/65">
                  Resource
                </th>
                <th className="py-3.5 px-5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#FAF8F5]/85">
                  Starter
                </th>
                <th className="py-3.5 px-5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#14B8A6] bg-[#14B8A6]/[0.09] border-x border-[#14B8A6]/20">
                  Growth Max
                </th>
                <th className="py-3.5 px-6 font-mono text-[11px] font-bold uppercase tracking-wider text-[#FAF8F5]/85">
                  Enterprise
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 font-sans">
              {FAIR_BILLING_ROWS.map((row) => (
                <tr
                  key={row.resource}
                  className="hover:bg-white/[0.03] transition-colors"
                >
                  <td className="py-4 px-6 font-medium text-[#FAF8F5]">
                    {row.resource}
                  </td>
                  <td className="py-4 px-5 font-mono text-xs sm:text-[13px] tabular-nums text-[#FAF8F5]/80">
                    {row.starter}
                  </td>
                  <td className="py-4 px-5 font-mono text-xs sm:text-[13px] font-semibold tabular-nums text-[#5EEAD4] bg-[#14B8A6]/[0.07] border-x border-[#14B8A6]/20">
                    {row.growthMax}
                  </td>
                  <td className="py-4 px-6 font-mono text-xs sm:text-[13px] tabular-nums text-[#FAF8F5]/85">
                    {row.enterprise}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Bottom Trust Strip */}
      <div className="rounded-3xl bg-white border border-[#070D1A]/10 shadow-sm px-6 sm:px-8 py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5 text-[#070D1A]">
        <div className="flex items-start gap-3.5 max-w-3xl">
          <div className="w-10 h-10 rounded-xl bg-[#070D1A] text-[#14B8A6] flex items-center justify-center shrink-0 mt-0.5">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <p className="text-sm sm:text-[15px] font-medium text-[#070D1A]/85 leading-relaxed">
            No Hidden Per-Seat Fees • All prices exclude 18% GST • Zero Lock-In Traps — Your Clinic Permanently Owns Its Website Code, Domain &amp; Patient Database.
          </p>
        </div>

        <button
          type="button"
          onClick={handleAuditScroll}
          className="min-h-[46px] px-6 py-3 rounded-xl bg-[#070D1A] hover:bg-[#111B2E] border border-[#070D1A] text-[#FAF8F5] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0 sm:whitespace-nowrap text-center"
        >
          <span>Book Free 8:42 PM Clinic Audit →</span>
        </button>
      </div>
    </div>
  );
};
