export interface PricingPackage {
  id: string;
  name: string;
  category: "website" | "ecommerce" | "mobile" | "automation" | "marketing";
  price: string;
  pricePrefix?: string;
  priceLabel: string;
  summary: string;
  recommended?: boolean;
  serviceQuery: string;
  ctaLabel: string;
  includes: string[];
}

export interface ComparisonRow {
  feature: string;
  starter: string;
  business: string;
  ecommerce: string;
}

export interface ServiceSubpageData {
  slug: string;
  title: string;
  division: "Primary" | "Specialist";
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  headline: string;
  summary: string;
  startingPrice: string;
  serviceQuery: string;
  features: { title: string; description: string }[];
  idealFor: string[];
  faqs: { question: string; answer: string }[];
}

export const websitePackages: PricingPackage[] = [
  {
    id: "starter-website",
    name: "Starter Website",
    category: "website",
    price: "₹6,999",
    priceLabel: "One-time build (Year-1 domain & hosting included)",
    summary: "Your first proper website. A great fit for local shops, clinics and professionals.",
    serviceQuery: "Business Website",
    ctaLabel: "Choose Starter",
    includes: [
      "Up to 5 responsive mobile-first pages",
      "WhatsApp chat button integration",
      "Google Maps & enquiry form",
      "SSL certificate & basic SEO setup",
      "First-year domain (subject to availability) & hosting",
      "Annual renewal applies after Year 1",
    ],
  },
  {
    id: "business-website",
    name: "Business Website",
    category: "website",
    price: "₹7,999",
    priceLabel: "One-time build (Year-1 domain & hosting included)",
    summary: "More room to show your products and services, for businesses that are picking up speed.",
    recommended: true,
    serviceQuery: "Business Website",
    ctaLabel: "Choose Business",
    includes: [
      "Up to 5–7 polished custom sections/pages",
      "Product or service catalogue gallery",
      "Lead form with email/WhatsApp handoff",
      "Google Maps, SSL & on-page SEO meta tags",
      "First-year domain (subject to availability) & hosting",
      "Annual renewal applies after Year 1",
    ],
  },
  {
    id: "ecommerce-standard",
    name: "E-commerce Store",
    category: "ecommerce",
    price: "₹14,999",
    pricePrefix: "Starting from",
    priceLabel: "Scoped by product count & integrations",
    summary: "Your own online shop, with categories, cart, checkout and payments set up.",
    serviceQuery: "E-commerce Website",
    ctaLabel: "Start Online Store",
    includes: [
      "Mobile-first storefront & product pages",
      "Category filters, search & shopping cart",
      "Payment gateway integration (UPI / cards)",
      "Cash on Delivery / WhatsApp order option",
      "Basic order management dashboard",
      "Third-party gateway & renewal fees separate",
    ],
  },
  {
    id: "custom-platform",
    name: "Custom Platform",
    category: "ecommerce",
    price: "Custom",
    priceLabel: "Quoted after discovery call",
    summary: "Multi-vendor stores, stock sync, ERP or CRM modules, and ideas that do not fit in a box.",
    serviceQuery: "Custom Software",
    ctaLabel: "Request Custom Quote",
    includes: [
      "Custom UI/UX & role-based dashboards",
      "Inventory, billing & CRM integrations",
      "API & webhook automation pipelines",
      "Managed hosting & deployment handover",
      "Documented code & handover",
    ],
  },
];

export const marketingPackages: PricingPackage[] = [
  {
    id: "marketing-starter",
    name: "Starter Growth",
    category: "marketing",
    price: "₹3,999",
    pricePrefix: "Starting from",
    priceLabel: "Per month (ad spend billed separately)",
    summary: "The monthly essentials: local SEO, social media support and a clear report.",
    serviceQuery: "Digital Marketing / SEO",
    ctaLabel: "Choose Starter Growth",
    includes: [
      "On-page & local SEO tune-ups",
      "Social media content planning support",
      "Google Business Profile optimization",
      "Monthly performance summary",
      "Platform ad spend billed separately",
    ],
  },
  {
    id: "marketing-performance",
    name: "Performance Ads",
    category: "marketing",
    price: "₹7,999",
    pricePrefix: "Starting from",
    priceLabel: "Per month (ad spend billed separately)",
    summary: "Google Ads and Meta Ads managed to bring in website enquiries and WhatsApp leads you can count.",
    recommended: true,
    serviceQuery: "Google Ads / Meta Ads",
    ctaLabel: "Start Campaigns",
    includes: [
      "Google Search & Meta Ads setup",
      "Audience targeting & ad copy optimization",
      "Landing page conversion alignment",
      "Lead tracking & monthly optimization",
      "Platform ad spend billed separately",
    ],
  },
  {
    id: "marketing-full",
    name: "Full Digital Growth",
    category: "marketing",
    price: "Custom",
    priceLabel: "Quoted per channel & market",
    summary: "SEO, social media, paid ads and conversion work, all pulling in the same direction.",
    serviceQuery: "Digital Marketing / SEO",
    ctaLabel: "Request Custom Plan",
    includes: [
      "Multi-channel SEO & content roadmap",
      "Google Ads, Meta Ads & retargeting",
      "Creative direction & funnel optimization",
      "Weekly lead review & strategy calls",
    ],
  },
];

