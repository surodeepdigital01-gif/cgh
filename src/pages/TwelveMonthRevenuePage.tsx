import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  TrendingUp,
  BarChart3,
  CheckCircle2,
  Layers,
  PhoneCall,
  Lock,
  Rocket,
  Megaphone,
  Activity,
  Award,
} from 'lucide-react';
import { Link, useRouter } from '../router/Router.tsx';
import { REVENUE_BENCHMARKS } from '../data/revenueBenchmarks.ts';
import { trackEvent } from '../utils/analytics.ts';

const TIMELINE_STEPS = [
  {
    period: 'Month 1',
    title: '14-Day Turnkey Launch',
    description:
      'Authority site, official Meta WhatsApp Cloud API & trilingual AI receptionist go live.',
    icon: Rocket,
  },
  {
    period: 'Months 2–3',
    title: 'Paid Acquisition & Day-90 Audit',
    description:
      'High-intent Search & Meta funnels ramp up with verified call/booking attribution.',
    icon: Megaphone,
  },
  {
    period: 'Months 4–6',
    title: 'Compounding SEO & Lower CAC',
    description:
      'Local Map Pack rankings, reviews, and doctor authority reels drive organic inquiries.',
    icon: Activity,
  },
  {
    period: 'Months 7–12',
    title: 'Market Dominance',
    description:
      'Automated recalls, repeat referrals & predictable monthly high-ticket case flow.',
    icon: Award,
  },
];

