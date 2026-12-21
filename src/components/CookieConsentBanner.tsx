import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, X } from 'lucide-react';
import { Link } from '../router/Router.tsx';
import {
  getCookieConsent,
  setCookieConsent,
  COOKIE_PREFERENCES_EVENT,
} from '../utils/analytics.ts';

export const CookieConsentBanner: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (getCookieConsent() === null) {
      setVisible(true);
    }

    const handleReopen = () => setVisible(true);
    window.addEventListener(COOKIE_PREFERENCES_EVENT, handleReopen);
    return () => window.removeEventListener(COOKIE_PREFERENCES_EVENT, handleReopen);
  }, []);

  const handleChoice = (status: 'accepted' | 'rejected') => {
    setCookieConsent(status);
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          role="dialog"
          aria-live="polite"
          aria-label="Cookie consent preferences"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.24, ease: 'easeOut' }}
          className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-lg z-50 bg-[#0F172A] text-[#FAF8F5] border border-[#14B8A6]/40 rounded-2xl p-5 shadow-[0_20px_50px_rgba(3,7,18,0.65)] font-sans"
        >
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#14B8A6]/15 border border-[#14B8A6]/30 flex items-center justify-center shrink-0 mt-0.5">
              <ShieldCheck className="w-4 h-4 text-[#14B8A6]" />
            </div>

            <div className="flex-1 min-w-0 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <h2 className="text-sm font-semibold text-white">
                  Privacy &amp; Cookie Preferences (DPDP Act)
                </h2>
                <button
                  type="button"
                  onClick={() => handleChoice('rejected')}
                  aria-label="Reject non-essential cookies and close banner"
                  className="text-slate-400 hover:text-white p-1 -mt-1 -mr-1 cursor-pointer rounded-lg"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                We use strictly essential storage to keep forms and navigation working. Optional analytics cookies (e.g., GA4 / Meta Pixel) stay disabled until you accept. Read our{' '}
                <Link
                  href="/cookie-policy"
                  className="text-[#5EEAD4] underline underline-offset-2 hover:text-white"
                >
                  Cookie Policy
                </Link>{' '}
                and{' '}
                <Link
                  href="/privacy"
                  className="text-[#5EEAD4] underline underline-offset-2 hover:text-white"
                >
                  Privacy Policy
                </Link>
                .
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => handleChoice('accepted')}
                  className="min-h-[40px] px-4 py-2 rounded-xl bg-[#0D9488] hover:bg-[#10B981] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  Accept All
                </button>
                <button
                  type="button"
                  onClick={() => handleChoice('rejected')}
                  className="min-h-[40px] px-4 py-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-white border border-white/20 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  Reject Non-Essential
                </button>
              </div>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};
