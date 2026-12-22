/**
 * =============================================================================
 * CLINIC GROWTH HELPERS - MASTER CONFIGURATION & CONTENT FILE
 * =============================================================================
 * 
 * Non-developers: You can easily edit any text, pricing, phone numbers, or doctor
 * testimonials in this single file without touching HTML or React code.
 * All changes will automatically reflect across the entire website.
 */

export const DEMO_SITE_URL = 'https://apex-orthopaedic-spine-clinic.vercel.app/';

export const siteConfig = {
  // Brand & Agency Information
  brand: {
    name: "Clinic Growth Helpers",
    tagline: "We help clinics get 50% more patients, online and on autopilot.",
    subheadline:
      "A complete, done-for-you patient acquisition system for modern IVF, dental, orthopaedic, dermatology and eye care clinics. We deploy your high-converting website, WhatsApp booking concierge, 24/7 AI call receptionist, and doctor authority content — so you focus 100% on patient care.",
    ctaPrimary: "Book Free 8:42 PM Audit",
    ctaSecondary: "See How It Works",
    phone: "+91 7863977647 / +91 8293471447",
    phoneNumbers: ["+91 7863977647", "+91 8293471447"],
    phoneRaw: ["917863977647", "918293471447"],
    whatsapp: "+91 8293471447",
    whatsappRaw: "918293471447",
    email: "hello@clinicgrowthhelpers.com",
    office: "Remote-First — Kolkata, Malda & Siliguri, West Bengal, India (Serving Clinics Pan-India)",
    city: "Kolkata, Malda & Siliguri",
    state: "West Bengal",
    country: "India",
  },

  // Color Constants (Midnight Navy, Frosted Slate, Mint-Teal, Warm Ivory)
  colors: {
    midnight: "#070D1A",
    navy: "#0B1324",
    slate: "#111B2E",
    cream: "#F7F3E9",
    ivory: "#FAF8F5",
    teal: "#14B8A6",
    emerald: "#10B981",
    tealDark: "#0F8F83",
  },

  // Dual-Track Smooth Marquee Items
  marqueeItems: [
    "IVF & Fertility",
    "Dental Clinics & Chains",
    "Orthopaedic & Physiotherapy",
    "Dermatology (Skin & Hair)",
    "Eye Care & Ophthalmology",
    "24/7 Bilingual AI Voice",
    "Zero Missed Calls",
  ],

  marqueeInfraItems: [
    "14-Day Turnkey Setup",
    "Official Meta WhatsApp Cloud API",
    "English · Hindi · Bengali AI",
    "DPDP Act 2023 Ready",
    "NMC Medical Ethics Compliant",
    "100% Asset Ownership",
  ],

  // 5+ Active Clinic Deployments Proof Bar
  activeDeployments: [
    {
      clinic: "Orthopaedic & Spine Clinic",
      city: "Kolkata",
      metric: "<5s",
      metricLabel: "WhatsApp triage",
      vertical: "Joint & Spine OPD",
    },
    {
      clinic: "Boutique Dermatology & Hair",
      city: "Pune",
      metric: "24/7",
      metricLabel: "After-hours coverage",
      vertical: "Skin & Trichology",
    },
    {
      clinic: "Multi-Chair Dental Practice",
      city: "West Bengal",
      metric: "14-Day",
      metricLabel: "Turnkey launch",
      vertical: "Implants & Aligners",
    },
    {
      clinic: "Fertility & Women's Wellness",
      city: "Kolkata",
      metric: "100%",
      metricLabel: "Private inquiry capture",
      vertical: "IVF Consultation",
    },
    {
      clinic: "Anterior Segment Eye Centre",
      city: "Siliguri",
      metric: "0",
      metricLabel: "Busy-tone drop-offs",
      vertical: "Cataract & LASIK",
    },
  ],

  // Animated Key Growth Stats (Guaranteed never to get stuck at 0)
  stats: [
    {
      value: 42,
      prefix: "+",
      suffix: "%",
      displayTarget: "+42%",
      label: "More Patient Inquiries",
      subtext: "Average increase in qualified consultations within 90 days",
    },
    {
      value: 24,
      prefix: "",
      suffix: "/7",
      displayTarget: "24/7",
      label: "Automated Front-Desk",
      subtext: "Answers during OPD hours, lunch breaks & late nights",
    },
    {
      value: 5,
      prefix: "<",
      suffix: "s",
      displayTarget: "<5s",
      label: "WhatsApp Response",
      subtext: "Captures high-intent searchers before they call competitors",
    },
    {
      value: 0,
      prefix: "",
      suffix: "",
      displayTarget: "0",
      label: "Missed Patient Calls",
      subtext: "AI call receptionist answers busy lines and triggers instant booking",
    },
  ],

  // Problem Section: "Why Most Clinics Lose Patients Online"
  problems: [
    {
      id: "missed-calls",
      title: "Missed Calls After Hours & During OPD",
      description:
        "When receptionists are occupied with billing or walk-in queues, incoming calls ring out. Over 28% of patient calls happen after 7 PM or during lunch hours. In Indian metros, a caller who hears a busy tone taps the next doctor on Google within 45 seconds.",
      impact: "Up to ₹1,50,000+ lost patient lifetime value every single month.",
      icon: "PhoneMissed",
    },
    {
      id: "slow-whatsapp",
      title: "Slow WhatsApp Replies Go Cold",
      description:
        "Patients expect instant replies for procedure pricing, downtime, and consultation slots. When an inquiry sits unanswered on a front-desk smartphone for 2 hours, the prospective patient books an appointment elsewhere.",
      impact: "70% of unanswered WhatsApp inquiries never convert if delayed over 15 minutes.",
      icon: "MessageSquareDashed",
    },
    {
      id: "outdated-website",
      title: "Outdated Website & Weak Social Presence",
      description:
        "Most clinics have static brochure websites with hidden booking forms and no mobile optimization. Coupled with generic agency stock photos on Instagram, skeptical patients fail to feel the doctor's authentic clinical expertise.",
      impact: "High bounce rates and high patient acquisition cost with zero predictability.",
      icon: "GlobeX",
    },
  ],

  // Solution Section: "Your Complete Patient Growth System" (5 Connected Pillars)
  services: [
    {
      id: "authority-website",
      number: "01",
      title: "Authority Website",
      badge: "Sub-second 4G/5G load",
      description:
        "A mobile-first clinical web presence engineered for doctor authority. Verified clinical credentials, transparent treatment education, NMC-compliant disclosures, and 1-tap WhatsApp and online appointment booking.",
      features: [
        "Sub-second mobile load speed on Indian 4G/5G networks",
        "NMC-compliant doctor credentials, degrees & hospital affiliations",
        "1-tap WhatsApp booking & OPD slot reservation",
        "Google Business Profile & Local Map Pack search optimization",
      ],
      icon: "Globe",
    },
    {
      id: "instant-whatsapp",
      number: "02",
      title: "24/7 Instant WhatsApp Concierge",
      badge: "Official Meta Cloud API · <5s",
      description:
        "Official Meta WhatsApp Business Cloud API concierge operating 24/7. Replies in under 5 seconds, runs structured symptom triage with hot/warm/cold tags, books OPD slots, and triggers day 1/3/7/30 follow-ups.",
      features: [
        "Official Meta Cloud API with <5s instant automated replies",
        "Symptom triage with hot, warm and cold lead tags for reception",
        "Direct OPD slot booking & clinic Google Maps directions",
        "Automated Day 1, 3, 7 & 30 follow-up & no-show prevention loops",
      ],
      icon: "MessageCircle",
    },
    {
      id: "ai-voice-receptionist",
      number: "03",
      title: "24/7 AI Voice Call Receptionist",
      badge: "English · Hindi · Bengali",
      description:
        "Zero busy tones during peak OPD or after 8 PM. Answers multiple simultaneous calls in natural Indian English, Hindi, and Bengali, shares timings, and dispatches an instant SMS & WhatsApp booking link.",
      features: [
        "Zero busy tones: answers multiple simultaneous patient calls",
        "Natural Indian English, Hindi & Bengali conversational voice",
        "Instant SMS & WhatsApp booking link sent to caller's phone",
        "Receptionist dashboard with call recordings & structured summaries",
      ],
      icon: "PhoneCall",
    },
    {
      id: "doctor-authority-studio",
      number: "04",
      title: "Doctor Authority Studio",
      badge: "NMC-Compliant Production",
      description:
        "Patients book doctors they trust. We research, script, and edit ethical, dignity-first educational reels and myth-busting carousels from monthly script decks tailored to your clinical voice.",
      features: [
        "Monthly script decks written in your authentic clinical voice",
        "Ethical, dignity-first educational video reels & editing",
        "Myth-busting patient carousels within strict NMC guidelines",
        "Organic city-level authority & high-intent consultation inquiries",
      ],
      icon: "Video",
    },
    {
      id: "patient-acquisition-engine",
      number: "05",
      title: "Patient Acquisition & Revenue Engine",
      badge: "NEW · Ads, CRM & Recall",
      isNew: true,
      description:
        "The full acquisition and retention engine: high-intent Google Search & Meta Ads, treatment landing pages, Lead CRM & Revenue Dashboard, plus automated 6-month recall and review systems.",
      features: [
        "Google Search & Meta Ads targeting local treatment intent",
        "Dedicated high-converting treatment landing pages",
        "Full Lead CRM & Revenue Dashboard (cost per attended patient)",
        "Automated 6-month recall & ethical Google review system",
      ],
      icon: "TrendingUp",
    },
  ],

  // How It Works: 4-Phase 14-Day Turnkey Implementation Timeline
  howItWorks: [
    {
      step: "01",
      time: "Days 1–5",
      title: "8:42 PM Audit & Blueprint",
      description:
        "We run an 8:42 PM secret-shopper speed test on your clinic's phone & WhatsApp lines, audit your local Map Pack ranking, and quantify your monthly inquiry leakage.",
      deliverable: "Custom Patient Leakage & Opportunity Diagnostic",
    },
    {
      step: "02",
      time: "Days 6–10",
      title: "Turnkey Build & AI Training",
      description:
        "Our engineering team builds your Authority Website, provisions the official Meta WhatsApp Cloud API, and trains your trilingual AI Voice Receptionist on your OPD rules.",
      deliverable: "Website, Meta Cloud API & AI Voice Infrastructure",
    },
    {
      step: "03",
      time: "Days 11–14",
      title: "Launch & 45-Min Staff Handoff",
      description:
        "We conduct one focused 45-minute remote orientation with your reception staff, verify call forwarding, and switch your automated patient capture live.",
      deliverable: "Live System Deployment & Front-Desk Playbook",
    },
    {
      step: "04",
      time: "Months 2–12",
      title: "Monthly Strategic Growth Review",
      description:
        "Every month we reconcile real attended consultations, calls rescued, and patient acquisition momentum on a crisp strategic Zoom review directly with you.",
      deliverable: "Monthly Verified Attended-Patient Dashboard",
    },
  ],

  // Comparison Table: Done-For-You vs DIY Software
  comparison: [
    {
      feature: "Setup & Implementation",
      agency: "100% Done-For-You (Zero doctor tech work)",
      diy: "Requires weeks of manual setup & staff configuration",
      genericAgency: "Standard templates with no medical understanding",
    },
    {
      feature: "Missed Call Handling",
      agency: "24/7 AI Voice Receptionist + Instant WhatsApp rescue",
      diy: "None (Calls just go unanswered)",
      genericAgency: "Rings out to busy front-desk receptionist",
    },
    {
      feature: "WhatsApp Response Time",
      agency: "Under 5 seconds, 24 hours a day, 7 days a week",
      diy: "Dependent on receptionist checking their phone",
      genericAgency: "Slow manual replies (often 2–4 hours late)",
    },
    {
      feature: "Doctor Time Commitment",
      agency: "0 hours (You focus entirely on clinical consultations)",
      diy: "10–15 hours/week wrestling with software settings",
      genericAgency: "Constant meetings with junior account managers",
    },
    {
      feature: "Medical Ethics & NMC Compliance",
      agency: "Strictly compliant with Indian medical advertising codes",
      diy: "Unregulated",
      genericAgency: "Risky marketing tactics that violate NMC ethics",
    },
    {
      feature: "Asset Ownership",
      agency: "You permanently own your website code & WhatsApp data",
      diy: "Locked inside proprietary SaaS software",
      genericAgency: "Held hostage on agency sub-accounts",
    },
  ],

  // Results & Case Benchmarks (Anonymized client outcomes)
  testimonials: [
    {
      id: 1,
      quote:
        "Before Clinic Growth Helpers, our reception missed at least 6–8 calls every evening during busy laser procedures. Within 30 days of activating the AI call assistant and WhatsApp concierge, we saw our acne and anti-aging consultation bookings surge without hiring extra reception staff.",
      doctorName: "Senior Dermatologist, MD (Skin & Laser)",
      clinicName: "Aesthetic & Laser Dermatology Clinic",
      location: "Delhi NCR",
      specialty: "Dermatology & Cosmetology",
      metric: "+54% Consultations in 90 Days",
      avatarInitials: "SD",
    },
    {
      id: 2,
      quote:
        "In hair restoration, every missed call is easily a ₹60,000 to ₹1,00,000 lost patient. The instant WhatsApp triage answered graft questions immediately at 10 PM and booked diagnostic trichology consults onto my calendar automatically. It paid for itself in the first 3 weeks.",
      doctorName: "Lead Hair Restoration Surgeon",
      clinicName: "Hair & Trichology Restoration Clinic",
      location: "Bengaluru",
      specialty: "FUE & Hair Restoration",
      metric: "Zero Missed Graft Inquiries",
      avatarInitials: "HR",
    },
    {
      id: 3,
      quote:
        "The differentiator for me was 'Done-For-You'. I didn't want my staff learning complicated software. Clinic Growth Helpers handled everything from website rebuild to WhatsApp verification. The monthly executive reporting is crisp and transparent.",
      doctorName: "Senior Cosmetic Dermatologist",
      clinicName: "Dermatology & Laser Clinic",
      location: "Kolkata",
      specialty: "Clinical Dermatology & Laser",
      metric: "+42% Retained Patient Recall",
      avatarInitials: "CD",
    },
  ],

  // Who We Serve (5 Core Specialties with interactive filter tags)
  specialties: [
    {
      name: "Dermatology (Skin & Hair)",
      slug: "dermatology",
      path: "/specialties/dermatology",
      category: "High-Volume OPD",
      description:
        "Instant WhatsApp triage for skin and hair enquiries, pre-consultation intake and follow-up for hair restoration and treatment plans.",
      challenge: "Skin triage mixed with hair restoration inquiries and slow replies during busy laser procedures.",
      solution: "Instant automated triage separating skin and hair pathways with structured pre-consult intake.",
    },
    {
      name: "Dental Clinics & Chains",
      slug: "dental",
      path: "/specialties/dental",
      category: "High-Volume OPD",
      description:
        "Appointment booking, treatment-plan follow-ups and recall reminders, with branch-wise routing for chains.",
      challenge: "Lost aligner and implant enquiries combined with unconfirmed 6-month hygiene recall drop-offs.",
      solution: "24/7 chair-side booking, branch-wise routing, and automated 6-month recall sequences.",
    },
    {
      name: "IVF & Fertility",
      slug: "ivf-fertility",
      path: "/specialties/ivf-fertility",
      category: "Surgical & High-LTV",
      description:
        "Empathetic, private enquiry handling, consultation booking and follow-up across a long patient journey.",
      challenge: "High emotional stakes and privacy concerns cause prospective couples to drop out before booking.",
      solution: "Discreet WhatsApp counseling triage and confidential consultation booking pathways.",
    },
    {
      name: "Orthopaedic & Physiotherapy",
      slug: "orthopaedic-physiotherapy",
      path: "/specialties/orthopaedic-physiotherapy",
      category: "Surgical & High-LTV",
      description:
        "Booking for joint, spine and sports-injury consultations, plus physiotherapy session reminders and care-plan follow-ups.",
      challenge: "Patients dropping out between initial consultation and ongoing physiotherapy sessions.",
      solution: "Urgent acute pain triage, surgeon OPD booking, and automated rehab session reminder loops.",
    },
    {
      name: "Eye Care & Ophthalmology",
      slug: "eye-care",
      path: "/specialties/eye-care",
      category: "Surgical & High-LTV",
      description:
        "LASIK and cataract enquiry qualification, screening bookings and post-procedure follow-ups.",
      challenge: "LASIK price-shoppers who don't book suitability tests and uncoordinated family cataract bookings.",
      solution: "Suitability screening funnels, family-coordinated booking, and automated post-procedure review loops.",
    },
  ],

  // Engagement & Unified Annual Pricing
  pricing: [
    {
      id: "revenue-dominance-system",
      name: "Revenue Dominance System",
      badge: "One Price For All 5 Specialties",
      isPopular: true,
      priceDisplay: "₹18,00,000 / year",
      priceNote: "Full Advance Payment (10% Off · Save ₹2,00,000) · Standard ₹20,00,000 / year (Semi-Annual ₹10,00,000 × 2 or Quarterly ₹5,00,000 × 4)",
      description:
        "One all-inclusive 12-month partnership combining a 24/7 AI Front Desk, paid patient acquisition, Doctor Authority Studio, and 100% permanent clinic asset ownership.",
      features: [
        "Sub-Second Mobile-First Authority Website (100% Clinic-Owned Code)",
        "24/7 Official Meta WhatsApp Business API Concierge (<5s reply & triage)",
        "24/7 Trilingual AI Voice Call Receptionist (English, Hindi & Bengali)",
        "Google Business Profile & Local Map Pack Dominance",
        "Patient Acquisition Ads Engine (Meta + Google Search + high-converting landing pages)",
        "Doctor Authority Studio (monthly scripted reels & NMC-compliant carousels)",
        "Multi-Branch & Multi-Doctor Smart Routing",
        "Automated Patient Recall, No-Show Recovery & Google Review Engine",
        "Lead CRM, Call Recording Dashboard & Reception Handoff Training",
        "Dedicated Growth Engineer + Bi-Weekly Executive Growth Reviews",
        "Full 12 Months of System, Ad Funnel & AI Maintenance Included",
      ],
      ctaText: "Claim Annual Partnership",
    },
  ],

  // Interactive Trilingual AI Concierge Simulator
  trilingualSimulator: [
    {
      id: "english",
      label: "English (India)",
      clinicName: "Apex Orthopaedic & Spine Clinic",
      specialtyTag: "Orthopaedic & Physiotherapy · Kolkata",
      leadTag: "HOT LEAD · OPD SLOT RESERVED",
      whatsappMessages: [
        {
          sender: "patient",
          time: "8:42 PM",
          text: "Hi, I have been having sharp lower-back pain since Monday. Does Dr. Sen have any evening consultation slots tomorrow?",
        },
        {
          sender: "ai",
          time: "8:42 PM · 4s",
          text: "Good evening! Yes, Dr. Sen's Orthopaedic OPD is open tomorrow (4:00 PM – 8:00 PM). Before I reserve a slot, are you experiencing numbness or radiating leg pain?",
        },
        {
          sender: "patient",
          time: "8:43 PM",
          text: "Mild stiffness in the morning, no numbness. Please book 4:30 PM if available.",
        },
        {
          sender: "ai",
          time: "8:43 PM · 3s",
          text: "Confirmed! Your consultation is reserved for tomorrow at 4:30 PM. Location link & pre-visit checklist have been shared with you and synced to reception.",
        },
      ],
      voiceCall: {
        caller: "+91 98301 ••••2",
        duration: "01:14",
        languageLabel: "Indian English Voice",
        speechSample:
          "Good evening, thank you for calling Apex Orthopaedic Clinic. Dr. Sen's OPD runs Monday to Saturday, 4 to 8 PM. I have sent a direct WhatsApp booking link to your mobile right now.",
        transcript: [
          {
            speaker: "AI Receptionist",
            line: "Good evening, thank you for calling Apex Orthopaedic & Spine Clinic. Our front desk is assisting walk-in patients, how may I help you today?",
          },
          {
            speaker: "Patient",
            line: "Hi, I wanted to check consultation fees and tomorrow's evening timings for knee pain.",
          },
          {
            speaker: "AI Receptionist",
            line: "Dr. Sen consults tomorrow from 4:00 PM to 8:00 PM, and consultation is ₹800. I am sending an instant WhatsApp slot link to your number right now—you can pick 4:30 PM or 5:15 PM in one tap.",
          },
        ],
      },
    },
    {
      id: "hinglish",
      label: "Hinglish",
      clinicName: "Aesthetic Skin & Hair Clinic",
      specialtyTag: "Dermatology (Skin & Hair) · Pune",
      leadTag: "WARM LEAD · HAIR TRIAGE TAG",
      whatsappMessages: [
        {
          sender: "patient",
          time: "9:15 PM",
          text: "Hello sir, hair fall bahut badh gaya hai 4 months se. PRP aur doctor consultation ka timing kya rahega?",
        },
        {
          sender: "ai",
          time: "9:15 PM · 4s",
          text: "Namaste! Main aapki clinic concierge bol rahi hoon. Trichology & skin checkup ke baad hi doctor exact plan suggest karte hain. Kya aapko pehle se scalp dryness ya dandruff ki issue hai?",
        },
        {
          sender: "patient",
          time: "9:16 PM",
          text: "Haan thoda dandruff hai. Kal shaam 5 baje ka slot mil sakta hai kya?",
        },
        {
          sender: "ai",
          time: "9:16 PM · 3s",
          text: "Bilkul! Kal shaam 5:00 PM ka consultation slot aapke naam reserve ho gaya hai. Clinic Google Map pin aur pre-visit notes abhi bhej diye hain ✓",
        },
      ],
      voiceCall: {
        caller: "+91 98204 ••••7",
        duration: "01:28",
        languageLabel: "Natural Hinglish Voice",
        speechSample:
          "Namaste, clinic mein call karne ke liye dhanyavaad. Doctor kal shaam paanch baje available hain. Maine aapke WhatsApp par booking confirmation aur location link bhej diya hai.",
        transcript: [
          {
            speaker: "AI Receptionist",
            line: "Namaste! Aesthetic Skin & Hair Clinic mein aapka swagat hai. Batayein, main aapki appointment book karne mein kaise madad karoon?",
          },
          {
            speaker: "Patient",
            line: "Madam, acne scars aur hair fall ke liye doctor sahab kab baithenge aur Sunday open rehta hai kya?",
          },
          {
            speaker: "AI Receptionist",
            line: "Ji haan, Doctor Monday se Saturday subah 11 se 2 aur shaam 5 se 8 baje tak baithte hain, aur Sunday subah OPD hoti hai. Maine abhi aapke WhatsApp par slot link bhej diya hai.",
          },
        ],
      },
    },
    {
      id: "bengali",
      label: "Bengali",
      clinicName: "Kolkata Dental & Implant Centre",
      specialtyTag: "Dental Clinics & Chains · Salt Lake",
      leadTag: "HOT LEAD · IMPLANT CONSULT",
      whatsappMessages: [
        {
          sender: "patient",
          time: "8:55 PM",
          text: "নমস্কার, আমার মায়ের দাঁতের ইমপ্ল্যান্টের ব্যাপারে ডাক্তারবাবুকে দেখাতে চাই। পরশু বিকেলে সময় হবে কি?",
        },
        {
          sender: "ai",
          time: "8:55 PM · 4s",
          text: "নমস্কার! অবশ্যই দেখাতে পারবেন। পরশু বিকেল ৪:৩০ এবং ৫:৩০-এ স্লট খালি আছে। আপনার মায়ের কি কোনো ব্যথা বা ডায়াবেটিস সংক্রান্ত রিপোর্ট আছে?",
        },
        {
          sender: "patient",
          time: "8:56 PM",
          text: "হ্যাঁ, সুগার কন্ট্রোলে আছে। পরশু ৪:৩০ PM বুক করে দিন।",
        },
        {
          sender: "ai",
          time: "8:56 PM · 3s",
          text: "আপনার অ্যাপয়েন্টমেন্ট পরশু ৪:৩০ PM-এ কনফার্ম হয়েছে। ক্লিনিকের ঠিকানা ও রিসেপশন কোড হোয়াটসঅ্যাপে পাঠানো হয়েছে ✓",
        },
      ],
      voiceCall: {
        caller: "+91 98311 ••••5",
        duration: "01:19",
        languageLabel: "Natural Bengali Voice",
        speechSample:
          "Nomoshkar, Kolkata Dental Centre theke bolchi. Daktarbabu porshu bikel chharta theke aat-ta porjonto thakben. Ami aapnar WhatsApp-e booking link pathiye dichi.",
        transcript: [
          {
            speaker: "AI Receptionist",
            line: "নমস্কার! কলকাতা ডেন্টাল অ্যান্ড ইমপ্ল্যান্ট সেন্টারে স্বাগতম। বলুন, অ্যাপয়েন্টমেন্ট বা ক্লিনিকের সময় নিয়ে কীভাবে সাহায্য করতে পারি?",
          },
          {
            speaker: "Patient",
            line: "দাদা, রুট ক্যানাল আর ইমপ্ল্যান্টের জন্য ডাক্তারবাবু কবে বসেন আর ওপিডি চার্জ কত?",
          },
          {
            speaker: "AI Receptionist",
            line: "ডাক্তারবাবু সোম থেকে শনি বিকাল ৪টা থেকে রাত ৮টা পর্যন্ত চেম্বারে থাকেন। আমি এখনই আপনার হোয়াটসঅ্যাপ নম্বরে সরাসরি বুকিং লিংক এবং লোকেশন পাঠিয়ে দিচ্ছি।",
          },
        ],
      },
    },
  ],


  // FAQs - Genuine operational, clinical, legal, and commercial answers for modern clinic owners
  faqs: [
    {
      q: "How does patient data stay safe and compliant with Indian regulations?",
      a: "We adhere strictly to India's Digital Personal Data Protection (DPDP) Act 2023 and National Medical Commission (NMC) professional conduct standards. We never store or access confidential diagnostic health records, lab reports, or medical charts. Patient inquiries are encrypted in transit, routed via official Meta Cloud APIs, and your practice permanently retains 100% legal ownership of your patient database and conversation logs.",
      category: "Compliance & Privacy",
    },
    {
      q: "Will our existing front-desk receptionist be resistant, overwhelmed, or replaced?",
      a: "No, our systems are built specifically to empower and protect your front-desk reception, never replace them. In busy clinics, receptionists are constantly interrupted by ringing phones while attending to walk-in patients, collecting fees, or assisting doctors. Our AI handles the repetitive after-hours calls, sends WhatsApp clinic directions, and answers routine OPD timing questions. When serious patients want to book or ask complex questions, pre-qualified details are handed cleanly to your staff. Front desks consistently report feeling far less stressed during peak OPD hours.",
      category: "Front Desk & Operations",
    },
    {
      q: "How quickly does the complete growth system launch in our clinic?",
      a: "Our typical turnaround is 14 days from kickoff to live deployment. Week 1 is dedicated to the technical audit, official Meta WhatsApp Business API registration, and custom clinic web architecture. Week 2 focuses on AI call receptionist voice training tailored to your doctor schedules and OPD rules. We conduct a 45-minute remote orientation with your reception staff in Week 3 and launch live with zero downtime to your daily clinic operations.",
      category: "Setup & Timeline",
    },
    {
      q: "Do we retain 100% permanent ownership of our phone numbers and Meta WhatsApp account?",
      a: "Yes, absolutely. We register the official Meta WhatsApp Business Cloud API directly under your clinic's Meta Business Manager and verified GST or clinic establishment registration. You own the phone number, the WABA account, the website domain, and all patient communication records. Unlike traditional agencies that lock clinic assets inside their own sub-accounts, all digital infrastructure remains your clinic's permanent property even if you ever pause our engagement.",
      category: "Compliance & Privacy",
    },
    {
      q: "Can the AI call assistant and WhatsApp handle Hindi, Bengali, and regional patient queries?",
      a: "Yes. Patients across India rarely speak formal English when inquiring about clinical appointments; they frequently speak conversational Hindi, Bengali, or colloquial Hinglish (e.g., 'doctor sahab kab baithenge', 'OPD consultation fees kitna hai', 'root canal pain follow up slot mil sakta hai kya'). Our AI voice receptionist and WhatsApp concierge are trained on Indian healthcare conversational patterns, answering with polite medical etiquette and routing specialized clinical doubts directly to your human staff.",
      category: "Technology & AI",
    },
    {
      q: "How much time does the consulting doctor personally need to commit each week?",
      a: "Less than 30 minutes a week. Clinic Growth Helpers is 100% done-for-you, so doctors do not manage ad portals, write code, or wrestle with CRM software. For doctor-authority video content, our medical team delivers pre-researched, specialty-tailored scripts; you simply record a 45-to-60-second clip on your smartphone in between clinical consultations. We handle all editing, subtitles, local SEO optimization, and monthly performance reporting.",
      category: "Setup & Timeline",
    },
    {
      q: "What is the 12-Month Clinic Growth Charter and how are results verified?",
      a: "We measure success solely through real, attended consultations and billed revenue—never by vanity clicks, impressions, or website traffic. Prior to kickoff, we record your past 90-day baseline consultations and revenue. Under our 12-Month Clinic Growth Charter, if your clinic adheres to agreed operational standards (such as following up on escalated WhatsApp leads and keeping OPD slots open) and has not recovered its fee through verified online-sourced patients within 12 months, we continue managing your growth system at zero agency fee until the milestone is reached.",
      category: "Commitment & Pricing",
    },
    {
      q: "Does this interfere with our existing clinic management software (Practo, Clinicea, Lybrate)?",
      a: "No. Our system operates on the front end of patient discovery and front-desk communication—capturing inquiries, recovering missed calls after clinic hours, and providing instant WhatsApp assistance. When a consultation is booked, your front desk receives an instant, formatted WhatsApp alert and calendar notification with patient details and chief complaints, allowing your staff to seamlessly enter the booking into your existing EHR, billing software, or physical register.",
      category: "Technology & AI",
    },
    {
      q: "How do you filter price-shoppers and casual window shoppers from wasting our doctor's time?",
      a: "In specialties like IVF, dental implants, cosmetic dermatology, LASIK, and joint surgery, patients frequently ask 'how much does this cost' and disappear. Instead of sending raw price lists, our automated WhatsApp concierge asks 2–3 structured clinical intake questions (such as condition duration, prior treatments tried, and preferred consultation day). This educates the patient on the necessity of an in-person clinical diagnosis and filters serious patients before booking.",
      category: "Front Desk & Operations",
    },
    {
      q: "What happens to missed calls after 8:00 PM and on Sundays when the clinic is closed?",
      a: "According to clinic audit data, up to 35% of patient inquiries occur between 8:00 PM and 9:00 AM or on Sundays when clinic phone lines go unanswered. When a patient calls after hours, our 24/7 AI receptionist answers immediately, shares clinic location and OPD timings, and offers an appointment booking pathway. Within 10 seconds, an automated WhatsApp confirmation link is sent to the patient's phone. You start your Monday morning with confirmed bookings instead of lost patients.",
      category: "Front Desk & Operations",
    },
    {
      q: "How do you ensure strict compliance with National Medical Commission (NMC) ethics?",
      a: "We adhere rigorously to the NMC Registered Medical Practitioner (Professional Conduct) Regulations and Indian medical advertising standards. We never publish sensationalized 'guaranteed cure' claims, never fabricate testimonials, never use commercial discount coupons or Groupon-style deals, and never run aggressive sales copy. All patient-facing assets are designed with dignity, scientific accuracy, and educational clarity that elevates your doctor's professional standing.",
      category: "Compliance & Privacy",
    },
    {
      q: "What is included in the Revenue Dominance System 12-Month Partnership?",
      a: "Every clinic across all 5 core specialties receives the exact same all-inclusive system: a sub-second clinic-owned Authority Website, 24/7 official Meta WhatsApp Business API Concierge, 24/7 trilingual AI Voice Receptionist (English, Hindi & Bengali), Google Business Profile dominance, Meta & Google Search Ads Engine, Doctor Authority Studio reels, multi-branch routing, automated recall and review loops, Lead CRM dashboard, dedicated growth engineer, bi-weekly performance reviews, and full 12 months of maintenance. Exact annual partnership terms are unlocked privately on our Pricing page after sharing your clinic details.",
      category: "Commitment & Pricing",
    },
    {
      q: "Are there different package prices for different medical specialties or clinic sizes?",
      a: "No. We offer one unified, transparent annual partnership fee across Orthopedics & Joint Replacement, IVF & Fertility, Hair Transplant, Dental Implants & Aligners, and Aesthetic Dermatology so your practice gets our complete acquisition and AI front-desk infrastructure from Day 1 with zero upsell tiers.",
      category: "Commitment & Pricing",
    },
    {
      q: "Can we pay semi-annually or quarterly instead of paying the full year upfront?",
      a: "Yes. In addition to a one-time annual payment option with preferred savings, clinics can choose staggered Semi-Annual or Quarterly billing schedules. Visit our private Pricing page and enter your clinic details to view the full breakdown and billing options.",
      category: "Commitment & Pricing",
    },
    {
      q: "We already have a clinic website and Google Business Profile—do we need to rebuild from scratch?",
      a: "Not necessarily. During our audit, we evaluate your current site's mobile load speed on Indian 4G/5G networks, clinical trust signals, and 1-tap WhatsApp booking flow. If your existing site lacks specialty consultation pathways or slows down patients, we build a fast, mobile-first Authority Website under Pillar 01 and optimize your Google Business Profile for Local Map Pack visibility while keeping your existing domain.",
      category: "Website, Content & Ads",
    },
    {
      q: "Can our clinic phone number get banned by WhatsApp for automated follow-ups?",
      a: "No, when configured properly. Unlike risky third-party automation tools that trigger bans, Pillar 02 uses the official Meta WhatsApp Business Cloud API with Meta-approved message templates. Your automated 24/7 replies, pre-procedure prep notes, and Day 1, 3, 7, and 30 patient follow-up sequences run safely through Meta's official infrastructure under your own verified business account.",
      category: "Technology & AI",
    },
    {
      q: "What happens if multiple patients call at once, or if a caller has a medical emergency?",
      a: "Unlike a single physical phone line that gives busy tones, our 24/7 AI Voice Receptionist (Pillar 03) answers multiple simultaneous calls in natural English, Hindi, or Bengali. Routine consultation-hour and booking callers immediately receive an SMS/WhatsApp booking link, while urgent clinical situations are prioritized via instant emergency call forwarding directly to the doctor or on-call coordinator, with full call logs and summaries saved in your dashboard.",
      category: "Technology & AI",
    },
    {
      q: "Do doctors have to write scripts, learn video editing, or do social media trends for Doctor Authority Studio?",
      a: "Never. Under Pillar 04 (Doctor Authority Studio), our healthcare content team researches common patient myths in your specialty and delivers concise, NMC-compliant monthly script decks written in your authentic clinical voice. You only record short educational explanations on your phone—our editors handle all captions, clean medical B-roll, and publishing.",
      category: "Website, Content & Ads",
    },
    {
      q: "How do Google Search and Meta Ads work, and how can we track actual patient revenue instead of just clicks?",
      a: "Under Pillar 05 (Patient Acquisition & Revenue Engine), we manage targeted Google Search and Meta campaigns paired with dedicated treatment landing pages and Lead CRM call/form tracking. Ad budgets are paid transparently by your clinic directly to Google or Meta. Your revenue dashboard maps enquiries, booked slots, attended clinic visits, and cost per patient by source against your clinic billing records.",
      category: "Website, Content & Ads",
    },
    {
      q: "How does your system reactivate past patients and support multi-branch clinic chains?",
      a: "Pillar 05 includes automated recall and reputation workflows—sending gentle, value-first reminders for 6-month dental hygiene checkups, dermatology maintenance plans, or physiotherapy sessions, alongside ethical Google review prompts after completed visits. For multi-branch clinics, both the Authority Website and WhatsApp Concierge route enquiries cleanly by preferred branch location.",
      category: "Front Desk & Operations",
    },
  ],
  commitmentTerms: undefined as any, // assigned below
  founder: undefined as any, // assigned below
};

