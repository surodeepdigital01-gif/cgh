import React from 'react';
import { motion } from 'motion/react';
import { Link } from '../router/Router.tsx';
import { DEMO_SITE_URL, siteConfig } from '../config/siteConfig.ts';
import { trackEvent } from '../utils/analytics.ts';
import {
  Phone,
  Mail,
  MapPin,
  MessageSquare,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  Lock,
  CheckCircle2,
  KeyRound,
} from 'lucide-react';

interface FooterProps {
  onOpenPlaceholderGuide?: () => void;
}

export const Footer: React.FC<FooterProps> = () => {
  const currentYear = new Date().getFullYear();

  const systemLinks = [
    { label: 'Services', href: '/services' },
    { label: 'How It Works', href: '/how-it-works' },
    { label: '12-Month Revenue Projection', href: '/12-month-revenue' },
    { label: '12-Month Clinic Growth Charter', href: '/12-month-growth-charter' },
    { label: 'Private Pricing', href: '/pricing' },
  ];

  const specialtyLinks = [
    { label: 'Orthopedics & Joint', href: '/specialties/orthopaedic-physiotherapy' },
    { label: 'IVF & Fertility', href: '/specialties/ivf-fertility' },
    { label: 'Hair Transplant', href: '/specialties/dermatology' },
    { label: 'Dental Implants & Aligners', href: '/specialties/dental' },
    { label: 'Aesthetic Dermatology', href: '/specialties/dermatology' },
  ];

  const companyLinks = [
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Cookie Policy', href: '/cookie-policy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Refund & Cancellation Policy', href: '/refund-policy' },
    { label: 'DPDP Data Compliance', href: '/dpdp-compliance', hasDot: true },
  ];

  const trustBadges = [
    { label: 'NMC Medical Ethics Compliant', icon: ShieldCheck },
    { label: 'DPDP Act 2023 Ready', icon: Lock },
    { label: 'Official Meta WhatsApp Cloud API', icon: CheckCircle2 },
    { label: '100% Clinic Asset Ownership', icon: KeyRound },
  ];

  return (
    <footer className="bg-[#070D1A] text-[#F7F3E9] pt-16 pb-24 sm:pb-20 border-t border-white/10 relative overflow-hidden">
      {/* Subtle Ambient Top Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-48 bg-[#14B8A6]/[0.05] blur-[110px] rounded-full"
      />

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 font-sans">
        {/* TIER 1: TOP PRE-FOOTER CONVERSION BAR */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl border border-white/10 bg-[#0F172A]/60 backdrop-blur-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-[0_18px_45px_rgba(3,7,18,0.45)]"
        >
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#14B8A6]/10 border border-[#14B8A6]/25 text-xs font-medium text-[#14B8A6]">
              <span className="w-2 h-2 rounded-full bg-[#14B8A6] animate-pulse" aria-hidden="true" />
              <span>24/7 AI Systems Operational</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#F7F3E9] tracking-tight leading-tight">
              Stop Losing After-Hours Patients Tonight.
            </h3>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
              Book a free 8:42 PM secret-shopper clinic audit and get your custom leakage report in 24 hours.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="group min-h-[46px] px-5 py-3 bg-[#14B8A6] hover:bg-[#10B981] text-[#070D1A] font-semibold text-sm rounded-xl shadow-sm hover:shadow-[0_8px_24px_rgba(20,184,166,0.28)] transition-all duration-200 inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
            >
              <span>Book Free Clinic Audit</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>

            <a
              href="https://wa.me/918293471447"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { location: 'footer_cta' })}
              className="min-h-[46px] px-5 py-3 bg-[#0F172A]/80 hover:bg-white/[0.08] text-[#F7F3E9] border border-white/15 hover:border-[#14B8A6]/50 font-medium text-sm rounded-xl transition-colors duration-200 inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
            >
              <MessageSquare className="w-4 h-4 text-[#14B8A6]" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </motion.div>

        {/* TIER 2: MAIN 5-COLUMN / 12-COL GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 py-14 border-b border-white/10">
          {/* Brand & Direct Contact (lg:col-span-4) */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              href="/"
              className="inline-flex items-center gap-3 text-xl font-serif font-bold text-[#F7F3E9] tracking-tight group"
            >
              <div className="w-10 h-10 rounded-xl bg-[#070D1A] border border-[#14B8A6]/35 shadow-xs group-hover:scale-105 group-hover:border-[#14B8A6] transition-all overflow-hidden shrink-0">
                <img
                  src="/assets/aistudio/853711482_122147427393242012_2723980234479628581_n_ab7e30f0.jpg"
                  alt="Clinic Growth Helpers Logo"
                  className="w-full h-full object-cover scale-[1.16]"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="whitespace-nowrap">{siteConfig.brand.name}</span>
            </Link>

            <p className="text-sm text-slate-300/85 max-w-sm leading-relaxed">
              Done-for-you patient acquisition &amp; 24/7 AI front-desk engineering for specialty clinics across India.
            </p>

            {/* Clickable Contact Rows */}
            <div className="space-y-2.5 text-xs sm:text-[13px] text-slate-300">
              <div className="flex items-start gap-2.5">
                <span className="w-6 h-6 rounded-md bg-[#0F172A] border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Phone className="w-3.5 h-3.5 text-[#14B8A6]" />
                </span>
                <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 pt-0.5 font-mono tabular-nums">
                  <a
                    href="tel:+917863977647"
                    className="text-[#F7F3E9] hover:text-[#14B8A6] transition-colors whitespace-nowrap"
                  >
                    +91 78639 77647
                  </a>
                  <span className="text-slate-500 font-sans">/</span>
                  <a
                    href="tel:+918293471447"
                    className="text-[#F7F3E9] hover:text-[#14B8A6] transition-colors whitespace-nowrap"
                  >
                    +91 82934 71447
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-md bg-[#0F172A] border border-white/10 flex items-center justify-center shrink-0">
                  <MessageSquare className="w-3.5 h-3.5 text-[#14B8A6]" />
                </span>
                <a
                  href="https://wa.me/918293471447"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F7F3E9] hover:text-[#14B8A6] transition-colors font-mono tabular-nums whitespace-nowrap"
                >
                  WhatsApp: +91 82934 71447
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-md bg-[#0F172A] border border-white/10 flex items-center justify-center shrink-0">
                  <Mail className="w-3.5 h-3.5 text-[#14B8A6]" />
                </span>
                <a
                  href="mailto:hello@clinicgrowthhelpers.com"
                  className="text-[#F7F3E9] hover:text-[#14B8A6] transition-colors whitespace-nowrap"
                >
                  hello@clinicgrowthhelpers.com
                </a>
              </div>

              <div className="flex items-start gap-2.5">
                <span className="w-6 h-6 rounded-md bg-[#0F172A] border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-[#14B8A6]" />
                </span>
                <span className="pt-0.5 text-slate-300 leading-snug">
                  Kolkata, Malda &amp; Siliguri • Serving Pan-India
                </span>
              </div>
            </div>

            {/* Social Icon Row */}
            <div className="pt-1 flex items-center gap-2.5">
              <a
                href="https://www.youtube.com/@Clinicgrowthhelpers"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-lg bg-[#0F172A]/70 border border-white/10 hover:border-teal-400/50 text-slate-300 hover:text-[#14B8A6] flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor" stroke="none" />
                </svg>
              </a>

              <a
                href="https://www.instagram.com/clinicgrowthhelpers?lqvp=MXM5bzFtNnd2cXRrcw=="
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-lg bg-[#0F172A]/70 border border-white/10 hover:border-teal-400/50 text-slate-300 hover:text-[#14B8A6] flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>

              <a
                href="https://www.facebook.com/profile.php?fb_profile_edit_entry_point=%7B%22click_point%22%3A%22edit_profile_button%22%2C%22feature%22%3A%22profile_header%22%7D&id=61587260380164&sk=about"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-lg bg-[#0F172A]/70 border border-white/10 hover:border-teal-400/50 text-slate-300 hover:text-[#14B8A6] flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>

          {/* System (lg:col-span-2) */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold text-[#F7F3E9] uppercase tracking-wider mb-5">
              System
            </h4>
            <ul className="space-y-3 text-sm text-slate-300/80">
              {systemLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-[#14B8A6] transition-colors inline-block"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <a
                  href={DEMO_SITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('live_demo_click', { location: 'footer_system_column' })}
                  className="text-[#14B8A6] hover:text-[#10B981] font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
                >
                  <span>Live 5-Pillar Demo</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
              </li>
            </ul>
          </div>

          {/* Specialties (lg:col-span-3) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold text-[#F7F3E9] uppercase tracking-wider mb-5">
              Specialties
            </h4>
            <ul className="space-y-3 text-sm text-slate-300/80">
              {specialtyLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="hover:text-[#14B8A6] transition-colors inline-block"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/specialties"
                  className="group text-[#14B8A6] hover:text-[#10B981] font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
                >
                  <span>All Specialties</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Legal (lg:col-span-3) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold text-[#F7F3E9] uppercase tracking-wider mb-5">
              Company &amp; Legal
            </h4>
            <ul className="space-y-3 text-sm text-slate-300/80">
              {companyLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="hover:text-[#14B8A6] transition-colors inline-flex items-center gap-2"
                  >
                    <span>{item.label}</span>
                    {'hasDot' in item && item.hasDot && (
                      <span
                        aria-hidden="true"
                        className="w-2 h-2 rounded-full bg-[#10B981] shrink-0"
                      />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* TIER 3: TRUST BADGES + REGULATORY DISCLOSURE + COPYRIGHT BAR */}
        <div className="pt-8 space-y-6">
          {/* Compliance & Tech Badges Row */}
          <div className="flex flex-wrap items-center gap-2.5">
            {trustBadges.map((badge) => {
              const Icon = badge.icon;
              return (
                <span
                  key={badge.label}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0F172A]/80 border border-white/10 text-[11px] font-medium text-slate-200 whitespace-nowrap"
                >
                  <Icon className="w-3.5 h-3.5 text-[#14B8A6] shrink-0" />
                  <span>{badge.label}</span>
                </span>
              );
            })}
          </div>

          {/* Regulatory Disclosure */}
          <p className="text-xs text-slate-400 leading-relaxed max-w-5xl">
            <strong className="text-slate-200 font-semibold">
              National Medical Commission (NMC) Regulatory Disclosure:
            </strong>{' '}
            Clinic Growth Helpers is a patient acquisition and operational automation engineering company for healthcare clinics. We do not provide clinical advice or guarantee medical outcomes.
          </p>

          {/* Bottom Bar (with right-side clearance for FloatingWhatsApp widget) */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-6 border-t border-white/10 text-xs text-slate-400 pr-0 sm:pr-24">
            <div className="space-y-1 text-center sm:text-left">
              <p>
                © {currentYear} {siteConfig.brand.name}. All rights reserved.
              </p>
              <p className="text-[11px] font-mono text-slate-500">
                Legal Entity: Clinic Growth Helpers [Registered Entity Name] · Kolkata, West Bengal, India · GSTIN: [GSTIN Pending]
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-3 gap-y-2">
              <Link
                href="/compliance"
                className="hover:text-[#14B8A6] transition-colors whitespace-nowrap"
              >
                NMC Ethics &amp; Compliance
              </Link>
              <span className="text-slate-600" aria-hidden="true">•</span>
              <Link
                href="/privacy"
                className="hover:text-[#14B8A6] transition-colors whitespace-nowrap"
              >
                DPDP Privacy Policy
              </Link>
              <span className="text-slate-600" aria-hidden="true">•</span>
              <Link
                href="/terms"
                className="hover:text-[#14B8A6] transition-colors whitespace-nowrap"
              >
                Terms of Service
              </Link>
              <span className="text-slate-600" aria-hidden="true">•</span>
              <Link
                href="/12-month-growth-charter"
                className="hover:text-[#14B8A6] transition-colors whitespace-nowrap"
              >
                Our 12-Month Clinic Growth Charter
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
