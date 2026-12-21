import React from 'react';
import { siteConfig } from '../config/siteConfig.ts';
import { ShieldCheck, MapPin, Building2 } from 'lucide-react';

export const MarqueeStrip: React.FC = () => {
  const trackOne = [...siteConfig.marqueeItems, ...siteConfig.marqueeItems];
  const trackTwo = [...siteConfig.marqueeInfraItems, ...siteConfig.marqueeInfraItems];

  return (
    <section
      aria-label="Specialties and Active Clinic Deployments"
      className="bg-[#0B1324] border-y border-white/10 text-[#F7F3E9]"
    >
      {/* Dual-Track Smooth Infinite Marquee */}
      <div className="py-3.5 border-b border-white/10 overflow-hidden select-none space-y-2">
        <div className="animate-marquee-left items-center whitespace-nowrap">
          {trackOne.map((item, idx) => (
            <div key={`t1-${idx}`} className="flex items-center gap-5 mx-3">
              <span className="text-xs sm:text-sm font-medium tracking-wide text-[#FAF8F5]/90">
                {item}
              </span>
              <span className="text-[#14B8A6]" aria-hidden="true">
                •
              </span>
            </div>
          ))}
        </div>

        <div className="animate-marquee-right items-center whitespace-nowrap">
          {trackTwo.map((item, idx) => (
            <div key={`t2-${idx}`} className="flex items-center gap-5 mx-3">
              <span className="text-xs font-mono tracking-wide text-[#14B8A6]/85">
                {item}
              </span>
              <span className="text-[#F7F3E9]/30" aria-hidden="true">
                •
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Compact 5-Client Authority Proof Bar */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#14B8A6]">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>5+ Active Clinic Deployments Across India</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs font-mono text-[#F7F3E9]/75">
            <span>&lt;5s WhatsApp reply</span>
            <span aria-hidden="true">·</span>
            <span>24/7 front-desk coverage</span>
            <span aria-hidden="true">·</span>
            <span>14-Day turnkey launch</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {siteConfig.activeDeployments.map((item) => (
            <div
              key={`${item.clinic}-${item.city}`}
              className="bg-[#111B2E]/90 border border-white/10 rounded-xl px-4 py-3 flex flex-col justify-between gap-2"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#FAF8F5] truncate">
                    {item.clinic}
                  </p>
                  <p className="text-[11px] text-[#F7F3E9]/65 inline-flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-[#14B8A6] shrink-0" />
                    <span>{item.city}</span>
                  </p>
                </div>
                <Building2 className="w-3.5 h-3.5 text-[#14B8A6]/70 shrink-0 mt-0.5" />
              </div>
              <div className="pt-1.5 border-t border-white/10 flex items-center justify-between text-[11px] font-mono">
                <span className="text-[#10B981] font-bold">{item.metric}</span>
                <span className="text-[#F7F3E9]/65">{item.metricLabel}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
