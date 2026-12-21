export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  date: string;
  isoDate: string;
  readTime: string;
  summary: string;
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
    summary: "A practical checklist covering product photos, pricing clarity, UPI payment gateways, and simple order fulfillment.",
    content: [
      "Start with clean mobile-ready photos of your top 15–30 products, clear pack weights or sizes, and transparent pricing.",
      "Choose whether you want to begin with a catalogue website and WhatsApp ordering (₹6,999–₹7,999) or go straight to full shopping cart, checkout, and UPI/card payment integration (from ₹14,999).",
      "Keep order alerts fast using email, WhatsApp, or Telegram so staff pack orders promptly without missing messages.",
    ],
    relatedHref: "/business-solutions",
    relatedLabel: "Explore Business Solutions",
  },
  {
    slug: "why-choose-digital-wedding-invitation-website",
    title: "Why Couples Are Choosing Wedding Invitation Websites Over PDFs",
    category: "Event Websites",
    date: "December 2026",
    isoDate: "2026-12-15",
    readTime: "3 min read",
    summary: "How shareable mobile-first celebration links simplify Google Maps directions, schedules, countdowns, and family photo galleries.",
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
    summary: "How supermarkets, bakeries, and online stores handle repetitive enquiries quickly while keeping API charges transparent.",
    content: [
      "Local buyers often ask the same five questions: pricing, delivery coverage, timing, availability, and location.",
      "Automated greeting flows and webhook alerts (starting at ₹4,999 setup) route shoppers cleanly and cut repetitive manual typing.",
      "Remember that Meta WhatsApp Business API conversation fees are billed directly by your chosen provider.",
    ],
    relatedHref: "/services/whatsapp-automation",
    relatedLabel: "Explore WhatsApp Automation",
  },
];
