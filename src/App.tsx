/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'motion/react';
import { RouterProvider, useRouter } from './router/Router.tsx';
import { Navbar } from './components/Navbar.tsx';
import { Footer } from './components/Footer.tsx';
import { FloatingWhatsApp } from './components/FloatingWhatsApp.tsx';
import { CookieConsentBanner } from './components/CookieConsentBanner.tsx';
import { PlaceholderGuideModal } from './components/PlaceholderGuideModal.tsx';
import { Preloader } from './components/Preloader.tsx';
import { ScrollProgressBar } from './components/ScrollProgressBar.tsx';

// Pages
import { HomePage } from './pages/HomePage.tsx';
import { ServicesPage } from './pages/ServicesPage.tsx';
import { HowItWorksPage } from './pages/HowItWorksPage.tsx';
import { GrowthGuaranteePage } from './pages/GrowthGuaranteePage.tsx';
import { CalculatorPage } from './pages/CalculatorPage.tsx';
import { PricingPage } from './pages/PricingPage.tsx';
import { TwelveMonthRevenuePage } from './pages/TwelveMonthRevenuePage.tsx';
import { AboutPage } from './pages/AboutPage.tsx';
import { ContactPage } from './pages/ContactPage.tsx';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage.tsx';
import { CookiePolicyPage } from './pages/CookiePolicyPage.tsx';
import { CompliancePage } from './pages/CompliancePage.tsx';
import { DpdpCompliancePage } from './pages/DpdpCompliancePage.tsx';
import { TermsPage } from './pages/TermsPage.tsx';
import { RefundPolicyPage } from './pages/RefundPolicyPage.tsx';
import { SpecialtiesPage } from './pages/SpecialtiesPage.tsx';
import { SpecialtyDetailPage } from './pages/SpecialtyDetailPage.tsx';
import { applyRouteSeo } from './utils/seo.ts';

const MainLayout: React.FC = () => {
  const { currentPath, navigate } = useRouter();
  const [placeholderModalOpen, setPlaceholderModalOpen] = useState(false);

  useEffect(() => {
    applyRouteSeo(currentPath);
  }, [currentPath]);

  const renderCurrentPage = () => {
    if (
      currentPath === '/specialties/hair-transplant' ||
      currentPath === '/specialties/cosmetic-laser'
    ) {
      if (typeof window !== 'undefined') {
        setTimeout(() => navigate('/specialties/dermatology'), 0);
      }
      return <SpecialtyDetailPage slug="dermatology" />;
    }

    if (currentPath.startsWith('/specialties/')) {
      const slug = currentPath.replace('/specialties/', '').replace(/\/$/, '');
      return <SpecialtyDetailPage slug={slug} />;
    }

    switch (currentPath) {
      case '/':
        return <HomePage />;
      case '/services':
        return <ServicesPage />;
      case '/specialties':
        return <SpecialtiesPage />;
      case '/how-it-works':
        return <HowItWorksPage />;
      case '/pricing':
        return <PricingPage />;
      case '/12-month-revenue':
        return <TwelveMonthRevenuePage />;
      case '/12-month-growth-charter':
        return <GrowthGuaranteePage />;
      case '/growth-commitment':
      case '/growth-guarantee':
        if (typeof window !== 'undefined') {
          setTimeout(() => navigate('/12-month-growth-charter'), 0);
        }
        return <GrowthGuaranteePage />;
      case '/calculator':
        return <CalculatorPage />;
      case '/about':
        return <AboutPage />;
      case '/contact':
        return <ContactPage />;
      case '/compliance':
        return <CompliancePage />;
      case '/dpdp-compliance':
        return <DpdpCompliancePage />;
      case '/privacy':
      case '/privacy-policy':
        return <PrivacyPolicyPage />;
      case '/cookie-policy':
        return <CookiePolicyPage />;
      case '/terms':
        return <TermsPage />;
      case '/refund-policy':
        return <RefundPolicyPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#070D1A] text-[#FAF8F5] selection:bg-[#14B8A6]/30 selection:text-[#FAF8F5] overflow-x-clip">
      <Preloader />
      <ScrollProgressBar />
      <Navbar />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPath}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            {renderCurrentPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onOpenPlaceholderGuide={() => setPlaceholderModalOpen(true)} />
      <FloatingWhatsApp />
      <CookieConsentBanner />

      <PlaceholderGuideModal
        isOpen={placeholderModalOpen}
        onClose={() => setPlaceholderModalOpen(false)}
      />
    </div>
  );
};

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider>
        <MainLayout />
      </RouterProvider>
    </MotionConfig>
  );
}
