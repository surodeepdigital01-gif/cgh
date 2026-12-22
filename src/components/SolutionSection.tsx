import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Globe,
  MessageCircle,
  PhoneCall,
  Video,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig.ts';
import { useRouter } from '../router/Router.tsx';

export const SolutionSection: React.FC = () => {
  const { navigate } = useRouter();
  const [activeId, setActiveId] = useState<string>(siteConfig.services[0].id);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const highlightedId = hoveredId ?? activeId;
  const activePillar =
    siteConfig.services.find((s) => s.id === activeId) || siteConfig.services[0];

  const getPillarIcon = (id: string, className = 'w-5 h-5') => {
    switch (id) {
      case 'authority-website':
        return <Globe className={className} />;
      case 'instant-whatsapp':
        return <MessageCircle className={className} />;
      case 'ai-voice-receptionist':
        return <PhoneCall className={className} />;
      case 'doctor-authority-studio':
        return <Video className={className} />;
      case 'patient-acquisition-engine':
      default:
        return <TrendingUp className={className} />;
    }
  };

  return (
    <section
      id="services"
      className="scroll-mt-24 py-16 md:py-20 lg:py-24 bg-[#F7F3E9] text-[#070D1A] relative"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#070D1A]/5 border border-[#070D1A]/15 label-eyebrow text-[#0F8F83] mb-3"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#14B8A6]" />
              <span>5 Connected Patient Growth Pillars</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="text-[clamp(2rem,3.5vw,3rem)] leading-[1.18] tracking-[-0.01em] font-serif font-bold text-[#070D1A]"
            >
              The Complete Clinic Growth System
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-[#070D1A]/75 text-base sm:text-lg mt-3 leading-[1.6] max-w-[65ch] font-sans"
            >
              Five integrated infrastructure layers built, launched, and operated end-to-end in 14 days — engineered so your doctor and reception never touch complex software.
            </motion.p>
          </div>

          <button
            type="button"
            onClick={() => navigate('/services')}
            className="min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-[#070D1A] hover:text-[#0F8F83] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Explore Full Technical Architecture</span>
            <ArrowRight className="w-4 h-4 text-[#14B8A6]" />
          </button>
        </div>

        {/* Interactive 5-Pillar Tab Strip with Framer Motion layoutId */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-8"
          onMouseLeave={() => setHoveredId(null)}
        >
          {siteConfig.services.map((pillar) => {
            const isHighlighted = pillar.id === highlightedId;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setActiveId(pillar.id)}
                onMouseEnter={() => setHoveredId(pillar.id)}
                onFocus={() => setHoveredId(pillar.id)}
                onBlur={() => setHoveredId(null)}
                className={`relative text-left p-4 rounded-2xl border transition-colors cursor-pointer flex flex-col justify-between min-h-[104px] ${
                  isHighlighted
                    ? 'border-[#14B8A6] text-[#FAF8F5]'
                    : 'bg-white/75 border-[#070D1A]/10 text-[#070D1A] hover:border-[#14B8A6]/40'
                }`}
              >
                {isHighlighted && (
                  <motion.div
                    layoutId="pillar-tab"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 bg-[#0B1324] rounded-2xl shadow-lg"
                  />
                )}

                <div className="relative z-10 flex items-center justify-between gap-2 w-full mb-2">
                  <span
                    className={`font-mono text-xs font-bold uppercase tracking-wider transition-colors ${
                      isHighlighted ? 'text-[#14B8A6]' : 'text-[#0F8F83]'
                    }`}
                  >
                    Pillar {pillar.number}
                  </span>
                  {pillar.isNew && (
                    <span className="px-2 py-0.5 rounded bg-[#14B8A6] text-[#070D1A] font-mono text-[10px] font-bold uppercase tracking-wider">
                      NEW
                    </span>
                  )}
                </div>

                <div className="relative z-10 flex items-center gap-2.5">
                  <span
                    className={`transition-colors ${
                      isHighlighted ? 'text-[#14B8A6]' : 'text-[#0F8F83]'
                    }`}
                  >
                    {getPillarIcon(pillar.id, 'w-4 h-4 shrink-0')}
                  </span>
                  <span className="font-serif font-bold text-sm leading-snug">
                    {pillar.title}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Pillar Detail Showcase */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activePillar.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="bg-white rounded-3xl border border-[#070D1A]/10 shadow-[0_18px_48px_rgba(7,13,26,0.08)] p-6 sm:p-8 lg:p-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#0B1324] text-[#14B8A6] flex items-center justify-center shrink-0">
                    {getPillarIcon(activePillar.id, 'w-5 h-5')}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0F8F83]">
                        Pillar {activePillar.number}
                      </span>
                      <span className="text-[#070D1A]/30">·</span>
                      <span className="text-xs font-mono font-semibold text-[#070D1A]/70">
                        {activePillar.badge}
                      </span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#070D1A] tracking-tight mt-0.5">
                      {activePillar.title}
                    </h3>
                  </div>
                </div>

                <p className="text-base sm:text-lg text-[#070D1A]/80 leading-relaxed font-sans max-w-[62ch]">
                  {activePillar.description}
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      navigate('/contact', {
                        notes: `Interested in Pillar ${activePillar.number}: ${activePillar.title}`,
                      })
                    }
                    className="min-h-[46px] px-6 py-3 rounded-xl bg-[#14B8A6] hover:bg-[#10B981] text-[#070D1A] font-semibold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer shadow-sm"
                  >
                    <span>See {activePillar.title} in Action</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => navigate(`/services#${activePillar.id}`)}
                    className="min-h-[46px] px-5 py-3 rounded-xl border border-[#070D1A]/15 hover:border-[#14B8A6] text-[#070D1A] font-semibold text-sm transition-colors cursor-pointer"
                  >
                    View Technical Specs
                  </button>
                </div>
              </div>

              {/* Right Column: Deliverable Checklist */}
              <div className="lg:col-span-5 bg-[#FAF8F5] rounded-2xl border border-[#070D1A]/10 p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-[#070D1A]/10 pb-3">
                  <span className="label-eyebrow text-[#0F8F83]">
                    Included Engineering Deliverables
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-[#070D1A]/60">
                    100% Done-For-You
                  </span>
                </div>

                <ul className="space-y-3">
                  {activePillar.features.map((feat, fIdx) => (
                    <li
                      key={fIdx}
                      className="flex items-start gap-2.5 text-sm text-[#070D1A]/85 leading-snug"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#14B8A6] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Closing Engineering Standard Banner */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mt-10 p-6 sm:p-8 rounded-3xl bg-[#0B1324] text-[#FAF8F5] border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl"
        >
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#14B8A6]/15 border border-[#14B8A6]/30 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 text-[#14B8A6]" />
            </div>
            <div>
              <h4 className="text-lg sm:text-xl font-serif font-bold text-[#FAF8F5]">
                The Doctor Never Touches Any Software
              </h4>
              <p className="text-sm text-[#FAF8F5]/75 mt-1 max-w-2xl leading-relaxed">
                Our engineering team wires your website, official Meta WhatsApp Cloud API, and AI voice line directly to your reception. You only see confirmed consultations.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="w-full md:w-auto min-h-[46px] px-6 py-3 bg-[#14B8A6] hover:bg-[#10B981] text-[#070D1A] font-semibold text-sm rounded-xl shrink-0 inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Book Free Clinic Audit</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};
