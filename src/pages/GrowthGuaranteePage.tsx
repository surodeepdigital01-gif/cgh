import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { Link, useRouter } from '../router/Router.tsx';
import { ShieldCheck, AlertCircle, PhoneCall, ArrowRight, TrendingUp } from 'lucide-react';
import { COMMITMENT_TERMS } from '../config/siteConfig.ts';

export const GrowthGuaranteePage: React.FC = () => {
  const { navigate } = useRouter();

  useEffect(() => {
    const prevTitle = document.title;
    const ogTitleEl = document.querySelector('meta[property="og:title"]');
    const prevOgTitle = ogTitleEl?.getAttribute('content') || '';

    document.title = 'Our 12-Month Clinic Growth Charter | Clinic Growth Helpers';
    if (ogTitleEl) {
      ogTitleEl.setAttribute('content', 'Our 12-Month Clinic Growth Charter | Clinic Growth Helpers');
    }

    return () => {
      document.title = prevTitle;
      if (ogTitleEl && prevOgTitle) {
        ogTitleEl.setAttribute('content', prevOgTitle);
      }
    };
  }, []);

  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-[#070D1A] text-[#FAF8F5] pt-24 pb-14 md:pt-28 md:pb-16 border-b border-white/10">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs font-mono text-[#FAF8F5]/60 mb-4 flex items-center gap-2 flex-wrap">
            <Link href="/" className="hover:text-[#14B8A6] transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#5EEAD4]">Our 12-Month Clinic Growth Charter</span>
          </nav>
          <div className="max-w-3xl">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#14B8A6] block mb-2">
              12-Month Growth Charter
            </span>
            <h1 className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-serif font-bold text-[#FAF8F5] tracking-tight leading-[1.15]">
              Our 12-Month Clinic Growth Charter
            </h1>
            <p className="text-[#FAF8F5]/75 text-base sm:text-lg mt-4 leading-relaxed">
              A written, mutually accountable 12-month growth framework covering baseline measurement, front-desk responsiveness standards, verified patient attribution, and compounding monthly demand across your specialty.
            </p>
          </div>
        </div>
      </section>

      {/* Main Terms & Conditions */}
      <section className="py-16 sm:py-20 bg-[#F7F3E9]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* 12-Month Growth Trajectory Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="p-6 sm:p-8 bg-white rounded-3xl border border-[#070D1A]/10 shadow-xs space-y-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-2.5 max-w-2xl">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#0F8F83] bg-[#14B8A6]/15 px-3 py-1 rounded">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>12-Month Growth Trajectory</span>
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#070D1A] tracking-tight">
                  From Turnkey Launch to Predictable 12-Month Scale
                </h2>
                <p className="text-sm sm:text-base text-[#070D1A]/80 leading-relaxed font-sans">
                  Attended, billed new patients who first reached your clinic through the website, WhatsApp concierge, AI voice line, or search campaigns we build and manage over a full 12-month growth cycle.
                </p>
              </div>

              <button
                type="button"
                onClick={() => navigate('/12-month-revenue')}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#070D1A] hover:bg-[#0D9488] text-[#FAF8F5] font-semibold text-xs inline-flex items-center justify-center gap-2 transition-colors shrink-0 cursor-pointer whitespace-nowrap"
              >
                <span>View 12-Month Growth Plan</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 bg-[#FAF8F5] rounded-2xl border border-[#070D1A]/10 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#070D1A]/70">
                  Illustrative 12-Month Ramp-Up
                </span>
                <span className="text-xs sm:text-sm font-mono font-bold text-[#070D1A]">
                  Months 1–12 Execution Roadmap
                </span>
              </div>

              <div className="relative pt-2 pb-1">
                <div className="hidden sm:block absolute top-[18px] left-6 right-6 h-1.5 bg-[#070D1A]/10 rounded-full overflow-hidden">
                  <div className="h-full w-full bg-[#14B8A6] rounded-full" />
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 relative z-10">
                  {[
                    { label: 'Month 1: System Live' },
                    { label: 'Months 2–3: Velocity Ramp' },
                    { label: 'Months 4–6: SEO & Compounding' },
                    { label: 'Months 7–12: Full Scale' },
                  ].map((step, idx) => {
                    const isFinal = idx === 3;
                    return (
                      <div
                        key={step.label}
                        className="flex flex-col items-start sm:items-center gap-2 bg-white sm:bg-transparent p-3 sm:p-0 rounded-xl border sm:border-0 border-[#070D1A]/10"
                      >
                        <div
                          className={`w-6 h-6 rounded-full flex items-center justify-center border-2 text-[10px] font-mono font-bold ${
                            isFinal
                              ? 'bg-[#14B8A6] border-[#070D1A] text-[#070D1A]'
                              : 'bg-white border-[#14B8A6] text-[#070D1A]'
                          }`}
                        >
                          {idx + 1}
                        </div>
                        <span
                          className={`text-xs sm:text-sm font-mono ${
                            isFinal ? 'font-bold text-[#070D1A]' : 'font-medium text-[#070D1A]/80'
                          } sm:text-center`}
                        >
                          {step.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#070D1A]/70 font-sans border-t border-[#070D1A]/10 pt-4">
              {COMMITMENT_TERMS.targetSection.disclaimer}
            </p>
          </motion.div>

          {/* Core Philosophy */}
          <div className="p-6 sm:p-8 bg-white rounded-3xl border border-[#070D1A]/10 shadow-xs space-y-4">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-7 h-7 text-[#14B8A6] shrink-0" />
              <h2 className="text-xl font-serif font-bold text-[#070D1A]">
                Core Philosophy: Mutually Accountable Partnership
              </h2>
            </div>
            <p className="text-sm text-[#070D1A]/80 leading-relaxed font-sans">
              A healthcare patient acquisition system is a collaborative effort between our digital infrastructure and your clinic&apos;s front-desk operations. When patient inquiries are captured in seconds and handled warmly by reception, appointment bookings compound naturally.
            </p>
          </div>

          {/* 4 Commitment Pillars */}
          <div className="space-y-6">
            <h3 className="text-xl font-serif font-bold text-[#070D1A]">
              {COMMITMENT_TERMS.sectionTitle}
            </h3>

            <div className="space-y-6">
              {COMMITMENT_TERMS.pillars.map((pillar, idx) => (
                <motion.div
                  key={pillar.pillarTag}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="p-5 sm:p-6 bg-white rounded-2xl border border-[#070D1A]/10 shadow-xs space-y-3.5"
                >
                  <div className="flex items-center justify-between gap-3 flex-wrap sm:flex-nowrap">
                    <h4 className="font-serif font-bold text-base text-[#070D1A]">
                      {pillar.title}
                    </h4>
                    <span className="text-xs font-mono font-medium text-[#070D1A] bg-[#14B8A6]/20 px-2.5 py-0.5 rounded shrink-0">
                      {pillar.pillarTag}
                    </span>
                  </div>
                  <p className="text-sm text-[#070D1A]/75 leading-relaxed font-sans">
                    {pillar.description}
                  </p>
                  <ul className="space-y-2 pt-1 font-sans text-xs sm:text-sm text-[#070D1A]/80 leading-relaxed">
                    {pillar.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#14B8A6] mt-2 shrink-0" />
                        <span className="flex-1 min-w-0">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>

            <p className="text-xs sm:text-sm text-[#070D1A]/65 italic pt-1 font-sans">
              {COMMITMENT_TERMS.summaryNote}
            </p>
          </div>

          <div className="p-5 bg-white/80 rounded-xl border border-[#070D1A]/10 text-xs text-[#070D1A]/75 space-y-1.5">
            <div className="flex items-center gap-1.5 font-semibold text-[#070D1A]">
              <AlertCircle className="w-4 h-4 text-[#14B8A6] shrink-0" />
              <span>National Medical Commission Compliance Note</span>
            </div>
            <p className="font-sans">
              This commitment applies strictly to operational patient acquisition and technology uptime—never clinical outcomes or cure rates.
            </p>
          </div>

          <div className="p-6 sm:p-8 bg-[#0B1324] text-[#FAF8F5] rounded-3xl border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-serif font-bold text-xl text-[#FAF8F5]">
                Discuss the Commitment for Your Clinic
              </h3>
              <p className="text-xs text-[#FAF8F5]/75 mt-1 font-sans">
                We review your specialty baseline and draft your commitment milestones on our strategy call.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="px-6 py-3 bg-[#14B8A6] hover:bg-[#10B981] text-[#070D1A] font-semibold rounded-xl text-xs transition-colors shrink-0 cursor-pointer flex items-center gap-2"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Book Discovery Call</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
