import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from '../router/Router.tsx';
import { ShieldCheck } from 'lucide-react';
import {
  getCookieConsent,
  setCookieConsent,
  onCookieConsentChange,
  CookieConsentValue,
} from '../utils/analytics.ts';

export const CookieConsentBanner: React.FC = () => {
  const [consent, setConsent] = useState<CookieConsentValue>(() => getCookieConsent());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setConsent(getCookieConsent());
    return onCookieConsentChange((val) => setConsent(val));
  }, []);

  const handleChoice = (choice: 'accepted' | 'rejected') => {
    setCookieConsent(choice);
    setConsent(choice);
  };

  const shouldShow = mounted && consent === null;

  return (
    <AnimatePresence>
      {shouldShow && (
        <motion.aside
          role="dialog"
          aria-live="polite"
          aria-label="Cookie & Privacy Notice"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.24, ease: 'easeOut' }}
          className="fixed bottom-4 left-4 right-20 sm:right-auto sm:max-w-md z-50 rounded-2xl bg-[#0B1220]/95 backdrop-blur-xl border border-white/15 shadow-[0_18px_50px_rgba(3,7,18,0.6)] p-4 sm:p-5 text-[#FAF8F5]"
        >
          <div className="space-y-3">
            <div className="flex items-start gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#10B981]/15 border border-[#10B981]/30 flex items-center justify-center shrink-0 mt-0.5">
                <ShieldCheck className="w-4 h-4 text-[#10B981]" />
              </div>
              <div className="space-y-1">
                <h2 className="font-sans text-sm font-semibold text-white">
                  Cookie &amp; Privacy Notice
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Strictly necessary storage stays on so the site works smoothly. Analytics (GA4) and Marketing (Meta Pixel) stay off until you accept. Read our{' '}
                  <Link
                    href="/cookie-policy"
                    className="text-[#5EEAD4] underline underline-offset-2 hover:text-white"
                  >
                    Cookie Policy
                  </Link>
                  .
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => handleChoice('accepted')}
                className="flex-1 min-h-[40px] px-4 py-2 rounded-xl bg-[#10B981] hover:bg-[#0D9488] text-[#0B1220] hover:text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                Accept All
              </button>
              <button
                type="button"
                onClick={() => handleChoice('rejected')}
                className="flex-1 min-h-[40px] px-4 py-2 rounded-xl bg-transparent hover:bg-white/10 text-white border border-white/30 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                Reject Non-Essential
              </button>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};
