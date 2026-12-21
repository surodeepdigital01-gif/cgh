import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { siteConfig } from '../config/siteConfig.ts';

interface KPICounterProps {
  target: number;
  prefix?: string;
  suffix?: string;
}

const ReliableKPICounter: React.FC<KPICounterProps> = ({
  target,
  prefix = '',
  suffix = '',
}) => {
  // Initialize directly at target or animate smoothly on mount so it NEVER gets stuck at 0
  const [displayValue, setDisplayValue] = useState<number>(target);

  useEffect(() => {
    if (target === 0) {
      setDisplayValue(0);
      return;
    }

    const startVal = Math.max(1, Math.floor(target * 0.65));
    setDisplayValue(startVal);

    let startTime: number | null = null;
    let rafId: number;
    const duration = 900;

    const tick = (now: number) => {
      if (!startTime) startTime = now;
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const nextVal = Math.round(startVal + (target - startVal) * eased);
      setDisplayValue(nextVal);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(target);
      }
    };

    rafId = requestAnimationFrame(tick);
    const safetyTimer = setTimeout(() => setDisplayValue(target), duration + 100);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(safetyTimer);
    };
  }, [target]);

  return (
    <span className="font-mono tabular-nums font-bold">
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
};

export const StatsCounter: React.FC = () => {
  return (
    <section className="py-12 md:py-14 bg-[#FAF8F5] text-[#0B1324] border-b border-[#0B1324]/10 relative">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 divide-y lg:divide-y-0 lg:divide-x divide-[#0B1324]/10">
          {siteConfig.stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className={`flex flex-col justify-center text-center p-4 ${
                idx > 1 ? 'pt-6 lg:pt-4' : ''
              }`}
            >
              <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F8F83] tracking-[-0.01em] mb-2">
                <ReliableKPICounter
                  target={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                />
              </div>

              <h3 className="text-base sm:text-lg font-serif font-bold text-[#0B1324] leading-[1.2] tracking-[-0.01em] mb-1.5">
                {stat.label}
              </h3>

              <p className="text-xs sm:text-sm text-[#0B1324]/75 max-w-[260px] mx-auto leading-[1.55] font-sans">
                {stat.subtext}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
