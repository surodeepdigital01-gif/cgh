import React, { useState, useId } from 'react';
import { motion } from 'motion/react';
import { useRouter } from '../router/Router.tsx';
import { Calculator as CalcIcon, ArrowRight, ShieldAlert, TrendingDown, Sparkles } from 'lucide-react';

interface CalculatorProps {
  embedded?: boolean;
}

export const Calculator: React.FC<CalculatorProps> = ({ embedded = false }) => {
  const { navigate } = useRouter();
  const missedPerDayId = useId();
  const avgLtvId = useId();
  const conversionRateId = useId();

  const [missedPerDay, setMissedPerDay] = useState<number>(10);
  const [avgLtv, setAvgLtv] = useState<number>(15000);
  const [conversionRate, setConversionRate] = useState<number>(30);

  // Calculations
  const totalMissedMonthly = missedPerDay * 30;
  const lostPatientsMonthly = Math.max(1, Math.round(totalMissedMonthly * (conversionRate / 100)));
  const monthlyLeak = lostPatientsMonthly * avgLtv;
  const annualizedLeak = monthlyLeak * 12;

  const formatINR = (val: number): string => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const handleRecoverAction = () => {
    if (embedded && typeof document !== 'undefined') {
      const target = document.getElementById('book-audit');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    navigate('/contact', {
      monthlyPatients: lostPatientsMonthly.toString(),
      avgTicket: avgLtv.toString(),
      estimatedRecovery: monthlyLeak.toString(),
    });
  };

  return (
    <div id="leak-calculator" className={`scroll-mt-24 w-full ${embedded ? '' : 'max-w-5xl mx-auto'}`}>
      <div className="bg-[#111B2E]/95 backdrop-blur-xl rounded-3xl border border-white/10 shadow-[0_24px_60px_rgba(3,7,18,0.55)] overflow-hidden text-[#FAF8F5]">
        {/* Header Bar */}
        <div className="px-6 py-5 sm:px-8 sm:py-6 border-b border-white/10 bg-[#0B1324] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#14B8A6] mb-1">
              <CalcIcon className="w-4 h-4 text-[#14B8A6]" />
              <span>Interactive Practice Leak Simulator</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#FAF8F5] tracking-tight">
              Calculate Your Monthly Revenue Leak
            </h3>
          </div>
          <span className="text-xs font-mono text-[#FAF8F5]/65 border border-white/15 bg-white/[0.04] px-3 py-1.5 rounded-lg self-start sm:self-auto whitespace-nowrap">
            India Private OPD Benchmark
          </span>
        </div>

        {/* Body Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-8 lg:p-10 items-stretch">
          {/* Left: 3 Sliders */}
          <div className="lg:col-span-7 space-y-7 flex flex-col justify-center">
            {/* Slider 1: Missed Calls / Late WhatsApp Inquiries per Day */}
            <div className="space-y-3">
              <div className="flex flex-wrap justify-between items-center gap-2">
                <label htmlFor={missedPerDayId} className="text-sm sm:text-base font-semibold text-[#FAF8F5]">
                  1. Missed Calls / Late WhatsApp Inquiries per Day
                </label>
                <span className="font-mono tabular-nums font-bold text-sm text-[#14B8A6] bg-[#14B8A6]/15 border border-[#14B8A6]/30 px-3 py-1 rounded-lg">
                  {missedPerDay} / day
                </span>
              </div>
              <input
                id={missedPerDayId}
                type="range"
                min={3}
                max={40}
                step={1}
                value={missedPerDay}
                onChange={(e) => setMissedPerDay(Number(e.target.value))}
                className="cgh-slider w-full"
              />
              <div className="flex justify-between text-[11px] font-mono tabular-nums text-[#FAF8F5]/50">
                <span>3 / day</span>
                <span>20 / day</span>
                <span>40 / day</span>
              </div>
            </div>

            {/* Slider 2: Average Patient Value / Treatment LTV */}
            <div className="space-y-3">
              <div className="flex flex-wrap justify-between items-center gap-2">
                <label htmlFor={avgLtvId} className="text-sm sm:text-base font-semibold text-[#FAF8F5]">
                  2. Average Patient Value / Treatment LTV
                </label>
                <span className="font-mono tabular-nums font-bold text-sm text-[#14B8A6] bg-[#14B8A6]/15 border border-[#14B8A6]/30 px-3 py-1 rounded-lg">
                  {formatINR(avgLtv)}
                </span>
              </div>
              <input
                id={avgLtvId}
                type="range"
                min={3000}
                max={100000}
                step={500}
                value={avgLtv}
                onChange={(e) => setAvgLtv(Number(e.target.value))}
                className="cgh-slider w-full"
              />
              <div className="flex justify-between text-[11px] font-mono tabular-nums text-[#FAF8F5]/50">
                <span>₹3,000</span>
                <span>₹50,000</span>
                <span>₹1,00,000</span>
              </div>
            </div>

            {/* Slider 3: Expected Booking Conversion Rate */}
            <div className="space-y-3">
              <div className="flex flex-wrap justify-between items-center gap-2">
                <label htmlFor={conversionRateId} className="text-sm sm:text-base font-semibold text-[#FAF8F5]">
                  3. Expected Booking Conversion Rate
                </label>
                <span className="font-mono tabular-nums font-bold text-sm text-[#14B8A6] bg-[#14B8A6]/15 border border-[#14B8A6]/30 px-3 py-1 rounded-lg">
                  {conversionRate}%
                </span>
              </div>
              <input
                id={conversionRateId}
                type="range"
                min={15}
                max={50}
                step={1}
                value={conversionRate}
                onChange={(e) => setConversionRate(Number(e.target.value))}
                className="cgh-slider w-full"
              />
              <div className="flex justify-between text-[11px] font-mono tabular-nums text-[#FAF8F5]/50">
                <span>15% (Conservative)</span>
                <span>30% (Clinic Avg)</span>
                <span>50% (High-Intent)</span>
              </div>
            </div>
          </div>

          {/* Right: Live Output Card */}
          <div className="lg:col-span-5 bg-[#070D1A] rounded-2xl border border-white/10 p-6 sm:p-7 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-xs font-mono uppercase tracking-widest text-[#14B8A6] flex items-center gap-1.5">
                  <TrendingDown className="w-4 h-4" />
                  <span>Live Leakage Estimate</span>
                </span>
                <span className="text-[11px] font-mono text-[#FAF8F5]/55 tabular-nums">
                  {totalMissedMonthly} inquiries/mo
                </span>
              </div>

              {/* Primary Monthly Revenue Leak */}
              <div className="p-4 sm:p-5 rounded-xl bg-[#111B2E] border border-[#14B8A6]/30">
                <span className="text-xs font-sans text-[#FAF8F5]/65 block mb-1">
                  Estimated Monthly Revenue Leak
                </span>
                <p className="text-3xl sm:text-4xl font-mono font-bold tabular-nums text-[#14B8A6] tracking-tight">
                  {formatINR(monthlyLeak)}
                </p>
                <p className="text-xs text-[#FAF8F5]/75 mt-2 flex items-center gap-1.5 font-sans">
                  <Sparkles className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
                  <span>
                    <strong className="font-mono tabular-nums text-[#FAF8F5]">{lostPatientsMonthly}</strong> lost patients / month at {conversionRate}% booking rate
                  </span>
                </p>
              </div>

              {/* Secondary Breakdown */}
              <div className="space-y-2.5 text-sm">
                <div className="flex items-center justify-between py-2 border-b border-white/10">
                  <span className="text-[#FAF8F5]/70">Lost Patients / Month</span>
                  <span className="font-mono font-bold tabular-nums text-[#FAF8F5]">
                    {lostPatientsMonthly} patients
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-white/10">
                  <span className="text-[#FAF8F5]/70">Annualized Practice Leak</span>
                  <span className="font-mono font-bold tabular-nums text-[#FAF8F5] text-base">
                    {formatINR(annualizedLeak)}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.99 }}
                onClick={handleRecoverAction}
                className="w-full min-h-[48px] px-5 py-3.5 rounded-xl bg-[#14B8A6] hover:bg-[#10B981] text-[#070D1A] font-semibold text-sm flex items-center justify-center gap-2 transition-colors shadow-[0_8px_24px_rgba(20,184,166,0.25)] cursor-pointer"
              >
                <span className="tabular-nums">Recover My {formatINR(monthlyLeak)} Monthly Leak</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </motion.button>

              <div className="flex items-start gap-2 text-[11px] text-[#FAF8F5]/55 leading-relaxed">
                <ShieldAlert className="w-3.5 h-3.5 text-[#14B8A6] shrink-0 mt-0.5" />
                <span>
                  Illustrative estimate based on your inputs, not a guarantee of patient volume or clinic revenue.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
