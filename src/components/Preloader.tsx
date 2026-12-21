import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export const Preloader: React.FC<{ onComplete?: () => void }> = ({ onComplete }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const hasSeen = sessionStorage.getItem('clinic_preloader_seen');
    if (hasSeen) {
      setIsVisible(false);
      if (onComplete) onComplete();
      return;
    }

    const timer = setTimeout(() => {
      setIsVisible(false);
      sessionStorage.setItem('clinic_preloader_seen', 'true');
      if (onComplete) onComplete();
    }, 1100);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#070D1A] text-[#FAF8F5]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4, ease: 'easeInOut' } }}
        >
          <motion.div
            className="flex flex-col items-center gap-3"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          >
            <div className="w-14 h-14 rounded-2xl bg-[#0B1324] border border-[#14B8A6]/40 shadow-[0_0_28px_rgba(20,184,166,0.25)] overflow-hidden mb-1">
              <img
                src="/assets/aistudio/853711482_122147427393242012_2723980234479628581_n_ab7e30f0.jpg"
                alt="Clinic Growth Helpers Logo"
                width={64}
                height={64}
                className="w-full h-full object-cover scale-[1.16]"
                referrerPolicy="no-referrer"
              />
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif tracking-[-0.01em] leading-[1.2] text-[#FAF8F5]">
              Clinic Growth Helpers
            </h2>
            <p className="label-eyebrow text-[#14B8A6]">
              Patient Acquisition Systems
            </p>
          </motion.div>

          <div className="w-56 h-[2px] bg-white/10 rounded-full mt-6 overflow-hidden relative">
            <motion.div
              className="h-full bg-[#14B8A6]"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 0.9, ease: 'easeInOut' }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
