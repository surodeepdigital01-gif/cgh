import React from 'react';
import { motion } from 'motion/react';
import { siteConfig } from '../config/siteConfig.ts';
import { PhoneMissed, MessageSquareDashed, Globe, AlertTriangle } from 'lucide-react';
import { Calculator } from './Calculator.tsx';

export const ProblemSection: React.FC = () => {
  const getIcon = (id: string) => {
    switch (id) {
      case 'missed-calls':
        return <PhoneMissed className="w-6 h-6 text-[#14B8A6]" />;
      case 'slow-whatsapp':
        return <MessageSquareDashed className="w-6 h-6 text-[#14B8A6]" />;
      default:
        return <Globe className="w-6 h-6 text-[#14B8A6]" />;
    }
  };

  return (
    <section id="problem" className="scroll-mt-24 py-16 md:py-20 lg:py-24 bg-[#070D1A] text-[#FAF8F5] relative">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#14B8A6]/10 border border-[#14B8A6]/25 label-eyebrow text-[#14B8A6] mb-3"
          >
            <AlertTriangle className="w-3.5 h-3.5 text-[#14B8A6]" />
            <span>The Hidden Revenue Leak</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="text-[clamp(2rem,3.5vw,3rem)] leading-[1.18] tracking-[-0.01em] font-serif font-bold text-[#FAF8F5]"
          >
            Why Modern Clinics Lose Bookable Patients Every Day
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-[#FAF8F5]/75 text-base sm:text-lg mt-4 leading-[1.6] max-w-[65ch] mx-auto font-sans"
          >
            Doctors deliver exceptional clinical care, yet patient demand leaks out daily between ringing desk phones, lunch breaks, and slow evening WhatsApp replies.
          </motion.p>
        </div>

        {/* 3 Frosted Dark Slate Problem Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch mb-14 lg:mb-16">
          {siteConfig.problems.map((prob, idx) => (
            <motion.div
              key={prob.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className="bg-[#111B2E]/90 backdrop-blur-xl rounded-3xl p-6 sm:p-7 border border-white/10 shadow-[0_14px_38px_rgba(3,7,18,0.45)] hover:border-[#14B8A6]/45 transition-colors flex flex-col justify-between h-full"
            >
              <div className="flex flex-col flex-1">
                <div className="w-12 h-12 rounded-xl bg-[#070D1A] border border-white/10 flex items-center justify-center mb-6 shrink-0">
                  {getIcon(prob.id)}
                </div>

                <h3 className="text-[1.4rem] leading-[1.24] tracking-[-0.01em] font-serif font-bold text-[#FAF8F5] mb-3">
                  {prob.title}
                </h3>

                <p className="text-sm sm:text-base text-[#FAF8F5]/75 leading-[1.6] mb-6 font-sans">
                  {prob.description}
                </p>
              </div>

              <div className="mt-auto pt-4 border-t border-white/10">
                <span className="label-eyebrow text-[#14B8A6] block mb-2">
                  Estimated Financial Impact
                </span>
                <p className="text-sm font-medium text-[#FAF8F5] bg-[#14B8A6]/10 p-3.5 rounded-xl border border-[#14B8A6]/25 leading-[1.5]">
                  {prob.impact}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Embedded Interactive Practice Leak Calculator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
        >
          <Calculator embedded />
        </motion.div>
      </div>
    </section>
  );
};
