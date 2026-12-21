import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  Mail,
  PhoneCall,
  Clock,
  Target,
  BarChart3,
  Layers,
  Sparkles,
  CalendarCheck2,
  Rocket,
  Megaphone,
  Award,
  Activity,
} from 'lucide-react';
import { useRouter } from '../router/Router.tsx';

export type PaymentPlanId = 'advance' | 'standard';

interface ScenarioMetric {
  label: string;
  shortLabel: string;
  volumePerMonth: string;
  annualLakhs: number;
  annualDisplay: string;
  secondaryDisplay?: string;
  roiAdvance: string;
  roiStandard: string;
}

interface NichePredictionData {
  id: string;
  tabLabel: string;
  fullName: string;
  unitLabel: string;
  unitPlural: string;
  avgCaseLabel: string;
  avgCaseValueDisplay: string;
  breakEvenAdvance: string;
  breakEvenStandard: string;
  scenarios: {
    conservative: ScenarioMetric;
    realistic: ScenarioMetric;
    highGrowth: ScenarioMetric;
  };
  rampHighlight?: {
    title: string;
    steps: { marker: string; detail: string }[];
  };
  levers: string[];
  leverHeading: string;
}

const PAYMENT_PLANS: Record<
  PaymentPlanId,
  {
    id: PaymentPlanId;
    name: string;
    badge?: string;
    priceDisplay: string;
    annualLakhs: number;
    shortTag: string;
    subline: string;
  }
> = {
  advance: {
    id: 'advance',
    name: 'Full Advance (10% Off)',
    badge: 'SAVE ₹2,00,000',
    priceDisplay: '₹18,00,000/yr',
    annualLakhs: 18,
    shortTag: '₹18L Adv',
    subline: '₹1.50L/mo effective · one-time annual payment',
  },
  standard: {
    id: 'standard',
    name: 'Standard',
    priceDisplay: '₹20,00,000/yr',
    annualLakhs: 20,
    shortTag: '₹20L Std',
    subline: '₹5L × 4 quarterly or ₹10L × 2 semi-annual · ₹1.67L/mo effective',
  },
};

