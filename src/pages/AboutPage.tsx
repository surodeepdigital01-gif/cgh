import React, { useState } from 'react';
import { useRouter } from '../router/Router.tsx';
import {
  ShieldCheck,
  HeartHandshake,
  Stethoscope,
  PhoneCall,
  CheckCircle2,
  Building,
  Users,
  Sparkles,
  Play,
  X,
  Linkedin,
  Instagram,
} from 'lucide-react';
import { FOUNDER, siteConfig } from '../config/siteConfig.ts';

export const AboutPage: React.FC = () => {
  const { navigate } = useRouter();
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-[#070D1A] text-[#FAF8F5] pt-24 pb-14 md:pt-28 md:pb-16 border-b border-white/10">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#14B8A6] block">
              Our Mission &amp; Engineering Standard
            </span>
            <h1 className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-serif font-bold text-[#FAF8F5] tracking-tight leading-[1.15]">
              Eliminating the 28%+ After-Hours Call Leak for Indian Clinics
            </h1>
            <p className="text-[#FAF8F5]/75 text-base sm:text-lg leading-relaxed max-w-[65ch]">
              Now trusted by 5+ active specialty clinics across India, we engineer done-for-you front-desk and patient acquisition systems built around one rule: the doctor never touches software.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-20 bg-[#F7F3E9] text-[#070D1A]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Origin & Mission */}
          <div className="space-y-5">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#070D1A]">
              Why We Started: The Reality of Indian Clinic Reception
            </h2>
            <p className="text-base text-[#070D1A]/80 leading-relaxed">
              Across Indian cities, over 28% of patient phone calls arrive after 7:00 PM or during peak OPD billing when reception desks are already handling walk-in patients. A patient experiencing sudden skin flare-ups, dental pain, or joint discomfort rarely waits on hold—they tap the next clinic on Google Maps within 45 seconds.
            </p>
            <div className="p-6 bg-white rounded-2xl border border-[#070D1A]/10 shadow-xs">
              <blockquote className="font-serif italic text-base sm:text-lg text-[#070D1A] leading-relaxed">
                &ldquo;Doctors spend decades mastering clinical outcomes. Losing a patient to a busy desk phone at 8:42 PM is not a medical limitation—it is an engineering bottleneck that we eliminate completely in 14 days.&rdquo;
              </blockquote>
            </div>
          </div>

          {/* 4 Guiding Principles */}
          <div className="space-y-6 pt-6 border-t border-[#070D1A]/10">
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#070D1A]">
              Our Core Operating Standards
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 bg-white rounded-2xl border border-[#070D1A]/10 space-y-2 shadow-xs">
                <div className="flex items-center gap-2 text-[#070D1A] font-bold text-sm font-serif">
                  <ShieldCheck className="w-5 h-5 text-[#14B8A6]" />
                  <span>1. Strict NMC &amp; DPDP Act Compliance</span>
                </div>
                <p className="text-xs sm:text-sm text-[#070D1A]/75 leading-relaxed">
                  We abide strictly by National Medical Commission regulations and India&apos;s DPDP Act 2023—never fabricating reviews or storing confidential diagnostic health charts.
                </p>
              </div>

              <div className="p-6 bg-white rounded-2xl border border-[#070D1A]/10 space-y-2 shadow-xs">
                <div className="flex items-center gap-2 text-[#070D1A] font-bold text-sm font-serif">
                  <HeartHandshake className="w-5 h-5 text-[#14B8A6]" />
                  <span>2. Front-Desk Enablement, Not Replacement</span>
                </div>
                <p className="text-xs sm:text-sm text-[#070D1A]/75 leading-relaxed">
                  Our AI answers simultaneous phone lines and after-hours WhatsApp inquiries so your receptionists can provide warm, unhurried hospitality to walk-in patients.
                </p>
              </div>

              <div className="p-6 bg-white rounded-2xl border border-[#070D1A]/10 space-y-2 shadow-xs">
                <div className="flex items-center gap-2 text-[#070D1A] font-bold text-sm font-serif">
                  <Stethoscope className="w-5 h-5 text-[#14B8A6]" />
                  <span>3. Doctor Never Touches Software</span>
                </div>
                <p className="text-xs sm:text-sm text-[#070D1A]/75 leading-relaxed">
                  Total doctor onboarding time is under 45 minutes. Our engineering team handles code, Meta Business verification, voice training, and monthly performance reporting.
                </p>
              </div>

              <div className="p-6 bg-white rounded-2xl border border-[#070D1A]/10 space-y-2 shadow-xs">
                <div className="flex items-center gap-2 text-[#070D1A] font-bold text-sm font-serif">
                  <CheckCircle2 className="w-5 h-5 text-[#14B8A6]" />
                  <span>4. 100% Clinic Asset Ownership</span>
                </div>
                <p className="text-xs sm:text-sm text-[#070D1A]/75 leading-relaxed">
                  Your clinic retains permanent legal ownership of website code, domain names, official Meta Cloud API accounts, and all patient contact records.
                </p>
              </div>
            </div>
          </div>

          {/* Founder Card (Preserved with Surodeep Oraon & photo) */}
          <div className="space-y-6 pt-6 border-t border-[#070D1A]/10">
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#070D1A]">
              Leadership &amp; Engineering Team
            </h3>

            <div className="p-6 sm:p-8 bg-white rounded-3xl border border-[#070D1A]/10 space-y-8 shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                <div className="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left space-y-4">
                  {FOUNDER.photo && (
                    <img
                      src={FOUNDER.photo}
                      alt={FOUNDER.name}
                      className="w-36 h-36 sm:w-44 sm:h-44 rounded-2xl object-cover shadow-md border-2 border-white ring-1 ring-[#070D1A]/10"
                    />
                  )}
                  <div className="space-y-1">
                    <h4 className="text-xl sm:text-2xl font-serif font-bold text-[#070D1A]">
                      {FOUNDER.name}
                    </h4>
                    <p className="text-sm font-sans text-[#0F8F83] font-semibold">
                      {FOUNDER.title}
                    </p>
                  </div>

                  {(FOUNDER.linkedin || FOUNDER.instagram) && (
                    <div className="flex items-center gap-2 pt-1 flex-wrap justify-center md:justify-start">
                      {FOUNDER.linkedin && (
                        <a
                          href={FOUNDER.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F7F3E9] border border-[#070D1A]/10 text-[#070D1A] text-xs"
                        >
                          <Linkedin className="w-3.5 h-3.5" />
                          <span>LinkedIn</span>
                        </a>
                      )}
                      {FOUNDER.instagram && (
                        <a
                          href={FOUNDER.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F7F3E9] border border-[#070D1A]/10 text-[#070D1A] text-xs"
                        >
                          <Instagram className="w-3.5 h-3.5" />
                          <span>Instagram</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>

                <div className="md:col-span-8 space-y-4">
                  <h4 className="text-lg sm:text-xl font-serif font-bold text-[#070D1A]">
                    Meet the Founder
                  </h4>
                  <div className="space-y-3 font-sans text-sm text-[#070D1A]/75 leading-relaxed">
                    {FOUNDER.bio.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 bg-[#FAF8F5] rounded-2xl border border-[#070D1A]/10 space-y-4">
                <h5 className="font-serif font-bold text-base text-[#070D1A] flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#14B8A6]" />
                  <span>How I work with every clinic</span>
                </h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm font-sans text-[#070D1A]/85">
                  {[
                    'A baseline secret-shopper audit before we start.',
                    'A written 12-month growth target agreed with you.',
                    'A shared live dashboard tracking attended visits.',
                    'A monthly strategic Zoom growth review call.',
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 bg-white p-3.5 rounded-xl border border-[#070D1A]/10"
                    >
                      <span className="w-6 h-6 rounded-full bg-[#14B8A6]/20 text-[#0F8F83] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="leading-snug">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {FOUNDER.teamLine && (
                <div className="p-4 bg-white rounded-xl border border-[#070D1A]/10 flex items-start sm:items-center gap-3 text-sm text-[#070D1A]/80">
                  <Users className="w-5 h-5 text-[#14B8A6] shrink-0 mt-0.5 sm:mt-0" />
                  <p className="leading-relaxed">
                    <strong className="text-[#070D1A] font-semibold">Team: </strong>
                    {FOUNDER.teamLine}
                  </p>
                </div>
              )}

              <div className="p-5 bg-[#FAF8F5] rounded-2xl border border-[#070D1A]/10 space-y-2">
                <div className="flex items-center gap-2 text-[#070D1A] font-serif font-bold text-base">
                  <Building className="w-4 h-4 text-[#14B8A6]" />
                  <span>Remote Operations</span>
                </div>
                <p className="text-sm text-[#070D1A]">{siteConfig.brand.office}</p>
                <div className="text-xs text-[#070D1A]/75 pt-1 flex flex-wrap gap-x-4 gap-y-1">
                  <div>
                    <span className="text-[#070D1A]/55">Phone: </span>
                    <a href="tel:+917863977647" className="font-mono text-[#0F8F83] hover:underline">
                      +91 7863977647
                    </a>{' '}
                    /{' '}
                    <a href="tel:+918293471447" className="font-mono text-[#0F8F83] hover:underline">
                      +91 8293471447
                    </a>
                  </div>
                  <div>
                    <span className="text-[#070D1A]/55">WhatsApp: </span>
                    <a
                      href="https://wa.me/918293471447"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[#0F8F83] hover:underline"
                    >
                      +91 8293471447
                    </a>
                  </div>
                  <div>
                    <span className="text-[#070D1A]/55">Email: </span>
                    <a href="mailto:hello@clinicgrowthhelpers.com" className="text-[#0F8F83] hover:underline">
                      hello@clinicgrowthhelpers.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="px-6 py-3.5 bg-[#14B8A6] hover:bg-[#10B981] text-[#070D1A] font-semibold rounded-xl text-sm transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-sm"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Book a Call with the Founder</span>
                </button>

                {Boolean(FOUNDER.introVideoUrl) && (
                  <button
                    type="button"
                    onClick={() => setVideoModalOpen(true)}
                    className="px-6 py-3.5 border border-[#070D1A]/20 text-[#070D1A] font-semibold rounded-xl text-sm flex items-center justify-center gap-2"
                  >
                    <Play className="w-4 h-4 text-[#14B8A6]" />
                    <span>Watch the 60-second intro</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {videoModalOpen && FOUNDER.introVideoUrl && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#070D1A]/85 backdrop-blur-xs">
              <div className="bg-white rounded-2xl overflow-hidden max-w-2xl w-full shadow-2xl">
                <div className="flex items-center justify-between p-4 border-b">
                  <h4 className="font-serif font-bold text-[#070D1A] text-sm">
                    60-Second Intro with Surodeep Oraon
                  </h4>
                  <button
                    type="button"
                    onClick={() => setVideoModalOpen(false)}
                    aria-label="Close intro video"
                    className="p-1 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="aspect-video w-full bg-black">
                  <iframe
                    src={FOUNDER.introVideoUrl}
                    title="Founder Intro"
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          )}

          {/* Bottom CTA */}
          <div className="p-6 sm:p-8 bg-[#0B1324] text-[#FAF8F5] border border-white/10 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-serif font-bold text-xl text-[#FAF8F5]">
                Partner with Clinic Growth Helpers
              </h3>
              <p className="text-xs sm:text-sm text-[#FAF8F5]/75 mt-1">
                Let&apos;s build a reliable, ethical patient acquisition engine for your practice.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="px-6 py-3 bg-[#14B8A6] hover:bg-[#10B981] text-[#070D1A] font-semibold rounded-xl text-xs transition-colors shrink-0 cursor-pointer flex items-center gap-2"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Book Strategy Call</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