export const COMMITMENT_FREE_MONTHS = 1;

export const COMMITMENT_TERMS = {
  sectionTitle: "Commitment Terms",
  summaryNote: "These terms are summarised for clarity. The signed agreement is the final reference.",
  freeMonths: COMMITMENT_FREE_MONTHS,
  targetSection: {
    eyebrow: "OUR 12-MONTH TARGET",
    headline: "100+ New Attended Patients in 12 Months",
    description:
      "Attended, billed new patients who first reached your clinic through the website, WhatsApp concierge, AI voice line, or search campaigns we build and run.",
    illustrativeLabel: "Illustrative Ramp-Up",
    trajectoryTitle: "0 → 100+ Patients (Months 1–12)",
    milestones: [
      { label: "Month 1: System Live" },
      { label: "Months 2–4: 25+ Patients" },
      { label: "Months 5–8: 65+ Patients" },
      { label: "Month 12: 100+ Patients" },
    ],
    disclaimer:
      "Illustrative example only. Actual patient volume depends on specialty demand, clinic capacity, and adherence to front-desk commitments.",
  },
  pillars: [
    {
      pillarNumber: 1,
      pillarTag: "Pillar 1",
      title: "1. Baseline Measurement Protocol",
      shortTitle: "Baseline Measurement Protocol",
      description:
        "Before the 12-month build starts, we record your starting numbers together, so every result is measured against facts.",
      bullets: [
        "Baseline period: the 90 days before your start date.",
        "What we record: monthly patient consultations, inbound call and WhatsApp enquiry volume, average revenue per patient, and the share of patients who came from online sources.",
        "Source: your clinic software, CRM or billing register, exported by your clinic and signed off by both sides at kickoff.",
        "If records are incomplete, we run a 30-day measurement period first and use that as the baseline.",
        "The baseline is written into your agreement and changes only by mutual written agreement.",
      ],
    },
    {
      pillarNumber: 2,
      pillarTag: "Pillar 2",
      title: "2. Minimum Clinic Commitments & Operational Standards",
      shortTitle: "Minimum Clinic Commitments & Operational Standards",
      description:
        "Our systems recover patients only when the clinic can respond. These are the minimum commitments from your side.",
      bullets: [
        "Follow up on escalated WhatsApp leads within 2 business hours.",
        "Keep phone and WhatsApp numbers active and funded.",
        "Keep consultation slots open for online bookings.",
        "Mark every appointment as booked, attended or no-show within 24 hours.",
        "Approve doctor content and scripts within 3 business days.",
        "Follow the agreed patient intake scripts.",
        "Share the monthly billing or revenue export by the 5th of each month.",
      ],
    },
    {
      pillarNumber: 3,
      pillarTag: "Pillar 3",
      title: "3. Verification of Results & Attended Consultations",
      shortTitle: "Verification of Results & Attended Consultations",
      description:
        "Results are never measured by impressions, clicks or website traffic. They are verified only through real attended consultations and billed revenue.",
      bullets: [
        "A result counts only when the patient attended and was billed, as recorded in your clinic billing records.",
        "Online-sourced means the patient's first contact came through a channel we run (website form, WhatsApp, AI call line or social media), recorded in the CRM booking-source field and confirmed at registration.",
        "Recovered missed calls and WhatsApp bookings count when they lead to an attended, billed consultation.",
        "Each month we reconcile our dashboard with your billing records, and both sides sign off the figures.",
        "Any disagreement on a figure must be raised within 7 days of the monthly report, and we review it together using the source records.",
        "The same numbers appear on your monthly dashboard, so you can check them at any time.",
      ],
    },
    {
      pillarNumber: 4,
      pillarTag: "Pillar 4",
      title: "4. Remedy & Continued Service Clause",
      shortTitle: "Remedy & Continued Service Clause",
      description:
        "If the agreed target is not met, there is a clear, limited remedy. It applies only if the clinic kept its side of the agreement.",
      bullets: [
        "Condition: at the end of month 12, the clinic has not achieved the agreed attended-patient growth target through online-sourced consultations, and the clinic met its Pillar 2 commitments as shown in the monthly tracking log.",
        `Remedy: we add ${COMMITMENT_FREE_MONTHS} month(s) of the same service at no fee, with the same tracking and review calls.`,
        "How to claim: write to us within 15 days of the month-12 report. We reply in writing within 7 days.",
        "The remedy applies once per engagement, and any further work after that is agreed separately.",
        "Not covered: clinical outcomes, doctor unavailability or clinic closure, major price or service changes, WhatsApp, Meta or Google policy changes or platform outages, delays caused by missing access or approvals, and paid ad budgets unless included in the agreement.",
        "This is a written target and remedy. It is not a guarantee of patient numbers or revenue.",
      ],
    },
  ],
};

