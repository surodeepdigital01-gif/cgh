import React from 'react';
import { motion } from 'motion/react';
import { siteConfig } from '../config/siteConfig.ts';
import { Clock, ArrowRight, ShieldCheck } from 'lucide-react';
import { useRouter } from '../router/Router.tsx';

export const HowItWorksTimeline: React.FC = () => {
  const { navigate } = useRouter();

  return (
    <section
      id="how-it-works"
      className="scroll-mt-24 py-16 md:py-20 lg:py-24 bg-[#FAF8F5] text-[#070D1A] relative"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#070D1A]/5 border border-[#070D1A]/15 label-eyebrow text-[#0F8F83] mb-3"
          >
            <Clock className="w-3.5 h-3.5 text-[#14B8A6]" />
            <span>14-Day Turnkey Implementation</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="text-[clamp(2rem,3.5vw,3rem)] leading-[1.18] tracking-[-0.01em] font-serif font-bold text-[#070D1A]"
          >
            How It Works: Live in Your Clinic in 14 Days
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-[#070D1A]/75 text-base sm:text-lg mt-4 leading-[1.6] max-w-[65ch] font-sans"
          >
            A disciplined four-phase deployment built around busy clinic OPDs. Our engineers do the heavy technical build so your consultation hours continue uninterrupted.
          </motion.p>
        </div>

        {/* 4 Phases Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative items-stretch">
          {siteConfig.howItWorks.map((step, idx) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-[#070D1A]/10 shadow-[0_12px_32px_rgba(7,13,26,0.06)] hover:border-[#14B8A6]/50 transition-colors flex flex-col justify-between h-full relative"
            >
              <div className="flex flex-col flex-1">
                <div className="flex items-center justify-between gap-2 mb-5">
                  <div className="w-11 h-11 rounded-2xl bg-[#0B1324] text-[#14B8A6] flex items-center justify-center font-mono font-bold text-base shadow-sm shrink-0">
                    {step.step}
                  </div>
                  <span className="px-2.5 py-1 bg-[#14B8A6]/10 text-[#0F8F83] border border-[#14B8A6]/25 rounded-lg font-mono text-xs font-semibold whitespace-nowrap">
                    {step.time}
                  </span>
                </div>

                <h3 className="text-xl leading-[1.24] tracking-[-0.01em] font-serif font-bold text-[#070D1A] mb-3">
                  {step.title}
                </h3>

                <p className="text-sm sm:text-base text-[#070D1A]/75 leading-[1.6] mb-6 font-sans">
                  {step.description}
                </p>
              </div>

              <div className="mt-auto pt-4 border-t border-[#070D1A]/10">
                <span className="label-eyebrow text-[#0F8F83] block mb-1.5">
                  Phase Output
                </span>
                <p className="text-sm font-semibold text-[#070D1A] leading-[1.5] font-sans">
                  {step.deliverable}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Highlight Banner: Total Doctor Time Required: Only 45 Minutes */}
        <div className="mt-10 p-6 sm:p-8 bg-[#0B1324] text-[#FAF8F5] rounded-3xl border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#14B8A6]/15 border border-[#14B8A6]/30 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 text-[#14B8A6]" />
            </div>
            <div>
              <h4 className="text-lg sm:text-xl font-serif font-bold text-[#FAF8F5] leading-[1.2]">
                Total Doctor Time Required: Only 45 Minutes.
              </h4>
              <p className="text-sm text-[#FAF8F5]/75 mt-1 leading-[1.6] max-w-[65ch]">
                Share your clinic timings and doctor consultation fees during kickoff. Our team handles all technical build, verification, and staff handoff.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="w-full md:w-auto min-h-[48px] px-6 py-3 bg-[#14B8A6] hover:bg-[#10B981] text-[#070D1A] font-semibold rounded-xl text-sm shrink-0 transition-colors cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <span>Request Your Clinic Diagnostic</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
