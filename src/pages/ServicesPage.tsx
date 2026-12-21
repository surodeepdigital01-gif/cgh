import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useRouter } from '../router/Router.tsx';
import { CLINIC_SERVICES } from '../data/clinicData.ts';
import {
  PhoneCall,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Zap,
  Globe,
  MessageCircle,
  Video,
  TrendingUp,
} from 'lucide-react';

export const ServicesPage: React.FC = () => {
  const { navigate } = useRouter();
  const [selectedId, setSelectedId] = useState<string>(CLINIC_SERVICES[0].id);

  const activeService =
    CLINIC_SERVICES.find((s) => s.id === selectedId) || CLINIC_SERVICES[0];

  const getServiceIcon = (id: string) => {
    switch (id) {
      case 'authority-website':
        return <Globe className="w-5 h-5 text-[#14B8A6]" />;
      case 'instant-whatsapp':
        return <MessageCircle className="w-5 h-5 text-[#14B8A6]" />;
      case 'ai-voice-receptionist':
        return <PhoneCall className="w-5 h-5 text-[#14B8A6]" />;
      case 'doctor-authority-studio':
        return <Video className="w-5 h-5 text-[#14B8A6]" />;
      case 'patient-acquisition-engine':
        return <TrendingUp className="w-5 h-5 text-[#14B8A6]" />;
      default:
        return <Zap className="w-5 h-5 text-[#14B8A6]" />;
    }
  };

  return (
    <div className="w-full">
      {/* Header Banner */}
      <section className="bg-[#070D1A] text-[#FAF8F5] pt-24 pb-14 md:pt-28 md:pb-16 border-b border-white/10">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-3xl"
          >
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#14B8A6] block mb-2">
              5 Connected Growth Pillars
            </span>
            <h1 className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-serif font-bold text-[#FAF8F5] tracking-tight leading-[1.15]">
              Connected Patient Acquisition &amp; Front-Desk Architecture
            </h1>
            <p className="text-[#FAF8F5]/75 text-base sm:text-lg mt-4 leading-relaxed max-w-[65ch]">
              Piecemeal websites and disconnected social posts leak patients at reception. Inspect how all five pillars operate together in 14 days without your doctors touching software.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Interactive Tab Deep-Dive */}
      <section className="py-12 md:py-16 bg-[#0B1324] text-[#FAF8F5] border-b border-white/10">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-8">
            {CLINIC_SERVICES.map((srv) => {
              const isSelected = srv.id === selectedId;
              return (
                <button
                  key={srv.id}
                  type="button"
                  onClick={() => setSelectedId(srv.id)}
                  className={`relative p-4 rounded-2xl border text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-[#14B8A6] text-[#FAF8F5]'
                      : 'bg-[#111B2E]/60 border-white/10 text-[#FAF8F5]/75 hover:border-[#14B8A6]/40'
                  }`}
                >
                  {isSelected && (
                    <motion.div
                      layoutId="services-page-tab"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 bg-[#111B2E] rounded-2xl border border-[#14B8A6]/40"
                    />
                  )}
                  <div className="relative z-10 space-y-1.5">
                    <span className="font-mono text-xs font-bold text-[#14B8A6] block">
                      Pillar {srv.number}
                    </span>
                    <span className="font-serif font-bold text-sm leading-snug block">
                      {srv.title}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeService.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="bg-[#111B2E] rounded-3xl border border-white/10 p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start shadow-2xl"
            >
              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#070D1A] border border-white/10 flex items-center justify-center">
                    {getServiceIcon(activeService.id)}
                  </div>
                  <div>
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#14B8A6]">
                      Pillar {activeService.number} · Technical Architecture
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#FAF8F5]">
                      {activeService.title}
                    </h2>
                  </div>
                </div>

                <p className="text-base text-[#FAF8F5]/80 leading-relaxed">
                  {activeService.longDesc}
                </p>

                <div className="p-4 rounded-2xl bg-[#070D1A] border border-white/10 space-y-1">
                  <span className="text-xs font-mono uppercase tracking-wider text-[#14B8A6] block">
                    Front-Desk &amp; Doctor Workflow Impact
                  </span>
                  <p className="text-sm text-[#FAF8F5]/80 leading-relaxed">
                    {activeService.howItWorks}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#070D1A] rounded-2xl border border-white/10 p-6 space-y-5">
                <div className="pb-3 border-b border-white/10">
                  <span className="text-xs font-mono uppercase tracking-wider text-[#14B8A6] block">
                    Target Operational Outcome
                  </span>
                  <p className="text-lg font-serif font-bold text-[#FAF8F5] mt-1">
                    {activeService.impactMetric}
                  </p>
                </div>

                <ul className="space-y-3 text-sm text-[#FAF8F5]/85">
                  {activeService.deliverables.map((del, dIdx) => (
                    <li key={dIdx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#14B8A6] shrink-0 mt-0.5" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() =>
                    navigate('/contact', {
                      notes: `Interested in Pillar ${activeService.number}: ${activeService.title}`,
                    })
                  }
                  className="w-full min-h-[46px] px-5 py-3 bg-[#14B8A6] hover:bg-[#10B981] text-[#070D1A] font-semibold rounded-xl text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Deploy Pillar {activeService.number}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Complete 5-Pillar Reference Stack */}
      <section className="py-16 md:py-20 bg-[#F7F3E9] text-[#070D1A]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl">
            <span className="label-eyebrow text-[#0F8F83] block mb-2">
              Full Infrastructure Breakdown
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#070D1A]">
              All 5 Pillars Built Under One Unified Partnership
            </h2>
          </div>

          <div className="space-y-8">
            {CLINIC_SERVICES.map((srv, idx) => (
              <motion.div
                key={srv.id}
                id={srv.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className="scroll-mt-24 p-6 sm:p-9 rounded-3xl border border-[#070D1A]/10 bg-white shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-[#070D1A] bg-[#14B8A6]/20 px-3 py-1 rounded-md">
                      Pillar {srv.number}
                    </span>
                    <div className="p-2 bg-[#0B1324] rounded-lg">{getServiceIcon(srv.id)}</div>
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-[#070D1A]">{srv.title}</h3>
                  <p className="text-sm sm:text-base text-[#070D1A]/75 leading-relaxed">
                    {srv.longDesc}
                  </p>
                </div>

                <div className="lg:col-span-5 bg-[#FAF8F5] p-6 rounded-2xl border border-[#070D1A]/10 flex flex-col justify-between space-y-5">
                  <ul className="space-y-2.5 text-xs sm:text-sm text-[#070D1A]/85">
                    {srv.deliverables.map((item, dIdx) => (
                      <li key={dIdx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#14B8A6] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() =>
                      navigate('/contact', { notes: `Interested in Pillar ${srv.number}: ${srv.title}` })
                    }
                    className="w-full min-h-[44px] py-2.5 px-4 bg-[#0B1324] hover:bg-[#111B2E] text-[#FAF8F5] font-semibold rounded-xl text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>Inquire About Pillar {srv.number}</span>
                    <ArrowRight className="w-4 h-4 text-[#14B8A6]" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Band */}
      <section className="py-16 md:py-20 bg-[#070D1A] text-[#FAF8F5] text-center border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <ShieldCheck className="w-10 h-10 text-[#14B8A6] mx-auto" />
          <h2 className="text-3xl font-serif font-bold text-[#FAF8F5] tracking-tight">
            Ready to Deploy All 5 Pillars in 14 Days?
          </h2>
          <p className="text-[#FAF8F5]/75 text-sm sm:text-base max-w-xl mx-auto">
            Book a 30-minute clinic growth audit to see how the complete system launches without adding workload to your reception desk.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="min-h-[48px] px-8 py-3.5 bg-[#14B8A6] hover:bg-[#10B981] text-[#070D1A] font-semibold rounded-xl text-sm transition-colors shadow-lg inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Book Free Clinic Audit</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
