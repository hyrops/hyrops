export interface CoreDivision {
  id: string;
  number: string;
  title: string;
  description: string;
  services: string[];
  ctaLabel: string;
  href: string;
  iconName: "Globe" | "Cpu" | "TrendingUp" | "Cloud";
}

export interface ServiceSubpageData {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  division: string;
  eyebrow: string;
  headline: string;
  summary: string;
  startingPrice?: string;
  priceNote?: string;
  iconName:
    | "Globe"
    | "Smartphone"
    | "ShoppingCart"
    | "Layers"
    | "Megaphone"
    | "Search"
    | "Sparkles"
    | "Cloud";
  image?: string;
  imageAlt?: string;
  idealFor: string[];
  features: { title: string; description: string }[];
  deliverables: string[];
  process: { step: string; title: string; description: string }[];
  exclusions?: string[];
  faqs: { question: string; answer: string }[];
  contactServiceValue: string;
}

export interface WebsitePackage {
  id: string;
  name: string;
  price: string;
  priceLabel: string;
  summary: string;
  recommended?: boolean;
  includes: string[];
  terms: string[];
  ctaLabel: string;
  serviceQuery: string;
}

export const coreDivisions: CoreDivision[] = [
  {
    id: "web-mobile",
    number: "01",
    title: "Web & Mobile Development",
    description:
      "Build a professional online presence with responsive websites, e-commerce platforms and mobile applications designed for your business.",
    services: [
      "Business Websites",
      "E-commerce Websites",
      "Android Applications",
      "iOS Applications",
      "Online Ordering Systems",
      "Product Catalogues",
    ],
    ctaLabel: "Explore Development Services",
    href: "/services/website-development",
    iconName: "Globe",
  },
  {
    id: "custom-software",
    number: "02",
    title: "Custom Software Development",
    description:
      "Transform your business operations with custom software, automation and intelligent digital platforms.",
    services: [
      "CRM Development",
      "ERP Development",
      "Inventory Management",
      "Billing Software",
      "SaaS Development",
      "AI Applications",
    ],
    ctaLabel: "Explore Software Solutions",
    href: "/services/custom-software-development",
    iconName: "Cpu",
  },
  {
    id: "digital-marketing",
    number: "03",
    title: "Digital Marketing",
    description:
      "Reach more customers, improve your online visibility and generate business opportunities through effective digital marketing.",
    services: [
      "SEO",
      "Social Media Marketing",
      "Instagram Marketing",
      "Facebook Marketing",
      "Google Ads",
      "Content Creation",
      "Lead Generation",
      "Local SEO",
    ],
    ctaLabel: "Explore Marketing Services",
    href: "/services/digital-marketing",
    iconName: "TrendingUp",
  },
  {
    id: "cloud-devops",
    number: "04",
    title: "Cloud & DevOps",
    description:
      "Build reliable infrastructure and accelerate software delivery with modern cloud, automation and DevOps engineering.",
    services: [
      "Microsoft Azure",
      "AWS",
      "Azure DevOps",
      "CI/CD",
      "Kubernetes",
      "Terraform",
      "Cloud Migration",
      "Managed Cloud Support",
    ],
    ctaLabel: "Explore Cloud Services",
    href: "/services/cloud-devops",
    iconName: "Cloud",
  },
];

export const websitePackages: WebsitePackage[] = [
  {
    id: "starter-website",
    name: "Starter Website",
    price: "₹6,999",
    priceLabel: "First-year starter package",
    summary:
      "Designed for small businesses and local shops looking for a clean, mobile-friendly website with direct customer enquiry tools.",
    includes: [
      "Professional business website",
      "Responsive mobile design",
      "Standard template layout",
      "Up to 5 pages (Home, About, Services or Products, Contact, plus one standard page)",
      "WhatsApp integration",
      "Google Maps integration",
      "Contact enquiry form",
      "Basic on-page SEO",
      "SSL configuration",
      "One-year domain registration",
      "One-year hosting",
    ],
    terms: [
      "Limited revisions included",
      "Additional pages are chargeable",
      "Renewal charges apply after the first year",
      "Third-party service charges are excluded",
      "Domain availability is subject to registration availability",
    ],
    ctaLabel: "Get Starter Website",
    serviceQuery: "Business Website",
  },
  {
    id: "business-website",
    name: "Business Website",
    price: "₹7,999",
    priceLabel: "Enhanced first-year package",
    summary:
      "Ideal for growing businesses that need extended catalogue sections, deeper customization, social media integration, and basic analytics.",
    recommended: true,
    includes: [
      "Everything in Starter Website",
      "Enhanced design customization",
      "Extended product or service catalogue",
      "Additional content sections",
      "Social media integration",
      "Improved enquiry experience",
      "Basic analytics integration",
      "One-year domain registration",
      "One-year hosting",
      "SSL configuration",
    ],
    terms: [
      "Limited revisions included",
      "Additional pages are chargeable",
      "Renewal charges apply after the first year",
      "Third-party service charges are excluded",
      "Domain availability is subject to registration availability",
    ],
    ctaLabel: "Get Business Website",
    serviceQuery: "Business Website",
  },
];

