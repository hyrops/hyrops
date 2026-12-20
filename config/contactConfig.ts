export interface ContactEmailConfig {
  info: string;
  support: string;
  sales: string;
  careers: string;
}

export interface OfficeLocation {
  city: string;
  region: string;
  address: string;
  postalCode: string;
  country: string;
  type: "Office Location";
  officeName: string;
  mapCoordinates: { lat: number; lng: number };
}

export interface BusinessHours {
  consultations: string;
  support: string;
  timezones: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  handle: string;
}

// Central configurable business contact details.
// Existing verified repository values are preserved.
// Optional numbers are supplied via environment variables without inventing placeholder numbers.
const configuredWhatsapp = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/[^\d]/g, "");
const configuredPhone = (process.env.NEXT_PUBLIC_PHONE_NUMBER ?? "").trim();
function normalizeSiteUrl(rawUrl?: string): string {
  const trimmed = (rawUrl ?? "").trim().replace(/\/+$/, "");
  if (!trimmed) {
    return "https://www.hyrops.com";
  }
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    return new URL(withProtocol).toString().replace(/\/+$/, "");
  } catch {
    return "https://www.hyrops.com";
  }
}

const configuredSiteUrl = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

export const contactConfig = {
  brandName: "HYROPS",
  companyName: "HYROPS",
  legalDisplayName: "HYROPS",
  tagline: "Your Complete Digital Growth Partner.",
  websiteUrl: configuredSiteUrl,
  primaryMarket: "Kerala, India",
  secondaryMarket: "All India & International Clients",

  emails: {
    info: "info@hyrops.com",
    support: "support@hyrops.com",
    sales: "sales@hyrops.com",
    careers: "careers@hyrops.com",
  } as ContactEmailConfig,

  // Configured via NEXT_PUBLIC_PHONE_NUMBER and NEXT_PUBLIC_WHATSAPP_NUMBER.
  // Empty string indicates the number should be configured before live launch.
  phoneNumbers: {
    primary: configuredPhone,
    whatsapp: configuredWhatsapp,
  },

  offices: [
    {
      city: "Thiruvananthapuram",
      region: "Kerala",
      address: "Janvi Building, Technopark Road, Kazhakkoottam",
      postalCode: "695582",
      country: "India",
      type: "Office Location",
      officeName: "HYROPS",
      mapCoordinates: { lat: 8.5581, lng: 76.8812 },
    },
  ] as OfficeLocation[],

  businessHours: {
    consultations: "Monday – Friday, 9:00 AM – 6:00 PM (IST)",
    support: "Support schedules are defined per project agreement",
    timezones: "Serving Kerala, India, and international remote clients",
  } as BusinessHours,

  servicesList: [
    "Business Website",
    "E-commerce Website",
    "Mobile Application",
    "Custom Software",
    "CRM / ERP",
    "Digital Marketing",
    "SEO",
    "Google Ads",
    "Cloud Services",
    "DevOps",
    "Other",
  ],

  budgetRanges: [
    "₹6,999 – ₹10,000 (Starter / Business Website)",
    "₹10,000 – ₹25,000 (Mobile App / E-commerce)",
    "₹25,000 – ₹75,000",
    "₹75,000 – ₹2,50,000",
    "₹2,50,000+ (Custom Software / Cloud)",
    "Monthly Retainer (Marketing / Support)",
    "To Be Discussed",
  ],

  socialLinks: [
    {
      platform: "LinkedIn",
      url: "https://www.linkedin.com/company/hyrops",
      handle: "hyrops",
    },
    {
      platform: "GitHub",
      url: "https://github.com/hyrops",
      handle: "hyrops",
    },
  ] as SocialLink[],

  responseNote: {
    heading: "Direct Project Review",
    description:
      "Every enquiry is reviewed by our team to outline recommended scope, timeline, and transparent quotation options.",
  },
};

export function buildWhatsAppUrl(message?: string): string | null {
  if (!contactConfig.phoneNumbers.whatsapp) {
    return null;
  }
  const encoded = encodeURIComponent(
    message ||
      "Hello HYROPS, I would like to discuss a digital solution for my business."
  );
  return `https://wa.me/${contactConfig.phoneNumbers.whatsapp}?text=${encoded}`;
}
