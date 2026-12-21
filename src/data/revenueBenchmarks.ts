export interface GrowthScenarioMetric {
  label: string;
  shortLabel: string;
  volumePerMonth: string;
  extraVolumeSublabel: string;
  annualLakhs: number;
  annualDisplay: string;
  secondaryDisplay?: string;
}

export interface NicheRevenueBenchmark {
  id: string;
  tabLabel: string;
  fullName: string;
  rangeTeaser: string;
  avgCaseLabel: string;
  avgCaseValueDisplay: string;
  realisticExtraPerMonth: string;
  realisticExtraPerYear: string;
  realisticAnnualShort: string;
  scenarios: {
    conservative: GrowthScenarioMetric;
    realistic: GrowthScenarioMetric;
    highGrowth: GrowthScenarioMetric;
  };
  leverHeading: string;
  levers: string[];
}

export const REVENUE_BENCHMARKS: NicheRevenueBenchmark[] = [
  {
    id: 'orthopedics',
    tabLabel: 'Orthopedics & Joint Replacement',
    fullName: 'Orthopedics & Joint Replacement',
    rangeTeaser: '₹26.4L – ₹1.32 Cr/yr potential',
    avgCaseLabel: 'Avg surgical case',
    avgCaseValueDisplay: '₹2,20,000',
    realisticExtraPerMonth: '+3 cases/mo',
    realisticExtraPerYear: '36 extra cases / yr',
    realisticAnnualShort: '₹79.2L',
    scenarios: {
      conservative: {
        label: 'Conservative',
        shortLabel: 'Conservative',
        volumePerMonth: '1/mo',
        extraVolumeSublabel: '1 extra case/mo',
        annualLakhs: 26.4,
        annualDisplay: '₹26.4L/yr',
      },
      realistic: {
        label: 'Realistic',
        shortLabel: 'Realistic',
        volumePerMonth: '3/mo',
        extraVolumeSublabel: '3 extra cases/mo',
        annualLakhs: 79.2,
        annualDisplay: '₹79.2L/yr',
      },
      highGrowth: {
        label: 'High-Growth',
        shortLabel: 'High-Growth',
        volumePerMonth: '5/mo',
        extraVolumeSublabel: '5 extra cases/mo',
        annualLakhs: 132,
        annualDisplay: '₹1.32 Cr/yr',
      },
    },
    leverHeading: 'Key Growth Levers',
    levers: [
      '24/7 trilingual triage (Bengali, Hindi, English)',
      'Automated X-ray/MRI & cashless TPA insurance pre-qualification',
      'Zero OPD front-desk call bottlenecks',
    ],
  },
  {
    id: 'ivf',
    tabLabel: 'IVF & Fertility',
    fullName: 'IVF & Fertility',
    rangeTeaser: '₹21.6L – ₹1.30 Cr/yr potential',
    avgCaseLabel: 'Avg cycle + meds',
    avgCaseValueDisplay: '₹1,80,000',
    realisticExtraPerMonth: '+3 cycles/mo',
    realisticExtraPerYear: '36 extra cycles / yr',
    realisticAnnualShort: '₹64.8L',
    scenarios: {
      conservative: {
        label: 'Conservative',
        shortLabel: 'Conservative',
        volumePerMonth: '1/mo',
        extraVolumeSublabel: '1 extra cycle/mo',
        annualLakhs: 21.6,
        annualDisplay: '₹21.6L/yr',
      },
      realistic: {
        label: 'Realistic',
        shortLabel: 'Realistic',
        volumePerMonth: '3/mo',
        extraVolumeSublabel: '3 extra cycles/mo',
        annualLakhs: 64.8,
        annualDisplay: '₹64.8L/yr',
      },
      highGrowth: {
        label: 'High-Growth',
        shortLabel: 'High-Growth',
        volumePerMonth: '6/mo',
        extraVolumeSublabel: '6 extra cycles/mo',
        annualLakhs: 129.6,
        annualDisplay: '₹1.30 Cr/yr',
        secondaryDisplay: '₹129.6L',
      },
    },
    leverHeading: 'Key Growth Lever',
    levers: [
      'Discreet, empathetic 24/7 trilingual counseling triage reducing drop-off for sensitive couples',
    ],
  },
  {
    id: 'hair-transplant',
    tabLabel: 'Hair Transplant',
    fullName: 'Hair Transplant (FUE / Advanced)',
    rangeTeaser: '₹18.0L – ₹1.08 Cr/yr potential',
    avgCaseLabel: 'Avg case',
    avgCaseValueDisplay: '₹1,50,000',
    realisticExtraPerMonth: '+3 cases/mo',
    realisticExtraPerYear: '36 extra cases / yr',
    realisticAnnualShort: '₹54.0L',
    scenarios: {
      conservative: {
        label: 'Conservative',
        shortLabel: 'Conservative',
        volumePerMonth: '1/mo',
        extraVolumeSublabel: '1 extra case/mo',
        annualLakhs: 18.0,
        annualDisplay: '₹18.0L/yr',
      },
      realistic: {
        label: 'Realistic',
        shortLabel: 'Realistic',
        volumePerMonth: '3/mo',
        extraVolumeSublabel: '3 extra cases/mo',
        annualLakhs: 54.0,
        annualDisplay: '₹54.0L/yr',
      },
      highGrowth: {
        label: 'High-Growth',
        shortLabel: 'High-Growth',
        volumePerMonth: '6/mo',
        extraVolumeSublabel: '6 extra cases/mo',
        annualLakhs: 108.0,
        annualDisplay: '₹1.08 Cr/yr',
      },
    },
    leverHeading: 'Key Growth Lever',
    levers: [
      'Instant after-hours WhatsApp scalp-photo pre-qualification & EMI reminders',
    ],
  },
  {
    id: 'dental',
    tabLabel: 'Dental Implants & Aligners',
    fullName: 'Dental Implants & Clear Aligners',
    rangeTeaser: '₹14.4L – ₹72.0L/yr potential',
    avgCaseLabel: 'Avg case',
    avgCaseValueDisplay: '₹1,20,000',
    realisticExtraPerMonth: '+3 cases/mo',
    realisticExtraPerYear: '36 extra cases / yr',
    realisticAnnualShort: '₹43.2L',
    scenarios: {
      conservative: {
        label: 'Conservative',
        shortLabel: 'Conservative',
        volumePerMonth: '1/mo',
        extraVolumeSublabel: '1 extra case/mo',
        annualLakhs: 14.4,
        annualDisplay: '₹14.4L/yr',
      },
      realistic: {
        label: 'Realistic',
        shortLabel: 'Realistic',
        volumePerMonth: '3/mo',
        extraVolumeSublabel: '3 extra cases/mo',
        annualLakhs: 43.2,
        annualDisplay: '₹43.2L/yr',
      },
      highGrowth: {
        label: 'High-Growth',
        shortLabel: 'High-Growth',
        volumePerMonth: '5/mo',
        extraVolumeSublabel: '5 extra cases/mo',
        annualLakhs: 72.0,
        annualDisplay: '₹72.0L/yr',
      },
    },
    leverHeading: 'Key Growth Lever',
    levers: [
      'Evening 3D smile-scan booking flows & zero-cost EMI conversion sequences',
    ],
  },
  {
    id: 'dermatology',
    tabLabel: 'Aesthetic Dermatology',
    fullName: 'Aesthetic Dermatology & Skin',
    rangeTeaser: '₹21.6L – ₹75.6L/yr potential',
    avgCaseLabel: 'Avg package',
    avgCaseValueDisplay: '₹45,000',
    realisticExtraPerMonth: '+8 pkgs/mo',
    realisticExtraPerYear: '96 extra pkgs / yr',
    realisticAnnualShort: '₹43.2L',
    scenarios: {
      conservative: {
        label: 'Conservative',
        shortLabel: 'Conservative',
        volumePerMonth: '4/mo',
        extraVolumeSublabel: '4 extra pkgs/mo',
        annualLakhs: 21.6,
        annualDisplay: '₹21.6L/yr',
      },
      realistic: {
        label: 'Realistic',
        shortLabel: 'Realistic',
        volumePerMonth: '8/mo',
        extraVolumeSublabel: '8 extra pkgs/mo',
        annualLakhs: 43.2,
        annualDisplay: '₹43.2L/yr',
      },
      highGrowth: {
        label: 'High-Growth',
        shortLabel: 'High-Growth',
        volumePerMonth: '14/mo',
        extraVolumeSublabel: '14 extra pkgs/mo',
        annualLakhs: 75.6,
        annualDisplay: '₹75.6L/yr',
      },
    },
    leverHeading: 'Key Growth Lever',
    levers: [
      'Seasonal campaign rotation + automated WhatsApp renewal & no-show reminders',
    ],
  },
];
