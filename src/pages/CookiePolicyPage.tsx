import React, { useState, useEffect } from 'react';
import { LegalCenterLayout } from '../components/LegalCenterLayout.tsx';
import { Link } from '../router/Router.tsx';
import { ShieldCheck, BarChart3, Megaphone, RotateCcw, CheckCircle2 } from 'lucide-react';
import {
  getCookieConsent,
  clearCookieConsent,
  onCookieConsentChange,
  CookieConsentValue,
} from '../utils/analytics.ts';

export const CookiePolicyPage: React.FC = () => {
  const [consent, setConsent] = useState<CookieConsentValue>(() => getCookieConsent());

  useEffect(() => {
    return onCookieConsentChange((val) => setConsent(val));
  }, []);

  const cookieCategories = [
    {
      title: 'Strictly Necessary',
      badge: 'Always On',
      badgeClass: 'bg-[#0B1220] text-[#5EEAD4]',
      icon: ShieldCheck,
      description:
        'Essential browser storage required for core navigation, security protections, storing your DPDP cookie preference (cgh_cookie_consent_v1), and maintaining active form/session states.',
    },
    {
      title: 'Analytics',
      badge: 'Opt-In Only',
      badgeClass: 'bg-[#0D9488]/15 text-[#0D9488] border border-[#0D9488]/30',
      icon: BarChart3,
      description:
        'Google Analytics 4 (GA4) and site interaction metrics (revenue_tab_click, pricing_form_submit, whatsapp_click, audit_booked). Strictly blocked until you click Accept All.',
    },
    {
      title: 'Marketing',
      badge: 'Opt-In Only',
      badgeClass: 'bg-[#10B981]/15 text-[#0B1220] border border-[#10B981]/30',
      icon: Megaphone,
      description:
        'Meta Pixel and campaign attribution tags used solely to measure outreach effectiveness. Never loaded or triggered unless you explicitly click Accept All.',
    },
  ];

  return (
    <LegalCenterLayout
      eyebrow="Legal Center · Cookie Governance"
      title="Cookie Policy"
      subtitle="Transparent breakdown of strictly necessary browser storage versus opt-in analytics and marketing tags under India’s DPDP Act, 2023."
      activePath="/cookie-policy"
    >
      {/* Status + Reopen Button */}
      <div className="rounded-2xl bg-[#FBF7F0] border border-[#E2E8F0] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
            Active Consent Status
          </p>
          <p className="text-base font-serif font-bold text-[#0B1220]">
            {consent === 'accepted'
              ? 'Accept All (Analytics & Marketing Enabled)'
              : consent === 'rejected'
              ? 'Reject Non-Essential (Strictly Necessary Only)'
              : 'No Choice Saved Yet (Strictly Necessary Only)'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => clearCookieConsent()}
          className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0D9488] hover:bg-[#10B981] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reopen Cookie Preference Banner</span>
        </button>
      </div>

      {/* 3-Card Breakdown */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#0B1220]">
          1. Cookie &amp; Storage Categories
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {cookieCategories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.title}
                className="rounded-2xl bg-white border border-[#E2E8F0] p-5 space-y-3 flex flex-col"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="w-9 h-9 rounded-xl bg-[#0D9488]/10 border border-[#0D9488]/20 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-[#0D9488]" />
                  </div>
                  <span
                    className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-1 rounded-md whitespace-nowrap ${cat.badgeClass}`}
                  >
                    {cat.badge}
                  </span>
                </div>
                <h3 className="font-serif font-bold text-lg text-[#0B1220]">
                  {cat.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#0B1220]/75 leading-relaxed">
                  {cat.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Managing & Withdrawing Consent */}
      <section className="space-y-3 pt-4 border-t border-[#E2E8F0]">
        <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#0B1220]">
          2. How Consent Works &amp; Withdrawal
        </h2>
        <ul className="space-y-2.5 text-sm text-[#0B1220]/80">
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-1" />
            <span>
              Your selection is stored locally in <code>localStorage</code> under{' '}
              <code>cgh_cookie_consent_v1</code> so the preference persists across visits.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-1" />
            <span>
              Use <strong>Reopen Cookie Preference Banner</strong> above anytime to switch between{' '}
              <strong>Accept All</strong> and <strong>Reject Non-Essential</strong>.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-1" />
            <span>
              You can also clear site storage via your browser settings. For broader data rights, see our{' '}
              <Link href="/privacy" className="text-[#0D9488] font-semibold underline underline-offset-2">
                Privacy Policy
              </Link>{' '}
              and{' '}
              <Link href="/dpdp-compliance" className="text-[#0D9488] font-semibold underline underline-offset-2">
                DPDP Data Compliance
              </Link>{' '}
              pages.
            </span>
          </li>
        </ul>
      </section>
    </LegalCenterLayout>
  );
};
