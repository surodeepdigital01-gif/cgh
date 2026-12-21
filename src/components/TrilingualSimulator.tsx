import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { siteConfig } from '../config/siteConfig.ts';
import {
  PhoneCall,
  MessageSquare,
  Volume2,
  Square,
  CheckCheck,
  Sparkles,
  ArrowRight,
  Mic,
  X,
} from 'lucide-react';
import { useRouter } from '../router/Router.tsx';

export const TrilingualSimulator: React.FC = () => {
  const { navigate } = useRouter();
  const [activeLangId, setActiveLangId] = useState<string>(siteConfig.trilingualSimulator[0].id);
  const [isPlaying, setIsPlaying] = useState(false);
  const [voiceModalOpen, setVoiceModalOpen] = useState(false);
  const fallbackTimerRef = useRef<number | null>(null);

  const currentSim =
    siteConfig.trilingualSimulator.find((item) => item.id === activeLangId) ||
    siteConfig.trilingualSimulator[0];

  const stopSpeech = () => {
    if (fallbackTimerRef.current) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
  };

  useEffect(() => {
    stopSpeech();
    return () => stopSpeech();
  }, [activeLangId]);

  const handlePlaySample = () => {
    if (isPlaying) {
      stopSpeech();
      return;
    }

    setIsPlaying(true);

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(currentSim.voiceCall.speechSample);
        utterance.lang =
          activeLangId === 'bengali' ? 'bn-IN' : activeLangId === 'hinglish' ? 'hi-IN' : 'en-IN';
        utterance.rate = 0.96;
        utterance.onend = () => {
          setIsPlaying(false);
          if (fallbackTimerRef.current) {
            window.clearTimeout(fallbackTimerRef.current);
            fallbackTimerRef.current = null;
          }
        };
        utterance.onerror = () => {
          setIsPlaying(false);
        };
        window.speechSynthesis.speak(utterance);
      } catch {
        // Fallback visual timer runs below
      }
    }

    // Visual safety timer so waveform never gets stuck on environments without TTS voices
    fallbackTimerRef.current = window.setTimeout(() => {
      setIsPlaying(false);
    }, 8500);
  };

  return (
    <section
      id="ai-simulator"
      className="scroll-mt-24 py-16 md:py-20 lg:py-24 bg-[#070D1A] text-[#FAF8F5] relative border-t border-white/10"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Language Switcher Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#14B8A6]/10 border border-[#14B8A6]/25 label-eyebrow text-[#14B8A6] mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#14B8A6]" />
              <span>Interactive Trilingual AI Front-Desk</span>
            </div>

            <h2 className="text-[clamp(2rem,3.5vw,3rem)] leading-[1.18] tracking-[-0.01em] font-serif font-bold text-[#FAF8F5]">
              Experience Our Trilingual AI Receptionist
            </h2>

            <p className="text-[#FAF8F5]/75 text-base sm:text-lg mt-3 leading-[1.6] font-sans">
              Switch between English, Hinglish, and Bengali to inspect how our WhatsApp Concierge and 24/7 AI Voice Line qualify patients and reserve OPD slots in seconds.
            </p>
          </div>

          {/* Language Tabs - Single Horizontal Row */}
          <div className="inline-flex items-center p-1.5 rounded-2xl bg-[#111B2E] border border-white/10 self-start lg:self-auto">
            {siteConfig.trilingualSimulator.map((lang) => {
              const isActive = lang.id === activeLangId;
              return (
                <button
                  key={lang.id}
                  type="button"
                  onClick={() => setActiveLangId(lang.id)}
                  className={`relative px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    isActive ? 'text-[#070D1A]' : 'text-[#FAF8F5]/75 hover:text-[#FAF8F5]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="sim-lang-tab"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 bg-[#14B8A6] rounded-xl"
                    />
                  )}
                  <span className="relative z-10">{lang.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Split-Screen Simulator Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSim.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch"
          >
            {/* Left Side: Live WhatsApp Symptom Triage & Slot Confirmation */}
            <div className="lg:col-span-6 bg-[#111B2E]/95 backdrop-blur-xl rounded-3xl border border-white/10 overflow-hidden flex flex-col justify-between shadow-[0_20px_50px_rgba(3,7,18,0.45)]">
              <div>
                {/* WhatsApp Header */}
                <div className="px-6 py-4 bg-[#0B1324] border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#14B8A6]/15 border border-[#14B8A6]/35 flex items-center justify-center">
                      <MessageSquare className="w-5 h-5 text-[#14B8A6]" />
                    </div>
                    <div>
                      <p className="font-serif font-bold text-sm sm:text-base text-[#FAF8F5]">
                        {currentSim.clinicName}
                      </p>
                      <p className="text-[11px] text-[#FAF8F5]/60 font-sans">
                        {currentSim.specialtyTag}
                      </p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-md bg-[#10B981]/15 border border-[#10B981]/30 font-mono text-[10px] font-semibold text-[#10B981]">
                    {currentSim.leadTag}
                  </span>
                </div>

                {/* Chat Thread */}
                <div className="p-5 sm:p-6 space-y-3.5 bg-[#070D1A]/50">
                  {currentSim.whatsappMessages.map((m, idx) => {
                    const isAi = m.sender === 'ai';
                    return (
                      <div
                        key={idx}
                        className={`flex flex-col ${isAi ? 'items-end' : 'items-start'}`}
                      >
                        <div
                          className={`max-w-[88%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed ${
                            isAi
                              ? 'bg-[#14B8A6]/15 border border-[#14B8A6]/35 text-[#FAF8F5] rounded-br-sm'
                              : 'bg-[#111B2E] border border-white/10 text-[#FAF8F5]/90 rounded-bl-sm'
                          }`}
                        >
                          <p>{m.text}</p>
                          <div className="mt-1.5 flex items-center justify-end gap-1.5 text-[10px] font-mono text-[#FAF8F5]/55">
                            <span>{m.time}</span>
                            {isAi && <CheckCheck className="w-3.5 h-3.5 text-[#14B8A6]" />}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="px-6 py-3.5 bg-[#0B1324] border-t border-white/10 flex items-center justify-between text-xs font-mono text-[#FAF8F5]/65">
                <span>Meta Cloud API · Official Verified Business</span>
                <span className="text-[#14B8A6] font-semibold">&lt;5s triage</span>
              </div>
            </div>

            {/* Right Side: AI Voice Receptionist Transcript + Animated Equalizer */}
            <div className="lg:col-span-6 bg-[#111B2E]/95 backdrop-blur-xl rounded-3xl border border-white/10 overflow-hidden flex flex-col justify-between shadow-[0_20px_50px_rgba(3,7,18,0.45)]">
              <div>
                {/* Voice Header */}
                <div className="px-6 py-4 bg-[#0B1324] border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#14B8A6]/15 border border-[#14B8A6]/35 flex items-center justify-center">
                      <PhoneCall className="w-5 h-5 text-[#14B8A6]" />
                    </div>
                    <div>
                      <p className="font-serif font-bold text-sm sm:text-base text-[#FAF8F5]">
                        24/7 AI Voice Call Receptionist
                      </p>
                      <p className="text-[11px] font-mono text-[#FAF8F5]/60">
                        Caller {currentSim.voiceCall.caller} · {currentSim.voiceCall.languageLabel}
                      </p>
                    </div>
                  </div>

                  <span className="font-mono tabular-nums text-xs text-[#14B8A6] bg-[#14B8A6]/10 border border-[#14B8A6]/25 px-2.5 py-1 rounded-md">
                    {currentSim.voiceCall.duration}
                  </span>
                </div>

                {/* Equalizer Waveform Bar + Play Controls */}
                <div className="px-6 py-5 border-b border-white/10 bg-[#070D1A]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={handlePlaySample}
                      className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#14B8A6] hover:bg-[#10B981] text-[#070D1A] font-semibold text-xs inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {isPlaying ? (
                        <>
                          <Square className="w-3.5 h-3.5 fill-current" />
                          <span>Stop Voice Sample</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-4 h-4" />
                          <span>Play Voice Sample</span>
                        </>
                      )}
                    </button>

                    {/* Animated Waveform Bars */}
                    <div className="flex items-center gap-1 h-8 px-2" aria-hidden="true">
                      {[0.45, 0.85, 0.6, 1, 0.5, 0.9, 0.65, 0.8, 0.4].map((heightRatio, bIdx) => (
                        <motion.span
                          key={bIdx}
                          className="w-1 rounded-full bg-[#14B8A6]"
                          animate={
                            isPlaying
                              ? {
                                  height: [
                                    `${Math.round(heightRatio * 10)}px`,
                                    `${Math.round(heightRatio * 28)}px`,
                                    `${Math.round(heightRatio * 12)}px`,
                                  ],
                                  opacity: [0.65, 1, 0.7],
                                }
                              : {
                                  height: `${Math.round(heightRatio * 16)}px`,
                                  opacity: 0.45,
                                }
                          }
                          transition={
                            isPlaying
                              ? {
                                  repeat: Infinity,
                                  duration: 0.65,
                                  delay: bIdx * 0.08,
                                  ease: 'easeInOut',
                                }
                              : { duration: 0.2 }
                          }
                        />
                      ))}
                    </div>
                  </div>

                  <span className="text-[11px] font-mono text-[#FAF8F5]/60">
                    {isPlaying ? 'Speaking live preview...' : 'Zero busy tones · Simultaneous lines'}
                  </span>
                </div>

                {/* Call Transcript */}
                <div className="p-5 sm:p-6 space-y-3.5">
                  {currentSim.voiceCall.transcript.map((item, idx) => {
                    const isAi = item.speaker === 'AI Receptionist';
                    return (
                      <div
                        key={idx}
                        className={`p-3.5 rounded-2xl border text-xs sm:text-sm leading-relaxed ${
                          isAi
                            ? 'bg-[#0B1324] border-[#14B8A6]/30 text-[#FAF8F5]'
                            : 'bg-white/[0.04] border-white/10 text-[#FAF8F5]/80'
                        }`}
                      >
                        <span
                          className={`block font-mono text-[10px] font-bold uppercase tracking-wider mb-1 ${
                            isAi ? 'text-[#14B8A6]' : 'text-[#FAF8F5]/55'
                          }`}
                        >
                          {item.speaker}
                        </span>
                        <p>{item.line}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Footer Actions */}
              <div className="px-6 py-4 bg-[#0B1324] border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-[#FAF8F5]/65 font-sans">
                  Logs recordings, summaries &amp; SMS booking link
                </span>
                <button
                  type="button"
                  onClick={() => setVoiceModalOpen(true)}
                  className="min-h-[40px] px-4 py-2 rounded-xl border border-[#14B8A6]/40 hover:bg-[#14B8A6]/15 text-[#14B8A6] font-semibold text-xs inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Mic className="w-3.5 h-3.5" />
                  <span>Launch Live Voice Demo</span>
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Live Voice Demo Modal */}
      {voiceModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#070D1A]/85 backdrop-blur-md"
          onClick={() => setVoiceModalOpen(false)}
        >
          <div
            className="bg-[#111B2E] border border-white/15 rounded-3xl max-w-lg w-full p-6 sm:p-8 text-[#FAF8F5] shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-[#14B8A6]">
                  Live Clinic Voice Test
                </span>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#FAF8F5] mt-1">
                  Test Our AI Voice Receptionist for Your Specialty
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setVoiceModalOpen(false)}
                className="min-w-[40px] min-h-[40px] rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-[#FAF8F5]/75 cursor-pointer"
                aria-label="Close voice demo modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-[#FAF8F5]/75 leading-relaxed">
              We configure a live test line customized with your doctor&apos;s OPD hours, consultation fee, and preferred language (English, Hindi, or Bengali) so you can call it directly during your 30-minute audit.
            </p>

            <div className="p-4 rounded-2xl bg-[#070D1A] border border-white/10 space-y-2 text-xs font-mono text-[#FAF8F5]/80">
              <p>• Current Preview: {currentSim.label} ({currentSim.clinicName})</p>
              <p>• Simultaneous Calls: Unlimited (Zero busy tone)</p>
              <p>• Instant Follow-Up: WhatsApp &amp; SMS booking link in &lt;5s</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  setVoiceModalOpen(false);
                  navigate('/contact', {
                    notes: `Requested live AI Voice Receptionist demo (${currentSim.label})`,
                  });
                }}
                className="flex-1 min-h-[46px] px-5 py-3 rounded-xl bg-[#14B8A6] hover:bg-[#10B981] text-[#070D1A] font-semibold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Schedule Live Voice Test</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handlePlaySample}
                className="min-h-[46px] px-5 py-3 rounded-xl border border-white/15 hover:bg-white/5 text-[#FAF8F5] font-semibold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Volume2 className="w-4 h-4 text-[#14B8A6]" />
                <span>{isPlaying ? 'Stop Audio' : 'Hear Audio Sample'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
