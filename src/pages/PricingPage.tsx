import React, { useEffect, useRef, useState } from 'react';
import { useRouter, Link } from '../router/Router.tsx';
import { PricingExperience, PRICING_WEBHOOK_URL } from '../components/PricingExperience.tsx';
import {
  PricingUnlockGate,
  PRICING_GATE_STORAGE_KEY,
  UnlockedClinicInfo,
  readUnlockedPricingState,
} from '../components/PricingSection.tsx';
import { ShieldCheck, ArrowRight, Lock, Unlock, Receipt, RotateCcw } from 'lucide-react';

export { PRICING_WEBHOOK_URL };

export const PricingPage: React.FC = () => {
  const { navigate } = useRouter();
  const unlockedRef = useRef<HTMLDivElement>(null);
  const [unlocked, setUnlocked] = useState<UnlockedClinicInfo | null>(readUnlockedPricingState);

  useEffect(() => {
    if (unlocked) {
      try {
        window.sessionStorage.setItem(PRICING_GATE_STORAGE_KEY, JSON.stringify(unlocked));
      } catch {
        // Ignore storage errors
      }
    }
  }, [unlocked]);

  const handleUnlocked = (info: UnlockedClinicInfo) => {
    setUnlocked(info);
    setTimeout(() => {
      unlockedRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  const handleResetGate = () => {
    setUnlocked(null);
    try {
      window.sessionStorage.removeItem(PRICING_GATE_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="w-full">
      {/* Dark Navy Section Header */}
      <section className="bg-[#070D1A] text-[#FAF8F5] pt-24 pb-14 md:pt-28 md:pb-16 border-b border-white/10">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-mono font-bold uppercase tracking-widest text-[#14B8A6]">
              <span className="w-2 h-2 rounded-full bg-[#14B8A6] shrink-0" aria-hidden="true" />
              <span>12-MONTH GROWTH PARTNERSHIP • 100% CLINIC ASSET OWNERSHIP</span>
            </div>
            <h1 className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-serif font-bold text-[#FAF8F5] tracking-tight leading-[1.13]">
              Predictable Investment. Zero Heavy Upfront Shock.
            </h1>
            <p className="text-[#FAF8F5]/75 text-base sm:text-lg leading-relaxed max-w-[65ch] font-sans">
              Start with a transparent one-time setup fee and an easy monthly plan — core AI Voice Receptionist minutes and Official Meta WhatsApp Bot limits included inside every tier.
            </p>
          </div>
        </div>
      </section>

      {/* Main Warm Cream Lead-Gated Pricing Experience */}
      <section className="py-16 md:py-20 bg-[#F7F3E9] text-[#070D1A]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {!unlocked ? (
            <PricingUnlockGate onUnlocked={handleUnlocked} />
          ) : (
            <div ref={unlockedRef} className="space-y-8 scroll-mt-24">
              {/* Unlocked Confirmation Bar */}
              <div className="rounded-2xl bg-[#070D1A] text-[#FAF8F5] border border-[#14B8A6]/45 px-5 sm:px-7 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-md">
                <div className="flex items-start sm:items-center gap-3 text-sm sm:text-[15px]">
                  <span className="w-8 h-8 rounded-lg bg-[#14B8A6]/20 border border-[#14B8A6]/40 text-[#5EEAD4] flex items-center justify-center shrink-0">
                    <Unlock className="w-4 h-4" />
                  </span>
                  <p className="leading-snug">
                    <span className="font-semibold text-[#FAF8F5]">
                      Unlocked for {unlocked.clinic} — Compare all 3 turnkey plans below.
                    </span>
                    <span className="hidden sm:inline text-[#14B8A6] mx-2">|</span>
                    <span className="block sm:inline text-[#5EEAD4] font-mono text-xs sm:text-sm">
                      {unlocked.nicheLabel} · {unlocked.city}
                      {unlocked.monthlyEnquiries ? ` · ${unlocked.monthlyEnquiries}` : ''}
                    </span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleResetGate}
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#FAF8F5]/75 hover:text-[#5EEAD4] transition-colors cursor-pointer self-start md:self-auto shrink-0 whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Update Details</span>
                </button>
              </div>

              {/* Three Turnkey Plan Cards + Fair Billing Table + Trust Strip */}
              <PricingExperience
                clinicName={unlocked.clinic}
                specialtyLabel={unlocked.nicheLabel}
                city={unlocked.city}
              />
            </div>
          )}

          {/* Asset Ownership & Direct API Billing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-3xl p-7 border border-[#070D1A]/10 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#070D1A] text-[#14B8A6] flex items-center justify-center">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-serif font-bold text-[#070D1A]">
                100% Permanent Clinic Asset Ownership
              </h3>
              <p className="text-sm text-[#070D1A]/75 leading-relaxed">
                Every website domain, source code repository, official Meta WhatsApp Business API account, ad account, and patient CRM database is registered under your clinic&apos;s entity—never locked inside agency sub-accounts.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-7 border border-[#070D1A]/10 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#070D1A] text-[#14B8A6] flex items-center justify-center">
                <Receipt className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-serif font-bold text-[#070D1A]">
                Direct Pass-Through Usage &amp; Ad Billing
              </h3>
              <p className="text-sm text-[#070D1A]/75 leading-relaxed">
                Third-party Meta WhatsApp API conversations, AI Voice minutes above your included tier quota, and Google/Meta ad spends are billed cleanly at direct provider rates with zero hidden markups.
              </p>
            </div>
          </div>

          {/* 12-Month Clinic Growth Charter Banner */}
          <div className="bg-[#0B1324] text-[#FAF8F5] rounded-3xl p-7 sm:p-9 border border-[#14B8A6]/35 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#14B8A6]">
                <ShieldCheck className="w-4 h-4" />
                <span>Written Operational Target &amp; Remedy</span>
              </div>
              <h3 className="text-2xl font-serif font-bold">
                Backed by Our 12-Month Clinic Growth Charter
              </h3>
              <p className="text-sm text-[#FAF8F5]/75 leading-relaxed">
                Written baseline audit, mutual operational standards, monthly reconciliation, and zero-fee service continuation remedy across your 12-month partnership.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/12-month-growth-charter"
                className="min-h-[46px] px-6 py-3 rounded-xl bg-[#14B8A6] hover:bg-[#10B981] text-[#070D1A] font-semibold text-sm inline-flex items-center gap-2 whitespace-nowrap transition-colors"
              >
                <span>Read 12-Month Growth Charter</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="min-h-[46px] px-5 py-3 rounded-xl border border-white/20 hover:border-[#14B8A6] text-[#FAF8F5] font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                Book Strategy Call
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
