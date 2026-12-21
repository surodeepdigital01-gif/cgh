import { ServiceItem, SpecialtyInfo } from '../types/index.ts';

export const CLINIC_SERVICES: ServiceItem[] = [
  {
    id: 'authority-website',
    number: '01',
    title: 'Authority Website',
    shortDesc: 'Sub-second 4G/5G mobile load, NMC-compliant doctor credentials, 1-tap WhatsApp booking, and Google Map Pack SEO.',
    longDesc: 'Most healthcare websites read like dense brochures with slow mobile load times and buried booking triggers. We engineer mobile-first clinical websites with verified doctor degrees, transparent procedure education, ethical before/after pathways (within NMC rules), and 1-tap WhatsApp + OPD slot booking.',
    deliverables: [
      'Sub-second mobile load performance tuned for Indian 4G/5G networks',
      'NMC-compliant doctor credentials, fellowships & hospital privilege showcases',
      '1-tap WhatsApp booking triggers and structured specialty landing pages',
      'Google Business Profile & Local Map Pack search synchronization',
      '100% clinic ownership of domain, source code, and patient web analytics'
    ],
    impactMetric: 'Sub-second 4G/5G load & higher booking conversion',
    howItWorks: 'Built around patient trust and speed—visitors immediately verify the specialist credentials and reserve an OPD slot in two taps.'
  },
  {
    id: 'instant-whatsapp',
    number: '02',
    title: '24/7 Instant WhatsApp Concierge',
    shortDesc: 'Official Meta Cloud API replying in <5 seconds, running symptom triage with hot/warm/cold tags and day 1/3/7/30 follow-ups.',
    longDesc: 'Indian patients default to WhatsApp for pricing, doctor timings, and pre-consultation questions. When inquiries wait 2 hours on a reception smartphone, patients book elsewhere. Our official Meta WhatsApp Cloud API responds in under 5 seconds around the clock, qualifies symptoms, tags hot/warm/cold intent, and follows up automatically.',
    deliverables: [
      'Official Meta WhatsApp Business Cloud API registered in your clinic name',
      '<5 second instant replies 24/7 across OPD hours, lunch breaks & nights',
      'Structured symptom triage with Hot, Warm, and Cold lead priority tags',
      'Automated Day 1, 3, 7 & 30 follow-up and appointment reminder loops',
      'Instant front-desk escalation when human counseling is needed'
    ],
    impactMetric: '<5s reply 24/7 with automated follow-ups',
    howItWorks: 'Runs safely on Meta Cloud API under your clinic Meta Business Manager—pre-qualifies patients and sends confirmed slots straight to reception.'
  },
  {
    id: 'ai-voice-receptionist',
    number: '03',
    title: '24/7 AI Voice Call Receptionist',
    shortDesc: 'Speaks English, Hindi & Bengali with zero busy tones, dispatches instant SMS/WhatsApp booking links, and logs summaries.',
    longDesc: 'Over 28% of clinic calls ring out after 7 PM or while receptionists attend walk-ins. Our trilingual AI Voice Receptionist handles multiple simultaneous incoming calls in natural Indian English, Hindi, and Bengali, answers OPD questions politely, and texts a live booking link to the caller within seconds.',
    deliverables: [
      'Zero busy tones: answers multiple simultaneous calls effortlessly',
      'Fluent Indian conversational English, Hindi & Bengali voice engine',
      'Instant SMS & WhatsApp booking link dispatched to caller’s mobile',
      'Urgent clinical symptom detection & doctor emergency forwarding',
      'Dashboard with full call recordings, transcripts, and structured summaries'
    ],
    impactMetric: '0 missed patient calls during OPD or after hours',
    howItWorks: 'Pairs cleanly with your existing clinic landline or virtual number—never drops a caller during busy procedures or after clinic hours.'
  },
  {
    id: 'doctor-authority-studio',
    number: '04',
    title: 'Doctor Authority Studio',
    shortDesc: 'Ethical, dignity-first educational reels, myth-busting carousels, and monthly script decks tailored to your clinical voice.',
    longDesc: 'Patients book doctors whose voice and clinical judgment they already trust. Our medical editorial team writes monthly script decks tailored to your specialty. You record short 45-second explanations in your clinic; we edit captions, medical B-roll, and NMC-compliant educational carousels.',
    deliverables: [
      'Pre-researched monthly script decks tailored to your clinical specialty',
      'High-retention educational video reel editing with clean captions & B-roll',
      'Myth-busting patient education carousels within strict NMC advertising ethics',
      'Instagram, YouTube Shorts, and Google Business Profile visual publishing',
      'Less than 30 minutes per week required from the consulting doctor'
    ],
    impactMetric: 'Organic city authority with <30 mins/week doctor time',
    howItWorks: 'No dancing or trends—dignified clinical education that positions your doctor as the trusted specialist before the patient walks in.'
  },
  {
    id: 'patient-acquisition-engine',
    number: '05',
    title: 'Patient Acquisition & Revenue Engine',
    shortDesc: 'Google Search & Meta Ads, treatment landing pages, Lead CRM & Revenue Dashboard, plus automated 6-month recall & reviews.',
    longDesc: 'Turn visibility into verifiable clinic revenue. We manage high-intent local Google Search and Meta Ads paired with treatment-specific landing pages, full Lead CRM attribution, an executive Revenue Dashboard tracking cost per attended visit, and automated 6-month patient recall & Google review workflows.',
    deliverables: [
      'Google Search & Meta Ads targeting high-intent treatment searches locally',
      'Dedicated conversion landing pages for implants, IVF, LASIK, skin & joints',
      'Full Lead CRM & Revenue Dashboard tracking cost per attended patient',
      'Automated 6-month patient recall reminders (hygiene, follow-ups, annuals)',
      'Ethical post-visit Google review & reputation workflow'
    ],
    impactMetric: 'Tracks real attended revenue & powers 6-month patient recall',
    howItWorks: 'Connects every enquiry source directly to attended clinic billing so you never wonder whether your marketing paid for itself.'
  }
];

