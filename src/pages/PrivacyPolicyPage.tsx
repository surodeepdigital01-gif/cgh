import React from 'react';
import { useRouter } from '../router/Router.tsx';
import { ShieldCheck, ArrowRight, UserCheck, Database, Scale } from 'lucide-react';

export const PrivacyPolicyPage: React.FC = () => {
  const { navigate } = useRouter();

  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-[#0F172A] text-[#FAF8F5] pt-20 pb-10 sm:pt-24 sm:pb-12 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#14B8A6] block">
              DPDP Act 2023 &amp; Healthcare Data Ethics
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#FAF8F5] tracking-tight leading-[1.12]">
              Privacy Policy &amp; DPDP Act Notice
            </h1>
            <p className="text-[#FAF8F5]/75 text-base sm:text-lg leading-relaxed">
              Clear disclosures for clinic directors and prospective patients on how personal data is collected, protected, retained, and controlled under India&apos;s Digital Personal Data Protection (DPDP) Act 2023.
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
          {/* Summary */}
          <div className="p-6 bg-white rounded-2xl border border-[#E2E8F0] shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-[#0F172A] font-serif font-bold text-lg">
              <ShieldCheck className="w-5 h-5 text-[#0D9488]" />
              <span>Data Fiduciary Identity</span>
            </div>
            <p className="text-[#0F172A]/75">
              For inquiries submitted on <strong>clinicgrowthhelpers.com</strong>, the Data Fiduciary is{' '}
              <strong>Clinic Growth Helpers</strong> (Legal Entity: <em>[Registered Entity Name — Launch Placeholder]</em>), operating from Kolkata, Malda &amp; Siliguri, West Bengal, India. We act strictly as a front-desk technology and patient acquisition partner and never store diagnostic medical records, lab reports, or prescriptions.
            </p>
          </div>

          {/* 1. Data Collected, Purpose & Retention */}
          <div className="space-y-4">
            <h2 className="text-xl font-serif font-bold text-[#0F172A] flex items-center gap-2">
              <Database className="w-5 h-5 text-[#0D9488]" />
              <span>1. Data Collected, Purpose &amp; Retention</span>
            </h2>
            <div className="w-full overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white">
              <table className="w-full min-w-[640px] text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">Fields Collected</th>
                    <th className="py-3 px-4">Purpose</th>
                    <th className="py-3 px-4">Retention</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  <tr>
                    <td className="py-3.5 px-4 font-semibold text-[#0F172A]">Audit &amp; Pricing Requests</td>
                    <td className="py-3.5 px-4 text-slate-600">Name, Clinic Name, Specialty, City, Phone/WhatsApp, optional Email</td>
                    <td className="py-3.5 px-4 text-slate-600">Run your 8:42 PM audit, deliver leakage report, or unlock private pricing access</td>
                    <td className="py-3.5 px-4 text-slate-600">Up to 18 months or until erasure request</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-4 font-semibold text-[#0F172A]">Partner Clinic Operations</td>
                    <td className="py-3.5 px-4 text-slate-600">Appointment slot requests, preferred branch, inquiry timestamps</td>
                    <td className="py-3.5 px-4 text-slate-600">Route patient bookings on behalf of the partner clinic</td>
                    <td className="py-3.5 px-4 text-slate-600">Owned by clinic; purged per clinic instruction</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-4 font-semibold text-[#0F172A]">Consent-Gated Analytics</td>
                    <td className="py-3.5 px-4 text-slate-600">Anonymized page &amp; event metrics (only after Accept All)</td>
                    <td className="py-3.5 px-4 text-slate-600">Improve site usability and measure inquiry flows</td>
                    <td className="py-3.5 px-4 text-slate-600">Up to 14 months</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#0F172A]/70">
              <strong>Data Minimization &amp; Sensitive Data Exclusion:</strong> We never ask for or store patient diagnoses, X-rays/MRI scans, prescriptions, Aadhaar numbers, or payment card details on our marketing site.
            </p>
          </div>

          {/* 2. Third-Party Processors */}
          <div className="space-y-3">
            <h2 className="text-xl font-serif font-bold text-[#0F172A]">
              2. Authorized Third-Party Data Processors
            </h2>
            <p className="text-[#0F172A]/75">
              We share inquiry data strictly with processors required to deliver the requested service—never selling or renting personal data:
            </p>
            <ul className="space-y-2 list-disc pl-5 text-[#0F172A]/75">
              <li><strong>Form Delivery Processor (Web3Forms):</strong> Delivers submitted audit/pricing requests securely over HTTPS to our team inbox.</li>
              <li><strong>Messaging Infrastructure (Meta WhatsApp Cloud API):</strong> Processes opt-in WhatsApp notifications and clinic triage messages.</li>
              <li><strong>Cloud Hosting &amp; CDN:</strong> Serves website pages securely over TLS/HTTPS with DDoS protection.</li>
              <li><strong>Optional Analytics (GA4 / Meta Pixel):</strong> Activated strictly if you click <em>Accept All</em> in our cookie banner.</li>
            </ul>
          </div>

          {/* 3. Your Rights Under India's DPDP Act 2023 */}
          <div className="space-y-4">
            <h2 className="text-xl font-serif font-bold text-[#0F172A] flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-[#0D9488]" />
              <span>3. Your Rights as a Data Principal (DPDP Act 2023)</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {[
                { title: 'Right to Access', desc: 'Request a summary of personal data we hold about you and how it is processed.' },
                { title: 'Right to Correction', desc: 'Request correction, completion, or updating of inaccurate contact details.' },
                { title: 'Right to Erasure', desc: 'Request permanent deletion of your inquiry data unless required by Indian law.' },
                { title: 'Right to Grievance Redressal', desc: 'Raise concerns directly with our Grievance Officer for timely resolution.' },
                { title: 'Right to Nominate', desc: 'Nominate an individual to exercise your DPDP rights in the event of incapacity or death.' },
              ].map((right) => (
                <div key={right.title} className="p-4 bg-white rounded-xl border border-[#E2E8F0] space-y-1">
                  <h3 className="font-semibold text-[#0F172A] text-sm">{right.title}</h3>
                  <p className="text-xs text-[#0F172A]/70">{right.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 4. Consent Withdrawal */}
          <div className="space-y-3">
            <h2 className="text-xl font-serif font-bold text-[#0F172A] flex items-center gap-2">
              <Scale className="w-5 h-5 text-[#0D9488]" />
              <span>4. Withdrawing Consent</span>
            </h2>
            <p className="text-[#0F172A]/75">
              Consent is never bundled with marketing and is collected via non-pre-ticked checkboxes. You may withdraw consent anytime by emailing{' '}
              <a
                href="mailto:hello@clinicgrowthhelpers.com"
                className="text-[#0D9488] font-semibold hover:underline"
              >
                hello@clinicgrowthhelpers.com
              </a>{' '}
              with subject <strong>&ldquo;Withdraw Consent&rdquo;</strong>, replying <strong>STOP</strong> on WhatsApp, or updating your choices in our{' '}
              <button
                type="button"
                onClick={() => navigate('/cookie-policy')}
                className="text-[#0D9488] font-semibold underline underline-offset-2 cursor-pointer"
              >
                Cookie Policy
              </button>
              . We acknowledge requests within 72 hours and fulfill valid requests within 15 business days.
            </p>
          </div>

          {/* 5. Grievance Officer */}
          <div className="space-y-3">
            <h2 className="text-xl font-serif font-bold text-[#0F172A]">
              5. Grievance Officer &amp; Data Request Desk
            </h2>
            <div className="p-5 bg-white rounded-xl border border-[#E2E8F0] font-mono text-xs text-[#0F172A] space-y-1.5 shadow-2xs">
              <p className="font-semibold">Clinic Growth Helpers — Grievance &amp; DPDP Compliance Officer</p>
              <p>
                Email:{' '}
                <a href="mailto:hello@clinicgrowthhelpers.com" className="text-[#0D9488] font-bold hover:underline">
                  hello@clinicgrowthhelpers.com
                </a>
              </p>
              <p>
                Phone / WhatsApp:{' '}
                <a href="tel:+918293471447" className="text-[#0D9488] font-bold hover:underline">
                  +91 8293471447
                </a>
              </p>
              <p>Registered Operations: Kolkata, Malda &amp; Siliguri, West Bengal, India</p>
              <p className="text-slate-500">GSTIN: [GSTIN Placeholder — Updated Upon Launch]</p>
            </div>
          </div>

          <div className="pt-6 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => navigate('/compliance')}
              className="text-xs font-semibold text-[#0F172A] hover:text-[#0D9488] underline underline-offset-4 cursor-pointer"
            >
              View NMC Ethics &amp; Compliance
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