export interface ComparisonRow {
  feature: string;
  starter: string;
  business: string;
}

export const packageComparisonRows: ComparisonRow[] = [
  { feature: "Responsive mobile design", starter: "Included", business: "Included" },
  { feature: "Design style", starter: "Standard template", business: "Enhanced customization" },
  { feature: "Pages included", starter: "Up to 5 pages", business: "Up to 5 pages + extended sections" },
  { feature: "Product / service catalogue", starter: "Standard overview", business: "Extended catalogue" },
  { feature: "WhatsApp integration", starter: "Included", business: "Included" },
  { feature: "Google Maps integration", starter: "Included", business: "Included" },
  { feature: "Contact enquiry form", starter: "Included", business: "Improved enquiry flow" },
  { feature: "Social media integration", starter: "Basic links", business: "Enhanced integration" },
  { feature: "Basic on-page SEO", starter: "Included", business: "Included" },
  { feature: "Basic analytics integration", starter: "Not included", business: "Included" },
  { feature: "SSL configuration", starter: "Included", business: "Included" },
  { feature: "One-year domain registration", starter: "Included*", business: "Included*" },
  { feature: "One-year hosting", starter: "Included", business: "Included" },
  { feature: "E-commerce & payment gateway", starter: "Separate quote", business: "Separate quote" },
  { feature: "Admin dashboard & custom backend", starter: "Separate quote", business: "Separate quote" },
];

export const mobileAppOfferings = [
  {
    title: "Android Application Development",
    description:
      "Native or cross-platform Android apps built for local commerce, customer enquiries, catalogues, and business workflows.",
  },
  {
    title: "iOS Application Development",
    description:
      "Clean, responsive iOS applications tailored for Apple devices with clear navigation and smooth user flows.",
  },
  {
    title: "Cross-Platform Applications",
    description:
      "Shared-codebase apps that help growing businesses reach both Android and iOS users efficiently.",
  },
  {
    title: "Business Ordering Applications",
    description:
      "Mobile ordering experiences for supermarkets, grocery stores, bakeries, restaurants, and retail shops.",
  },
  {
    title: "Custom Mobile Applications",
    description:
      "Feature-rich mobile apps with user authentication, APIs, dashboards, and third-party integrations.",
  },
];

export const customSoftwareSystems = [
  {
    title: "CRM Systems",
    description: "Track leads, customer interactions, follow-ups, and sales pipelines in one organized workspace.",
    href: "/solutions/crm",
  },
  {
    title: "Inventory Management",
    description: "Monitor stock levels, suppliers, purchase entries, and low-stock alerts across branches or stores.",
    href: "/solutions/inventory-management",
  },
  {
    title: "Billing Software",
    description: "Generate clean invoices, receipts, tax summaries, and daily sales records tailored to your workflow.",
    href: "/services/custom-software-development",
  },
  {
    title: "ERP Solutions",
    description: "Connect operations, accounts, inventory, and team workflows inside a unified business platform.",
    href: "/services/custom-software-development",
  },
  {
    title: "School Management",
    description: "Simplify student records, attendance tracking, fee receipts, notices, and parent communication.",
    href: "/services/custom-software-development",
  },
  {
    title: "Hospital Management",
    description: "Coordinate patient appointments, front-desk records, clinic billing, and staff scheduling.",
    href: "/solutions/clinics",
  },
  {
    title: "HR Management",
    description: "Manage employee profiles, leave requests, attendance logs, and onboarding checklists.",
    href: "/services/custom-software-development",
  },
  {
    title: "SaaS Applications",
    description: "Build multi-tenant web products with clean user roles, subscriptions, and scalable cloud deployment.",
    href: "/services/custom-software-development",
  },
  {
    title: "AI-powered Applications",
    description: "Integrate practical AI assistants, document processing, and workflow automation into daily operations.",
    href: "/services/ai-automation",
  },
];

