import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { siteConfig } from '../config/siteConfig.ts';
import { Plus, HelpCircle, Search, X } from 'lucide-react';

export const FAQSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [showAll, setShowAll] = useState<boolean>(false);

  const categories = useMemo(() => {
    const cats = ['All'];
    siteConfig.faqs.forEach((faq: { category?: string }) => {
      const cat = faq.category || 'General';
      if (!cats.includes(cat)) {
        cats.push(cat);
      }
    });
    return cats;
  }, []);

  const filteredFaqs = useMemo(() => {
    return siteConfig.faqs.filter((faq: { q: string; a: string; category?: string }) => {
      const matchesCategory =
        selectedCategory === 'All' || faq.category === selectedCategory;
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !query ||
        faq.q.toLowerCase().includes(query) ||
        faq.a.toLowerCase().includes(query) ||
        (faq.category && faq.category.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const isDefaultAllView = selectedCategory === 'All' && searchQuery.trim() === '';
  const displayedFaqs =
    isDefaultAllView && !showAll ? filteredFaqs.slice(0, 5) : filteredFaqs;

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section
      id="faq"
      className="scroll-mt-24 py-16 md:py-20 lg:py-24 bg-[#FAF8F5] text-[#070D1A] border-t border-[#070D1A]/10"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#070D1A]/5 border border-[#070D1A]/15 label-eyebrow text-[#0F8F83] mb-3">
              <HelpCircle className="w-3.5 h-3.5 text-[#14B8A6]" />
              <span>Clinic Director Q&amp;A</span>
            </div>

            <h2 className="text-[clamp(2rem,3.5vw,3rem)] leading-[1.18] tracking-[-0.01em] font-serif font-bold text-[#070D1A]">
              Frequently Asked Questions by Clinic Owners
            </h2>

            <p className="text-[#070D1A]/75 text-base sm:text-lg mt-4 max-w-[65ch] mx-auto leading-[1.6] font-sans">
              Clear operational answers on reception handoff, DPDP Act 2023 &amp; NMC ethics compliance, multilingual AI, engagement tiers, and our 12-Month Clinic Growth Charter.
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative mb-6 max-w-xl mx-auto">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#070D1A]/40">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setOpenIndex(0);
              }}
              placeholder="Search questions (e.g., website, WhatsApp API, AI calls, reels, Google Ads, NMC)..."
              className="w-full min-h-[46px] pl-10 pr-11 py-3 text-sm sm:text-base bg-white border border-[#070D1A]/15 text-[#070D1A] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#14B8A6] focus:border-transparent transition-all placeholder:text-[#070D1A]/40 shadow-xs"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-0 min-w-[44px] flex items-center justify-center text-[#070D1A]/40 hover:text-[#070D1A] cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              const count =
                cat === 'All'
                  ? siteConfig.faqs.length
                  : siteConfig.faqs.filter((f: { category?: string }) => f.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setOpenIndex(0);
                  }}
                  className={`min-h-[42px] px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-[#0B1324] text-[#FAF8F5] shadow-sm'
                      : 'bg-white text-[#070D1A]/75 hover:text-[#070D1A] border border-[#070D1A]/10'
                  }`}
                >
                  {cat} <span className="ml-1 text-xs opacity-70 tabular-nums">({count})</span>
                </button>
              );
            })}
          </div>

          {/* FAQ Accordion List */}
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-12 px-4 rounded-2xl bg-white border border-[#070D1A]/10">
              <HelpCircle className="w-8 h-8 text-[#070D1A]/40 mx-auto mb-2" />
              <p className="text-[#070D1A] font-medium">No questions matched your search.</p>
              <p className="text-[#070D1A]/60 text-xs sm:text-sm mt-1">
                Try different keywords or clear your search query.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="mt-4 min-h-[44px] px-5 py-2.5 rounded-xl text-xs font-semibold bg-[#14B8A6] text-[#070D1A] hover:bg-[#10B981] transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="space-y-3.5">
              {displayedFaqs.map((faq: { q: string; a: string; category?: string }, idx: number) => {
                const isOpen = openIndex === idx;

                return (
                  <motion.div
                    key={faq.q}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: Math.min(idx * 0.04, 0.3) }}
                    className={`rounded-2xl transition-all duration-200 overflow-hidden bg-white ${
                      isOpen
                        ? 'border-2 border-[#14B8A6] shadow-md'
                        : 'border border-[#070D1A]/10 hover:border-[#070D1A]/20'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggle(idx)}
                      className="w-full p-5 sm:p-6 text-left flex items-start justify-between gap-4 cursor-pointer focus:outline-none"
                      aria-expanded={isOpen}
                    >
                      <div className="space-y-1.5 pr-2">
                        {faq.category && (
                          <span className="inline-block px-2.5 py-0.5 rounded label-eyebrow bg-[#14B8A6]/10 text-[#0F8F83] border border-[#14B8A6]/20">
                            {faq.category}
                          </span>
                        )}
                        <h3 className="font-serif font-bold text-lg sm:text-xl text-[#070D1A] leading-[1.25] tracking-[-0.01em]">
                          {faq.q}
                        </h3>
                      </div>

                      <div
                        className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 mt-0.5 transition-all duration-200 ${
                          isOpen
                            ? 'bg-[#14B8A6] text-[#070D1A] rotate-45'
                            : 'bg-[#F7F3E9] text-[#070D1A] hover:bg-[#14B8A6]/20'
                        }`}
                      >
                        <Plus className="w-4 h-4 stroke-[2.5]" />
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: 'easeInOut' }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 sm:px-6 pb-6 pt-3 text-[#070D1A]/80 text-base leading-[1.6] border-t border-[#070D1A]/10 font-sans">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}

              {isDefaultAllView && filteredFaqs.length > 5 && (
                <div className="pt-4 flex justify-center">
                  <button
                    type="button"
                    onClick={() => {
                      const nextShowAll = !showAll;
                      setShowAll(nextShowAll);
                      if (!nextShowAll && openIndex !== null && openIndex >= 5) {
                        setOpenIndex(0);
                      }
                    }}
                    className="min-h-[46px] px-6 py-3 rounded-xl bg-white hover:bg-[#0B1324] text-[#070D1A] hover:text-[#FAF8F5] border border-[#070D1A]/15 hover:border-[#0B1324] font-semibold text-sm shadow-xs transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>
                      {showAll ? 'Show Fewer ↑' : `Show All ${filteredFaqs.length} Questions ↓`}
                    </span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