const NICHE_DATA: NichePredictionData[] = [
  {
    id: 'orthopedics',
    tabLabel: 'Orthopedics & Joint Replacement',
    fullName: 'Orthopedics & Joint Replacement',
    unitLabel: 'case',
    unitPlural: 'cases',
    avgCaseLabel: 'Avg surgical case',
    avgCaseValueDisplay: '₹2,20,000',
    breakEvenAdvance: '0.68 cases/mo',
    breakEvenStandard: '0.76 cases/mo',
    scenarios: {
      conservative: {
        label: 'Conservative',
        shortLabel: 'Conservative',
        volumePerMonth: '1/mo',
        annualLakhs: 26.4,
        annualDisplay: '₹26.4L/yr',
        roiAdvance: '1.47x',
        roiStandard: '1.32x',
      },
      realistic: {
        label: 'Realistic',
        shortLabel: 'Realistic',
        volumePerMonth: '3/mo',
        annualLakhs: 79.2,
        annualDisplay: '₹79.2L/yr',
        roiAdvance: '4.40x',
        roiStandard: '3.96x',
      },
      highGrowth: {
        label: 'High-Growth Scale',
        shortLabel: 'High-Growth',
        volumePerMonth: '5/mo',
        annualLakhs: 132,
        annualDisplay: '₹1.32 Cr/yr',
        roiAdvance: '7.33x',
        roiStandard: '6.60x',
      },
    },
    rampHighlight: {
      title: '12-Month Cumulative Ramp Highlight',
      steps: [
        { marker: 'M1', detail: 'Turnkey launch & AI Front Desk live' },
        { marker: 'M5', detail: 'Realistic cumulative break-even' },
        { marker: 'M12', detail: '₹79.2L cumulative realistic revenue' },
      ],
    },
    leverHeading: 'Key Growth Levers',
    levers: [
      '24/7 trilingual triage (Bengali, Hindi, English)',
      'Automated X-ray/MRI & cashless TPA insurance pre-qualification',
      'Zero OPD front-desk call bottlenecks',
    ],
  },
  {
    id: 'ivf',
    tabLabel: 'IVF & Fertility',
    fullName: 'IVF & Fertility',
    unitLabel: 'cycle',
    unitPlural: 'cycles',
    avgCaseLabel: 'Avg cycle + meds',
    avgCaseValueDisplay: '₹1,80,000',
    breakEvenAdvance: '0.83 cycles/mo',
    breakEvenStandard: '0.93 cycles/mo',
    scenarios: {
      conservative: {
        label: 'Conservative',
        shortLabel: 'Conservative',
        volumePerMonth: '1/mo',
        annualLakhs: 21.6,
        annualDisplay: '₹21.6L/yr',
        roiAdvance: '1.20x',
        roiStandard: '1.08x',
      },
      realistic: {
        label: 'Realistic',
        shortLabel: 'Realistic',
        volumePerMonth: '3/mo',
        annualLakhs: 64.8,
        annualDisplay: '₹64.8L/yr',
        roiAdvance: '3.60x',
        roiStandard: '3.24x',
      },
      highGrowth: {
        label: 'High-Growth Scale',
        shortLabel: 'High-Growth',
        volumePerMonth: '6/mo',
        annualLakhs: 129.6,
        annualDisplay: '₹1.30 Cr/yr',
        secondaryDisplay: '₹129.6L',
        roiAdvance: '7.20x',
        roiStandard: '6.48x',
      },
    },
    leverHeading: 'Key Growth Lever',
    levers: [
      'Discreet, empathetic 24/7 trilingual counseling triage reducing drop-off for sensitive couples',
    ],
  },
  {
    id: 'hair-transplant',
    tabLabel: 'Hair Transplant',
    fullName: 'Hair Transplant (FUE / Advanced)',
    unitLabel: 'case',
    unitPlural: 'cases',
    avgCaseLabel: 'Avg case',
    avgCaseValueDisplay: '₹1,50,000',
    breakEvenAdvance: '1.00 case/mo',
    breakEvenStandard: '1.11 cases/mo',
    scenarios: {
      conservative: {
        label: 'Conservative',
        shortLabel: 'Conservative',
        volumePerMonth: '1/mo',
        annualLakhs: 18.0,
        annualDisplay: '₹18.0L/yr',
        roiAdvance: '1.00x',
        roiStandard: '0.90x',
      },
      realistic: {
        label: 'Realistic',
        shortLabel: 'Realistic',
        volumePerMonth: '3/mo',
        annualLakhs: 54.0,
        annualDisplay: '₹54.0L/yr',
        roiAdvance: '3.00x',
        roiStandard: '2.70x',
      },
      highGrowth: {
        label: 'High-Growth Scale',
        shortLabel: 'High-Growth',
        volumePerMonth: '6/mo',
        annualLakhs: 108.0,
        annualDisplay: '₹1.08 Cr/yr',
        roiAdvance: '6.00x',
        roiStandard: '5.40x',
      },
    },
    leverHeading: 'Key Growth Lever',
    levers: [
      'Instant after-hours WhatsApp scalp-photo pre-qualification & EMI reminders',
    ],
  },
  {
    id: 'dental',
    tabLabel: 'Dental Implants & Aligners',
    fullName: 'Dental Implants & Clear Aligners',
    unitLabel: 'case',
    unitPlural: 'cases',
    avgCaseLabel: 'Avg case',
    avgCaseValueDisplay: '₹1,20,000',
    breakEvenAdvance: '1.25 cases/mo',
    breakEvenStandard: '1.39 cases/mo',
    scenarios: {
      conservative: {
        label: 'Conservative',
        shortLabel: 'Conservative',
        volumePerMonth: '1/mo',
        annualLakhs: 14.4,
        annualDisplay: '₹14.4L/yr',
        roiAdvance: '0.80x',
        roiStandard: '0.72x',
      },
      realistic: {
        label: 'Realistic',
        shortLabel: 'Realistic',
        volumePerMonth: '3/mo',
        annualLakhs: 43.2,
        annualDisplay: '₹43.2L/yr',
        roiAdvance: '2.40x',
        roiStandard: '2.16x',
      },
      highGrowth: {
        label: 'High-Growth Scale',
        shortLabel: 'High-Growth',
        volumePerMonth: '5/mo',
        annualLakhs: 72.0,
        annualDisplay: '₹72.0L/yr',
        roiAdvance: '4.00x',
        roiStandard: '3.60x',
      },
    },
    leverHeading: 'Key Growth Lever',
    levers: [
      'Evening 3D smile-scan booking flows & zero-cost EMI conversion sequences',
    ],
  },
  {
    id: 'dermatology',
    tabLabel: 'Aesthetic Dermatology',
    fullName: 'Aesthetic Dermatology & Skin',
    unitLabel: 'pkg',
    unitPlural: 'pkgs',
    avgCaseLabel: 'Avg package',
    avgCaseValueDisplay: '₹45,000',
    breakEvenAdvance: '3.33 pkgs/mo',
    breakEvenStandard: '3.70 pkgs/mo',
    scenarios: {
      conservative: {
        label: 'Conservative',
        shortLabel: 'Conservative',
        volumePerMonth: '4/mo',
        annualLakhs: 21.6,
        annualDisplay: '₹21.6L/yr',
        roiAdvance: '1.20x',
        roiStandard: '1.08x',
      },
      realistic: {
        label: 'Realistic',
        shortLabel: 'Realistic',
        volumePerMonth: '8/mo',
        annualLakhs: 43.2,
        annualDisplay: '₹43.2L/yr',
        roiAdvance: '2.40x',
        roiStandard: '2.16x',
      },
      highGrowth: {
        label: 'High-Growth Scale',
        shortLabel: 'High-Growth',
        volumePerMonth: '14/mo',
        annualLakhs: 75.6,
        annualDisplay: '₹75.6L/yr',
        roiAdvance: '4.20x',
        roiStandard: '3.78x',
      },
    },
    leverHeading: 'Key Growth Lever',
    levers: [
      'Seasonal campaign rotation + automated WhatsApp renewal & no-show reminders',
    ],
  },
];