export const digitalMarketingServices = [
  {
    title: "Search Engine Optimization",
    description: "Improve site structure, technical health, and on-page content to attract relevant organic search traffic.",
  },
  {
    title: "Social Media Management",
    description: "Plan and publish consistent, brand-aligned posts that keep your business active and approachable.",
  },
  {
    title: "Instagram Marketing",
    description: "Build visual presence with reels concepts, carousel posts, story updates, and local audience targeting.",
  },
  {
    title: "Facebook Marketing",
    description: "Reach neighborhood customers and regional buyers through organized page management and promotional campaigns.",
  },
  {
    title: "Google Ads Management",
    description: "Create, monitor, and refine paid search campaigns with transparent tracking between management fee and ad spend.",
  },
  {
    title: "Local SEO",
    description: "Optimize location pages, local citations, and regional keywords so nearby customers can discover your business.",
  },
  {
    title: "Google Business Profile Optimization",
    description: "Maintain accurate business details, service categories, photos, and updates for local map visibility.",
  },
  {
    title: "Content Marketing",
    description: "Create informative articles, service explanations, and landing page copy written for real customer questions.",
  },
  {
    title: "Graphic Design",
    description: "Produce clean promotional creatives, social media banners, product highlights, and campaign graphics.",
  },
  {
    title: "Lead Generation",
    description: "Combine targeted landing pages, enquiry forms, and WhatsApp links to capture qualified business enquiries.",
  },
  {
    title: "Website Marketing",
    description: "Connect your website analytics, conversion funnels, and landing pages to turn visits into enquiries.",
  },
  {
    title: "Social Media Advertising",
    description: "Run structured paid campaigns on Meta platforms with clear audience targeting and reporting.",
  },
];

export const localMarketingTargets = [
  "Supermarkets",
  "Restaurants",
  "Retail Shops",
  "Clinics",
  "Real Estate",
  "Educational Institutions",
  "Small Businesses",
];

export const cloudDevOpsCapabilities = [
  {
    title: "Microsoft Azure Cloud",
    description: "Resource organization, networking, identity configuration, and application hosting on Azure.",
  },
  {
    title: "AWS Cloud",
    description: "Practical compute, storage, VPC networking, and managed database architectures on AWS.",
  },
  {
    title: "Azure DevOps",
    description: "Boards, Repos, and multi-stage Pipelines configured for predictable build and release workflows.",
  },
  {
    title: "CI/CD Pipeline Automation",
    description: "Automated build, test, and deployment pipelines using Azure DevOps and GitHub Actions.",
  },
  {
    title: "Kubernetes & AKS",
    description: "Container orchestration architecture, Helm deployments, ingress routing, and cluster maintenance.",
  },
  {
    title: "Docker",
    description: "Containerizing applications for consistent environments across development, staging, and production.",
  },
  {
    title: "Terraform",
    description: "Version-controlled Infrastructure as Code modules for repeatable cloud provisioning.",
  },
  {
    title: "Infrastructure as Code",
    description: "Declarative environment definitions using Terraform and Bicep to reduce manual configuration drift.",
  },
  {
    title: "Cloud Migration",
    description: "Structured assessment, planning, and staged migration of applications and data to cloud infrastructure.",
  },
  {
    title: "Cloud Monitoring",
    description: "Metrics, logs, and alerting setups using tools such as Azure Monitor, Prometheus, and Grafana.",
  },
  {
    title: "Application Deployment",
    description: "Clean production release strategies, environment configuration, SSL setup, and rollback planning.",
  },
  {
    title: "Managed DevOps Support",
    description: "Ongoing infrastructure reviews, pipeline maintenance, and technical support options agreed by contract.",
  },
  {
    title: "Infrastructure Automation",
    description: "Automating routine operational tasks, environment provisioning, and backup schedules.",
  },
];