export const mobileAndAutomationPackages: PricingPackage[] = [
  {
    id: "basic-mobile-app",
    name: "Basic Business Mobile App",
    category: "mobile",
    price: "₹15,000",
    pricePrefix: "Starting from",
    priceLabel: "Single-platform starter scope",
    summary: "An Android app with your profile, your catalogue and a WhatsApp ordering link.",
    serviceQuery: "Mobile Application",
    ctaLabel: "Discuss Mobile App",
    includes: [
      "Single-platform starter app",
      "Business profile & product catalogue",
      "Contact details & WhatsApp enquiry link",
      "Store developer account fees separate",
    ],
  },
  {
    id: "whatsapp-automation",
    name: "WhatsApp Automation",
    category: "automation",
    price: "₹4,999",
    pricePrefix: "Starting from",
    priceLabel: "Standard setup (API fees separate)",
    summary: "Welcomes, FAQ menus, enquiry routing and order alerts, all on autopilot.",
    serviceQuery: "WhatsApp Automation",
    ctaLabel: "Automate WhatsApp",
    includes: [
      "Automated greeting & enquiry flow",
      "Order/form notification webhooks",
      "Basic FAQ quick-reply setup",
      "Meta API conversation fees separate",
    ],
  },
  {
    id: "telegram-bot",
    name: "Telegram Bot Setup",
    category: "automation",
    price: "₹4,999",
    pricePrefix: "Starting from",
    priceLabel: "Standard bot setup",
    summary: "Leads, orders and low-stock alerts, straight to your staff Telegram chat.",
    serviceQuery: "Telegram Bot",
    ctaLabel: "Build Telegram Bot",
    includes: [
      "Instant order & lead alert routing",
      "Custom command replies & menus",
      "Webhook integration with your website",
      "No per-message platform fees",
    ],
  },
];

export const packageComparisonRows: ComparisonRow[] = [
  { feature: "Responsive Mobile-First Design", starter: "Yes", business: "Yes", ecommerce: "Yes" },
  { feature: "Pages / Sections", starter: "Up to 5 pages", business: "5–7 enhanced pages", ecommerce: "Storefront + product pages" },
  { feature: "WhatsApp & Google Maps", starter: "Included", business: "Included", ecommerce: "Included" },
  { feature: "SSL & Basic On-Page SEO", starter: "Included", business: "Included", ecommerce: "Included" },
  { feature: "Domain & Hosting (Year 1)", starter: "Included*", business: "Included*", ecommerce: "Quoted per scale" },
  { feature: "Shopping Cart & Checkout", starter: "No", business: "Optional add-on", ecommerce: "Included" },
  { feature: "Payment Gateway Setup", starter: "No", business: "No", ecommerce: "Included (provider fees separate)" },
  { feature: "Order Management View", starter: "No", business: "No", ecommerce: "Included" },
];

