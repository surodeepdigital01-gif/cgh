import React from 'react';
import { Sparkles } from 'lucide-react';
import { PricingExperience, PRICING_WEBHOOK_URL } from './PricingExperience.tsx';

export { PRICING_WEBHOOK_URL };

export const PricingSection: React.FC = () => {
  return (
    <section
      id="pricing"
      className="scroll-mt-24 py-16 md:py-20 lg:py-24 bg-[#F7F3E9] text-[#070D1A] border-t border-[#070D1A]/10"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#070D1A]/5 border border-[#070D1A]/15 label-eyebrow text-[#0F8F83] mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#14B8A6]" />
            <span>Turnkey Engagement &amp; Ownership</span>
          </div>

          <h2 className="text-[clamp(2rem,3.5vw,3rem)] leading-[1.18] tracking-[-0.01em] font-serif font-bold text-[#070D1A]">
            Predictable Investment. 100% Asset Ownership.
          </h2>

          <p className="text-[#070D1A]/75 text-base sm:text-lg mt-4 leading-[1.6] max-w-[65ch] mx-auto font-sans">
            One all-inclusive 12-month Revenue Dominance System for all 5 high-ticket specialties — combining a 24/7 AI Front Desk, paid patient acquisition, and 100% permanent clinic asset ownership.
          </p>
        </div>

        {/* Single Flagship Revenue Dominance System Pricing Card + 12-Month Timeline + ROI Break-Even */}
        <PricingExperience />
      </div>
    </section>
  );
};
