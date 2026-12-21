import React, { useState } from 'react';
import {
  TrendingUp,
  Clock,
  CalendarCheck2,
  Target,
} from 'lucide-react';
import { useRouter } from '../router/Router.tsx';
import { REVENUE_BENCHMARKS } from '../data/revenueBenchmarks.ts';

export const RevenueTeaserSection: React.FC = () => {
  const { navigate } = useRouter();
  const [selectedNicheId, setSelectedNicheId] = useState<string>(
    REVENUE_BENCHMARKS[0].id
  );

  const handleExploreClick = () => {
    navigate('/12-month-revenue', { niche: selectedNicheId });
  };

  return (
    <section
      id="revenue-prediction"
      className="scroll-mt-20 py-16 md:py-20 bg-white text-[#0F172A] border-t border-[#E2E8F0] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#0D9488] mb-3">
            <TrendingUp className="w-4 h-4" />
            <span>1-Year Clinic Growth Projection</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#0F172A] tracking-[-0.01em] leading-[1.12]">
            See Your Clinic&apos;s Next 12 Months of Revenue
          </h2>

          <p className="text-slate-600 text-base sm:text-lg mt-4 leading-[1.6] max-w-[65ch] mx-auto font-sans">
            Explore 2026 Kolkata &amp; Indian specialty clinic benchmarks to see how much extra patient revenue your clinic can unlock over the next 12 months.
          </p>

          {/* 3 Proof Stat Pills (unchanged) */}
          <div className="mt-7 inline-flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 px-4 sm:px-5 py-3 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm font-medium text-[#0F172A] max-w-full">
            <span className="inline-flex items-center gap-2 whitespace-normal sm:whitespace-nowrap">
              <Clock className="w-4 h-4 text-[#0D9488] shrink-0" />
              <span>3 of 4 bookings happen after hours</span>
            </span>
            <span className="hidden sm:inline text-slate-300" aria-hidden="true">|</span>
            <span className="inline-flex items-center gap-2 whitespace-normal sm:whitespace-nowrap">
              <CalendarCheck2 className="w-4 h-4 text-[#10B981] shrink-0" />
              <span>82% reminded appointment show-up</span>
            </span>
            <span className="hidden sm:inline text-slate-300" aria-hidden="true">|</span>
            <span className="inline-flex items-center gap-2 whitespace-normal sm:whitespace-nowrap">
              <Target className="w-4 h-4 text-[#0D9488] shrink-0" />
              <span>4x higher OPD show-up rate benchmark</span>
            </span>
          </div>
        </div>

        {/* Basic 5-Niche Snapshot Row (NO price, NO ROI, NO break-even) */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {REVENUE_BENCHMARKS.map((niche) => {
            const isSelected = niche.id === selectedNicheId;
            return (
              <button
                key={niche.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedNicheId(niche.id)}
                className={`group rounded-2xl p-5 text-left border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] ${
                  isSelected
                    ? 'bg-[#0F172A] border-[#0F172A] text-white shadow-lg shadow-[#0F172A]/10'
                    : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#0F172A] hover:border-[#0D9488]/50 hover:bg-white'
                }`}
              >
                <p
                  className={`text-sm font-semibold leading-snug ${
                    isSelected ? 'text-white' : 'text-[#0F172A]'
                  }`}
                >
                  {niche.tabLabel}
                </p>
                <p
                  className={`mt-2.5 font-mono text-xs sm:text-[13px] font-bold tabular-nums leading-snug ${
                    isSelected ? 'text-[#5EEAD4]' : 'text-[#0D9488]'
                  }`}
                >
                  {niche.rangeTeaser}
                </p>
              </button>
            );
          })}
        </div>

        {/* Primary CTA Button */}
        <div className="mt-9 text-center">
          <button
            type="button"
            onClick={handleExploreClick}
            className="group min-h-[48px] px-5 sm:px-8 py-3.5 rounded-xl bg-[#0D9488] hover:bg-[#10B981] text-white font-semibold text-sm sm:text-base inline-flex items-center justify-center gap-2 text-center transition-colors shadow-[0_10px_28px_rgba(13,148,136,0.25)] cursor-pointer max-w-full whitespace-normal sm:whitespace-nowrap"
          >
            <span>See Your 12 Months of Future Revenue →</span>
          </button>
        </div>
      </div>
    </section>
  );
};