export const TwelveMonthRevenuePage: React.FC = () => {
  const { navigate, query } = useRouter();

  const resolveNicheId = (candidate?: string) =>
    REVENUE_BENCHMARKS.some((n) => n.id === candidate)
      ? (candidate as string)
      : REVENUE_BENCHMARKS[0].id;

  const [activeNicheId, setActiveNicheId] = useState<string>(() =>
    resolveNicheId(query.niche)
  );
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);

  useEffect(() => {
    if (query.niche && REVENUE_BENCHMARKS.some((n) => n.id === query.niche)) {
      setActiveNicheId(query.niche);
    }
  }, [query.niche]);

  const activeNiche =
    REVENUE_BENCHMARKS.find((n) => n.id === activeNicheId) ||
    REVENUE_BENCHMARKS[0];

  const scenarioList = [
    activeNiche.scenarios.conservative,
    activeNiche.scenarios.realistic,
    activeNiche.scenarios.highGrowth,
  ];

  // Dynamic chart Y-axis ceiling for clean vertical balance
  const maxLakhs = activeNiche.scenarios.highGrowth.annualLakhs;
  const yCeiling = maxLakhs > 100 ? 150 : maxLakhs > 80 ? 100 : 90;
  const yTicks =
    yCeiling === 150
      ? [0, 30, 60, 90, 120, 150]
      : yCeiling === 100
      ? [0, 20, 40, 60, 80, 100]
      : [0, 18, 36, 54, 72, 90];

  // Inline SVG bar chart geometry (pure revenue bars, no reference line)
  const svgWidth = 620;
  const svgHeight = 310;
  const padLeft = 58;
  const padRight = 28;
  const padTop = 44;
  const padBottom = 56;
  const plotW = svgWidth - padLeft - padRight;
  const plotH = svgHeight - padTop - padBottom;

  const valToY = (lakhs: number) =>
    padTop + plotH - (lakhs / yCeiling) * plotH;

  return (
    <div className="w-full bg-white text-[#0F172A]">
      {/* 1. Page Header & Back Link */}
      <section className="bg-[#070D1A] text-[#FAF8F5] pt-20 pb-10 sm:pt-24 sm:pb-12 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#5EEAD4] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>

          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#14B8A6]">
              <TrendingUp className="w-4 h-4" />
              <span>12-Month Future Revenue Projection</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#FAF8F5] tracking-[-0.01em] leading-[1.12]">
              Your Clinic&apos;s Next 12 Months of Growth
            </h1>

            <p className="text-[#FAF8F5]/75 text-base sm:text-lg leading-[1.6] max-w-[65ch] font-sans">
              Modeled incremental patient revenue based on 2026 Kolkata &amp; Indian specialty clinic benchmarks.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Interactive Specialty Tabs */}
          <div
            role="tablist"
            aria-label="Select Clinic Specialty"
            className="flex items-center sm:flex-wrap sm:justify-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0"
          >
            {REVENUE_BENCHMARKS.map((niche) => {
              const isSelected = niche.id === activeNicheId;
              return (
                <button
                  key={niche.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveNicheId(niche.id);
                    trackEvent('revenue_tab_click', { niche: niche.id });
                  }}
                  className={`relative min-h-[42px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] ${
                    isSelected
                      ? 'text-white'
                      : 'bg-[#F8FAFC] text-slate-700 border border-[#E2E8F0] hover:border-[#0D9488]/40 hover:text-[#0F172A]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="twelve-month-niche-tab"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 bg-[#0D9488] rounded-xl shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{niche.tabLabel}</span>
                </button>
              );
            })}
          </div>

          {/* 2. Active Specialty Spotlight Card (4 Pure Growth KPI Cards) */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeNiche.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: 'easeOut' }}
              className="rounded-3xl bg-[#F8FAFC] border border-[#E2E8F0] p-6 lg:p-8 shadow-sm space-y-8"
            >
              {/* Spotlight Heading */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#0D9488] block mb-1.5">
                    Specialty Growth Model
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0F172A] leading-tight">
                    {activeNiche.fullName}
                  </h2>
                </div>
                <p className="text-xs text-slate-500 font-medium">
                  Incremental annual patient revenue potential (2026 benchmarks)
                </p>
              </div>

              {/* 4 Clean Growth KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
                    Extra Cases / Mo (Realistic)
                  </span>
                  <p className="mt-2 font-mono text-2xl sm:text-3xl font-bold text-[#0D9488] tabular-nums">
                    {activeNiche.realisticExtraPerMonth}
                  </p>
                  <span className="mt-1 text-xs text-slate-500 block font-mono tabular-nums">
                    {activeNiche.realisticExtraPerYear}
                  </span>
                </div>

                <div className="rounded-2xl bg-white border border-[#0D9488]/40 p-5 shadow-xs">
                  <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#0D9488] block">
                    Realistic 12-Mo Revenue
                  </span>
                  <p className="mt-2 font-mono text-2xl sm:text-3xl font-bold text-[#0F172A] tabular-nums">
                    {activeNiche.scenarios.realistic.annualDisplay}
                  </p>
                  <span className="mt-1 text-xs text-slate-500 block font-mono tabular-nums">
                    {activeNiche.scenarios.realistic.extraVolumeSublabel}
                  </span>
                </div>

                <div className="rounded-2xl bg-[#0F172A] border border-[#0F172A] p-5 text-white">
                  <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#5EEAD4] block">
                    High-Growth Potential
                  </span>
                  <p className="mt-2 font-mono text-2xl sm:text-3xl font-bold text-white tabular-nums">
                    {activeNiche.scenarios.highGrowth.annualDisplay}
                  </p>
                  <span className="mt-1 text-xs text-slate-300 block font-mono tabular-nums">
                    {activeNiche.scenarios.highGrowth.extraVolumeSublabel}
                  </span>
                </div>
              </div>

              {/* 3. Bar Chart (3 Bars Only — NO Reference Line) + 4. Key Growth Levers */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                {/* Left: 3-Tier Pure Clinic Revenue Bar Chart */}
                <div className="lg:col-span-7 rounded-2xl bg-white border border-[#E2E8F0] p-5 sm:p-6 flex flex-col">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="w-4 h-4 text-[#0D9488]" />
                      <h3 className="font-sans font-semibold text-sm sm:text-base text-[#0F172A]">
                        12-Month Scenario Comparison
                      </h3>
                    </div>
                    <span className="text-[11px] font-mono text-slate-500">
                      Extra Clinic Revenue (₹ Lakhs / Yr)
                    </span>
                  </div>

                  <div className="w-full min-w-0 h-[260px] sm:h-[300px] lg:h-[320px] flex items-center justify-center">
                    <svg
                      viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                      className="w-full h-full max-w-full"
                      preserveAspectRatio="xMidYMid meet"
                      role="img"
                      aria-label={`12-month projected incremental revenue bar chart for ${activeNiche.fullName}`}
                    >
                      <defs>
                        <linearGradient id="growth-bar-conservative" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#94A3B8" />
                          <stop offset="100%" stopColor="#64748B" />
                        </linearGradient>
                        <linearGradient id="growth-bar-realistic" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#14B8A6" />
                          <stop offset="100%" stopColor="#0D9488" />
                        </linearGradient>
                        <linearGradient id="growth-bar-high" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#10B981" />
                          <stop offset="100%" stopColor="#047857" />
                        </linearGradient>
                      </defs>

                      {/* Grid lines & Y-axis labels */}
                      {yTicks.map((tick) => {
                        const y = valToY(tick);
                        return (
                          <g key={tick}>
                            <line
                              x1={padLeft}
                              y1={y}
                              x2={svgWidth - padRight}
                              y2={y}
                              stroke="#E2E8F0"
                              strokeDasharray={tick === 0 ? undefined : '4 4'}
                              strokeWidth={tick === 0 ? 1.5 : 1}
                            />
                            <text
                              x={padLeft - 10}
                              y={y + 4}
                              textAnchor="end"
                              fill="#64748B"
                              fontSize="11"
                              fontFamily="monospace"
                            >
                              {tick >= 100
                                ? `₹${(tick / 100).toFixed(1)}Cr`
                                : `₹${tick}L`}
                            </text>
                          </g>
                        );
                      })}

                      {/* 3 Pure Clinic Revenue Bars */}
                      {scenarioList.map((sc, i) => {
                        const slotW = plotW / 3;
                        const barW = Math.min(96, slotW * 0.56);
                        const x = padLeft + i * slotW + (slotW - barW) / 2;
                        const y = valToY(sc.annualLakhs);
                        const h = Math.max(4, padTop + plotH - y);
                        const centerX = x + barW / 2;
                        const fillId =
                          i === 0
                            ? 'url(#growth-bar-conservative)'
                            : i === 1
                            ? 'url(#growth-bar-realistic)'
                            : 'url(#growth-bar-high)';
                        const isHovered = hoveredBar === i;

                        return (
                          <g
                            key={sc.label}
                            onMouseEnter={() => setHoveredBar(i)}
                            onMouseLeave={() => setHoveredBar(null)}
                            className="cursor-pointer"
                          >
                            <motion.rect
                              x={x}
                              width={barW}
                              rx={10}
                              initial={{ y: padTop + plotH, height: 0 }}
                              animate={{ y, height: h }}
                              transition={{
                                duration: 0.48,
                                delay: i * 0.08,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              fill={fillId}
                              opacity={
                                hoveredBar === null || isHovered ? 1 : 0.72
                              }
                            />
                            {/* White halo revenue value above bar */}
                            <text
                              x={centerX}
                              y={Math.max(18, y - 10)}
                              textAnchor="middle"
                              fill="#0F172A"
                              stroke="#FFFFFF"
                              strokeWidth={5}
                              strokeLinejoin="round"
                              paintOrder="stroke"
                              fontSize="13"
                              fontWeight="700"
                              fontFamily="monospace"
                            >
                              {sc.annualDisplay}
                            </text>
                            {/* Scenario label */}
                            <text
                              x={centerX}
                              y={padTop + plotH + 22}
                              textAnchor="middle"
                              fill="#0F172A"
                              fontSize="12.5"
                              fontWeight="600"
                              fontFamily="sans-serif"
                            >
                              {sc.shortLabel}
                            </text>
                            {/* Monthly volume label */}
                            <text
                              x={centerX}
                              y={padTop + plotH + 39}
                              textAnchor="middle"
                              fill="#64748B"
                              fontSize="11"
                              fontFamily="monospace"
                            >
                              {sc.volumePerMonth}
                            </text>
                          </g>
                        );
                      })}
                    </svg>
                  </div>

                  {/* Clean scenario strip under chart (NO ROI / NO net over) */}
                  <div className="mt-4 pt-4 border-t border-[#E2E8F0] grid grid-cols-3 gap-3 text-center">
                    {scenarioList.map((sc) => (
                      <div key={sc.label} className="space-y-0.5">
                        <span className="text-[11px] font-semibold text-slate-500 block">
                          {sc.shortLabel}
                        </span>
                        <span className="font-mono text-sm font-bold text-[#0F172A] tabular-nums block">
                          {sc.annualDisplay}
                        </span>
                        <span className="text-[11px] text-[#0D9488] font-mono block">
                          {sc.volumePerMonth}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right: Key Growth Levers & 12-Month Cumulative Ramp Highlight */}
                <div className="lg:col-span-5 flex flex-col gap-5">
                  <div className="rounded-2xl bg-white border border-[#E2E8F0] p-5 sm:p-6 flex-1 space-y-5">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#0D9488] block mb-2">
                        {activeNiche.leverHeading}
                      </span>
                      <ul className="space-y-3 text-sm text-slate-700 leading-relaxed">
                        {activeNiche.levers.map((lever) => (
                          <li key={lever} className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                            <span>{lever}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Pure annual clinic revenue totals */}
                    <div className="pt-4 border-t border-[#E2E8F0] space-y-2.5">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-slate-500 block">
                        Projected Annual Clinic Revenue Totals
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {scenarioList.map((sc, i) => (
                          <div
                            key={sc.label}
                            className={`rounded-xl p-3 border text-center ${
                              i === 1
                                ? 'bg-[#0D9488]/[0.07] border-[#0D9488]/30'
                                : 'bg-[#F8FAFC] border-[#E2E8F0]'
                            }`}
                          >
                            <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 block">
                              {sc.shortLabel}
                            </span>
                            <span className="mt-1 font-mono text-sm font-bold text-[#0F172A] tabular-nums block">
                              {sc.annualDisplay}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Dark 12-Month Cumulative Ramp Highlight Box */}
                  <div className="rounded-2xl bg-[#0F172A] text-white p-5 sm:p-6 border border-[#0D9488]/35 space-y-4">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.08em] text-[#5EEAD4]">
                      <Layers className="w-4 h-4 text-[#14B8A6]" />
                      <span>12-Month Cumulative Ramp Highlight</span>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-white/10 text-[#5EEAD4] shrink-0">
                          M1
                        </span>
                        <p className="text-sm text-slate-200 leading-snug pt-0.5">
                          Turnkey launch &amp; 24/7 AI Front Desk live
                        </p>
                      </div>

                      <div className="flex items-start gap-3">
                        <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-[#0D9488]/30 text-[#5EEAD4] shrink-0">
                          M5
                        </span>
                        <p className="text-sm text-slate-200 leading-snug pt-0.5">
                          Full booking velocity reached
                        </p>
                      </div>

                      <div className="flex items-start gap-3">
                        <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-[#10B981]/25 text-[#6EE7B7] shrink-0">
                          M12
                        </span>
                        <p className="text-sm text-slate-200 leading-snug pt-0.5">
                          <strong className="text-white font-mono">
                            {activeNiche.realisticAnnualShort}
                          </strong>{' '}
                          cumulative realistic extra revenue
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* 5. All 5 Specialties Quick-Compare Table (Growth Only) */}
          <div className="rounded-3xl bg-[#F8FAFC] border border-[#E2E8F0] overflow-hidden">
            <div className="px-6 py-5 border-b border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-white">
              <div>
                <h3 className="text-lg sm:text-xl font-serif font-bold text-[#0F172A]">
                  All 5 Specialties Quick-Compare
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Click any specialty row to spotlight its 12-month growth curve above
                </p>
              </div>
              <span className="text-xs font-mono text-slate-500">
                2026 Indian Clinic Benchmarks
              </span>
            </div>

            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[820px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[11px] font-semibold uppercase tracking-[0.06em] text-slate-500">
                    <th className="py-3.5 px-6">Niche</th>
                    <th className="py-3.5 px-4">Avg Case</th>
                    <th className="py-3.5 px-4">Extra Cases / Mo (Realistic)</th>
                    <th className="py-3.5 px-4">Conservative (12 Mo)</th>
                    <th className="py-3.5 px-4">Realistic (12 Mo)</th>
                    <th className="py-3.5 px-6 text-right">High-Growth (12 Mo)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] text-sm">
                  {REVENUE_BENCHMARKS.map((niche) => {
                    const isActiveRow = niche.id === activeNicheId;
                    return (
                      <tr
                        key={niche.id}
                        onClick={() => {
                          setActiveNicheId(niche.id);
                          trackEvent('revenue_tab_click', { niche: niche.id, source: 'table' });
                        }}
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
                        <td className="py-4 px-4 font-mono text-slate-700 tabular-nums whitespace-nowrap">
                          {niche.avgCaseValueDisplay}
                        </td>
                        <td className="py-4 px-4 font-mono font-semibold text-[#0D9488] tabular-nums whitespace-nowrap">
                          {niche.realisticExtraPerMonth}
                        </td>
                        <td className="py-4 px-4 font-mono text-slate-700 tabular-nums whitespace-nowrap">
                          {niche.scenarios.conservative.annualDisplay} ({niche.scenarios.conservative.volumePerMonth})
                        </td>
                        <td className="py-4 px-4 font-mono font-bold text-[#0F172A] tabular-nums whitespace-nowrap">
                          {niche.scenarios.realistic.annualDisplay} ({niche.scenarios.realistic.volumePerMonth})
                        </td>
                        <td className="py-4 px-6 font-mono font-bold text-[#047857] tabular-nums text-right whitespace-nowrap">
                          {niche.scenarios.highGrowth.annualDisplay} ({niche.scenarios.highGrowth.volumePerMonth})
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* 6. Compounding Growth Roadmap (4 Phase Cards) */}
          <div className="space-y-6 pt-2">
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#0D9488] block mb-2">
                Execution Blueprint
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#0F172A]">
                Compounding Growth Roadmap
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
              {TIMELINE_STEPS.map((step) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.period}
                    className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-6 flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                          {step.period}
                        </span>
                        <div className="w-8 h-8 rounded-lg bg-[#0F172A] text-[#5EEAD4] flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                      </div>
                      <h4 className="text-lg font-serif font-bold text-[#0F172A] leading-snug">
                        {step.title}
                      </h4>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 7. Bottom CTA (Zero Price Revealed) */}
          <div className="rounded-3xl bg-[#0F172A] text-white p-6 lg:p-8 border border-[#0D9488]/35 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.08em] text-[#5EEAD4]">
                <Lock className="w-3.5 h-3.5 text-[#14B8A6]" />
                <span>Next Step</span>
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white leading-tight">
                Ready to View Your Private Annual Partnership Plan?
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Sign in on our Pricing page to unlock your clinic&apos;s full annual partnership details, or book a live 8:42 PM secret-shopper clinic audit.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => navigate('/pricing')}
                className="group min-h-[50px] px-7 py-3.5 rounded-xl bg-[#14B8A6] hover:bg-[#10B981] text-[#070D1A] font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors shadow-md cursor-pointer whitespace-nowrap"
              >
                <span>View Private Pricing (Sign In) →</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  navigate('/contact', {
                    notes: `Requested Live 8:42 PM Secret-Shopper Clinic Audit · Specialty: ${activeNiche.fullName}`,
                  })
                }
                className="min-h-[50px] px-6 py-3.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-white border border-white/15 font-medium text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
              >
                <PhoneCall className="w-4 h-4 text-[#5EEAD4]" />
                <span>Book 8:42 PM Secret-Shopper Audit</span>
              </button>
            </div>
          </div>

          {/* Footnote */}
          <p className="text-center text-xs text-slate-500 leading-relaxed max-w-4xl mx-auto">
            Projections are illustrative models based on 2026 Indian specialty clinic benchmarks, not guaranteed outcomes. Actual results vary by location, reputation, clinical eligibility, and consultation conversion.
          </p>
        </div>
      </section>
    </div>
  );
};
