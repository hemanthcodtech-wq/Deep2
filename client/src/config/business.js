/**
 * Central Business Configuration for Vijay Laxmi Deep Cleaning.
 * Update verified contact details, locations, hours, and confirmed metrics here.
 */
export const BUSINESS_CONFIG = {
  brandName: 'Vijay Laxmi Deep Cleaning',
  primaryTagline: 'Professional Deep Cleaning Services',
  secondaryTagline: 'Cleaner Spaces. Healthier Living.',
  domain: (import.meta.env.VITE_SITE_URL || 'https://www.vijaylaxmideepcleaning.com').replace(/\/+$/, ''),
  offersFreeQuote: true,

  // Contact details marked as sample placeholders until confirmed by client
  contact: {
    phoneDisplay: '+91 90306 36433',
    phoneHref: 'tel:+919030636433',
    whatsappNumber: '919030636433',
    whatsappMessage:
      'Hello Vijay Laxmi Deep Cleaning, I would like to enquire about deep cleaning services.',
    email: 'hello@vijaylaxmideepcleaning.com',
    addressLine1: 'Suite 402, MG Business Centre',
    addressLine2: 'MG Road, Bengaluru, Karnataka 560001',
    city: 'Bengaluru',
    state: 'Karnataka',
    country: 'India',
    businessHours: 'Mon – Sun: 7:00 AM – 8:00 PM',
    serviceAreas: [
      'Bengaluru Urban & IT Corridors',
      'Residential Communities & Villas',
      'Industrial Estates & Logistics Parks',
      'Commercial & Healthcare Districts',
    ],
    isSampleContact: true,
  },

  social: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    linkedin: 'https://linkedin.com',
    youtube: 'https://youtube.com',
  },

  // Reference statistics from design spec — update values here as business grows
  stats: {
    isConfirmed: true,
    confirmedPillars: [
      {
        id: 'sectors',
        label: 'Core Cleaning Sectors',
        value: 4,
        suffix: '',
        description: 'Residential, Commercial, Industrial & Healthcare',
        isNumericConfirmed: true,
      },
      {
        id: 'process',
        label: 'Stage Quality Process',
        value: 4,
        suffix: '-Step',
        description: 'Assessment, Planning, Execution & Inspection',
        isNumericConfirmed: true,
      },
      {
        id: 'equipment',
        label: 'Dedicated Equipment',
        valueText: 'Pro-Grade',
        description: 'HEPA vacuums, steam & surface-safe tools',
        isNumericConfirmed: false,
      },
      {
        id: 'scheduling',
        label: 'Flexible Scheduling',
        valueText: 'On-Time',
        description: 'Tailored around home or facility hours',
        isNumericConfirmed: false,
      },
    ],
    referencePlaceholders: [
      { id: 'projects', label: 'Projects', value: 300, suffix: '+' },
      { id: 'satisfaction', label: 'Satisfaction', value: 98, suffix: '%' },
      { id: 'team', label: 'Expert Team', value: 50, suffix: '+' },
      { id: 'experience', label: 'Years Exp.', value: 5, suffix: '+' },
    ],
  },

  mapEmbedUrl: import.meta.env.VITE_GOOGLE_MAPS_EMBED_URL || '',
};

export function getWhatsAppUrl(customMessage) {
  const text = encodeURIComponent(customMessage || BUSINESS_CONFIG.contact.whatsappMessage);
  return `https://wa.me/${BUSINESS_CONFIG.contact.whatsappNumber}?text=${text}`;
}
