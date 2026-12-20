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
  tagline: "Your Business. Your Website. Your Digital Growth.",
  websiteUrl: configuredSiteUrl,
  primaryMarket: "Kerala, India",
  secondaryMarket: "All India & International Clients",

  emails: {
    info: "info@hyrops.com",
    support: "support@hyrops.com",
    sales: "sales@hyrops.com",
    careers: "careers@hyrops.com",
  } as ContactEmailConfig,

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
    "Custom Shopping Platform",
    "WhatsApp Automation",
    "Telegram Bot",
    "Custom Software",
    "Digital Marketing / SEO",
    "Cloud & DevOps",
    "Other",
  ],

  budgetRanges: [
    "₹4,999 – ₹7,999 (Starter / Business Website / Automation)",
    "₹8,000 – ₹14,999",
    "₹15,000 – ₹24,999 (E-commerce / Basic Mobile App)",
    "₹25,000 – ₹75,000 (Custom Store / Shopping App)",
    "₹75,000 – ₹2,50,000",
    "₹2,50,000+ (Custom Software / Cloud)",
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

export function getWhatsAppPresetMessage(service?: string): string {
  switch (service) {
    case "E-commerce Website":
    case "Custom Shopping Platform":
      return "Hi HYROPS, I'm interested in building an e-commerce website for my business.";
    case "Mobile Application":
      return "Hi HYROPS, I want to develop a mobile shopping application.";
    case "WhatsApp Automation":
      return "Hi HYROPS, I need WhatsApp business automation.";
    case "Telegram Bot":
      return "Hi HYROPS, I would like to build a Telegram bot for my business.";
    case "Business Website":
      return "Hi HYROPS, I'm interested in a business website for my company.";
    default:
      return "Hi HYROPS, I would like to discuss a website, app, or automation project for my business.";
  }
}

export function buildWhatsAppUrl(message?: string): string | null {
  if (!contactConfig.phoneNumbers.whatsapp) {
    return null;
  }
  const encoded = encodeURIComponent(message || getWhatsAppPresetMessage());
  return `https://wa.me/${contactConfig.phoneNumbers.whatsapp}?text=${encoded}`;
}
