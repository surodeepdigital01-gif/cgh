import React from 'react';
import { Link, useRouter } from '../router/Router.tsx';
import { Mail, ShieldCheck, FileText, Cookie, Scale, RotateCcw } from 'lucide-react';

export interface LegalCenterLayoutProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  activePath:
    | '/privacy'
    | '/cookie-policy'
    | '/terms'
    | '/refund-policy'
    | '/dpdp-compliance';
  children: React.ReactNode;
}

const LEGAL_NAV_ITEMS = [
  { label: 'Privacy Policy', href: '/privacy', icon: FileText },
  { label: 'Cookie Policy', href: '/cookie-policy', icon: Cookie },
  { label: 'Terms of Service', href: '/terms', icon: Scale },
  { label: 'Refund & Cancellation Policy', href: '/refund-policy', icon: RotateCcw },
  { label: 'DPDP Data Compliance', href: '/dpdp-compliance', icon: ShieldCheck, hasDot: true },
] as const;

export const LegalCenterLayout: React.FC<LegalCenterLayoutProps> = ({
  eyebrow,
  title,
  subtitle,
  activePath,
  children,
}) => {
  const { currentPath } = useRouter();
  const normalized = currentPath === '/privacy-policy' ? '/privacy' : activePath;

  return (
    <div className="w-full">
      {/* Dark Navy Hero Header */}
      <section className="bg-[#0B1220] text-[#FAF8F5] pt-24 pb-14 md:pt-28 md:pb-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3.5">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#10B981] block">
              {eyebrow}
            </span>
            <h1 className="text-[clamp(2.1rem,4.4vw,3.4rem)] font-serif font-bold text-[#FAF8F5] tracking-tight leading-[1.14]">
              {title}
            </h1>
            {subtitle && (
              <p className="text-[#FAF8F5]/75 text-base sm:text-lg leading-relaxed max-w-[65ch]">
                {subtitle}
              </p>
            )}
            <p className="pt-1 text-xs font-mono text-slate-400">
              Last Updated: December 22, 2026 · Clinic Growth Helpers
            </p>
          </div>
        </div>
      </section>

      {/* Warm Cream 12-Column Legal Center */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#FBF7F0] text-[#0B1220]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Sticky Sidebar */}
            <aside
              aria-label="Legal Center Navigation"
              className="lg:col-span-3 lg:sticky lg:top-24 space-y-4"
            >
              <div className="rounded-2xl bg-white border border-[#E2E8F0] p-4 shadow-xs">
                <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 px-2 pb-2.5 border-b border-[#E2E8F0] mb-2">
                  Legal Center
                </p>
                <nav className="space-y-1">
                  {LEGAL_NAV_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const isActive = normalized === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-xs sm:text-[13px] font-medium transition-colors ${
                          isActive
                            ? 'bg-[#0B1220] text-white'
                            : 'text-[#0B1220]/80 hover:bg-[#FBF7F0] hover:text-[#0D9488]'
                        }`}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <Icon
                            className={`w-4 h-4 shrink-0 ${
                              isActive ? 'text-[#10B981]' : 'text-[#0D9488]'
                            }`}
                          />
                          <span className="leading-snug">{item.label}</span>
                        </span>
                        {'hasDot' in item && item.hasDot && (
                          <span
                            aria-hidden="true"
                            className="w-2 h-2 rounded-full bg-[#10B981] shrink-0"
                          />
                        )}
                      </Link>
                    );
                  })}
                </nav>
              </div>

              {/* Data & Grievance Desk Card */}
              <div className="rounded-2xl bg-[#0B1220] text-white p-5 border border-white/10 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#10B981]">
                  <Mail className="w-3.5 h-3.5 shrink-0" />
                  <span>Data &amp; Grievance Desk</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Questions about DPDP rights, consent withdrawal, or data erasure? Write directly to our desk:
                </p>
                <a
                  href="mailto:hello@clinicgrowthhelpers.com?subject=DPDP%20Data%20Request"
                  className="block text-xs font-mono font-semibold text-[#5EEAD4] hover:text-white underline underline-offset-2 break-all"
                >
                  hello@clinicgrowthhelpers.com
                </a>
                <p className="text-[11px] text-slate-400">
                  72-hour acknowledgment · 15 business days resolution
                </p>
              </div>
            </aside>

            {/* Right Policy Card */}
            <article className="lg:col-span-9 rounded-3xl bg-white border border-[#E2E8F0] p-6 sm:p-10 shadow-xs space-y-8 text-sm sm:text-base leading-relaxed text-[#0B1220]/85">
              {children}
            </article>
          </div>
        </div>
      </section>
    </div>
  );
};