siteConfig.commitmentTerms = COMMITMENT_TERMS;

/**
 * Founder & Leadership Profile
 * Easily editable fields for the agency leadership and founder details.
 * Empty fields will automatically be hidden in the UI with zero placeholders or brackets rendered.
 */
export const FOUNDER = {
  // Founder full name
  name: "Surodeep Oraon",

  // Role / Title
  title: "Founder, Clinic Growth Helpers",

  // Photo path or URL (leave empty string to hide photo area)
  photo: "/assets/aistudio/WhatsApp_Image_2026-10-23_at_15.09.48_7afb8c5e.jpeg",

  // 3 short paragraphs for the bio
  bio: [
    "I founded Clinic Growth Helpers after working closely with healthcare practices across India and observing the same critical challenge everywhere: dedicated doctors lose prospective patients daily because busy front desks miss phone calls and leave WhatsApp inquiries unanswered.",
    "Our entire approach is 100% done-for-you. We engineer high-converting clinic websites, activate 24/7 AI call assistants, and build automated WhatsApp booking triage that engages patients within seconds—eliminating reception bottlenecks without requiring the doctor to learn software.",
    "Every clinic works directly with me on strategic positioning, baseline audits, and monthly performance reviews. We maintain strict ethical transparency and focus exclusively on verified, attended patient consultations.",
  ],

  // Optional credentials or certifications list (hidden if empty, do not invent credentials)
  credentials: [] as string[],

  // Team composition line (hidden if empty)
  teamLine: "Supported by a dedicated 5-member in-house team managing clinic web engineering, WhatsApp automation, and front-desk operational support.",

  // Social media profile links (leave empty string to hide buttons)
  linkedin: "",

  // Instagram profile link (leave empty string to hide buttons)
  instagram: "",

  // Optional 60-second video intro URL (hidden if empty string; if present, opens modal player)
  introVideoUrl: "",
};

siteConfig.founder = FOUNDER;

/**
 * =============================================================================
 * LEAD CAPTURE & WEB3FORMS CONFIGURATION
 * =============================================================================
 */

// Web3Forms API endpoint used by all lead forms to deliver submissions via email
export const FORM_ENDPOINT = "https://api.web3forms.com/submit";

// Web3Forms access key linked to the recipient email inbox
export const FORM_ACCESS_KEY = "cb853403-74c5-4d50-a753-030643b64737";

// Fallback WhatsApp number used when a form submission fails due to network or server issues
export const FORM_FALLBACK_WHATSAPP = siteConfig.brand.whatsappRaw;