const TIMELINE_STEPS = [
  {
    period: 'Month 1',
    title: '14-Day Turnkey Launch',
    description: 'Authority site, official Meta WhatsApp Cloud API & trilingual AI receptionist go live.',
    icon: Rocket,
  },
  {
    period: 'Months 2–3',
    title: 'Paid Acquisition & Day-90 Audit',
    description: 'High-intent Search & Meta funnels ramp up with verified call/booking attribution.',
    icon: Megaphone,
  },
  {
    period: 'Months 4–6',
    title: 'Compounding SEO & Lower CAC',
    description: 'Local Map Pack rankings, reviews, and doctor authority reels drive organic inquiries.',
    icon: Activity,
  },
  {
    period: 'Months 7–12',
    title: 'Market Dominance',
    description: 'Automated recalls, repeat referrals & predictable monthly high-ticket case flow.',
    icon: Award,
  },
];

function formatNetLakhs(annualLakhs: number, investmentLakhs: number): string {
  const diff = Number((annualLakhs - investmentLakhs).toFixed(1));
  if (diff === 0) return '₹0L break-even';
  const sign = diff > 0 ? '+' : '-';
  const abs = Math.abs(diff);
  if (abs >= 100) {
    return `${sign}₹${(abs / 100).toFixed(2)} Cr`;
  }
  return `${sign}₹${abs.toFixed(1)}L`;
}

export interface RevenuePredictionSectionProps {
  planId?: PaymentPlanId;
  onPlanIdChange?: (planId: PaymentPlanId) => void;
  showPlanToggle?: boolean;
  initialNicheId?: string;
  embedded?: boolean;
}