export const serviceSubpages: ServiceSubpageData[] = [
  {
    slug: "website-development",
    title: "Website Development",
    seoTitle: "Website Development Company in Kerala | Starting at ₹6,999",
    seoDescription:
      "Affordable, responsive business website development in Kerala by HYROPS. Starter websites at ₹6,999 and Business websites at ₹7,999 with domain, hosting, SSL, and WhatsApp integration.",
    division: "Web & Mobile Development",
    eyebrow: "Web & Mobile Development",
    headline: "Affordable, Mobile-Friendly Websites Built for Business Growth",
    summary:
      "Whether you run a local supermarket in Kerala or a growing services firm serving national clients, HYROPS builds fast, responsive websites that look trustworthy on every screen and convert visitors into enquiries.",
    startingPrice: "₹6,999",
    priceNote:
      "Includes 1-year domain (subject to availability), 1-year hosting, SSL, WhatsApp, and Google Maps. Renewal charges apply after the first year.",
    iconName: "Globe",
    image: "/images/hero-ecosystem.jpg",
    imageAlt: "Modern business website displayed on a laptop alongside smartphone and analytics tablet",
    idealFor: [
      "Supermarkets & Grocery Stores",
      "Restaurants & Bakeries",
      "Local Service Businesses",
      "Clinics & Educational Institutions",
      "Startups & Corporate Teams",
    ],
    features: [
      {
        title: "Responsive Mobile-First Layouts",
        description: "Designed to remain sharp, readable, and easy to navigate across Android, iPhone, tablet, and desktop.",
      },
      {
        title: "WhatsApp & Map Integration",
        description: "Help local customers message your business directly and locate your storefront on Google Maps.",
      },
      {
        title: "Search-Friendly Structure",
        description: "Semantic headings, clean URLs, meta titles, and basic on-page SEO fundamentals included from launch.",
      },
      {
        title: "Clear Conversion Forms",
        description: "Validated contact enquiry forms that capture customer name, phone, location, and requirement details.",
      },
    ],
    deliverables: [
      "Responsive website up to 5 pages (Starter/Business scope)",
      "SSL security configuration",
      "One-year domain registration (subject to availability)",
      "One-year web hosting",
      "WhatsApp button and Google Maps embed",
      "Contact enquiry form and basic on-page SEO",
    ],
    process: [
      { step: "01", title: "Requirement & Content Check", description: "Collect business details, photos, services, and preferred domain name." },
      { step: "02", title: "Design & Setup", description: "Structure pages, mobile navigation, WhatsApp links, and enquiry forms." },
      { step: "03", title: "Review & Refinements", description: "Share the preview link for limited agreed revisions before publishing." },
      { step: "04", title: "Launch & Handover", description: "Connect domain, enable SSL, test on mobile devices, and publish live." },
    ],
    exclusions: [
      "E-commerce checkout, payment gateways, and advanced admin dashboards are quoted separately.",
      "Additional pages beyond package scope and extensive custom graphics are chargeable.",
      "Renewal charges apply for domain and hosting after the first year.",
      "Paid third-party services, stock media, or external APIs are excluded.",
    ],
    faqs: [
      {
        question: "Does the ₹6,999 Starter Website include domain and hosting?",
        answer: "Yes. It includes one-year domain registration (subject to registration availability), one-year hosting, and SSL configuration. Renewal charges apply after the first year.",
      },
      {
        question: "Can I upgrade to an e-commerce store or add more pages later?",
        answer: "Yes. Additional pages, online catalogues with checkout, payment gateways, and custom backend panels can be added via a separate quotation.",
      },
    ],
    contactServiceValue: "Business Website",
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    seoTitle: "Mobile App Development Kerala | Starting at ₹15,000",
    seoDescription:
      "Android, iOS, and cross-platform mobile app development in Kerala by HYROPS. Basic Business Mobile Apps start at ₹15,000 with transparent scope for advanced custom apps.",
    division: "Web & Mobile Development",
    eyebrow: "Web & Mobile Development",
    headline: "Your Business. In Your Customers' Hands.",
    summary:
      "HYROPS builds practical mobile applications ranging from focused starter business apps to custom ordering platforms and backend-connected Android and iOS solutions.",
    startingPrice: "₹15,000",
    priceNote:
      "Basic Business Mobile App starter scope (single platform). Android and iOS together, logins, payments, real-time tracking, and custom backends require separate quotation.",
    iconName: "Smartphone",
    image: "/images/demo-supermarket.jpg",
    imageAlt: "Mobile business application displayed beside a laptop on a studio desk",
    idealFor: [
      "Supermarkets & Grocery Delivery",
      "Local Retail & Wholesale Businesses",
      "Service Booking Businesses",
      "Startups Launching Customer Apps",
    ],
    features: [
      {
        title: "Basic Starter Business App",
        description: "A focused single-platform starting point covering business profile, product catalogue, contact details, and WhatsApp enquiries.",
      },
      {
        title: "Android & iOS Development",
        description: "Dedicated platform builds or shared cross-platform engineering scoped transparently to your audience.",
      },
      {
        title: "Online Ordering Workflows",
        description: "Cart, category browsing, customer address capture, and order notification screens scoped as custom projects.",
      },
      {
        title: "API & Backend Integration",
        description: "Connect your mobile application to cloud databases, inventory software, CRMs, or payment gateways.",
      },
    ],
    deliverables: [
      "Scoped UI screens and clear mobile navigation",
      "Business profile and product/service listings",
      "WhatsApp enquiry integration",
      "Testing on representative screen sizes",
      "Deployment guidance for applicable app stores (store fees paid directly to platform)",
    ],
    process: [
      { step: "01", title: "Platform & Scope Selection", description: "Decide whether a starter app, Android app, iOS app, or cross-platform build fits best." },
      { step: "02", title: "Screen Flow Design", description: "Map navigation, catalogue screens, and enquiry or ordering actions." },
      { step: "03", title: "App Build & Testing", description: "Develop screens, connect agreed integrations, and test performance." },
      { step: "04", title: "Release Support", description: "Assist with store submission preparation and agreed post-launch support." },
    ],
    exclusions: [
      "The ₹15,000 starter scope does not include both Android and iOS apps together.",
      "User authentication, payment gateways, real-time order tracking, and custom backends require separate quotations.",
      "Developer account fees (Google Play / Apple App Store) are paid directly by the client.",
    ],
    faqs: [
      {
        question: "Are both Android and iOS included in the ₹15,000 package?",
        answer: "No. The ₹15,000 option covers a limited-scope basic starter business application. Building for both Android and iOS or adding logins, payments, and live order tracking requires a separate quotation.",
      },
    ],
    contactServiceValue: "Mobile Application",
  },
  {
    slug: "ecommerce-development",
    title: "E-commerce Development",
    seoTitle: "E-commerce Website Development Kerala | HYROPS",
    seoDescription:
      "Custom e-commerce websites, online ordering catalogues, cart systems, and inventory-ready retail storefronts for businesses in Kerala and India.",
    division: "Web & Mobile Development",
    eyebrow: "Web & Mobile Development",
    headline: "Sell Products Online With a Clear, Customer-Friendly Storefront",
    summary:
      "From local supermarkets and textile boutiques to direct-to-consumer retail brands, we develop organized online stores built for mobile shoppers and straightforward order management.",
    iconName: "ShoppingCart",
    image: "/images/demo-ecommerce.jpg",
    imageAlt: "Clothing e-commerce storefront mockup on a tablet and smartphone",
    idealFor: [
      "Clothing & Textile Boutiques",
      "Supermarkets & Grocery Stores",
      "Bakeries & Specialty Food Shops",
      "Electronics & Home Goods Retailers",
    ],
    features: [
      {
        title: "Structured Product Catalogues",
        description: "Clear category navigation, product variants, stock availability notes, and mobile-friendly filtering.",
      },
      {
        title: "Cart & Order Workflows",
        description: "Support either direct WhatsApp order checkout or integrated online cart and payment gateway flows.",
      },
      {
        title: "Order & Catalogue Management",
        description: "Custom admin interfaces to update prices, product photos, categories, and incoming orders.",
      },
      {
        title: "Performance & SEO Basics",
        description: "Clean product URLs, structured metadata, and compressed product imagery for smooth mobile browsing.",
      },
    ],
    deliverables: [
      "Custom storefront responsive across mobile and desktop",
      "Product categories and detail pages",
      "Shopping cart or WhatsApp ordering integration",
      "Payment gateway integration (when scoped; third-party charges apply)",
      "Basic product management interface or handover guide",
    ],
    process: [
      { step: "01", title: "Catalogue Planning", description: "Define categories, product count, delivery areas, and checkout method." },
      { step: "02", title: "Storefront Design", description: "Design product cards, search/filter controls, and mobile checkout." },
      { step: "03", title: "Checkout & Integration", description: "Connect WhatsApp checkout or approved payment gateway and order notifications." },
      { step: "04", title: "Launch & Walkthrough", description: "Test order flows end-to-end and guide your team on managing products." },
    ],
    exclusions: [
      "E-commerce storefronts are quoted based on product volume, payment gateway, and backend requirements — not covered by the ₹6,999/₹7,999 starter website plans.",
      "Payment gateway transaction fees, SMS/WhatsApp API charges, and logistics fees are billed directly by third-party providers.",
    ],
    faqs: [
      {
        question: "Can customers place orders through WhatsApp instead of online payment?",
        answer: "Yes. Many local grocery stores and bakeries start with a catalogue and WhatsApp ordering flow before adding online payment gateways.",
      },
    ],
    contactServiceValue: "E-commerce Website",
  },
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    seoTitle: "Custom Software Development, CRM, ERP & Billing | HYROPS",
    seoDescription:
      "Tailored CRM, ERP, inventory management, billing software, school and hospital management, and SaaS platforms built around your exact business workflow.",
    division: "Custom Software Development",
    eyebrow: "Custom Software Development",
    headline: "Software Built Around the Way Your Business Works",
    summary:
      "When spreadsheets and disconnected tools slow down your team, HYROPS designs and develops custom web applications, internal dashboards, and operational software aligned to your actual processes.",
    iconName: "Layers",
    image: "/images/demo-dashboard.jpg",
    imageAlt: "Custom business software analytics dashboard displayed on a modern studio monitor",
    idealFor: [
      "Distributors & Wholesale Traders",
      "Multi-Branch Retail Businesses",
      "Schools & Clinics",
      "Service Agencies & Startups Building SaaS",
    ],
    features: [
      {
        title: "CRM & Lead Tracking",
        description: "Organize enquiries, sales stages, follow-up reminders, and customer history with role-based access.",
      },
      {
        title: "Inventory & Billing Systems",
        description: "Track stock movement, supplier purchases, invoices, receipts, and daily summary reports.",
      },
      {
        title: "ERP & Operations Dashboards",
        description: "Unify finance entries, staff records, approvals, and branch reporting inside one web platform.",
      },
      {
        title: "SaaS Product Engineering",
        description: "Full-stack web applications engineered with clean APIs, authentication, and cloud-ready deployment.",
      },
    ],
    deliverables: [
      "Documented requirements & data workflow blueprint",
      "Role-based web interface and API backend",
      "Reporting dashboards and exportable summaries",
      "Deployment setup and user walkthrough documentation",
      "Source code ownership as defined in the project agreement",
    ],
    process: [
      { step: "01", title: "Workflow Discovery", description: "Understand how your team currently records orders, leads, stock, or billing." },
      { step: "02", title: "Proposal & Architecture", description: "Provide clear module list, milestone schedule, and requirement-based quotation." },
      { step: "03", title: "Iterative Development", description: "Build in reviewable milestones so your team can validate screens early." },
      { step: "04", title: "Rollout & Support", description: "Deploy to your cloud/hosting environment with agreed support options." },
    ],
    faqs: [
      {
        question: "How is custom software priced?",
        answer: "Pricing is requirement-based depending on modules, user roles, integrations, and timeline. Share your workflow and we will prepare a clear itemized quotation.",
      },
    ],
    contactServiceValue: "Custom Software",
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    seoTitle: "Digital Marketing Company Kerala | Social Media & Google Ads",
    seoDescription:
      "Strategic digital marketing services in Kerala including SEO, social media management, Instagram & Facebook marketing, Google Ads, content, and lead generation.",
    division: "Digital Marketing",
    eyebrow: "Digital Marketing Services",
    headline: "Get More Visibility. Attract More Customers. Grow Your Business.",
    summary:
      "HYROPS helps local businesses in Kerala and growing digital brands build steady online visibility through clear social media campaigns, local SEO, Google Ads management, and conversion-focused landing pages.",
    iconName: "Megaphone",
    image: "/images/demo-restaurant.jpg",
    imageAlt: "Hospitality brand website and mobile booking presence on laptop and phone",
    idealFor: [
      "Supermarkets & Local Retail",
      "Restaurants & Bakeries",
      "Clinics & Healthcare Providers",
      "Real Estate & Educational Institutions",
      "B2B & Service Companies",
    ],
    features: [
      {
        title: "Social Media Management",
        description: "Consistent Instagram and Facebook content calendars, promotional visuals, and audience engagement planning.",
      },
      {
        title: "Google Ads & Paid Social",
        description: "Structured campaign setup, targeting, and periodic reporting with full transparency between management fee and ad budget.",
      },
      {
        title: "Local Visibility & Profile Setup",
        description: "Optimize Google Business Profile details, location messaging, and local enquiry links.",
      },
      {
        title: "Lead Generation Funnels",
        description: "Align ad copy, landing pages, forms, and WhatsApp enquiry flows to reduce friction for potential customers.",
      },
    ],
    deliverables: [
      "Channel assessment & campaign plan",
      "Content calendar and creative briefs",
      "Ad account setup and conversion tracking (when running paid ads)",
      "Monthly performance summary covering key activity metrics",
    ],
    process: [
      { step: "01", title: "Audience & Goal Review", description: "Clarify service areas, target customers, and monthly budget boundaries." },
      { step: "02", title: "Campaign Proposal", description: "Outline recommended channels, agency management fees, and separate ad budgets." },
      { step: "03", title: "Execution & Content", description: "Publish creatives, manage campaigns, and verify enquiry forms and tracking." },
      { step: "04", title: "Review & Refinement", description: "Share clear activity reports and adjust messaging based on actual audience response." },
    ],
    exclusions: [
      "Advertising platform budgets (Google Ads, Meta Ads) are separate from HYROPS agency management fees.",
      "We do not guarantee specific search rankings, lead volumes, or sales outcomes.",
    ],
    faqs: [
      {
        question: "Are Google Ads or Meta Ads budgets included in your management fee?",
        answer: "No. Agency management fees and advertising platform budgets are billed separately so you always have full visibility and control over your ad spend.",
      },
      {
        question: "Do you guarantee first-page rankings or a fixed number of leads?",
        answer: "No ethical agency can guarantee rankings or exact sales figures. We focus on sound strategy, consistent execution, transparent reporting, and measurable enquiry tracking.",
      },
    ],
    contactServiceValue: "Digital Marketing",
  },
  {
    slug: "seo-services",
    title: "SEO Services",
    seoTitle: "SEO Services Kerala | Local SEO & Technical Optimization",
    seoDescription:
      "Practical on-page, technical, and local SEO services in Kerala to help businesses improve search visibility and capture relevant regional enquiries.",
    division: "Digital Marketing",
    eyebrow: "Digital Marketing Services",
    headline: "Build Long-Term Search Visibility With Practical SEO",
    summary:
      "Help nearby shoppers and online buyers find your business naturally. We focus on clean technical foundations, helpful service pages, local Kerala keyword alignment, and Google Business Profile accuracy.",
    iconName: "Search",
    idealFor: [
      "Local Businesses in Kerala",
      "E-commerce & Catalogue Websites",
      "Clinics, Schools & Service Firms",
      "Software & IT Companies",
    ],
    features: [
      {
        title: "Technical & On-Page SEO",
        description: "Audit titles, meta descriptions, heading structure, canonical tags, sitemaps, robots.txt, and mobile usability.",
      },
      {
        title: "Local SEO for Kerala",
        description: "Align service pages with real regional search intent and maintain consistent business details across profiles.",
      },
      {
        title: "Google Business Profile",
        description: "Improve completeness with accurate categories, services, operating hours, and regular updates.",
      },
      {
        title: "Useful Content Planning",
        description: "Draft genuine, informative pages that answer customer questions without keyword stuffing or duplicate filler.",
      },
    ],
    deliverables: [
      "Site health and on-page SEO checklist",
      "Metadata, sitemap, and structured data updates",
      "Local keyword and content recommendations",
      "Periodic progress summary based on available search console data",
    ],
    process: [
      { step: "01", title: "Baseline Audit", description: "Inspect crawlability, page titles, mobile speed, and local visibility gaps." },
      { step: "02", title: "On-Page Fixes", description: "Implement metadata, internal links, alt attributes, and semantic markup." },
      { step: "03", title: "Content & Local Presence", description: "Publish helpful pages and update Google Business Profile information." },
      { step: "04", title: "Ongoing Tracking", description: "Monitor search impressions and refine content priorities over time." },
    ],
    exclusions: [
      "SEO outcomes depend on competition, domain history, and search engine algorithms; first-page rankings are never guaranteed.",
    ],
    faqs: [
      {
        question: "How long does SEO typically take to show progress?",
        answer: "Technical fixes can be verified quickly, while organic visibility usually builds gradually over several months depending on competition and content consistency.",
      },
    ],
    contactServiceValue: "SEO",
  },
  {
    slug: "ai-automation",
    title: "AI & Automation",
    seoTitle: "AI Solutions & Workflow Automation | HYROPS",
    seoDescription:
      "Practical AI-powered applications, enquiry automation, document workflows, and API integrations designed to save manual time for growing businesses.",
    division: "Custom Software Development",
    eyebrow: "Custom Software & Automation",
    headline: "Practical AI & Automation That Saves Real Operational Time",
    summary:
      "We help businesses integrate dependable AI capabilities and automated workflows into everyday tools—such as enquiry triage, knowledge assistants, document summarization, and internal data pipelines.",
    iconName: "Sparkles",
    image: "/images/demo-dashboard.jpg",
    imageAlt: "Intelligent workflow dashboard and analytics screen",
    idealFor: [
      "Operations & Support Teams",
      "Growing E-commerce & Retail Brands",
      "SaaS Startups Adding Smart Features",
      "Businesses Automating Manual Reporting",
    ],
    features: [
      {
        title: "Workflow & Lead Automation",
        description: "Route enquiry forms, send timely acknowledgements, and organize customer records with less manual copying.",
      },
      {
        title: "AI-Powered Application Features",
        description: "Integrate structured LLM workflows for search, drafting, categorization, and internal Q&A tools.",
      },
      {
        title: "Document & Data Processing",
        description: "Reduce repetitive data entry by extracting and validating structured details from routine documents.",
      },
      {
        title: "Safe Server-Side Integration",
        description: "Keep API keys strictly server-side with clear input validation, rate awareness, and review checkpoints.",
      },
    ],
    deliverables: [
      "Workflow bottleneck assessment",
      "Prototype and scoped automation blueprint",
      "Server-side API integration with validation",
      "Handover documentation and usage limits guidance",
    ],
    process: [
      { step: "01", title: "Identify Repetitive Work", description: "Pinpoint manual tasks with clear inputs, outputs, and time savings." },
      { step: "02", title: "Select Practical Tools", description: "Choose reliable APIs and deterministic rules over unnecessary complexity." },
      { step: "03", title: "Build & Validate", description: "Test accuracy, edge cases, and human review points." },
      { step: "04", title: "Deploy & Monitor", description: "Release safely with clear cost controls and documentation." },
    ],
    exclusions: [
      "Third-party AI API usage costs are billed directly to the client's account based on actual consumption.",
    ],
    faqs: [
      {
        question: "Do small businesses benefit from automation, or only enterprises?",
        answer: "Small businesses often gain immediate value from simpler automations like enquiry routing, structured order summaries, and automated follow-up reminders.",
      },
    ],
    contactServiceValue: "Custom Software",
  },
  {
    slug: "cloud-devops",
    title: "Cloud & DevOps",
    seoTitle: "Azure DevOps Services & Cloud Consulting India | HYROPS",
    seoDescription:
      "Microsoft Azure, AWS, Azure DevOps, CI/CD pipelines, Kubernetes (AKS), Docker, Terraform, cloud migration, and managed DevOps support for startups and enterprises.",
    division: "Cloud & DevOps",
    eyebrow: "Cloud & DevOps Services",
    headline: "Reliable Cloud Infrastructure & Automated Delivery Engineering",
    summary:
      "HYROPS partners with IT companies, software development teams, SaaS businesses, startups, and enterprises to design cloud environments, automate CI/CD pipelines, and maintain predictable operations.",
    iconName: "Cloud",
    image: "/images/demo-dashboard.jpg",
    imageAlt: "Cloud infrastructure and observability dashboard view on a matte monitor",
    idealFor: [
      "IT Companies & Engineering Teams",
      "SaaS Businesses & Startups",
      "Enterprise Modernization Programs",
      "International Remote Clients",
    ],
    features: [
      {
        title: "Microsoft Azure & AWS Architecture",
        description: "Structured cloud networking, identity controls, managed databases, and environment separation.",
      },
      {
        title: "Azure DevOps & CI/CD Automation",
        description: "Repeatable build, test, and deployment pipelines with Azure DevOps and GitHub Actions.",
      },
      {
        title: "Kubernetes, Docker & Terraform",
        description: "Containerized deployments, AKS/cluster orchestration, and declarative Infrastructure as Code.",
      },
      {
        title: "Monitoring & Managed Support",
        description: "Practical observability setups, backup routines, and ongoing DevOps support plans tailored to each team.",
      },
    ],
    deliverables: [
      "Cloud architecture review and topology diagram",
      "Terraform / Bicep Infrastructure as Code modules",
      "Automated CI/CD pipeline YAML definitions",
      "Monitoring, logging, and documentation handover",
    ],
    process: [
      { step: "01", title: "Infrastructure Review", description: "Assess existing cloud resources, deployment steps, security gaps, and cost areas." },
      { step: "02", title: "Architecture Plan", description: "Propose a clean target architecture, IaC layout, and migration sequence." },
      { step: "03", title: "Implementation & Automation", description: "Build pipelines, containers, and IaC environments in staging before production." },
      { step: "04", title: "Handover or Support", description: "Document everything for your team or continue under an agreed support retainer." },
    ],
    faqs: [
      {
        question: "Do you provide monthly Cloud & DevOps support?",
        answer: "Yes. Support hours, response expectations, and covered environments are agreed clearly in a written monthly support contract tailored to your needs.",
      },
      {
        question: "Do we keep full access and ownership of our cloud accounts and IaC code?",
        answer: "Yes. Work is performed inside your authorized cloud accounts and private repositories so your team retains full ownership.",
      },
    ],
    contactServiceValue: "Cloud Services",
  },
];

export function getServiceBySlug(slug: string): ServiceSubpageData | undefined {
  return serviceSubpages.find((service) => service.slug === slug);
}
