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

export const WHATSAPP_NUMBER = "919656329642";
export const WHATSAPP_DISPLAY_NUMBER = "+91 9656329642";

export const WHATSAPP_MESSAGES = {
  general: "Hi HYROPS, I am interested in your digital solutions.",
  website:
    "Hi HYROPS, I am interested in Website Development (Business or E-commerce Website). Please share your packages and pricing.",
  ecommerce:
    "Hi HYROPS, I need an e-commerce website to sell my products online with payment gateway integration.",
  mobileApp:
    "Hi HYROPS, I am interested in App Development (Android, iOS, or cross-platform mobile application). Please share details.",
  crmSoftware:
    "Hi HYROPS, I would like to discuss CRM & Business Software (CRM, School Management, Inventory, Billing, or Custom Software).",
  digitalMarketing:
    "Hi HYROPS, I am interested in Digital Marketing services (SEO, Social Media, Google Ads, or Meta Ads starting at ₹3,999/month).",
  whatsappAutomation: "Hi HYROPS, I need WhatsApp automation for my business.",
  telegramBot:
    "Hi HYROPS, I am interested in developing a Telegram bot for my business.",
  event:
    "Hi HYROPS, I would like to create a custom Event Website (Wedding, Engagement, Baby Shower, Birthday, Anniversary, Baptism, Housewarming, or Naming Ceremony). Please share package details.",
  pricing:
    "Hi HYROPS, I would like to know more about your pricing and packages.",
} as const;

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
  tagline: "Your Vision. Our Creativity. Digital Excellence.",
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
    whatsapp: WHATSAPP_NUMBER,
    whatsappDisplay: WHATSAPP_DISPLAY_NUMBER,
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
    "Portfolio / Landing Page",
    "Mobile Application",
    "CRM System",
    "School Management System",
    "Inventory / Billing Software",
    "Workflow Automation",
    "Custom Business Software",
    "Digital Marketing / SEO",
    "Google Ads / Meta Ads",
    "Social Media Marketing",
    "WhatsApp Automation",
    "Telegram Bot",
    "Wedding Invitation Website",
    "Engagement Website",
    "Baby Shower Website",
    "Birthday / Anniversary Website",
    "Custom Event Website",
    "Other",
  ],

  budgetRanges: [
    "₹999 – ₹1,999 (Basic / Premium Event Website)",
    "₹2,000 – ₹2,999 (Luxury Event Website)",
    "₹3,999+/month (Digital Marketing Plan)",
    "₹4,999 – ₹7,999 (Starter / Business Website / Automation)",
    "₹8,000 – ₹14,999",
    "₹15,000 – ₹24,999 (E-commerce / Basic Mobile App)",
    "₹25,000 – ₹75,000 (Custom Store / Shopping App)",
    "₹75,000 – ₹2,50,000 (CRM / Business Software)",
    "₹2,50,000+ (Custom Software Platform)",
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
};

export function getWhatsAppPresetMessage(service?: string): string {
  switch (service) {
    case "Business Website":
    case "Website Development":
    case "Portfolio / Landing Page":
      return WHATSAPP_MESSAGES.website;
    case "E-commerce Website":
    case "Custom Shopping Platform":
    case "E-commerce Development":
      return WHATSAPP_MESSAGES.ecommerce;
    case "Wedding Invitation Website":
    case "Engagement Website":
    case "Baby Shower Website":
    case "Birthday / Anniversary Website":
    case "Custom Event Website":
    case "Event Website":
    case "Event Websites":
      return WHATSAPP_MESSAGES.event;
    case "Mobile Application":
    case "Mobile App Development":
    case "App Development":
      return WHATSAPP_MESSAGES.mobileApp;
    case "CRM System":
    case "School Management System":
    case "Inventory / Billing Software":
    case "Workflow Automation":
    case "Custom Business Software":
    case "CRM & Software":
      return WHATSAPP_MESSAGES.crmSoftware;
    case "Digital Marketing / SEO":
    case "Google Ads / Meta Ads":
    case "Social Media Marketing":
    case "Digital Marketing":
      return WHATSAPP_MESSAGES.digitalMarketing;
    case "WhatsApp Automation":
      return WHATSAPP_MESSAGES.whatsappAutomation;
    case "Telegram Bot":
    case "Telegram Bot Development":
      return WHATSAPP_MESSAGES.telegramBot;
    case "Pricing":
    case "Pricing Enquiry":
      return WHATSAPP_MESSAGES.pricing;
    default:
      return WHATSAPP_MESSAGES.general;
  }
}

export function getPackageWhatsAppMessage(pkg: {
  name: string;
  price: string;
  pricePrefix?: string;
  category: "website" | "ecommerce" | "mobile" | "automation" | "marketing";
  id?: string;
}): string {
  const priceText = pkg.pricePrefix
    ? `${pkg.pricePrefix.toLowerCase()} ${pkg.price}`
    : pkg.price;

  if (pkg.category === "website") {
    return `Hi HYROPS, I am interested in developing a professional business website (${pkg.name} – ${priceText}). Please share your packages and pricing.`;
  }
  if (pkg.category === "ecommerce") {
    return `Hi HYROPS, I need an e-commerce website (${pkg.name} – ${priceText}) to sell my products online with payment gateway integration.`;
  }
  if (pkg.category === "mobile") {
    return `Hi HYROPS, I am interested in developing a custom mobile application for my business (${pkg.name} – ${priceText}).`;
  }
  if (pkg.category === "marketing") {
    return `Hi HYROPS, I am interested in the ${pkg.name} Digital Marketing plan (${priceText}). Please share details.`;
  }
  if (pkg.id === "telegram-bot") {
    return `Hi HYROPS, I am interested in developing a Telegram bot for my business (${priceText}).`;
  }
  return `Hi HYROPS, I need WhatsApp automation for my business (${priceText}).`;
}

export function buildWhatsAppUrl(message?: string): string {
  const encoded = encodeURIComponent(message || WHATSAPP_MESSAGES.general);
  return `https://wa.me/${contactConfig.phoneNumbers.whatsapp}?text=${encoded}`;
}
