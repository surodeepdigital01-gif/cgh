import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../config/siteConfig.ts';
import { trackEvent } from '../utils/analytics.ts';

export const FloatingWhatsApp: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [msg, setMsg] = useState('');

  const whatsappUrl = `https://wa.me/918293471447?text=${encodeURIComponent(
    msg.trim() ||
      'Hello Clinic Growth Helpers, I run a healthcare clinic in India and would like to learn more about your done-for-you patient growth system.'
  )}`;

  const handleChatClick = () => {
    trackEvent('whatsapp_click', { location: 'floating_widget' });
    setIsOpen(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className="fixed bottom-5 right-5 z-40 flex flex-col items-end"
    >
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.2 }}
                className="mb-3 w-80 max-w-[calc(100vw-40px)] bg-[#111B2E] rounded-3xl shadow-2xl border border-white/15 overflow-hidden text-[#FAF8F5]"
              >
                <div className="bg-[#070D1A] p-4 flex items-center justify-between border-b border-white/10">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-full bg-[#14B8A6]/15 border border-[#14B8A6]/30 flex items-center justify-center text-[#14B8A6]">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-xs text-[#FAF8F5]">Clinic Growth Helpers</h4>
                      <p className="text-[11px] text-[#14B8A6]">WhatsApp Strategy Desk</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="min-w-[40px] min-h-[40px] -mr-1 text-[#FAF8F5]/75 hover:text-[#FAF8F5] flex items-center justify-center rounded-lg cursor-pointer"
                    aria-label="Close WhatsApp widget"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-4 space-y-3 text-xs">
                  <div className="bg-[#0B1324] p-3.5 rounded-2xl border border-white/10 space-y-1.5">
                    <p className="font-semibold text-[#FAF8F5]">Dr. / Clinic Director</p>
                    <p className="text-[#FAF8F5]/75 leading-relaxed">
                      Losing prospective patients to missed OPD calls or slow WhatsApp replies? Message our engineering desk directly.
                    </p>
                    <p className="text-[11px] text-[#FAF8F5]/65 pt-1 font-mono">
                      WhatsApp: <strong className="text-[#14B8A6]">{siteConfig.brand.whatsapp}</strong>
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    <input
                      type="text"
                      value={msg}
                      onChange={(e) => setMsg(e.target.value)}
                      placeholder="Type your clinic city or question..."
                      className="w-full min-h-[44px] px-3 py-2 text-xs bg-[#070D1A] text-[#FAF8F5] border border-white/15 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#14B8A6] placeholder:text-[#FAF8F5]/40"
                    />
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={handleChatClick}
                      className="w-full min-h-[44px] py-2.5 px-3 bg-[#14B8A6] hover:bg-[#10B981] text-[#070D1A] font-semibold rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-sm cursor-pointer transition-colors"
                    >
                      <span>Start Chat on WhatsApp</span>
                      <Send className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <p className="text-[11px] text-[#FAF8F5]/60 text-center flex items-center justify-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#14B8A6]" />
                    <span>100% Doctor Confidentiality</span>
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="w-12 h-12 rounded-full bg-[#14B8A6] hover:bg-[#10B981] text-[#070D1A] shadow-[0_8px_24px_rgba(7,13,26,0.45)] flex items-center justify-center cursor-pointer transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#14B8A6]"
            aria-label={isOpen ? 'Close WhatsApp chat' : 'Open WhatsApp chat'}
          >
            {isOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <MessageSquare className="w-5 h-5 fill-current" />
            )}
          </button>
        </motion.div>
  );
};