export const serviceSubpages: ServiceSubpageData[] = [
  {
    slug: "website-development",
    title: "Website Development",
    division: "Primary",
    seoTitle: "Business Website Development in Kerala | HYROPS",
    seoDescription: "Fast, mobile-first business websites built in Kerala with WhatsApp integration, Google Maps, SSL, and Year-1 domain & hosting. Starter ₹6,999, Business ₹7,999.",
    eyebrow: "Business Solutions",
    headline: "Business websites that make a good first impression",
    summary: "Your services, photos, location and WhatsApp number on one fast, tidy website. Built for phones first, with the SEO basics done properly.",
    startingPrice: "From ₹6,999",
    serviceQuery: "Business Website",
    features: [
      { title: "Mobile-First Layouts", description: "Text people can read, photos that load fast, and a layout that fits every phone." },
      { title: "WhatsApp & Enquiry Capture", description: "Visitors become WhatsApp chats and email enquiries, not just page views." },
      { title: "Google Maps & Local Clarity", description: "One tap shows customers the way to your shop, office or clinic." },
      { title: "SEO-Ready Architecture", description: "Clean page structure, titles and link previews that help search engines understand you." },
    ],
    idealFor: ["Local businesses", "Clinics & dental practices", "Restaurants & cafes", "Consultants & agencies"],
    faqs: [
      { question: "Are domain and hosting included in ₹6,999 and ₹7,999 packages?", answer: "Yes, first-year domain registration (subject to availability) and hosting are included. Annual renewal applies after year one." },
    ],
  },
  {
    slug: "ecommerce-development",
    title: "E-commerce Development",
    division: "Primary",
    seoTitle: "E-commerce Website Development in Kerala | HYROPS",
    seoDescription: "Build a custom online store with product catalogue, shopping cart, UPI/card payment gateway setup, and order management starting at ₹14,999.",
    eyebrow: "Business Solutions",
    headline: "Open an online store that never pulls the shutter down",
    summary: "Give buyers a proper place to browse, pay and track orders, instead of scrolling through DMs or paying marketplace commission.",
    startingPrice: "From ₹14,999",
    serviceQuery: "E-commerce Website",
    features: [
      { title: "Organized Product Catalogues", description: "Categories, sizes, pack weights, clear photos and prices that make sense." },
      { title: "Cart & Smooth Checkout", description: "A short mobile checkout, with fewer steps between wanting and buying." },
      { title: "UPI & Card Payment Setup", description: "Connected to trusted Indian payment gateways. The provider bills transaction fees separately." },
      { title: "Order Notifications", description: "See every order in one place, with optional email, WhatsApp or Telegram alerts." },
    ],
    idealFor: ["Supermarkets & grocery shops", "Clothing & handloom boutiques", "Food & spice manufacturers", "Cosmetics & skincare brands"],
    faqs: [
      { question: "Are payment gateway fees included?", answer: "No. Gateway transaction fees are paid directly to your selected payment provider." },
    ],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    division: "Primary",
    seoTitle: "Android & iOS App Development in Kerala | HYROPS",
    seoDescription: "Custom Android and iOS mobile applications for retail stores, service bookings, and business workflows. Basic single-platform catalogue apps from ₹15,000.",
    eyebrow: "App Development",
    headline: "Mobile apps your customers will actually keep",
    summary: "Start with a focused single-platform app from ₹15,000, or go further with a custom shopping or booking app for Android and iOS.",
    startingPrice: "From ₹15,000",
    serviceQuery: "Mobile Application",
    features: [
      { title: "Starter Business Apps", description: "Your catalogue, business profile and WhatsApp enquiries, ready for one platform." },
      { title: "Custom Shopping Apps", description: "Cart, checkout, order status and push notifications, scoped to what you need." },
      { title: "API & Backend Integration", description: "Works with your website, CRM or stock database, so numbers match everywhere." },
    ],
    idealFor: ["Retail & supermarket chains", "Local delivery businesses", "Service marketplaces", "Startups"],
    faqs: [
      { question: "Are Google Play and Apple Developer account fees included?", answer: "No. Google Play ($25 one-time) and Apple Developer ($99/year) store fees are paid directly by the client." },
    ],
  },
  {
    slug: "whatsapp-automation",
    title: "WhatsApp Automation",
    division: "Primary",
    seoTitle: "WhatsApp Business Automation in Kerala | HYROPS",
    seoDescription: "Automate customer greetings, enquiry routing, FAQ menus, and order notifications with WhatsApp automation setup starting at ₹4,999.",
    eyebrow: "Business Automation",
    headline: "Reply on WhatsApp even when you are asleep",
    summary: "Greet new enquiries, answer the usual questions and confirm orders automatically. Meta API costs are shown clearly and billed separately.",
    startingPrice: "From ₹4,999",
    serviceQuery: "WhatsApp Automation",
    features: [
      { title: "Automated Welcome Menus", description: "A friendly menu that points buyers to prices, catalogues or support." },
      { title: "Order & Form Alerts", description: "A message the moment someone places an order or fills in a form." },
      { title: "CRM & Sheet Handoff", description: "Lead details land neatly in your sales tracker." },
    ],
    idealFor: ["Online stores", "Bakeries & restaurants", "Clinics", "Service businesses"],
    faqs: [
      { question: "Are Meta WhatsApp API conversation charges included?", answer: "No. Meta conversation fees and BSP charges are billed directly by your provider." },
    ],
  },
  {
    slug: "telegram-bot-development",
    title: "Telegram Bot Development",
    division: "Specialist",
    seoTitle: "Telegram Bot Development in India | HYROPS",
    seoDescription: "Build lightweight Telegram bots for instant order notifications, lead alerts, low-stock pings, and internal team workflows.",
    eyebrow: "Business Automation",
    headline: "Your shop alerts, delivered to Telegram",
    summary: "Leads, orders and low-stock warnings go straight to your team chat, with no per-message fee from Telegram.",
    startingPrice: "From ₹4,999",
    serviceQuery: "Telegram Bot",
    features: [
      { title: "Real-Time Order Alerts", description: "Staff know about a new order or booking as soon as it arrives." },
      { title: "Custom Slash Commands", description: "Ask the bot for a summary, a status or a quick answer." },
      { title: "Website Webhook Sync", description: "Hooks into your forms, CRM and online checkout." },
    ],
    idealFor: ["Store owners", "Operations teams", "Order & enquiry teams"],
    faqs: [
      { question: "Does Telegram charge per alert message?", answer: "No. Telegram's Bot API does not charge per-message conversation fees for standard alerts." },
    ],
  },
  {
    slug: "crm-development",
    title: "CRM Development",
    division: "Primary",
    seoTitle: "Custom CRM Development in Kerala | HYROPS",
    seoDescription: "Organize enquiries, follow-ups, quotations, and team pipelines with custom lightweight CRM systems tailored to your business.",
    eyebrow: "Business Solutions",
    headline: "A CRM that remembers every customer for you",
    summary: "Who called, what they wanted, and when to call back. One simple system built around how your team really sells.",
    startingPrice: "Custom Quote",
    serviceQuery: "Custom Software",
    features: [
      { title: "Central Lead Inbox", description: "Website, WhatsApp and phone enquiries in a single list." },
      { title: "Follow-Up Tracking", description: "See each stage, each pending quote and every note at a glance." },
      { title: "Role Permissions", description: "Owners, managers and sales staff each see what they need." },
    ],
    idealFor: ["Agencies & consultancies", "Real estate & interiors", "B2B distributors"],
    faqs: [],
  },
  {
    slug: "business-automation",
    title: "Business Automation",
    division: "Specialist",
    seoTitle: "Business Process Automation in Kerala | HYROPS",
    seoDescription: "Connect forms, WhatsApp, Telegram, spreadsheets, and CRMs to eliminate repetitive manual follow-ups.",
    eyebrow: "Business Solutions",
    headline: "Let your tools do the boring bits",
    summary: "We connect your website, store, CRM and staff chats, so information moves on its own and people stop copying it by hand.",
    startingPrice: "From ₹4,999",
    serviceQuery: "WhatsApp Automation",
    features: [
      { title: "Lead Routing", description: "Each enquiry reaches the right person straight away." },
      { title: "Automated Notifications", description: "Email, WhatsApp or Telegram alerts when something important happens." },
      { title: "Custom API Glue", description: "Payments, shipping and spreadsheets joined up properly." },
    ],
    idealFor: ["Growing SMEs", "Online retailers", "Service teams"],
    faqs: [],
  },
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    division: "Specialist",
    seoTitle: "Custom Software Development in Kerala | HYROPS",
    seoDescription: "Full-stack web portals, AI workflow integrations, internal tools, and API backends built with TypeScript, React, and Next.js.",
    eyebrow: "CRM & Business Software",
    headline: "Software made for the way you work",
    summary: "When ready-made tools almost fit, we build the one that does: web apps, portals, dashboards and automation, documented and yours to keep.",
    startingPrice: "Custom Quote",
    serviceQuery: "Custom Software",
    features: [
      { title: "Full-Stack Web Apps", description: "Modern web applications built with TypeScript, React, Next.js and Node.js." },
      { title: "AI Workflow Integration", description: "Practical AI help with reading documents, sorting requests and assisting staff." },
      { title: "Clean APIs & Databases", description: "Well-organised data and a documented handover." },
    ],
    idealFor: ["Startups", "Growing SMEs", "Operations-heavy teams"],
    faqs: [],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    division: "Specialist",
    seoTitle: "Google & Meta Ads, Social Media Marketing | HYROPS",
    seoDescription: "Conversion-focused landing pages, Google Ads setup, and social media marketing support tailored for Kerala businesses.",
    eyebrow: "Growth Services",
    headline: "Marketing that ends in a phone call",
    summary: "Good landing pages, SEO, social media, Google Ads and Meta Ads working together, from ₹3,999 a month.",
    startingPrice: "From ₹3,999/mo",
    serviceQuery: "Digital Marketing / SEO",
    features: [
      { title: "Landing Page Optimization", description: "Quick, focused pages that match the ad people clicked." },
      { title: "Google & Meta Ads Setup", description: "The right audience, with tracking ready before you spend." },
      { title: "Transparent Ad Spend", description: "You pay the ad platforms directly, with no hidden markup." },
    ],
    idealFor: ["Retail brands", "Clinics & institutes", "Local service providers"],
    faqs: [],
  },
  {
    slug: "seo-services",
    title: "SEO Services",
    division: "Specialist",
    seoTitle: "SEO Services in Kerala | HYROPS",
    seoDescription: "Improve search visibility with technical SEO, structured data, clean metadata, and local keyword alignment.",
    eyebrow: "Growth Services",
    headline: "Help Google understand what you do best",
    summary: "Technical fixes, structured data, faster mobile pages and content arranged the way people search.",
    startingPrice: "Custom Plan",
    serviceQuery: "Digital Marketing / SEO",
    features: [
      { title: "Technical SEO Audits", description: "Canonical tags, sitemaps, robots.txt and headings checked and put right." },
      { title: "Schema Markup", description: "Organisation, service, FAQ and breadcrumb data that search engines can read." },
      { title: "Local Search Readiness", description: "Pages matched to what customers in Kerala really type." },
    ],
    idealFor: ["Service companies", "E-commerce stores", "Regional businesses"],
    faqs: [],
  },
  {
    slug: "local-seo",
    title: "Local SEO",
    division: "Specialist",
    seoTitle: "Local SEO Services in Kerala | HYROPS",
    seoDescription: "Help nearby customers in Thiruvananthapuram, Kollam, Kochi, and across Kerala discover your business on search and maps.",
    eyebrow: "Growth Services",
    headline: "Be the answer to “near me”",
    summary: "Matching contact details, Google Maps and location pages that help nearby customers find you and walk in.",
    startingPrice: "Custom Plan",
    serviceQuery: "Digital Marketing / SEO",
    features: [
      { title: "Local Schema & NAP Consistency", description: "The same correct name, address and phone number everywhere." },
      { title: "Regional Service Pages", description: "Clear pages for the towns and districts you serve." },
      { title: "Maps & Tap-to-Call UX", description: "Directions and calling, one tap each." },
    ],
    idealFor: ["Supermarkets & retail", "Clinics", "Restaurants", "Home services"],
    faqs: [],
  },
  {
    slug: "erp-development",
    title: "Inventory & Billing Software",
    division: "Specialist",
    seoTitle: "Inventory & Billing Software in Kerala | HYROPS",
    seoDescription: "Modular inventory, billing, purchase order, and staff management software tailored for shops, distributors, and growing SMEs.",
    eyebrow: "CRM & Business Software",
    headline: "Stock, bills and orders that finally agree",
    summary: "Modular inventory and billing software built around your actual steps, without bloated licence fees.",
    startingPrice: "Custom Quote",
    serviceQuery: "Inventory / Billing Software",
    features: [
      { title: "Inventory & Suppliers", description: "Stock levels, purchase entries and a nudge before you run out." },
      { title: "Billing & Order Fulfillment", description: "Invoices, packing and delivery status kept in step." },
      { title: "Role-Based Access", description: "Owners, managers and staff each get their own view." },
    ],
    idealFor: ["Wholesalers", "Multi-branch retail", "Food manufacturers"],
    faqs: [],
  },
  {
    slug: "school-management-system",
    title: "School Management System",
    division: "Specialist",
    seoTitle: "School Management Software in Kerala | HYROPS",
    seoDescription: "Custom school management software covering admissions, student records, attendance, fee tracking, and parent communication.",
    eyebrow: "CRM & Business Software",
    headline: "School admin, minus the paper mountain",
    summary: "Admissions, attendance, fees and parent updates in one web portal for schools, tuition centres and training institutes.",
    startingPrice: "Custom Quote",
    serviceQuery: "School Management System",
    features: [
      { title: "Student & Admission Records", description: "Student profiles, class lists and enrolment, all organised." },
      { title: "Attendance & Timetables", description: "Mark attendance in moments and see the timetable at a glance." },
      { title: "Fee Tracking & Notices", description: "Fee summaries, receipts and announcements parents can follow." },
    ],
    idealFor: ["Schools & academies", "Tuition centers", "Training institutes"],
    faqs: [],
  },
];
