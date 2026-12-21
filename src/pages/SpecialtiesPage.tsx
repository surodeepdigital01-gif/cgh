import React from 'react';
import { motion } from 'motion/react';
import { Link, useRouter } from '../router/Router.tsx';
import { SPECIALTIES } from '../data/specialtiesData.ts';
import { ArrowRight, PhoneCall } from 'lucide-react';

export const SpecialtiesPage: React.FC = () => {
  const { navigate } = useRouter();

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-[#070D1A] text-[#FAF8F5] pt-20 pb-10 sm:pt-24 sm:pb-12 relative overflow-hidden border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="label-eyebrow text-[#14B8A6] block mb-3">
              Clinical Specialization
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#FAF8F5] tracking-[-0.01em] leading-[1.12]">
              Growth Systems for Appointment-Led Clinics
            </h1>
            <p className="text-[#FAF8F5]/75 text-base sm:text-lg mt-4 leading-[1.6] font-sans max-w-[65ch]">
              Our patient acquisition infrastructure is tailored to how patients discover, call, evaluate, and book consultations across India&apos;s five highest-intent specialties.
            </p>
          </div>
        </div>
      </section>

      {/* Specialty Grid Section */}
      <section className="py-16 md:py-20 bg-[#F7F3E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {SPECIALTIES.map((spec, idx) => (
              <motion.div
                key={spec.slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="h-full"
              >
                <div className="h-full bg-white rounded-3xl p-6 sm:p-7 border border-[#070D1A]/10 shadow-sm hover:shadow-xl hover:border-[#14B8A6]/40 transition-[box-shadow,border-color] duration-300 flex flex-col justify-between group">
                  <div>
                    <div className="label-eyebrow text-[#0F8F83] mb-3">
                      Specialty 0{idx + 1}
                    </div>

                    <h2 className="text-2xl font-serif font-bold text-[#070D1A] leading-[1.2] tracking-[-0.01em] mb-3">
                      <Link href={`/specialties/${spec.slug}`} className="hover:text-[#0F8F83] transition-colors">
                        {spec.name}
                      </Link>
                    </h2>

                    <p className="text-[#070D1A]/75 text-sm sm:text-base leading-[1.6] mb-6 font-sans">
                      {spec.hubDescription}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#070D1A]/10 flex flex-wrap items-center justify-between gap-3 mt-auto">
                    <Link
                      href={`/specialties/${spec.slug}`}
                      className="min-h-[44px] text-sm font-semibold text-[#0F8F83] hover:text-[#070D1A] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Clinical Details</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => navigate('/contact', { specialty: spec.name })}
                      className="min-h-[44px] px-4 py-2 rounded-xl bg-[#0B1324] text-[#FAF8F5] hover:bg-[#14B8A6] hover:text-[#070D1A] text-xs font-semibold transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0"
                    >
                      <span>Book Specialty Audit</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Super-Specialty Diagnostic Banner */}
      <section className="py-16 md:py-20 bg-[#070D1A] text-[#FAF8F5] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#111B2E] border border-white/10 rounded-3xl p-6 lg:p-8 text-[#FAF8F5] flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-4">
              <span className="label-eyebrow text-[#14B8A6] block">
                Custom Super-Specialty Diagnostic
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#FAF8F5] tracking-[-0.01em] leading-[1.2]">
                Run a Multi-Specialty or Surgical Centre?
              </h2>
              <p className="text-[#FAF8F5]/75 text-base leading-[1.6] font-sans">
                We run a complimentary 30-minute secret-shopper inquiry audit for your practice and design a custom super-specialty triage workflow for ENT, cardiology, neurology, or multi-doctor hospitals.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="min-h-[48px] px-6 py-3.5 bg-[#14B8A6] hover:bg-[#10B981] text-[#070D1A] font-semibold rounded-xl text-sm transition-colors shadow-md inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Request Custom Diagnostic</span>
              </button>
              <Link
                href="/12-month-revenue"
                className="min-h-[48px] px-6 py-3.5 bg-white/[0.06] hover:bg-white/[0.12] text-[#5EEAD4] border border-[#14B8A6]/40 font-semibold rounded-xl text-sm transition-colors inline-flex items-center justify-center text-center whitespace-nowrap"
              >
                See 12-Month Revenue Potential →
              </Link>
              <Link
                href="/12-month-growth-charter"
                className="min-h-[48px] px-6 py-3.5 bg-white/[0.06] hover:bg-white/[0.12] text-[#FAF8F5] border border-white/15 font-medium rounded-xl text-sm transition-colors inline-flex items-center justify-center text-center whitespace-nowrap"
              >
                12-Month Clinic Growth Charter
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
