export interface PricingPackage {
  id: string;
  name: string;
  category: "website" | "ecommerce" | "mobile" | "automation";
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
    summary: "Ideal for local shops, clinics, and professionals launching their first trustworthy web presence.",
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
    summary: "Enhanced design system, richer service/product showcase, and faster lead conversion for growing brands.",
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
    summary: "Sell products directly online with organized categories, shopping cart, checkout, and payment gateway setup.",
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
    summary: "Multi-vendor stores, custom inventory sync, ERP/CRM modules, or bespoke SaaS workflows built to scale.",
    serviceQuery: "Custom Software",
    ctaLabel: "Request Custom Quote",
    includes: [
      "Custom UI/UX & role-based dashboards",
      "Inventory, billing & CRM integrations",
      "API & webhook automation pipelines",
      "Dedicated cloud deployment options",
      "Documented code & handover",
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
    summary: "Limited-scope Android catalogue & enquiry app with your business profile and WhatsApp ordering link.",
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
    summary: "Automate welcome greetings, quick FAQ menus, enquiry routing, and order notification alerts.",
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
    summary: "Receive instant website lead, order, or low-stock alerts right inside your staff Telegram chat.",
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
    seoTitle: "Business Website Development Kerala | Starting at ₹6,999 | HYROPS",
    seoDescription: "Fast, mobile-first business websites built in Kerala with WhatsApp integration, Google Maps, SSL, and Year-1 domain & hosting. Starter ₹6,999, Business ₹7,999.",
    eyebrow: "Business Solutions",
    headline: "Professional Business Websites Built for Mobile Trust & Enquiries",
    summary: "Launch a clean, fast-loading website tailored to your brand, complete with enquiry forms, WhatsApp chat links, Google Maps, and foundational SEO.",
    startingPrice: "From ₹6,999",
    serviceQuery: "Business Website",
    features: [
      { title: "Mobile-First Layouts", description: "Readable typography, crisp visuals, and fast load times across phones and desktops." },
      { title: "WhatsApp & Enquiry Capture", description: "Turn visitors into direct messages and validated email leads effortlessly." },
      { title: "Google Maps & Local Clarity", description: "Help local customers locate your shop, office, or clinic with one tap." },
      { title: "SEO-Ready Architecture", description: "Semantic HTML, metadata, Open Graph tags, and clean URL structures." },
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
    seoTitle: "E-commerce Website Development Kerala | Online Stores from ₹14,999 | HYROPS",
    seoDescription: "Build a custom online store with product catalogue, shopping cart, UPI/card payment gateway setup, and order management starting at ₹14,999.",
    eyebrow: "Business Solutions",
    headline: "Launch Your Own Online Store & Sell Directly to Buyers",
    summary: "Move beyond scattered DMs and marketplace commissions with a branded shopping experience covering catalogues, cart, checkout, and order tracking.",
    startingPrice: "From ₹14,999",
    serviceQuery: "E-commerce Website",
    features: [
      { title: "Organized Product Catalogues", description: "Categories, variants, pack sizes, crisp imagery, and clear pricing." },
      { title: "Cart & Smooth Checkout", description: "Streamlined mobile checkout reducing friction between browsing and buying." },
      { title: "UPI & Card Payment Setup", description: "Connect trusted Indian payment gateways (provider transaction fees billed separately)." },
      { title: "Order Notifications", description: "Simple admin order view with optional email, WhatsApp, or Telegram alerts." },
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
    seoTitle: "Mobile App Development Kerala | Starter Apps from ₹15,000 | HYROPS",
    seoDescription: "Custom Android and iOS mobile applications for retail stores, service bookings, and business workflows. Basic single-platform catalogue apps from ₹15,000.",
    eyebrow: "Technology Solutions",
    headline: "Mobile Applications Designed Around Your Customers",
    summary: "From focused single-platform starter apps (₹15,000+) to custom dual-platform shopping and booking apps connected to live APIs.",
    startingPrice: "From ₹15,000",
    serviceQuery: "Mobile Application",
    features: [
      { title: "Starter Business Apps", description: "Catalogue, business profile, and WhatsApp enquiry flows for single-platform launch." },
      { title: "Custom Shopping Apps", description: "Cart, checkout, order status, and push notification workflows scoped to your needs." },
      { title: "API & Backend Integration", description: "Connect seamlessly to your website, CRM, or inventory database." },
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
    seoTitle: "WhatsApp Business Automation Kerala & India | From ₹4,999 | HYROPS",
    seoDescription: "Automate customer greetings, enquiry routing, FAQ menus, and order notifications with WhatsApp automation setup starting at ₹4,999.",
    eyebrow: "Business Automation",
    headline: "Respond Faster to Customer Enquiries on WhatsApp",
    summary: "Standardized automation workflows that greet leads, answer common questions, and send timely order confirmations while keeping Meta API costs transparent.",
    startingPrice: "From ₹4,999",
    serviceQuery: "WhatsApp Automation",
    features: [
      { title: "Automated Welcome Menus", description: "Guide buyers quickly toward pricing, catalogues, or support." },
      { title: "Order & Form Alerts", description: "Webhook-driven notifications whenever a customer submits an order or enquiry." },
      { title: "CRM & Sheet Handoff", description: "Sync lead details cleanly into your sales tracker." },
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
    seoTitle: "Custom Telegram Bot Development India | From ₹4,999 | HYROPS",
    seoDescription: "Build lightweight Telegram bots for instant order notifications, lead alerts, low-stock pings, and internal team workflows.",
    eyebrow: "Business Automation",
    headline: "Instant Operational Alerts Inside Telegram",
    summary: "Skip checking five dashboards—route website leads, new store orders, and operational notifications directly into Telegram with zero per-message fees.",
    startingPrice: "From ₹4,999",
    serviceQuery: "Telegram Bot",
    features: [
      { title: "Real-Time Order Alerts", description: "Ping staff immediately when a new order or booking arrives." },
      { title: "Custom Slash Commands", description: "Quickly query summaries, status updates, or FAQ details." },
      { title: "Website Webhook Sync", description: "Lightweight integration with forms, CRMs, and e-commerce checkouts." },
    ],
    idealFor: ["Store owners", "Operations teams", "Internal DevOps alerting"],
    faqs: [
      { question: "Does Telegram charge per alert message?", answer: "No. Telegram's Bot API does not charge per-message conversation fees for standard alerts." },
    ],
  },
  {
    slug: "crm-development",
    title: "CRM Development",
    division: "Primary",
    seoTitle: "Custom CRM Development Kerala | Lead & Sales Systems | HYROPS",
    seoDescription: "Organize enquiries, follow-ups, quotations, and team pipelines with custom lightweight CRM systems tailored to your business.",
    eyebrow: "Business Solutions",
    headline: "Track Every Lead, Follow-Up, and Quote in One Place",
    summary: "Replace scattered spreadsheets with a streamlined CRM built around how your team captures enquiries and closes business.",
    startingPrice: "Custom Quote",
    serviceQuery: "Custom Software",
    features: [
      { title: "Central Lead Inbox", description: "Unify website, WhatsApp, and phone enquiries together." },
      { title: "Follow-Up Tracking", description: "Clear status stages, pending quotes, and notes." },
      { title: "Role Permissions", description: "Simple views for founders, managers, and sales staff." },
    ],
    idealFor: ["Agencies & consultancies", "Real estate & interiors", "B2B distributors"],
    faqs: [],
  },
  {
    slug: "business-automation",
    title: "Business Automation",
    division: "Specialist",
    seoTitle: "Business Process Automation Kerala | WhatsApp, Telegram & APIs | HYROPS",
    seoDescription: "Connect forms, WhatsApp, Telegram, spreadsheets, and CRMs to eliminate repetitive manual follow-ups.",
    eyebrow: "Business Solutions",
    headline: "Automate Repetitive Work Between Your Tools",
    summary: "Reliable webhook pipelines and messaging bots connecting your website, store, CRM, and staff chats.",
    startingPrice: "From ₹4,999",
    serviceQuery: "WhatsApp Automation",
    features: [
      { title: "Lead Routing", description: "Send enquiries directly to the right team member instantly." },
      { title: "Automated Notifications", description: "Trigger email, WhatsApp, or Telegram alerts on key events." },
      { title: "Custom API Glue", description: "Integrate payment, shipping, and spreadsheet tools cleanly." },
    ],
    idealFor: ["Growing SMEs", "Online retailers", "Service teams"],
    faqs: [],
  },
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    division: "Specialist",
    seoTitle: "Custom Software & AI Application Development Kerala | HYROPS",
    seoDescription: "Full-stack web portals, AI workflow integrations, internal tools, and API backends built with TypeScript, React, and Next.js.",
    eyebrow: "Technology Solutions",
    headline: "Tailored Software & AI Workflows Built for Your Operations",
    summary: "When off-the-shelf templates fall short, we architect clean, maintainable web applications, portals, and AI-enabled tools.",
    startingPrice: "Custom Quote",
    serviceQuery: "Custom Software",
    features: [
      { title: "Full-Stack Web Apps", description: "Modern TypeScript, React, Next.js, and Node.js applications." },
      { title: "AI Workflow Integration", description: "Document extraction, classification, and practical assistant workflows." },
      { title: "Clean APIs & Databases", description: "Well-structured schemas and documented handover." },
    ],
    idealFor: ["Startups", "Growing SMEs", "Operations-heavy teams"],
    faqs: [],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    division: "Specialist",
    seoTitle: "Digital Marketing Services Kerala | Google & Meta Ads | HYROPS",
    seoDescription: "Conversion-focused landing pages, Google Ads setup, and social media marketing support tailored for Kerala businesses.",
    eyebrow: "Growth Services",
    headline: "Turn Search & Social Traffic Into Qualified Enquiries",
    summary: "Practical digital marketing pairing crisp landing pages with structured Google Ads and social media campaigns.",
    startingPrice: "Custom Plan",
    serviceQuery: "Digital Marketing / SEO",
    features: [
      { title: "Landing Page Optimization", description: "Fast, focused pages aligned directly with campaign intent." },
      { title: "Google & Meta Ads Setup", description: "Clear audience targeting and conversion tracking readiness." },
      { title: "Transparent Ad Spend", description: "Paid directly to ad platforms with zero hidden markups." },
    ],
    idealFor: ["Retail brands", "Clinics & institutes", "Local service providers"],
    faqs: [],
  },
  {
    slug: "seo-services",
    title: "SEO Services",
    division: "Specialist",
    seoTitle: "SEO Services Kerala | Technical & On-Page Search Optimization | HYROPS",
    seoDescription: "Improve search visibility with technical SEO, structured data, clean metadata, and local keyword alignment.",
    eyebrow: "Growth Services",
    headline: "Build Long-Term Organic Visibility on Google",
    summary: "Technical SEO hygiene, structured JSON-LD schema, mobile speed improvements, and clear content hierarchy.",
    startingPrice: "Custom Plan",
    serviceQuery: "Digital Marketing / SEO",
    features: [
      { title: "Technical SEO Audits", description: "Canonicals, sitemaps, robots.txt, and clean heading hierarchy." },
      { title: "Schema Markup", description: "Organization, Service, FAQ, and BreadcrumbList JSON-LD." },
      { title: "Local Search Readiness", description: "Align service pages clearly with Kerala customer search intent." },
    ],
    idealFor: ["Service companies", "E-commerce stores", "Regional businesses"],
    faqs: [],
  },
  {
    slug: "local-seo",
    title: "Local SEO",
    division: "Specialist",
    seoTitle: "Local SEO Services Kerala | Maps & Regional Search | HYROPS",
    seoDescription: "Help nearby customers in Thiruvananthapuram, Kollam, Kochi, and across Kerala discover your business on search and maps.",
    eyebrow: "Growth Services",
    headline: "Get Found by Customers Searching Near You",
    summary: "Structured local landing signals, consistent contact/address details, Google Maps embedding, and mobile-first UX.",
    startingPrice: "Custom Plan",
    serviceQuery: "Digital Marketing / SEO",
    features: [
      { title: "Local Schema & NAP Consistency", description: "Accurate business name, address, and phone metadata." },
      { title: "Regional Service Pages", description: "Clear coverage for your target cities and districts." },
      { title: "Maps & Tap-to-Call UX", description: "Remove friction for mobile shoppers looking to visit or enquire." },
    ],
    idealFor: ["Supermarkets & retail", "Clinics", "Restaurants", "Home services"],
    faqs: [],
  },
  {
    slug: "erp-development",
    title: "ERP Development",
    division: "Specialist",
    seoTitle: "Custom ERP & Business Management Software | HYROPS Kerala",
    seoDescription: "Modular ERP workflows covering inventory, purchase orders, staff permissions, and operational reporting.",
    eyebrow: "Business Solutions",
    headline: "Unify Inventory, Orders, and Operations",
    summary: "Lightweight, modular internal software built around your actual operational steps without bloated license fees.",
    startingPrice: "Custom Quote",
    serviceQuery: "Custom Software",
    features: [
      { title: "Inventory & Suppliers", description: "Track stock levels, purchase entries, and low-stock alerts." },
      { title: "Order Fulfillment", description: "Coordinate packing, billing notes, and delivery status." },
      { title: "Role-Based Access", description: "Tailored views for owners, managers, and staff." },
    ],
    idealFor: ["Wholesalers", "Multi-branch retail", "Food manufacturers"],
    faqs: [],
  },
  {
    slug: "cloud-solutions",
    title: "Cloud Solutions",
    division: "Specialist",
    seoTitle: "Cloud Architecture Services | Microsoft Azure & AWS | HYROPS",
    seoDescription: "Design, deploy, and optimize maintainable cloud infrastructure on Microsoft Azure and AWS with cost visibility.",
    eyebrow: "Technology Solutions",
    headline: "Reliable Cloud Environments on Azure & AWS",
    summary: "Structured cloud architecture, networking hygiene, backup strategies, and transparent cost management.",
    startingPrice: "Custom Quote",
    serviceQuery: "Cloud & DevOps",
    features: [
      { title: "Azure & AWS Architecture", description: "Right-sized environments for web apps, APIs, and databases." },
      { title: "Migration Planning", description: "Practical step-by-step plans for moving workloads cleanly." },
      { title: "Observability & Backups", description: "Clear logging, alerts, and recovery documentation." },
    ],
    idealFor: ["Startups", "SaaS products", "International engineering teams"],
    faqs: [],
  },
  {
    slug: "devops-services",
    title: "DevOps Services",
    division: "Specialist",
    seoTitle: "DevOps, Kubernetes, Terraform & CI/CD Services | HYROPS",
    seoDescription: "Hands-on DevOps automation including Docker, Kubernetes orchestration, Terraform IaC, CI/CD pipelines, and DevSecOps checks.",
    eyebrow: "Technology Solutions",
    headline: "Ship Faster With Automated Pipelines & Infrastructure as Code",
    summary: "Reproducible environments using Terraform, Docker, Kubernetes, and automated Git CI/CD pipelines.",
    startingPrice: "Custom Quote",
    serviceQuery: "Cloud & DevOps",
    features: [
      { title: "CI/CD Pipelines", description: "Automated build, test, and deployment flows on GitHub/Azure DevOps." },
      { title: "Kubernetes & Docker", description: "Clean container packaging and orchestration manifests." },
      { title: "Terraform IaC", description: "Version-controlled infrastructure modules with full repo handover." },
    ],
    idealFor: ["Product startups", "Engineering teams", "Growing SaaS apps"],
    faqs: [],
  },
];
