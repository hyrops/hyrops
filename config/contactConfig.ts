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
  type: "Corporate Headquarters";
  officeName: string;
  mapCoordinates: { lat: number; lng: number };
}

export interface BusinessHours {
  consultations: string;
  sreSupport: string;
  timezones: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  handle: string;
}

export const contactConfig = {
  companyName: "Hyrops IT Services",
  websiteUrl: "https://hyrops.com",
  emails: {
    info: "info@hyrops.com",
    support: "support@hyrops.com",
    sales: "sales@hyrops.com",
    careers: "careers@hyrops.com",
  } as ContactEmailConfig,

  phoneNumbers: {
    primary: "+91 471 270 0000",
    directSales: "+91 471 270 0199",
    sreEmergency: "+1 (800) 555-9111",
  },

  offices: [
    {
      city: "Thiruvananthapuram",
      region: "Kerala",
      address: "Janvi Building, Technopark Road, Kazhakkoottam",
      postalCode: "695582",
      country: "India",
      type: "Corporate Headquarters",
      officeName: "Hyrops IT Services",
      mapCoordinates: { lat: 8.5581, lng: 76.8812 },
    },
  ] as OfficeLocation[],

  businessHours: {
    consultations: "Monday – Friday, 9:00 AM – 6:00 PM (IST / UTC+5:30)",
    sreSupport: "24 Hours / 7 Days / 365 Days Continuous Global Operations",
    timezones: "Coverage across India, Middle East, Europe, and Americas timezones",
  } as BusinessHours,

  servicesList: [
    "Azure Cloud Architecture & Migration",
    "Azure DevOps & Platform Engineering",
    "Kubernetes & Microservices Orchestration",
    "DevSecOps & Compliance Hardening",
    "24x7 SRE Managed Cloud Operations",
    "Next.js 15 & AI Full-Stack Web App Development",
    "General Technical Consultation",
  ],

  budgetRanges: [
    "Under $10,000",
    "$10,000 – $25,000",
    "$25,000 – $50,000",
    "$50,000 – $100,000",
    "$100,000+",
    "Flexible / Undetermined",
  ],

  socialLinks: [
    {
      platform: "LinkedIn",
      url: "https://linkedin.com/company/hyrops",
      handle: "hyrops-it-services",
    },
    {
      platform: "GitHub",
      url: "https://github.com/hyrops",
      handle: "hyrops",
    },
    {
      platform: "Twitter / X",
      url: "https://x.com/hyrops_it",
      handle: "@hyrops_it",
    },
    {
      platform: "YouTube",
      url: "https://youtube.com/@hyrops",
      handle: "@hyrops",
    },
  ] as SocialLink[],

  quickResponsePromise: {
    slaTime: "< 4 Business Hours",
    description: "Every inquiry is assigned directly to a senior Cloud Architect—not a junior SDR.",
  },

  emergencyNotice: {
    title: "Existing 24x7 SRE Enterprise Client?",
    message: "For active P1 infrastructure incidents, please log into your Jira Service Desk portal or escalate directly to support@hyrops.com for sub-15 minute triage.",
  },
};