import { SPECIALTIES } from './specialtiesData.ts';

export const SPECIALTIES_DATA: SpecialtyInfo[] = SPECIALTIES;
export { SPECIALTIES };

export const TIMELINE_STEPS = [
  {
    step: 'Phase 1',
    timeframe: 'Month 1',
    title: 'Clinic Audit & Infrastructure Build',
    description: 'We audit your current patient journey, identify call leakages, set up official WhatsApp Business API, and design your high-converting website foundation.',
    deliverables: ['Patient leakage audit', 'WhatsApp API registration', 'Copywriting & doctor positioning', 'Clinic workflow integration']
  },
  {
    step: 'Phase 2',
    timeframe: 'Month 2',
    title: 'AI Call Assistant & Automation Launch',
    description: 'We deploy the 24/7 AI call assistant, test front-desk handoff protocols, and launch the conversion-optimized clinic website with 1-tap WhatsApp booking.',
    deliverables: ['AI phone assistant activation', 'WhatsApp triage automation live', 'Website launch with local SEO', 'Front-desk staff training']
  },
  {
    step: 'Phase 3',
    timeframe: 'Months 3 – 4',
    title: 'Patient Acquisition & Doctor Authority',
    description: 'We roll out local patient acquisition campaigns and organic educational video content highlighting your treatments and doctor expertise.',
    deliverables: ['Targeted treatment campaigns', 'Doctor video scripts & edited reels', 'Google Maps ranking optimization', 'Weekly appointment monitoring']
  },
  {
    step: 'Phase 4',
    timeframe: 'Months 5 – 12',
    title: 'Compounding Growth & Market Leadership',
    description: 'Continuous conversion optimization, automated patient recall workflows, and performance reviews to drive compounding monthly patient growth across the full 12-month cycle.',
    deliverables: ['Monthly executive review calls', 'Patient recall automation', 'Conversion rate optimization', 'Transition to maintenance plan']
  }
];

import { siteConfig } from '../config/siteConfig.ts';

export const FAQS = siteConfig.faqs;

export const PLACEHOLDERS_LIST = [
  { key: 'Phone: +91 7863977647 / +91 8293471447', description: 'Configured and active for client calls across India' },
  { key: 'WhatsApp: +91 8293471447', description: 'Configured and active for 24/7 instant chat and booking support' },
  { key: 'Email: hello@clinicgrowthhelpers.com', description: 'Official agency contact email configured across all pages' },
  { key: 'Operations: Remote — Kolkata, Malda & Siliguri, West Bengal', description: 'Remote-first operational hubs configured' },
  { key: '[Client result coming soon]', description: 'Verified clinic case study and real patient acquisition metrics to be added upon completion of partner engagements' },
  { key: 'Founder: Surodeep Oraon (Configured)', description: 'Founder profile, photo, leadership bio and direct clinic working model configured in siteConfig.ts' },
  { key: 'Team: 5-Member Operations (Configured)', description: 'In-house healthcare web engineering, WhatsApp automation and support team configured' }
];
