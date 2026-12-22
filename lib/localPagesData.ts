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
    seoTitle: "Website & App Development in Thiruvananthapuram | HYROPS",
    seoDescription:
      "HYROPS builds business websites (₹6,999+), e-commerce stores (₹14,999+), mobile apps (₹15,000+), CRM software, digital marketing, and event websites (₹999+) in Thiruvananthapuram.",
    summary:
      "This is home. From our studio near Technopark, Kazhakkoottam, we work with shops, clinics, restaurants, schools, startups and families across Thiruvananthapuram.",
    highlights: [
      "Business Websites from ₹6,999",
      "E-commerce & Mobile Apps",
      "CRM & Business Software",
      "Digital Marketing & Event Sites",
    ],
  },
  {
    slug: "kollam",
    title: "Kollam",
    city: "Kollam",
    seoTitle: "Website & E-commerce Development in Kollam | HYROPS",
    seoDescription:
      "Affordable website development, online stores, digital marketing, WhatsApp automation, and wedding invitation websites for Kollam businesses and families.",
    summary:
      "Websites, marketing and invitations for shops, food brands, textile stores and celebrations throughout Kollam district.",
    highlights: [
      "Starter Websites from ₹6,999",
      "Wedding & Engagement Sites from ₹999",
      "Supermarket & Grocery Stores",
      "Digital Marketing from ₹3,999/mo",
    ],
  },
  {
    slug: "kochi",
    title: "Kochi",
    city: "Kochi",
    seoTitle: "Website & App Development Company in Kochi | HYROPS",
    seoDescription:
      "Modern websites, e-commerce platforms, mobile apps, CRM software, digital marketing, and event invitation websites serving Kochi and Ernakulam.",
    summary:
      "Online stores, apps and software for Kochi’s brands, boutiques, hospitality teams and growing businesses, plus invitations for its families.",
    highlights: [
      "E-commerce Stores from ₹14,999+",
      "Mobile Apps from ₹15,000+",
      "CRM & Custom Software",
      "Event Websites from ₹999",
    ],
  },
  {
    slug: "kottayam",
    title: "Kottayam",
    city: "Kottayam",
    seoTitle: "Website & Event Website Design in Kottayam | HYROPS",
    seoDescription:
      "Custom business websites, wedding & baptism invitation sites, digital marketing, and WhatsApp automation serving Kottayam.",
    summary:
      "Fast, phone-friendly websites for Kottayam’s clinics, bakeries, schools and shops, and for its weddings and baptisms.",
    highlights: [
      "Baptism & Wedding Sites ₹999+",
      "Business Websites ₹6,999+",
      "WhatsApp Automation ₹4,999+",
      "School & Inventory Software",
    ],
  },
  {
    slug: "thrissur",
    title: "Thrissur",
    city: "Thrissur",
    seoTitle: "Website & E-commerce Development in Thrissur | HYROPS",
    seoDescription:
      "Launch online stores, business websites, digital marketing campaigns, and digital event invitations in Thrissur with transparent INR pricing.",
    summary:
      "From jewellery and textiles to food makers and family celebrations, we help Thrissur look good online.",
    highlights: [
      "Online Stores ₹14,999+",
      "Business Websites ₹6,999+",
      "Digital Marketing ₹3,999/mo+",
      "Event Invitations ₹999+",
    ],
  },
];
