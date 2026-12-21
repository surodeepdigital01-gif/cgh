import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useRouter, Link } from '../router/Router.tsx';
import { SPECIALTIES } from '../data/specialtiesData.ts';
import { SpecialtyInfo } from '../types/index.ts';
import {
  PhoneCall,
  ArrowRight,
  ChevronDown,
  Globe,
  MessageCircle,
  Phone,
  Video,
  Layers,
  Sparkles,
} from 'lucide-react';

interface SpecialtyDetailPageProps {
  slug?: string;
}

export const SpecialtyDetailPage: React.FC<SpecialtyDetailPageProps> = ({ slug: propSlug }) => {
  const { currentPath, navigate } = useRouter();

  const currentSlug = propSlug || currentPath.replace('/specialties/', '').replace(/^\//, '');
  const specialty: SpecialtyInfo =
    SPECIALTIES.find((s) => s.slug === currentSlug) || SPECIALTIES[3];

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    setOpenFaq(0);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [currentSlug]);

  const getPillarIcon = (idx: number) => {
    switch (idx) {
      case 0:
        return <Globe className="w-5 h-5 text-[#14B8A6]" />;
      case 1:
        return <MessageCircle className="w-5 h-5 text-[#14B8A6]" />;
      case 2:
        return <Phone className="w-5 h-5 text-[#14B8A6]" />;
      case 3:
        return <Video className="w-5 h-5 text-[#14B8A6]" />;
      case 4:
        return <Layers className="w-5 h-5 text-[#14B8A6]" />;
      default:
        return <Sparkles className="w-5 h-5 text-[#14B8A6]" />;
    }
  };

  const otherSpecialties = SPECIALTIES.filter((s) => s.slug !== specialty.slug);

  return (
    <div className="w-full">
      {/* 1. Hero Section */}
      <section className="bg-[#070D1A] text-[#FAF8F5] pt-24 pb-14 md:pt-28 md:pb-18 relative overflow-hidden border-b border-white/10">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-5">
            <div className="flex items-center gap-2 label-eyebrow text-[#14B8A6]">
              <Link href="/specialties" className="hover:underline text-[#FAF8F5]/75 min-h-[44px] inline-flex items-center">
                Specialties
              </Link>
              <span>/</span>
              <span>{specialty.shortName}</span>
            </div>

            <h1 className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-serif font-bold text-[#FAF8F5] tracking-[-0.01em] leading-[1.15]">
              {specialty.name}
            </h1>

            <p className="text-base sm:text-lg text-[#FAF8F5]/80 leading-[1.6] font-sans max-w-[65ch]">
              {specialty.heroSummary}
            </p>

            <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                type="button"
                onClick={() => navigate('/contact', { specialty: specialty.name })}
                className="min-h-[48px] px-7 py-3.5 bg-[#14B8A6] hover:bg-[#10B981] text-[#070D1A] font-semibold rounded-xl text-sm transition-colors shadow-md inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Book Free Clinic Audit</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <Link
                href="/12-month-growth-charter"
                className="min-h-[48px] px-6 py-3.5 bg-white/[0.06] hover:bg-white/[0.12] text-[#FAF8F5] border border-white/15 font-medium rounded-xl text-sm transition-colors inline-flex items-center justify-center text-center"
              >
                12-Month Clinic Growth Charter
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Common Bottlenecks */}
      <section className="py-16 md:py-20 bg-[#F7F3E9] border-b border-[#070D1A]/10">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="inline-block label-eyebrow text-[#0F8F83] bg-[#14B8A6]/10 px-3 py-1 rounded-lg mb-3">
              Common Growth Bottlenecks
            </span>
            <h2 className="text-[clamp(1.875rem,3.5vw,2.75rem)] font-serif font-bold text-[#070D1A] tracking-[-0.01em] leading-[1.18]">
              Where clinics in this specialty lose patients online
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {specialty.painPoints.map((point, idx) => (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                className="h-full bg-white rounded-2xl p-6 sm:p-7 border border-[#070D1A]/10 shadow-sm flex flex-col space-y-3"
              >
                <div className="w-8 h-8 rounded-lg bg-[#0B1324] text-[#14B8A6] flex items-center justify-center font-mono font-bold text-xs">
                  0{idx + 1}
                </div>
                <h3 className="font-serif font-bold text-xl leading-[1.25] text-[#070D1A]">
                  {point.title}
                </h3>
                <p className="text-[#070D1A]/75 text-sm sm:text-base leading-[1.6] font-sans">
                  {point.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Tailored 5-Element Architecture */}
      <section className="py-16 md:py-20 bg-[#0B1324] text-[#FAF8F5] border-b border-white/10">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="label-eyebrow text-[#14B8A6] block mb-2">
              Tailored Architecture
            </span>
            <h2 className="text-[clamp(1.875rem,3.5vw,2.75rem)] font-serif font-bold text-[#FAF8F5] tracking-[-0.01em] leading-[1.18]">
              Our system for {specialty.shortName}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {specialty.systemElements.map((elem, idx) => (
              <motion.div
                key={elem.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="h-full p-6 sm:p-7 rounded-2xl bg-[#111B2E] border border-white/10 hover:border-[#14B8A6]/45 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-[#070D1A] rounded-lg border border-white/10 shrink-0">
                      {getPillarIcon(idx)}
                    </div>
                    <div>
                      <span className="label-eyebrow text-[#14B8A6] block mb-1">
                        Element 0{idx + 1}
                      </span>
                      <h3 className="font-serif font-bold text-xl leading-[1.2] text-[#FAF8F5]">
                        {elem.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-[#FAF8F5]/90 text-sm sm:text-base font-medium leading-[1.6]">
                    {elem.description}
                  </p>
                </div>

                <p className="text-[#FAF8F5]/70 text-xs sm:text-sm leading-[1.6] pt-3 border-t border-white/10 mt-auto">
                  {elem.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Sample Patient Journey */}
      <section className="py-16 md:py-20 bg-[#FAF8F5] border-b border-[#070D1A]/10">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="label-eyebrow text-[#0F8F83] block mb-2">
              Illustrative Patient Conversion Timeline
            </span>
            <h2 className="text-[clamp(1.875rem,3.5vw,2.75rem)] font-serif font-bold text-[#070D1A]">
              Sample patient journey
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {specialty.journeySteps.map((step) => (
              <div
                key={step.step}
                className="h-full bg-white rounded-2xl p-6 border border-[#070D1A]/10 shadow-xs flex flex-col"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="label-eyebrow text-[#0F8F83] bg-[#14B8A6]/15 px-2.5 py-1 rounded">
                    {step.step}
                  </span>
                  <span className="text-xs text-[#070D1A]/50">Illustrative</span>
                </div>
                <h3 className="font-serif font-bold text-lg text-[#070D1A] mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-[#070D1A]/75 leading-[1.6]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Specialty FAQ */}
      <section className="py-16 md:py-20 bg-[#070D1A] text-[#FAF8F5] border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <span className="label-eyebrow text-[#14B8A6] block mb-2">
              Frequently Asked Questions
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#FAF8F5]">
              Questions from {specialty.shortName} clinics
            </h2>
          </div>

          <div className="space-y-4">
            {specialty.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className={`rounded-2xl border transition-colors overflow-hidden ${
                    isOpen ? 'border-2 border-[#14B8A6] bg-[#111B2E]' : 'border-white/10 bg-[#111B2E]/60'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full min-h-[56px] p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-serif font-bold text-base sm:text-lg text-[#FAF8F5]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#FAF8F5]/60 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#14B8A6]' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="px-5 pb-6 sm:px-6 text-sm sm:text-base text-[#FAF8F5]/80 leading-[1.6] border-t border-white/10 pt-4"
                      >
                        {faq.a}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Other Specialties Strip */}
      <section className="py-14 bg-[#0B1324] text-[#FAF8F5]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <h3 className="font-serif font-bold text-lg text-[#FAF8F5]">
              Explore other clinical specialties
            </h3>
            <Link href="/specialties" className="text-xs font-semibold text-[#14B8A6] hover:underline">
              View all 5 specialties →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
            {otherSpecialties.map((other) => (
              <Link
                key={other.slug}
                href={`/specialties/${other.slug}`}
                className="p-4 rounded-xl border border-white/10 hover:border-[#14B8A6] bg-[#111B2E] transition-colors flex flex-col justify-between"
              >
                <div className="label-eyebrow text-[#14B8A6] mb-1">Specialty</div>
                <div className="font-serif font-bold text-sm text-[#FAF8F5]">
                  {other.name}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
