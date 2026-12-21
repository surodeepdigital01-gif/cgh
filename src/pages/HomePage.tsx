import React from 'react';
import { Hero } from '../components/Hero.tsx';
import { MarqueeStrip } from '../components/MarqueeStrip.tsx';
import { StatsCounter } from '../components/StatsCounter.tsx';
import { ProblemSection } from '../components/ProblemSection.tsx';
import { SolutionSection } from '../components/SolutionSection.tsx';
import { TrilingualSimulator } from '../components/TrilingualSimulator.tsx';
import { HowItWorksTimeline } from '../components/HowItWorksTimeline.tsx';
import { ComparisonTable } from '../components/ComparisonTable.tsx';
import { WhoWeServe } from '../components/WhoWeServe.tsx';
import { RevenueTeaserSection } from '../components/RevenueTeaserSection.tsx';
import { ResultsSection } from '../components/ResultsSection.tsx';
import { FAQSection } from '../components/FAQSection.tsx';
import { FinalCTAForm } from '../components/FinalCTAForm.tsx';

export const HomePage: React.FC = () => {
  return (
    <div className="w-full">
      {/* 1. Hero Section & Animated Apex Clinic Concierge Card */}
      <Hero />

      {/* 2. Dual-Track Smooth Marquee + 5-Client Authority Strip */}
      <MarqueeStrip />

      {/* 3. KPI Metrics Strip */}
      <StatsCounter />

      {/* 4. Hidden Revenue Leak Cards + Embedded Practice Leak Calculator */}
      <ProblemSection />

      {/* 5. Interactive 5-Pillar Growth System Showcase */}
      <SolutionSection />

      {/* 6. Trilingual Interactive AI Concierge Simulator (EN / Hinglish / Bengali) */}
      <TrilingualSimulator />

      {/* 7. 14-Day 4-Phase Turnkey Rollout */}
      <HowItWorksTimeline />

      {/* 8. Done-For-You vs DIY Software & Agencies */}
      <ComparisonTable />

      {/* 9. Specialty Focus Grid with Interactive Filter */}
      <WhoWeServe />

      {/* 10. Compact 1-Year Clinic Growth Projection Teaser */}
      <RevenueTeaserSection />

      {/* 11. Ethical Results & Doctor Scenarios */}
      <ResultsSection />

      {/* 12. Searchable Clinic Director FAQ */}
      <FAQSection />

      {/* 13. Free 8:42 PM Secret-Shopper Clinic Audit Form */}
      <FinalCTAForm />
    </div>
  );
};
