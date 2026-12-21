export interface LocalLandingPage {
  slug: string;
  title: string;
  city: string;
  seoTitle: string;
  seoDescription: string;
  summary: string;
  highlights: string[];
}

export const localLandingPages: LocalLandingPage[] = [
  {
    slug: "thiruvananthapuram",
    title: "Thiruvananthapuram",
    city: "Thiruvananthapuram",
    seoTitle: "Website, Event Site & App Development in Thiruvananthapuram | HYROPS",
    seoDescription: "HYROPS builds business websites (₹6,999+), wedding & event websites (₹999+), e-commerce stores, and cloud/DevOps solutions near Technopark, Trivandrum.",
    summary: "Based near Technopark, Kazhakkoottam—supporting local retailers, clinics, restaurants, families, and startups across Thiruvananthapuram.",
    highlights: ["Business Websites from ₹6,999", "Event Websites from ₹999", "E-commerce & Automation", "Azure / AWS / DevOps"],
  },
  {
    slug: "kollam",
    title: "Kollam",
    city: "Kollam",
    seoTitle: "Website & E-commerce Development in Kollam | HYROPS",
    seoDescription: "Affordable website development, online stores, WhatsApp automation, and wedding invitation websites for Kollam businesses and families.",
    summary: "Direct remote and in-region digital delivery for shops, food brands, textile stores, and celebrations throughout Kollam district.",
    highlights: ["Starter Websites from ₹6,999", "Wedding & Engagement Sites from ₹999", "Supermarket & Grocery Stores"],
  },
  {
    slug: "kochi",
    title: "Kochi",
    city: "Kochi",
    seoTitle: "Website, E-commerce & Cloud Solutions in Kochi | HYROPS",
    seoDescription: "Modern websites, e-commerce platforms, event invitation websites, mobile apps, and DevOps consulting serving Kochi and Ernakulam.",
    summary: "Partnering with D2C brands, boutiques, hospitality teams, startups, and families across Kochi and Ernakulam.",
    highlights: ["E-commerce Stores from ₹14,999+", "Event Websites from ₹999", "Custom Software & Cloud"],
  },
  {
    slug: "kottayam",
    title: "Kottayam",
    city: "Kottayam",
    seoTitle: "Website & Event Website Design in Kottayam | HYROPS",
    seoDescription: "Custom business websites, wedding & baptism invitation sites, and WhatsApp automation serving Kottayam.",
    summary: "Serving family celebrations, clinics, bakeries, and retail stores across Kottayam with fast mobile-first websites.",
    highlights: ["Baptism & Wedding Sites ₹999+", "Business Websites ₹6,999+", "WhatsApp Automation ₹4,999+"],
  },
  {
    slug: "thrissur",
    title: "Thrissur",
    city: "Thrissur",
    seoTitle: "Website & E-commerce Development in Thrissur | HYROPS",
    seoDescription: "Launch online stores, business websites, and digital event invitations in Thrissur with transparent INR pricing.",
    summary: "Supporting jewellery, textile, food manufacturing, and local family celebrations throughout Thrissur.",
    highlights: ["Online Stores ₹14,999+", "Business Websites ₹6,999+", "Event Invitations ₹999+"],
  },
];