export const RevenuePredictionSection: React.FC<RevenuePredictionSectionProps> = ({
  planId: controlledPlanId,
  onPlanIdChange,
  showPlanToggle = false,
  initialNicheId,
  embedded = false,
}) => {
  const { navigate } = useRouter();
  const [internalPlanId, setInternalPlanId] = useState<PaymentPlanId>('advance');
  const planId: PaymentPlanId = controlledPlanId ?? internalPlanId;
  const setPlanId = (id: PaymentPlanId) => {
    if (onPlanIdChange) onPlanIdChange(id);
    else setInternalPlanId(id);
  };

  const validInitialNiche = NICHE_DATA.some((n) => n.id === initialNicheId)
    ? (initialNicheId as string)
    : NICHE_DATA[0].id;
  const [activeNicheId, setActiveNicheId] = useState<string>(validInitialNiche);
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);

  const activePlan = PAYMENT_PLANS[planId];
  const activeNiche =
    NICHE_DATA.find((n) => n.id === activeNicheId) || NICHE_DATA[0];

  const isAdvance = planId === 'advance';
  const activeBreakEven = isAdvance
    ? activeNiche.breakEvenAdvance
    : activeNiche.breakEvenStandard;
  const activeRealisticRoi = isAdvance
    ? activeNiche.scenarios.realistic.roiAdvance
    : activeNiche.scenarios.realistic.roiStandard;
  const activeRealisticNet = formatNetLakhs(
    activeNiche.scenarios.realistic.annualLakhs,
    activePlan.annualLakhs
  );

  const scenarioList = [
    activeNiche.scenarios.conservative,
    activeNiche.scenarios.realistic,
    activeNiche.scenarios.highGrowth,
  ];

  // Dynamic chart Y-axis ceiling so bars feel spacious and balanced for every niche
  const maxScenarioLakhs = Math.max(
    activeNiche.scenarios.highGrowth.annualLakhs,
    activePlan.annualLakhs
  );
  const yCeiling =
    maxScenarioLakhs > 100 ? 150 : maxScenarioLakhs > 80 ? 100 : 90;
  const yTicks =
    yCeiling === 150
      ? [0, 30, 60, 90, 120, 150]
      : yCeiling === 100
      ? [0, 20, 40, 60, 80, 100]
      : [0, 18, 36, 54, 72, 90];

  // SVG geometry (extra right margin keeps reference label clear of bars)
  const svgWidth = 680;
  const svgHeight = 312;
  const padLeft = 56;
  const padRight = 104;
  const padTop = 44;
  const padBottom = 56;
  const plotW = svgWidth - padLeft - padRight;
  const plotH = svgHeight - padTop - padBottom;

  const valToY = (lakhs: number) =>
    padTop + plotH - (lakhs / yCeiling) * plotH;

  const investmentY = valToY(activePlan.annualLakhs);

  const outerClass = embedded
    ? 'scroll-mt-20 rounded-3xl bg-white text-[#0F172A] border border-[#E2E8F0] shadow-sm py-10 sm:py-12 px-5 sm:px-8 lg:px-10 relative overflow-hidden'
    : 'scroll-mt-20 py-12 sm:py-16 lg:py-20 bg-white text-[#0F172A] border-t border-[#E2E8F0] relative overflow-hidden';

  const innerClass = embedded
    ? 'w-full'
    : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';

  return (
    <section
      id="revenue-prediction"
      className={outerClass}
    >
      <div className={innerClass}>
        {/* 1. HEADER & PROOF STRIP */}
        <div className="max-w-3xl mx-auto text-center mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#0D9488] mb-3">
            <TrendingUp className="w-4 h-4" />
            <span>1-Year Revenue Growth Prediction</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#0F172A] tracking-[-0.01em] leading-[1.12]">
            See Your Clinic&apos;s Next 12 Months of Revenue
          </h2>

          <p className="text-slate-600 text-base sm:text-lg mt-4 leading-[1.6] max-w-[65ch] mx-auto font-sans">
            Based on 2026 Kolkata &amp; Indian specialty clinic benchmarks — see how few extra patients cover your entire year.
          </p>

          {/* 3 Compact Stat Proof Strip */}
          <div className="mt-7 inline-flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 px-5 py-3 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm font-medium text-[#0F172A]">
            <span className="inline-flex items-center gap-2 whitespace-nowrap">
              <Clock className="w-4 h-4 text-[#0D9488] shrink-0" />
              <span>3 of 4 bookings happen after hours</span>
            </span>
            <span className="hidden sm:inline text-slate-300" aria-hidden="true">|</span>
            <span className="inline-flex items-center gap-2 whitespace-nowrap">
              <CalendarCheck2 className="w-4 h-4 text-[#10B981] shrink-0" />
              <span>82% reminded appointment show-up</span>
            </span>
            <span className="hidden sm:inline text-slate-300" aria-hidden="true">|</span>
            <span className="inline-flex items-center gap-2 whitespace-nowrap">
              <Target className="w-4 h-4 text-[#0D9488] shrink-0" />
              <span>4x higher OPD show-up rate benchmark</span>
            </span>
          </div>
        </div>

        {/* OPTIONAL PAYMENT PLAN TOGGLE (shown on unlocked Pricing page, synced with Pricing card) */}
        {showPlanToggle && (
          <div className="max-w-3xl mx-auto mb-8">
            <p className="text-center text-xs font-semibold uppercase tracking-[0.08em] text-slate-500 mb-3">
              Payment Option (Excl. 18% GST &amp; Direct Ad Spend)
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-1.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
              {(['standard', 'advance'] as PaymentPlanId[]).map((id) => {
                const plan = PAYMENT_PLANS[id];
                const isSelected = planId === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setPlanId(id)}
                    aria-pressed={isSelected}
                    className={`relative rounded-xl p-4 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] ${
                      isSelected ? 'text-white' : 'text-[#0F172A] hover:bg-white/70'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="prediction-plan-toggle"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 bg-[#0F172A] rounded-xl shadow-md"
                      />
                    )}
                    <div className="relative z-10 space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-sans font-semibold text-sm sm:text-base">
                          {plan.name}
                        </span>
                        {plan.badge && (
                          <span
                            className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md whitespace-nowrap ${
                              isSelected
                                ? 'bg-[#10B981] text-[#0F172A]'
                                : 'bg-[#10B981]/15 text-[#047857]'
                            }`}
                          >
                            {plan.badge}
                          </span>
                        )}
                      </div>
                      <div className="font-mono text-lg sm:text-xl font-bold tabular-nums">
                        <span className={isSelected ? 'text-[#5EEAD4]' : 'text-[#0D9488]'}>
                          {plan.priceDisplay}
                        </span>
                      </div>
                      <p
                        className={`text-xs leading-snug ${
                          isSelected ? 'text-slate-300' : 'text-slate-600'
                        }`}
                      >
                        {plan.subline}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* INTERACTIVE CONTROL: NICHE SELECTOR TABS */}
        <div
          role="tablist"
          aria-label="Select Clinic Specialty"
          className="flex items-center sm:flex-wrap sm:justify-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 mb-8"
        >
          {NICHE_DATA.map((niche) => {
            const isSelected = niche.id === activeNicheId;
            return (
              <button
                key={niche.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveNicheId(niche.id)}
                className={`relative min-h-[42px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] ${
                  isSelected
                    ? 'text-white'
                    : 'bg-[#F8FAFC] text-slate-700 border border-[#E2E8F0] hover:border-[#0D9488]/40 hover:text-[#0F172A]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="prediction-niche-tab"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 bg-[#0D9488] rounded-xl shadow-sm"
                  />
                )}
                <span className="relative z-10">{niche.tabLabel}</span>
              </button>
            );
          })}
        </div>

        {/* 2. ACTIVE NICHE SPOTLIGHT CARD */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeNiche.id}-${planId}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="rounded-3xl bg-[#F8FAFC] border border-[#E2E8F0] p-6 lg:p-8 shadow-sm mb-10"
          >
            {/* Spotlight Top Row */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-6 border-b border-[#E2E8F0]">
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.08em] text-[#0D9488] mb-1.5">
                  Specialty Projection · {activePlan.name} ({activePlan.shortTag})
                </div>
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#0F172A] leading-tight">
                  {activeNiche.fullName}
                </h3>
              </div>
              <p className="text-xs text-slate-500 font-medium">
                All figures exclude 18% GST &amp; direct Google/Meta ad spend
              </p>
            </div>

            {/* 4 KPI Boxes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <div className="rounded-2xl bg-white border border-[#E2E8F0] p-5">
                <span className="text-xs font-semibold uppercase tracking-[0.06em] text-slate-500 block">
                  Avg Case Value
                </span>
                <p className="mt-2 font-mono text-2xl sm:text-3xl font-bold text-[#0F172A] tabular-nums">
                  {activeNiche.avgCaseValueDisplay}
                </p>
                <span className="mt-1 text-xs text-slate-500 block">
                  {activeNiche.avgCaseLabel}
                </span>
              </div>

              <div className="rounded-2xl bg-white border border-[#E2E8F0] p-5">
                <span className="text-xs font-semibold uppercase tracking-[0.06em] text-slate-500 block">
                  Break-Even / Mo
                </span>
                <p className="mt-2 font-mono text-2xl sm:text-3xl font-bold text-[#0D9488] tabular-nums">
                  {activeBreakEven}
                </p>
                <span className="mt-1 text-xs text-slate-500 block font-mono tabular-nums">
                  {isAdvance
                    ? `vs ${activeNiche.breakEvenStandard} Std`
                    : `vs ${activeNiche.breakEvenAdvance} Adv`}
                </span>
              </div>

              <div className="rounded-2xl bg-white border border-[#0D9488]/40 p-5 shadow-xs">
                <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#0D9488] block">
                  Realistic 12-Mo Revenue
                </span>
                <p className="mt-2 font-mono text-2xl sm:text-3xl font-bold text-[#0F172A] tabular-nums">
                  {activeNiche.scenarios.realistic.annualDisplay}
                </p>
                <span className="mt-1 text-xs font-medium text-[#059669] block font-mono tabular-nums">
                  {activeRealisticNet} net over {activePlan.shortTag} ({activeNiche.scenarios.realistic.volumePerMonth})
                </span>
              </div>

              <div className="rounded-2xl bg-[#0F172A] border border-[#0F172A] p-5 text-white">
                <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#5EEAD4] block">
                  ROI Multiple
                </span>
                <p className="mt-2 font-mono text-2xl sm:text-3xl font-bold text-white tabular-nums">
                  {activeRealisticRoi}
                </p>
                <span className="mt-1 text-xs text-slate-300 block font-mono tabular-nums">
                  {isAdvance ? 'Full Advance (10% Off)' : 'Standard Plan'} · Realistic ({activeNiche.scenarios.realistic.volumePerMonth})
                </span>
              </div>
            </div>

            {/* Chart + Levers Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Left: 3-Tier Scenario Bar Chart (Inline SVG) */}
              <div className="lg:col-span-7 rounded-2xl bg-white border border-[#E2E8F0] p-5 sm:p-6 flex flex-col">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-[#0D9488]" />
                    <h4 className="font-sans font-semibold text-sm sm:text-base text-[#0F172A]">
                      12-Month Scenario Comparison
                    </h4>
                  </div>
                  <div className="flex items-center gap-3 text-[11px] font-medium text-slate-600">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-3 h-0.5 border-t-2 border-dashed border-[#0F172A]" aria-hidden="true" />
                      <span>Investment ({activePlan.shortTag})</span>
                    </span>
                  </div>
                </div>

                <div className="w-full min-w-0 h-[260px] sm:h-[300px] lg:h-[320px] flex-1 flex items-center justify-center">
                  <svg
                    viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                    className="w-full h-full max-w-full"
                    preserveAspectRatio="xMidYMid meet"
                    role="img"
                    aria-label={`12-month revenue scenario bar chart for ${activeNiche.fullName}`}
                  >
                    {/* Horizontal grid lines & Y-axis labels */}
                    {yTicks.map((tick) => {
                      const y = valToY(tick);
                      const label =
                        tick === 0
                          ? '₹0'
                          : tick >= 100
                          ? `₹${(tick / 100).toFixed(tick % 100 === 0 ? 0 : 1)}Cr`
                          : `₹${tick}L`;
                      return (
                        <g key={tick}>
                          <line
                            x1={padLeft}
                            x2={svgWidth - padRight}
                            y1={y}
                            y2={y}
                            stroke="#E2E8F0"
                            strokeWidth={1}
                          />
                          <text
                            x={padLeft - 10}
                            y={y + 4}
                            textAnchor="end"
                            className="fill-slate-500 text-[11px]"
                            style={{ fontFamily: 'var(--font-mono)' }}
                          >
                            {label}
                          </text>
                        </g>
                      );
                    })}

                    {/* Bars (shapes) */}
                    {scenarioList.map((sc, idx) => {
                      const slotW = plotW / 3;
                      const barW = Math.min(92, slotW * 0.56);
                      const barX = padLeft + slotW * idx + (slotW - barW) / 2;
                      const barTop = valToY(sc.annualLakhs);
                      const barH = Math.max(4, padTop + plotH - barTop);
                      const isHovered = hoveredBar === idx;
                      const barColor =
                        idx === 0
                          ? '#64748B'
                          : idx === 1
                          ? '#0D9488'
                          : '#10B981';

                      return (
                        <g
                          key={sc.label}
                          onMouseEnter={() => setHoveredBar(idx)}
                          onMouseLeave={() => setHoveredBar(null)}
                          className="cursor-pointer"
                        >
                          {/* Hover highlight column */}
                          {isHovered && (
                            <rect
                              x={barX - 8}
                              y={padTop - 8}
                              width={barW + 16}
                              height={plotH + 12}
                              rx={10}
                              fill="#F1F5F9"
                              opacity={0.7}
                            />
                          )}

                          {/* Animated bar */}
                          <motion.rect
                            initial={{ scaleY: 0 }}
                            animate={{ scaleY: 1 }}
                            transition={{
                              duration: 0.48,
                              delay: idx * 0.08,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            style={{
                              transformOrigin: `${barX + barW / 2}px ${padTop + plotH}px`,
                            }}
                            x={barX}
                            y={barTop}
                            width={barW}
                            height={barH}
                            rx={8}
                            fill={barColor}
                            opacity={hoveredBar === null || isHovered ? 1 : 0.72}
                          />
                        </g>
                      );
                    })}

                    {/* Horizontal Reference Line for Annual Investment */}
                    <line
                      x1={padLeft}
                      x2={svgWidth - padRight + 6}
                      y1={investmentY}
                      y2={investmentY}
                      stroke="#0F172A"
                      strokeWidth={2}
                      strokeDasharray="6 4"
                    />
                    <rect
                      x={svgWidth - padRight + 8}
                      y={investmentY - 10}
                      width={92}
                      height={20}
                      rx={5}
                      fill="#0F172A"
                    />
                    <text
                      x={svgWidth - padRight + 54}
                      y={investmentY + 4}
                      textAnchor="middle"
                      className="fill-white text-[10px] font-bold"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {activePlan.shortTag}
                    </text>

                    {/* Bar Value & X-Axis Labels (painted on top with crisp halo) */}
                    {scenarioList.map((sc, idx) => {
                      const slotW = plotW / 3;
                      const barW = Math.min(92, slotW * 0.56);
                      const barX = padLeft + slotW * idx + (slotW - barW) / 2;
                      const barTop = valToY(sc.annualLakhs);
                      const roiText = isAdvance ? sc.roiAdvance : sc.roiStandard;
                      const netText = formatNetLakhs(sc.annualLakhs, activePlan.annualLakhs);
                      // Shift label slightly up when bar sits right below the investment line
                      const nearRefLine = Math.abs(barTop - investmentY) < 28 && barTop >= investmentY - 6;
                      const labelBaseY = nearRefLine ? Math.min(barTop, investmentY) - 6 : barTop - 5;

                      return (
                        <g key={`${sc.label}-labels`} className="pointer-events-none">
                          <text
                            x={barX + barW / 2}
                            y={labelBaseY - 13}
                            textAnchor="middle"
                            className="fill-[#0F172A] text-[12px] font-bold"
                            stroke="#FFFFFF"
                            strokeWidth={4}
                            strokeLinejoin="round"
                            paintOrder="stroke"
                            style={{ fontFamily: 'var(--font-mono)' }}
                          >
                            {sc.annualDisplay.replace('/yr', '')}
                          </text>
                          <text
                            x={barX + barW / 2}
                            y={labelBaseY}
                            textAnchor="middle"
                            className="fill-slate-600 text-[10px] font-semibold"
                            stroke="#FFFFFF"
                            strokeWidth={4}
                            strokeLinejoin="round"
                            paintOrder="stroke"
                            style={{ fontFamily: 'var(--font-mono)' }}
                          >
                            {roiText} ({netText})
                          </text>

                          <text
                            x={barX + barW / 2}
                            y={padTop + plotH + 22}
                            textAnchor="middle"
                            className="fill-[#0F172A] text-[12px] font-semibold"
                          >
                            {sc.shortLabel}
                          </text>
                          <text
                            x={barX + barW / 2}
                            y={padTop + plotH + 38}
                            textAnchor="middle"
                            className="fill-slate-500 text-[11px]"
                            style={{ fontFamily: 'var(--font-mono)' }}
                          >
                            {sc.volumePerMonth}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                {/* Scenario comparison compact strip below chart */}
                <div className="mt-4 pt-4 border-t border-[#E2E8F0] grid grid-cols-3 gap-2 text-center">
                  {scenarioList.map((sc, idx) => (
                    <div key={sc.label} className="space-y-0.5">
                      <span className="text-[11px] font-semibold text-slate-500 block">
                        {sc.shortLabel} ({sc.volumePerMonth})
                      </span>
                      <span
                        className={`font-mono text-xs sm:text-sm font-bold tabular-nums block ${
                          idx === 1
                            ? 'text-[#0D9488]'
                            : idx === 2
                            ? 'text-[#059669]'
                            : 'text-[#0F172A]'
                        }`}
                      >
                        {isAdvance ? sc.roiAdvance : sc.roiStandard} ROI
                      </span>
                      {sc.secondaryDisplay && (
                        <span className="text-[10px] font-mono text-slate-500 block">
                          ({sc.secondaryDisplay})
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Growth Levers & Cumulative Ramp */}
              <div className="lg:col-span-5 flex flex-col gap-4">
                <div className="rounded-2xl bg-white border border-[#E2E8F0] p-5 sm:p-6 flex-1 space-y-4">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#0D9488]" />
                    <h4 className="font-sans font-semibold text-sm sm:text-base text-[#0F172A]">
                      {activeNiche.leverHeading}
                    </h4>
                  </div>

                  <ul className="space-y-3 text-sm text-slate-700 leading-relaxed">
                    {activeNiche.levers.map((lever) => (
                      <li key={lever} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-1" />
                        <span>{lever}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Scenario quick summary */}
                  <div className="pt-4 mt-4 border-t border-[#E2E8F0] space-y-2.5">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-slate-500 block">
                      Annual Net Over {activePlan.shortTag}
                    </span>
                    <div className="space-y-1.5 text-xs sm:text-sm font-mono tabular-nums">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-sans text-slate-600">
                          Conservative ({activeNiche.scenarios.conservative.volumePerMonth})
                        </span>
                        <span className="font-semibold text-[#0F172A]">
                          {activeNiche.scenarios.conservative.annualDisplay} ·{' '}
                          {activeNiche.scenarios.conservative.roiAdvance} Adv /{' '}
                          {activeNiche.scenarios.conservative.roiStandard} Std
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-sans text-slate-600 font-medium">
                          Realistic ({activeNiche.scenarios.realistic.volumePerMonth})
                        </span>
                        <span className="font-bold text-[#0D9488]">
                          {activeNiche.scenarios.realistic.annualDisplay} ({activeRealisticNet})
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-sans text-slate-600">
                          High-Growth ({activeNiche.scenarios.highGrowth.volumePerMonth})
                        </span>
                        <span className="font-semibold text-[#059669]">
                          {activeNiche.scenarios.highGrowth.annualDisplay} ·{' '}
                          {activeNiche.scenarios.highGrowth.roiAdvance} Adv /{' '}
                          {activeNiche.scenarios.highGrowth.roiStandard} Std
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 12-Month Cumulative Ramp Highlight (Orthopedics & Joint Replacement) */}
                {activeNiche.rampHighlight && (
                  <div className="rounded-2xl bg-[#0F172A] text-white p-5 sm:p-6 space-y-3 border border-[#0F172A]">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#5EEAD4]">
                      <Layers className="w-4 h-4" />
                      <span>{activeNiche.rampHighlight.title}</span>
                    </div>
                    <div className="flex flex-col gap-2.5 text-sm">
                      {activeNiche.rampHighlight.steps.map((step, i) => (
                        <div key={step.marker} className="flex items-center gap-3">
                          <span
                            className={`font-mono text-xs font-bold px-2 py-0.5 rounded min-w-[66px] text-center shrink-0 ${
                              i === 1
                                ? 'bg-[#10B981] text-[#0F172A]'
                                : 'bg-white/10 text-[#5EEAD4]'
                            }`}
                          >
                            {step.marker}
                          </span>
                          <span className="text-slate-200 text-xs sm:text-sm">
                            {step.detail}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* 3. ALL 5 NICHES QUICK-COMPARE TABLE */}
        <div className="rounded-3xl bg-[#F8FAFC] border border-[#E2E8F0] overflow-hidden mb-10">
          <div className="px-6 py-5 border-b border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-white">
            <div>
              <h3 className="text-lg sm:text-xl font-serif font-bold text-[#0F172A]">
                All 5 Specialties Quick-Compare
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Showing metrics for{' '}
                <strong className="text-[#0F172A]">
                  {activePlan.name} ({activePlan.priceDisplay})
                </strong>{' '}
                · Click any row to spotlight
              </p>
            </div>
            <span className="text-xs font-mono text-slate-500">
              Excl. 18% GST &amp; ad spend
            </span>
          </div>

          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[760px] text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[11px] font-semibold uppercase tracking-[0.06em] text-slate-500">
                  <th className="py-3.5 px-6">Niche</th>
                  <th className="py-3.5 px-4">Avg Case</th>
                  <th className="py-3.5 px-4">Break-Even / Mo</th>
                  <th className="py-3.5 px-4">Realistic 12-Mo Revenue</th>
                  <th className="py-3.5 px-4">High-Growth 12-Mo Revenue</th>
                  <th className="py-3.5 px-6 text-right">ROI Multiple (Realistic)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] text-sm">
                {NICHE_DATA.map((niche) => {
                  const isActiveRow = niche.id === activeNicheId;
                  const be = isAdvance
                    ? niche.breakEvenAdvance
                    : niche.breakEvenStandard;
                  const roi = isAdvance
                    ? niche.scenarios.realistic.roiAdvance
                    : niche.scenarios.realistic.roiStandard;
                  const highRoi = isAdvance
                    ? niche.scenarios.highGrowth.roiAdvance
                    : niche.scenarios.highGrowth.roiStandard;

                  return (
                    <tr
                      key={niche.id}
                      onClick={() => setActiveNicheId(niche.id)}
                      className={`cursor-pointer transition-colors ${
                        isActiveRow
                          ? 'bg-[#0D9488]/[0.07]'
                          : 'bg-white hover:bg-[#F8FAFC]'
                      }`}
                    >
                      <td className="py-4 px-6 font-semibold text-[#0F172A] whitespace-nowrap">
                        <span className="inline-flex items-center gap-2">
                          {isActiveRow && (
                            <span
                              className="w-2 h-2 rounded-full bg-[#0D9488] shrink-0"
                              aria-hidden="true"
                            />
                          )}
                          <span>{niche.fullName}</span>
                        </span>
                      </td>
                      <td className="py-4 px-4 font-mono tabular-nums text-slate-700 whitespace-nowrap">
                        {niche.avgCaseValueDisplay}
                      </td>
                      <td className="py-4 px-4 font-mono tabular-nums text-[#0D9488] font-semibold whitespace-nowrap">
                        {be}
                      </td>
                      <td className="py-4 px-4 font-mono tabular-nums text-[#0F172A] font-semibold whitespace-nowrap">
                        {niche.scenarios.realistic.annualDisplay}{' '}
                        <span className="text-xs font-normal text-slate-500">
                          ({niche.scenarios.realistic.volumePerMonth})
                        </span>
                      </td>
                      <td className="py-4 px-4 font-mono tabular-nums text-[#059669] font-semibold whitespace-nowrap">
                        {niche.scenarios.highGrowth.annualDisplay}{' '}
                        <span className="text-xs font-normal text-slate-500">
                          ({highRoi})
                        </span>
                      </td>
                      <td className="py-4 px-6 font-mono tabular-nums font-bold text-[#0F172A] text-right whitespace-nowrap">
                        {roi}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* 4. 4-STEP 12-MONTH TIMELINE STRIP */}
        <div className="mb-10">
          <div className="text-center mb-6">
            <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#0D9488]">
              Compounding Growth Roadmap
            </span>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#0F172A] mt-1">
              How Momentum Builds Across 12 Months
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
            {TIMELINE_STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.period}
                  className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-5 flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                        {step.period}
                      </span>
                      <span className="w-8 h-8 rounded-lg bg-white border border-[#E2E8F0] flex items-center justify-center text-[#0D9488] shrink-0">
                        <Icon className="w-4 h-4" />
                      </span>
                    </div>
                    <h4 className="font-serif font-bold text-lg text-[#0F172A] leading-snug">
                      {step.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-[#E2E8F0] font-mono text-[11px] font-semibold text-slate-400">
                    Phase 0{idx + 1}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 5. BOTTOM CTA & DISCLAIMER */}
        <div className="rounded-3xl bg-[#0F172A] text-white p-6 lg:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#5EEAD4] block">
              Live Verification Call
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white leading-tight">
              Ready to test our AI Front Desk live?
            </h3>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Hear our trilingual AI receptionist handle a real after-hours inquiry for{' '}
              {activeNiche.fullName} and review your 12-month ROI blueprint.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() =>
                navigate('/contact', {
                  notes: `Requested Live 8:42 PM Secret-Shopper Audit · Specialty: ${activeNiche.fullName} · Plan: ${activePlan.name} (${activePlan.priceDisplay})`,
                })
              }
              className="group min-h-[48px] px-6 py-3.5 rounded-xl bg-[#0D9488] hover:bg-[#10B981] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors shadow-md cursor-pointer whitespace-nowrap"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Book 8:42 PM Secret-Shopper Audit</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>

            <a
              href="mailto:hello@clinicgrowthhelpers.com"
              className="min-h-[48px] px-5 py-3.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-white border border-white/15 font-medium text-sm inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
            >
              <Mail className="w-4 h-4 text-[#5EEAD4]" />
              <span>hello@clinicgrowthhelpers.com</span>
            </a>
          </div>
        </div>

        {/* Subtle Footnote Disclaimer */}
        <p className="mt-6 text-center text-xs text-slate-500 leading-relaxed max-w-4xl mx-auto">
          Projections are illustrative financial models based on 2026 Indian healthcare benchmarks (excl. 18% GST &amp; direct ad spend), not guaranteed outcomes. Actual results vary by location, reputation, clinical eligibility, and consultation conversion.
        </p>
      </div>
    </section>
  );
};
