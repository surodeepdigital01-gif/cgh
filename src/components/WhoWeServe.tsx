import React, { useState } from 'react';
import { motion } from 'motion/react';
import { siteConfig } from '../config/siteConfig.ts';
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  HeartPulse,
  Smile,
  Activity,
  Eye,
} from 'lucide-react';
import { useRouter } from '../router/Router.tsx';

interface SpecialtyCardData {
  name: string;
  slug: string;
  path: string;
  category: string;
  description: string;
  challenge: string;
  solution: string;
}

const FILTER_OPTIONS = ['All Specialties', 'High-Volume OPD', 'Surgical & High-LTV'] as const;

export const WhoWeServe: React.FC = () => {
  const { navigate } = useRouter();
  const [selectedFilter, setSelectedFilter] = useState<string>('All Specialties');

  const specialtyBadges: Record<string, string> = {
    'ivf-fertility': 'Confidential Triage',
    dental: '24/7 Chair-Side Booking',
    'orthopaedic-physiotherapy': 'Acute Pain Pathways',
    dermatology: 'Skin & Hair Routing',
    'eye-care': 'LASIK & Cataract Funnels',
  };

  const getSpecialtyIcon = (slug: string) => {
    switch (slug) {
      case 'ivf-fertility':
        return <HeartPulse className="w-5 h-5 text-[#14B8A6]" />;
      case 'dental':
        return <Smile className="w-5 h-5 text-[#14B8A6]" />;
      case 'orthopaedic-physiotherapy':
        return <Activity className="w-5 h-5 text-[#14B8A6]" />;
      case 'dermatology':
        return <Sparkles className="w-5 h-5 text-[#14B8A6]" />;
      case 'eye-care':
      default:
        return <Eye className="w-5 h-5 text-[#14B8A6]" />;
    }
  };

  const filteredSpecialties = (siteConfig.specialties as SpecialtyCardData[]).filter((spec) =>
    selectedFilter === 'All Specialties' ? true : spec.category === selectedFilter
  );

  return (
    <section
      id="who-we-serve"
      className="scroll-mt-24 py-16 md:py-20 lg:py-24 bg-[#070D1A] text-[#FAF8F5] relative border-t border-white/10"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Interactive Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#14B8A6]/10 label-eyebrow text-[#14B8A6] border border-[#14B8A6]/25 mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#14B8A6]" />
              <span>Specialty Focus</span>
            </div>

            <h2 className="text-[clamp(2rem,3.5vw,3rem)] leading-[1.18] tracking-[-0.01em] font-serif font-bold text-[#FAF8F5]">
              Engineered for Appointment-Led Clinics
            </h2>

            <p className="text-[#FAF8F5]/75 text-base sm:text-lg mt-3 leading-[1.6] max-w-[65ch] font-sans">
              Every specialty has distinct inquiry bottlenecks. Filter by practice model to inspect our clinical workflows.
            </p>
          </div>

          {/* Filter Pills with Framer Motion layoutId */}
          <div className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-2xl bg-[#111B2E] border border-white/10 self-start lg:self-auto">
            {FILTER_OPTIONS.map((filter) => {
              const isSelected = selectedFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setSelectedFilter(filter)}
                  className={`relative px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    isSelected ? 'text-[#070D1A]' : 'text-[#FAF8F5]/75 hover:text-[#FAF8F5]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="specialty-filter"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 bg-[#14B8A6] rounded-xl"
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Filtered Specialty Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {filteredSpecialties.map((spec, idx) => {
            const badgeText = specialtyBadges[spec.slug] || 'Specialty Protocol';
            return (
              <motion.div
                key={spec.slug}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                className="bg-[#111B2E]/95 backdrop-blur-xl rounded-3xl p-6 sm:p-7 flex flex-col justify-between h-full border border-white/10 shadow-[0_14px_38px_rgba(3,7,18,0.45)] hover:border-[#14B8A6]/45 transition-colors"
              >
                <div className="flex flex-col flex-1 min-w-0">
                  {/* Top Meta */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-[#070D1A] border border-white/10 flex items-center justify-center shrink-0">
                        {getSpecialtyIcon(spec.slug)}
                      </div>
                      <span className="label-eyebrow text-[#14B8A6] truncate">
                        {spec.category}
                      </span>
                    </div>

                    <span className="text-[11px] font-mono font-semibold text-[#FAF8F5]/65 border border-white/10 px-2.5 py-1 rounded-md whitespace-nowrap shrink-0">
                      {badgeText}
                    </span>
                  </div>

                  {/* Specialty Title */}
                  <h3 className="text-xl sm:text-2xl leading-[1.24] tracking-[-0.01em] font-serif font-bold text-[#FAF8F5] mb-3">
                    <button
                      type="button"
                      onClick={() => navigate(spec.path || `/specialties/${spec.slug}`)}
                      className="text-left hover:text-[#14B8A6] transition-colors cursor-pointer"
                    >
                      {spec.name}
                    </button>
                  </h3>

                  <p className="text-sm sm:text-[15px] text-[#FAF8F5]/75 leading-[1.6] font-sans mb-6">
                    {spec.description}
                  </p>

                  {/* Bottleneck + Automated Solution */}
                  <div className="space-y-3 mt-auto mb-6">
                    <div className="p-4 rounded-2xl bg-[#070D1A]/75 border border-white/10">
                      <span className="label-eyebrow text-[#FAF8F5]/60 block mb-1">
                        Primary Bottleneck
                      </span>
                      <p className="text-xs sm:text-sm text-[#FAF8F5]/85 leading-[1.55]">
                        {spec.challenge}
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#14B8A6]/10 border border-[#14B8A6]/25">
                      <div className="flex items-center gap-1.5 label-eyebrow text-[#14B8A6] mb-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#14B8A6] shrink-0" />
                        <span>Automated Solution</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#FAF8F5] leading-[1.55] font-medium">
                        {spec.solution}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="pt-5 border-t border-white/10 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between md:flex-col md:items-stretch xl:flex-row xl:items-center">
                  <button
                    type="button"
                    onClick={() => navigate(spec.path || `/specialties/${spec.slug}`)}
                    className="group/details min-h-[44px] py-2 text-xs sm:text-sm font-semibold text-[#FAF8F5]/85 hover:text-[#14B8A6] transition-colors inline-flex items-center justify-center sm:justify-start md:justify-center xl:justify-start gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Clinical Details</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/details:translate-x-0.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => navigate('/contact', { specialty: spec.name })}
                    className="group/audit min-h-[44px] w-full sm:w-auto md:w-full xl:w-auto inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 bg-[#14B8A6] hover:bg-[#10B981] text-[#070D1A] text-xs font-semibold rounded-xl shadow-sm hover:shadow-[0_6px_18px_rgba(20,184,166,0.25)] transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111B2E]"
                  >
                    <span>Book Specialty Audit</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/audit:translate-x-0.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Custom Specialty Strip */}
        <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-[#111B2E] text-[#FAF8F5] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-white/10">
          <div>
            <h4 className="text-xl sm:text-2xl font-serif font-bold text-[#FAF8F5]">
              Don&apos;t See Your Clinical Specialty Listed?
            </h4>
            <p className="text-sm sm:text-base text-[#FAF8F5]/75 mt-1.5 max-w-[65ch] leading-[1.6]">
              We build custom patient acquisition and triage architectures for super-specialty surgical centres, ENT, cardiology, and multi-specialty practices.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="w-full md:w-auto min-h-[46px] px-6 py-3 bg-[#14B8A6] hover:bg-[#10B981] text-[#070D1A] text-sm font-semibold rounded-xl shrink-0 transition-colors cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <span>Request Custom Diagnostic</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
