export type BlogCategory =
  | "E-commerce"
  | "Event Websites"
  | "Digital Marketing"
  | "Automation";

export const blogCategories: Array<"All" | BlogCategory> = [
  "All",
  "E-commerce",
  "Event Websites",
  "Digital Marketing",
  "Automation",
];

export interface BlogPost {
  slug: string;
  title: string;
  category: BlogCategory;
  date: string;
  isoDate: string;
  readTime: string;
  summary: string;
  image: string;
  imageAlt: string;
  content: string[];
  relatedHref: string;
  relatedLabel: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "guide-small-business-ecommerce-kerala",
    title: "How Small Businesses in Kerala Can Start Selling Online",
    category: "E-commerce",
    date: "December 2026",
    isoDate: "2026-12-10",
    readTime: "4 min read",
    summary:
      "A practical checklist covering product photos, pricing clarity, UPI payment gateways, and simple order fulfillment.",
    image: "/images/demo-ecommerce.jpg",
    imageAlt: "Modern online store storefront displaying products clearly on mobile and desktop",
    content: [
      "Start with clean mobile-ready photos of your top 15–30 products, clear pack weights or sizes, and transparent pricing.",
      "Choose whether you want to begin with a catalogue website and WhatsApp ordering (₹6,999–₹7,999) or go straight to full shopping cart, checkout, and UPI/card payment integration (from ₹14,999).",
      "Keep order alerts fast using email, WhatsApp, or Telegram so staff pack orders promptly without missing messages.",
    ],
    relatedHref: "/website-development",
    relatedLabel: "Explore Website Development",
  },
  {
    slug: "why-choose-digital-wedding-invitation-website",
    title: "Why Couples Are Choosing Wedding Invitation Websites Over PDFs",
    category: "Event Websites",
    date: "December 2026",
    isoDate: "2026-12-15",
    readTime: "3 min read",
    summary:
      "How shareable mobile-first celebration links simplify Google Maps directions, schedules, countdowns, and family photo galleries.",
    image: "/images/event-wedding-hero.jpg",
    imageAlt: "Elegant digital wedding invitation celebration photography",
    content: [
      "Static PDF invites often force guests to pinch-and-zoom on their phones and cannot open Google Maps directions or add events to calendars with one tap.",
      "A mobile-first wedding website (starting at ₹999 for 3 months hosting) presents your story, ceremony timings, venue pins, and photos cleanly inside a single WhatsApp-friendly link.",
      "Premium (₹1,999) and Luxury (₹2,999) tiers add countdown timers, extended galleries, multi-event schedules, and RSVP enquiry workflows.",
    ],
    relatedHref: "/event-websites",
    relatedLabel: "Browse Event Website Templates",
  },
  {
    slug: "whatsapp-automation-for-shops",
    title: "Using WhatsApp Automation for Order Confirmations and Enquiries",
    category: "Automation",
    date: "December 2026",
    isoDate: "2026-12-02",
    readTime: "3 min read",
    summary:
      "How supermarkets, bakeries, and online stores handle repetitive enquiries quickly while keeping API charges transparent.",
    image: "/images/demo-supermarket.jpg",
    imageAlt: "Local retail supermarket storefront integrated with WhatsApp ordering",
    content: [
      "Local buyers often ask the same five questions: pricing, delivery coverage, timing, availability, and location.",
      "Automated greeting flows and webhook alerts (starting at ₹4,999 setup) route shoppers cleanly and cut repetitive manual typing.",
      "Remember that Meta WhatsApp Business API conversation fees are billed directly by your chosen provider.",
    ],
    relatedHref: "/services/whatsapp-automation",
    relatedLabel: "Explore WhatsApp Automation",
  },
  {
    slug: "local-seo-and-digital-marketing-checklist-kerala",
    title: "Local SEO & Digital Marketing Basics for Growing Businesses",
    category: "Digital Marketing",
    date: "December 2026",
    isoDate: "2026-12-18",
    readTime: "4 min read",
    summary:
      "How combining Google Search visibility, clear service landing pages, and targeted Meta or Google Ads drives steady enquiries.",
    image: "/images/service-digital-marketing.jpg",
    imageAlt: "Laptop showing upward digital marketing analytics charts",
    content: [
      "Start with a fast, mobile-friendly website that clearly explains what you sell, where you serve, and how customers can contact you via WhatsApp or enquiry form.",
      "Consistent Google Business Profile updates, structured service pages, and local keywords help Kerala buyers discover your business organically.",
      "Pair organic SEO with focused Google Ads and Meta Ads campaigns (plans starting at ₹3,999/month; ad spend billed directly by the platforms) to test offers and generate measurable leads.",
    ],
    relatedHref: "/digital-marketing",
    relatedLabel: "Explore Digital Marketing",
  },
];
