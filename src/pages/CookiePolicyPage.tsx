import React, { useEffect, useState } from 'react';
import { useRouter } from '../router/Router.tsx';
import { Cookie, ShieldCheck, Settings2, ArrowRight } from 'lucide-react';
import {
  getCookieConsent,
  openCookiePreferences,
  CookieConsentStatus,
} from '../utils/analytics.ts';

export const CookiePolicyPage: React.FC = () => {
  const { navigate } = useRouter();
  const [status, setStatus] = useState<CookieConsentStatus>(() => getCookieConsent());

  useEffect(() => {
    const sync = () => setStatus(getCookieConsent());
    const id = window.setInterval(sync, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-[#0F172A] text-[#FAF8F5] pt-20 pb-10 sm:pt-24 sm:pb-12 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#14B8A6] block">
              DPDP Act 2023 Cookie Transparency
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#FAF8F5] tracking-tight leading-[1.12]">
              Cookie &amp; Browser Storage Policy
            </h1>
            <p className="text-[#FAF8F5]/75 text-base sm:text-lg leading-relaxed">
              How Clinic Growth Helpers uses essential browser storage and consent-gated analytics cookies. Essential storage only runs until you explicitly opt in.
            </p>
            <p className="text-xs font-mono text-[#5EEAD4]">
              Last Updated: December 2026
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-20 bg-[#FBF7F0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 text-[#0F172A]/80 text-sm leading-relaxed">
          {/* Interactive Preference Card */}
          <div className="p-6 bg-white rounded-2xl border border-[#E2E8F0] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-[#0F172A] font-serif font-bold text-lg">
                <Settings2 className="w-5 h-5 text-[#0D9488]" />
                <span>Your Current Preference</span>
              </div>
              <p className="text-xs text-[#0F172A]/70">
                Status:{' '}
                <strong className="font-mono text-[#0F172A]">
                  {status === 'accepted'
                    ? 'All Cookies Accepted (Essential + Analytics)'
                    : status === 'rejected'
                    ? 'Essential Only (Non-Essential Rejected)'
                    : 'Not Yet Selected (Essential Only Active)'}
                </strong>
              </p>
            </div>
            <button
              type="button"
              onClick={openCookiePreferences}
              className="min-h-[42px] px-5 py-2.5 rounded-xl bg-[#0F172A] hover:bg-[#0D9488] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              Manage Cookie Preferences
            </button>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-serif font-bold text-[#0F172A] flex items-center gap-2">
              <Cookie className="w-5 h-5 text-[#0D9488]" />
              <span>1. Cookies &amp; Storage Categories</span>
            </h2>
            <div className="w-full overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white">
              <table className="w-full min-w-[600px] text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th className="py-3 px-4">Key / Category</th>
                    <th className="py-3 px-4">Type</th>
                    <th className="py-3 px-4">Purpose</th>
                    <th className="py-3 px-4">Retention</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  <tr>
                    <td className="py-3.5 px-4 font-mono text-xs text-[#0F172A]">cgh_cookie_consent_v1</td>
                    <td className="py-3.5 px-4 font-medium text-[#0D9488]">Essential</td>
                    <td className="py-3.5 px-4 text-slate-600">Remembers your Accept / Reject cookie choice.</td>
                    <td className="py-3.5 px-4 text-slate-600">12 months (local)</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-4 font-mono text-xs text-[#0F172A]">cgh_pricing_gate_unlocked_v1</td>
                    <td className="py-3.5 px-4 font-medium text-[#0D9488]">Essential</td>
                    <td className="py-3.5 px-4 text-slate-600">Keeps your unlocked private pricing view open during this browser tab session.</td>
                    <td className="py-3.5 px-4 text-slate-600">Current session only</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-4 font-mono text-xs text-[#0F172A]">Analytics (GA4)</td>
                    <td className="py-3.5 px-4 font-medium text-slate-700">Optional</td>
                    <td className="py-3.5 px-4 text-slate-600">Measures page usage and conversion events (<code>revenue_tab_click</code>, <code>pricing_form_submit</code>, <code>whatsapp_click</code>, <code>audit_booked</code>) only after consent.</td>
                    <td className="py-3.5 px-4 text-slate-600">Up to 14 months</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-4 font-mono text-xs text-[#0F172A]">Advertising (Meta Pixel)</td>
                    <td className="py-3.5 px-4 font-medium text-slate-700">Optional</td>
                    <td className="py-3.5 px-4 text-slate-600">Measures campaign effectiveness strictly after clicking Accept All.</td>
                    <td className="py-3.5 px-4 text-slate-600">Per Meta policy</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-serif font-bold text-[#0F172A]">
              2. How to Withdraw Consent
            </h2>
            <p className="text-[#0F172A]/75">
              You may change or withdraw your non-essential cookie consent at any time by clicking <strong>Manage Cookie Preferences</strong> above or clearing site storage inside your browser settings. Withdrawing consent stops further analytics events immediately.
            </p>
          </div>

          <div className="p-5 bg-white rounded-2xl border border-[#E2E8F0] flex items-start gap-3 text-xs sm:text-sm text-[#0F172A]/80">
            <ShieldCheck className="w-5 h-5 text-[#0D9488] shrink-0 mt-0.5" />
            <p>
              Questions about cookies or data handling? Email our Grievance Officer at{' '}
              <a
                href="mailto:hello@clinicgrowthhelpers.com"
                className="text-[#0D9488] font-semibold hover:underline"
              >
                hello@clinicgrowthhelpers.com
              </a>
              .
            </p>
          </div>

          <div className="pt-6 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => navigate('/privacy')}
              className="text-xs font-semibold text-[#0F172A] hover:text-[#0D9488] underline underline-offset-4 cursor-pointer"
            >
              Read Full DPDP Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="px-6 py-2.5 bg-[#0D9488] hover:bg-[#10B981] text-white font-semibold rounded-xl text-xs transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <span>Book Free Clinic Audit</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
