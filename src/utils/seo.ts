const SITE_URL = 'https://clinicgrowthhelpers.com';
const SITE_NAME = 'Clinic Growth Helpers';

interface RouteSeoMeta {
  title: string;
  description: string;
  canonicalPath: string;
}

const DEFAULT_META: RouteSeoMeta = {
  title: 'Clinic Growth Helpers | Patient Acquisition Systems for Specialty Clinics',
  description:
    'Done-for-you authority websites, 24/7 WhatsApp concierge, trilingual AI voice receptionists (English, Hindi & Bengali), and patient acquisition systems for Indian specialty clinics.',
  canonicalPath: '/',
};

const ROUTE_META: Record<string, RouteSeoMeta> = {
  '/': DEFAULT_META,
  '/services': {
    title: 'Services | Authority Website, WhatsApp & AI Receptionist | Clinic Growth Helpers',
    description:
      'Explore all 5 turnkey growth pillars engineered in 14 days: clinic-owned website, official Meta WhatsApp Cloud API, trilingual AI voice receptionist, doctor authority studio, and acquisition engine.',
    canonicalPath: '/services',
  },
  '/specialties': {
    title: 'Specialty Clinic Growth Systems | Clinic Growth Helpers',
    description:
      'Tailored patient acquisition and 24/7 AI front-desk workflows for IVF, dental implants & aligners, orthopaedics, dermatology & hair restoration, and eye care clinics across India.',
    canonicalPath: '/specialties',
  },
  '/specialties/ivf-fertility': {
    title: 'IVF & Fertility Clinic Growth System | Clinic Growth Helpers',
    description:
      'Discreet 24/7 WhatsApp counseling triage, trilingual AI voice receptionist, and DPDP-compliant appointment booking for IVF & fertility centres in India.',
    canonicalPath: '/specialties/ivf-fertility',
  },
  '/specialties/dental': {
    title: 'Dental Clinics & Chains Growth System | Clinic Growth Helpers',
    description:
      'Instant booking for implants & aligners, multi-branch chair routing, and automated 6-month hygiene recalls for dental clinics across India.',
    canonicalPath: '/specialties/dental',
  },
  '/specialties/orthopaedic-physiotherapy': {
    title: 'Orthopaedic & Physiotherapy Clinic Growth System | Clinic Growth Helpers',
    description:
      '24/7 acute pain triage, OPD booking, X-ray/MRI pre-qualification, and physiotherapy adherence follow-ups for orthopaedic clinics across India.',
    canonicalPath: '/specialties/orthopaedic-physiotherapy',
  },
  '/specialties/dermatology': {
    title: 'Dermatology, Skin & Hair Clinic Growth System | Clinic Growth Helpers',
    description:
      'Automated skin vs hair restoration triage, trilingual AI call answering, and NMC-compliant authority building for dermatology practices.',
    canonicalPath: '/specialties/dermatology',
  },
  '/specialties/eye-care': {
    title: 'Eye Care & LASIK Clinic Growth System | Clinic Growth Helpers',
    description:
      'LASIK suitability qualification, family-coordinated cataract scheduling, and post-procedure checkup reminders for ophthalmology practices.',
    canonicalPath: '/specialties/eye-care',
  },
  '/how-it-works': {
    title: 'How It Works — 14-Day Turnkey Launch | Clinic Growth Helpers',
    description:
      'See how we launch your clinic growth engine in 14 days with only 45 minutes of doctor time plus a 45-minute remote handoff for your reception team.',
    canonicalPath: '/how-it-works',
  },
  '/12-month-revenue': {
    title: 'Your Clinic’s Next 12 Months of Revenue | Clinic Growth Helpers',
    description:
      'Explore 2026 Kolkata and Indian specialty benchmarks for Orthopedics, IVF, Hair Transplant, Dental Implants, and Aesthetic Dermatology.',
    canonicalPath: '/12-month-revenue',
  },
  '/12-month-growth-charter': {
    title: 'Our 12-Month Clinic Growth Charter | Clinic Growth Helpers',
    description:
      'Read our written 12-Month Clinic Growth Charter defining baseline audits, mutual operational standards, monthly reconciliation, and continued service remedy.',
    canonicalPath: '/12-month-growth-charter',
  },
  '/pricing': {
    title: 'Private Annual Partnership Details | Clinic Growth Helpers',
    description:
      'Verify your clinic details to unlock private annual partnership details, full deliverables, and 100% permanent clinic asset ownership terms.',
    canonicalPath: '/pricing',
  },
  '/calculator': {
    title: 'Clinic Inquiry Leakage Estimator | Clinic Growth Helpers',
    description:
      'Estimate how many potential patients your clinic loses to missed OPD calls and delayed WhatsApp replies.',
    canonicalPath: '/calculator',
  },
  '/about': {
    title: 'About Us | Clinic Growth Helpers',
    description:
      'Meet the engineering team building NMC-compliant, clinic-owned patient acquisition and trilingual AI front-desk systems across Kolkata and India.',
    canonicalPath: '/about',
  },
  '/contact': {
    title: 'Book Your Free 8:42 PM Secret-Shopper Clinic Audit | Clinic Growth Helpers',
    description:
      'Request a complimentary 8:42 PM secret-shopper clinic audit on your phone and WhatsApp lines and receive your custom leakage report in 24 hours.',
    canonicalPath: '/contact',
  },
  '/privacy': {
    title: 'DPDP Privacy Policy | Clinic Growth Helpers',
    description:
      'Read how Clinic Growth Helpers collects, protects, and handles clinic and inquiry data under India’s DPDP Act 2023.',
    canonicalPath: '/privacy',
  },
  '/privacy-policy': {
    title: 'DPDP Privacy Policy | Clinic Growth Helpers',
    description:
      'Read how Clinic Growth Helpers collects, protects, and handles clinic and inquiry data under India’s DPDP Act 2023.',
    canonicalPath: '/privacy',
  },
  '/cookie-policy': {
    title: 'Cookie & Storage Policy | Clinic Growth Helpers',
    description:
      'Manage DPDP Act 2023 cookie preferences and inspect essential storage versus optional consent-gated analytics on clinicgrowthhelpers.com.',
    canonicalPath: '/cookie-policy',
  },
  '/terms': {
    title: 'Terms of Service | Clinic Growth Helpers',
    description:
      'Review the engagement terms, NMC compliance standards, and clinic asset ownership commitments of Clinic Growth Helpers.',
    canonicalPath: '/terms',
  },
  '/refund-policy': {
    title: 'Refund & Cancellation Policy | Clinic Growth Helpers',
    description:
      'Review clear cancellation, refund eligibility, and permanent clinic asset handover policies for Clinic Growth Helpers partner clinics.',
    canonicalPath: '/refund-policy',
  },
  '/compliance': {
    title: 'NMC Ethics & DPDP Data Compliance | Clinic Growth Helpers',
    description:
      'How Clinic Growth Helpers safeguards physician reputation under NMC guidelines and India’s Digital Personal Data Protection Act 2023.',
    canonicalPath: '/compliance',
  },
  '/dpdp-compliance': {
    title: 'DPDP Data Compliance | Clinic Growth Helpers',
    description:
      'Clinic-first ownership, explicit consent safeguards, Fiduciary vs. Processor roles, and DPDP data request workflow under India’s DPDP Act, 2023.',
    canonicalPath: '/dpdp-compliance',
  },
};

function setMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(url: string): void {
  let el = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', url);
}

export function applyRouteSeo(pathname: string): void {
  if (typeof document === 'undefined') return;
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/';
  const meta =
    ROUTE_META[normalized] ||
    (normalized === '/growth-commitment' || normalized === '/growth-guarantee'
      ? ROUTE_META['/12-month-growth-charter']
      : DEFAULT_META);

  const canonicalUrl = `${SITE_URL}${meta.canonicalPath}`;

  document.title = meta.title;
  setMetaTag('name', 'description', meta.description);
  setMetaTag('property', 'og:title', meta.title);
  setMetaTag('property', 'og:description', meta.description);
  setMetaTag('property', 'og:url', canonicalUrl);
  setMetaTag('property', 'og:site_name', SITE_NAME);
  setMetaTag('name', 'twitter:title', meta.title);
  setMetaTag('name', 'twitter:description', meta.description);
  setCanonical(canonicalUrl);
}
