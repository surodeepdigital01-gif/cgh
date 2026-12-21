export interface PageSeoMeta {
  title: string;
  description: string;
}

const DEFAULT_META: PageSeoMeta = {
  title: 'Clinic Growth Helpers | Patient Acquisition for Clinics',
  description:
    'Turn missed after-hours calls and WhatsApp inquiries into booked patients for specialty clinics across Kolkata and India in 14 days.',
};

const ROUTE_META: Record<string, PageSeoMeta> = {
  '/': DEFAULT_META,
  '/services': {
    title: 'Services | Clinic Growth Helpers',
    description:
      'Explore our clinic-owned websites, 24/7 Meta WhatsApp API, trilingual AI voice receptionist, ads, doctor reels, and CRM systems.',
  },
  '/specialties': {
    title: 'Specialty Clinic Systems | Clinic Growth Helpers',
    description:
      'Tailored patient acquisition workflows for Orthopedics, IVF & Fertility, Hair Transplant, Dental Implants, and Aesthetic Dermatology.',
  },
  '/how-it-works': {
    title: 'How It Works (14-Day Playbook) | Clinic Growth Helpers',
    description:
      'Launch your clinic growth engine in 14 days with only 45 minutes of doctor time and a 45-minute reception team handoff.',
  },
  '/12-month-revenue': {
    title: '12-Month Revenue Projection | Clinic Growth Helpers',
    description:
      'Explore 2026 Kolkata and Indian specialty clinic benchmarks to model your clinic’s incremental 12-month patient revenue potential.',
  },
  '/12-month-growth-charter': {
    title: 'Our 12-Month Clinic Growth Charter | Clinic Growth Helpers',
    description:
      'Read our written baseline audit rules, operational targets, zero-fee continuation remedy, and 100% clinic asset ownership charter.',
  },
  '/pricing': {
    title: 'Private Pricing Access | Clinic Growth Helpers',
    description:
      'Verify your clinic details to unlock private annual partnership details and specialty growth models for high-ticket Indian clinics.',
  },
  '/about': {
    title: 'About Us | Clinic Growth Helpers',
    description:
      'Kolkata and India healthcare growth engineering team focused on eliminating after-hours call leaks with NMC-compliant transparency.',
  },
  '/contact': {
    title: 'Book Free Clinic Audit | Clinic Growth Helpers',
    description:
      'Request your free 8:42 PM secret-shopper clinic audit via WhatsApp or email hello@clinicgrowthhelpers.com.',
  },
  '/privacy': {
    title: 'DPDP Privacy Policy | Clinic Growth Helpers',
    description:
      'How Clinic Growth Helpers protects prospective patient inquiries under India’s Digital Personal Data Protection (DPDP) Act 2023.',
  },
  '/privacy-policy': {
    title: 'DPDP Privacy Policy | Clinic Growth Helpers',
    description:
      'How Clinic Growth Helpers protects prospective patient inquiries under India’s Digital Personal Data Protection (DPDP) Act 2023.',
  },
  '/compliance': {
    title: 'DPDP & NMC Compliance | Clinic Growth Helpers',
    description:
      'NMC medical ethics compliance, Meta Cloud API governance, and DPDP Act 2023 data safeguards for Indian specialty clinics.',
  },
  '/terms': {
    title: 'Terms of Service | Clinic Growth Helpers',
    description:
      'Commercial engagement terms, scope boundaries, NMC standards, and clinic asset ownership for Clinic Growth Helpers partnerships.',
  },
  '/refund-policy': {
    title: 'Refund & Cancellation Policy | Clinic Growth Helpers',
    description:
      'Clear cancellation terms, direct ad spend billing policy, and complete clinic asset handover procedures upon agreement conclusion.',
  },
  '/cookie-policy': {
    title: 'Cookie Policy | Clinic Growth Helpers',
    description:
      'Manage essential browser storage and consent-gated analytics cookies under India’s DPDP Act 2023 on Clinic Growth Helpers.',
  },
};

const SPECIALTY_TITLES: Record<string, PageSeoMeta> = {
  'ivf-fertility': {
    title: 'IVF & Fertility Growth System | Clinic Growth Helpers',
    description:
      'Discreet 24/7 trilingual counseling triage, WhatsApp concierge, and ethical patient acquisition built for IVF and fertility centers.',
  },
  dental: {
    title: 'Dental Implants & Aligners | Clinic Growth Helpers',
    description:
      '24/7 chair-side booking, multi-branch routing, and automated hygiene recall workflows for dental clinics and chains in India.',
  },
  dermatology: {
    title: 'Dermatology & Hair Transplant | Clinic Growth Helpers',
    description:
      'Instant inquiry triage for aesthetic dermatology and hair transplant clinics with automated follow-ups and seasonal campaigns.',
  },
  'orthopaedic-physiotherapy': {
    title: 'Orthopedics & Joint Growth | Clinic Growth Helpers',
    description:
      'Urgent joint pain triage, trilingual English/Hindi/Bengali voice reception, and automated OPD scheduling for orthopedic clinics.',
  },
  'eye-care': {
    title: 'Eye Care & LASIK Growth | Clinic Growth Helpers',
    description:
      'LASIK suitability screening funnels, family-coordinated cataract scheduling, and 24/7 patient intake for ophthalmology clinics.',
  },
};

function setMetaTag(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function applyRouteSeo(pathname: string) {
  if (typeof document === 'undefined') return;
  const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/$/, '');

  let meta: PageSeoMeta = ROUTE_META[cleanPath] || DEFAULT_META;
  if (cleanPath.startsWith('/specialties/')) {
    const slug = cleanPath.replace('/specialties/', '');
    meta = SPECIALTY_TITLES[slug] || ROUTE_META['/specialties'];
  }

  document.title = meta.title;
  setMetaTag('meta[name="description"]', 'name', 'description', meta.description);
  setMetaTag('meta[property="og:title"]', 'property', 'og:title', meta.title);
  setMetaTag('meta[property="og:description"]', 'property', 'og:description', meta.description);
  setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
  setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);

  const canonicalUrl = `https://clinicgrowthhelpers.com${cleanPath === '/' ? '/' : cleanPath}`;
  setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);

  let canonicalEl = document.querySelector('link[rel="canonical"]');
  if (!canonicalEl) {
    canonicalEl = document.createElement('link');
    canonicalEl.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalEl);
  }
  canonicalEl.setAttribute('href', canonicalUrl);
}
