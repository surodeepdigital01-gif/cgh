import React from 'react';
import { motion } from 'motion/react';
import { siteConfig } from '../config/siteConfig.ts';
import { Check, X, Sparkles } from 'lucide-react';

export const ComparisonTable: React.FC = () => {
  return (
    <section
      id="comparison"
      className="scroll-mt-20 py-12 sm:py-16 lg:py-20 bg-[#0B1324] text-[#FAF8F5] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#14B8A6]/10 label-eyebrow text-[#14B8A6] border border-[#14B8A6]/25 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#14B8A6]" />
            <span>Honest Evaluation</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl leading-tight tracking-[-0.01em] font-serif font-bold text-[#FAF8F5]">
            Done-For-You vs. DIY Software &amp; Generic Agencies
          </h2>

          <p className="text-[#FAF8F5]/75 text-base sm:text-lg mt-4 leading-[1.6] max-w-[65ch] font-sans">
            Why modern medical directors choose our done-for-you front-desk engineering over self-serve software subscriptions or generalist social media agencies.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="bg-[#111B2E]/95 backdrop-blur-xl rounded-3xl border border-white/10 shadow-[0_20px_50px_rgba(3,7,18,0.45)] overflow-hidden">
          <div className="w-full overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[740px]">
              <thead>
                <tr className="bg-[#070D1A] border-b border-white/10 label-eyebrow text-[#FAF8F5]/75">
                  <th className="py-5 px-6 font-semibold w-1/4">Key Capability</th>
                  <th className="py-5 px-6 font-bold text-[#14B8A6] bg-[#14B8A6]/10 w-2/5 border-x border-[#14B8A6]/25">
                    Clinic Growth Helpers (Done-For-You)
                  </th>
                  <th className="py-5 px-6 font-semibold text-[#FAF8F5]/65 w-1/5">
                    DIY Clinic Software
                  </th>
                  <th className="py-5 px-6 font-semibold text-[#FAF8F5]/65 w-1/5">
                    Generic Marketing Agencies
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-white/10 text-sm sm:text-base leading-[1.6] font-sans">
                {siteConfig.comparison.map((row, idx) => (
                  <motion.tr
                    key={idx}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: idx * 0.05 }}
                    className="hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="py-4 px-6 font-semibold text-[#FAF8F5] align-top">
                      {row.feature}
                    </td>

                    {/* Highlighted Done-For-You Column */}
                    <td className="py-4 px-6 bg-[#14B8A6]/[0.06] border-x border-[#14B8A6]/20 font-medium text-[#FAF8F5] align-top">
                      <div className="flex items-start gap-2.5">
                        <span className="h-[1.6em] flex items-center shrink-0">
                          <span className="w-5 h-5 rounded-full bg-[#14B8A6] text-[#070D1A] flex items-center justify-center">
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                          </span>
                        </span>
                        <span>{row.agency}</span>
                      </div>
                    </td>

                    {/* DIY Software */}
                    <td className="py-4 px-6 text-[#FAF8F5]/65 align-top">
                      <div className="flex items-start gap-2">
                        <span className="h-[1.6em] flex items-center shrink-0">
                          <X className="w-4 h-4 text-[#FAF8F5]/40" />
                        </span>
                        <span>{row.diy}</span>
                      </div>
                    </td>

                    {/* Generic Agency */}
                    <td className="py-4 px-6 text-[#FAF8F5]/65 align-top">
                      <div className="flex items-start gap-2">
                        <span className="h-[1.6em] flex items-center shrink-0">
                          <X className="w-4 h-4 text-[#FAF8F5]/40" />
                        </span>
                        <span>{row.genericAgency}</span>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
