import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useRouter } from '../router/Router.tsx';
import { siteConfig } from '../config/siteConfig.ts';
import { ArrowRight, Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { currentPath, navigate } = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Services', href: '/services' },
    { label: 'Specialties', href: '/specialties' },
    { label: 'How It Works', href: '/how-it-works' },
    { label: '12-Mo Revenue', href: '/12-month-revenue' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    navigate(href);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 h-16 transition-all duration-200 bg-[#070D1A]/88 backdrop-blur-xl border-b border-white/10 text-[#F7F3E9] ${
        isScrolled ? 'shadow-[0_10px_30px_rgba(7,13,26,0.65)] bg-[#070D1A]/95' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between gap-4 lg:gap-6">
        {/* Zone 1: Brand Monogram + Wordmark (Single line) */}
        <button
          type="button"
          onClick={() => handleNavClick('/')}
          className="group flex items-center gap-2.5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6] rounded-xl min-h-[44px] shrink-0"
        >
          <div className="w-9 h-9 rounded-xl bg-[#070D1A] border border-[#14B8A6]/35 shadow-sm group-hover:border-[#14B8A6] transition-colors overflow-hidden shrink-0">
            <img
              src="/assets/aistudio/853711482_122147427393242012_2723980234479628581_n_ab7e30f0.jpg"
              alt="Clinic Growth Helpers Logo"
              width={36}
              height={36}
              className="w-full h-full object-cover scale-[1.16]"
              referrerPolicy="no-referrer"
            />
          </div>
          <span className="text-base sm:text-lg font-serif font-bold tracking-[-0.01em] text-[#F7F3E9] whitespace-nowrap shrink-0">
            {siteConfig.brand.name}
          </span>
        </button>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-3.5 xl:gap-5 text-[13px] xl:text-sm font-medium text-[#F7F3E9]/80 font-sans"
        >
          {navLinks.map((link) => {
            const isActive =
              currentPath === link.href ||
              (link.href !== '/' && currentPath.startsWith(link.href));
            return (
              <button
                key={link.label}
                type="button"
                onClick={() => handleNavClick(link.href)}
                className={`relative py-2 group transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6] rounded-md min-h-[40px] flex items-center whitespace-nowrap shrink-0 ${
                  isActive ? 'text-[#14B8A6]' : 'hover:text-[#FAF8F5]'
                }`}
              >
                <span>{link.label}</span>
                <span
                  className={`absolute bottom-1.5 left-0 h-0.5 bg-[#14B8A6] rounded-full transition-all duration-200 ease-out ${
                    isActive ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Mint-Teal Primary Action */}
        <div className="hidden lg:flex items-center shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('/contact')}
            className="group inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] bg-[#14B8A6] hover:bg-[#10B981] text-[#070D1A] text-sm font-semibold rounded-xl shadow-sm transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070D1A]"
          >
            <span>Book Free Clinic Audit</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 shrink-0" />
          </button>
        </div>

        {/* Mobile & Tablet Actions (<1024px) */}
        <div className="flex items-center gap-2 lg:hidden shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('/contact')}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] bg-[#14B8A6] hover:bg-[#10B981] text-[#070D1A] text-xs font-semibold rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Book Free Audit</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="min-w-[44px] min-h-[44px] p-2.5 rounded-xl transition-colors cursor-pointer text-[#F7F3E9] hover:bg-white/10 flex items-center justify-center"
            aria-label="Toggle navigation"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Dropdown Drawer (<1024px) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden border-b px-6 pt-3 pb-6 space-y-3 shadow-2xl overflow-hidden bg-[#0B1324]/98 backdrop-blur-xl border-white/10 text-[#F7F3E9]"
          >
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => {
                const isActive = currentPath === link.href;
                return (
                  <button
                    key={link.label}
                    type="button"
                    onClick={() => handleNavClick(link.href)}
                    className={`text-left min-h-[44px] py-2.5 px-3 rounded-xl text-base font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#111B2E] text-[#14B8A6]'
                        : 'text-[#F7F3E9]/85 hover:bg-[#111B2E] hover:text-[#FAF8F5]'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </div>

            <div className="pt-3 border-t border-white/10">
              <button
                type="button"
                onClick={() => handleNavClick('/contact')}
                className="w-full min-h-[48px] py-3 px-4 bg-[#14B8A6] hover:bg-[#10B981] text-[#070D1A] text-sm font-semibold rounded-xl text-center shadow-sm flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <span>Book Free Clinic Audit</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
