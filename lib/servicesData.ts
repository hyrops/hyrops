export interface CoreDivision {
  id: string;
  number: string;
  title: string;
  headline: string;
  description: string;
  features: string[];
  targetCustomers: string;
  ctaLabel: string;
  href: string;
  accent: "indigo" | "teal" | "dark";
  iconName: "Globe" | "Smartphone" | "MessageSquare";
  secondaryLink?: { label: string; href: string };
}

export interface ServiceSubpageData {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  division: "Primary" | "Secondary";
  categoryLabel: string;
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
    | "Cloud"
    | "MessageSquare"
    | "Bot"
    | "Workflow";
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

export interface PricingPackage {
  id: string;
  name: string;
  price: string;
  pricePrefix?: string;
  priceLabel: string;
  summary: string;
  recommended?: boolean;
  category: "website" | "ecommerce" | "mobile" | "automation";
  includes: string[];
  terms: string[];
  ctaLabel: string;
  serviceQuery: string;
}

export const coreDivisions: CoreDivision[] = [
  {
    id: "website-ecommerce",
    number: "01",
    title: "Website & E-commerce Development",
    headline: "Your Business Deserves More Than Just a Social Media Page.",
    description:
      "We create professional, responsive websites and online stores that establish your brand, showcase products cleanly, accept online payments, and turn visitors into customers.",
    features: [
      "Business Websites",
      "Product Catalogue Websites",
      "E-commerce Websites",
      "Online Ordering Systems",
      "Payment Gateway Integration",
      "Custom Website Design",
      "Admin Dashboards",
      "Website Redesign",
    ],
    targetCustomers:
      "Supermarkets, grocery shops, textile shops, clothing brands, food manufacturers, bakeries, restaurants, cosmetics brands, retail stores, and startups.",
    ctaLabel: "Explore Website Development",
    href: "/services/website-development",
    secondaryLink: { label: "E-commerce Stores", href: "/services/ecommerce-development" },
    accent: "indigo",
    iconName: "Globe",
  },
  {
    id: "mobile-apps",
    number: "02",
    title: "Mobile Application Development",
    headline: "Bring Your Business Into Your Customers' Hands.",
    description:
      "Build your own mobile shopping or customer ordering experience with custom Android, iOS, or cross-platform apps designed around your products, catalog, and workflow.",
    features: [
      "Android Applications",
      "iOS Applications",
      "Shopping Applications",
      "Grocery Delivery Apps",
      "Product Ordering",
      "Customer Accounts",
      "Online Payments",
      "Order Management",
    ],
    targetCustomers:
      "Retail businesses, supermarkets, D2C brands, product manufacturers, and startups launching their own shopping app.",
    ctaLabel: "Build My Mobile App",
    href: "/services/mobile-app-development",
    accent: "dark",
    iconName: "Smartphone",
  },
  {
    id: "business-automation",
    number: "03",
    title: "Business Automation",
    headline: "Let Your Business Work Smarter.",
    description:
      "Automate customer communication, order alerts, enquiry routing, and repetitive daily workflows using WhatsApp Business API, Telegram bots, and custom API integrations.",
    features: [
      "WhatsApp Automation",
      "Telegram Bots",
      "Order Notifications",
      "Customer Enquiry Automation",
      "Business Workflow Automation",
      "API Integrations",
    ],
    targetCustomers:
      "E-commerce stores, online sellers, retail shops, restaurants, manufacturers, and fast-growing startups.",
    ctaLabel: "Automate My Business",
    href: "/services/whatsapp-automation",
    secondaryLink: { label: "Telegram Bots", href: "/services/telegram-bot-development" },
    accent: "teal",
    iconName: "MessageSquare",
  },
];

export const websitePackages: PricingPackage[] = [
  {
    id: "starter-website",
    name: "Starter Website",
    price: "₹6,999",
    priceLabel: "First-year package · renewal applies after year 1",
    summary:
      "A clean, mobile-friendly website for local shops, startups, and service businesses that need direct enquiries and Google Maps discovery.",
    category: "website",
    includes: [
      "Responsive business website",
      "Up to 5 pages (Home, About, Services/Products, Contact, plus one standard page)",
      "WhatsApp integration",
      "Contact enquiry form",
      "Google Maps integration",
      "Basic on-page SEO",
      "SSL configuration",
      "First-year domain registration (subject to availability)",
      "First-year hosting",
    ],
    terms: [
      "Limited revisions included",
      "Additional pages are chargeable",
      "Annual renewal charges apply after the first year",
      "Domain registration is subject to name availability",
      "E-commerce, payments, and admin panels require separate quotes",
    ],
    ctaLabel: "Get Started",
    serviceQuery: "Business Website",
  },
  {
    id: "business-website",
    name: "Business Website",
    price: "₹7,999",
    priceLabel: "Enhanced first-year package · renewal applies after year 1",
    summary:
      "Enhanced design customization, an expanded product or service catalogue, social integration, and analytics for growing businesses.",
    recommended: true,
    category: "website",
    includes: [
      "Everything in Starter Website",
      "Enhanced design customization",
      "Extended product or service catalogue",
      "Additional content sections",
      "Social media integration",
      "Improved enquiry experience",
      "Analytics integration",
      "First-year domain registration (subject to availability)",
      "First-year hosting & SSL",
    ],
    terms: [
      "Limited revisions included",
      "Additional pages are chargeable",
      "Annual renewal charges apply after the first year",
      "Third-party tool fees are excluded",
      "E-commerce, payment gateway, and dashboards quoted separately",
    ],
    ctaLabel: "Choose Business",
    serviceQuery: "Business Website",
  },
  {
    id: "ecommerce-website",
    name: "E-commerce Website",
    price: "₹14,999",
    pricePrefix: "Starting at",
    priceLabel: "Final quote depends on product count & integrations",
    summary:
      "Your own online store with product catalogue, shopping cart, checkout, payment gateway integration, and order management.",
    category: "ecommerce",
    includes: [
      "Mobile-responsive storefront",
      "Product catalogue & details pages",
      "Shopping cart & checkout flow",
      "Payment gateway integration",
      "Order management & notifications",
      "Admin dashboard basics",
      "WhatsApp enquiry link",
    ],
    terms: [
      "Payment gateway transaction fees billed by provider",
      "Hosting & domain renewals apply after agreed term",
      "SMS/WhatsApp API charges excluded",
      "Final pricing depends on catalog size & custom integrations",
    ],
    ctaLabel: "Build My Online Store",
    serviceQuery: "E-commerce Website",
  },
  {
    id: "custom-ecommerce",
    name: "Custom E-commerce Platform",
    price: "₹24,999",
    pricePrefix: "Starting at",
    priceLabel: "Scoped after requirement consultation",
    summary:
      "Tailored storefront design, advanced product workflows, custom checkout rules, and backend integrations for serious online sellers.",
    category: "ecommerce",
    includes: [
      "Custom storefront UI/UX design",
      "Advanced product & inventory management",
      "Custom checkout & shipping rules",
      "Payment & webhook integration",
      "Order & customer management console",
      "Custom business workflows & APIs",
    ],
    terms: [
      "Final scope and timeline confirmed post consultation",
      "Third-party API, SMS, payment & hosting fees billed separately",
      "Ongoing maintenance available by agreement",
    ],
    ctaLabel: "Request Custom Quote",
    serviceQuery: "Custom Shopping Platform",
  },
];

export const mobileAndAutomationPackages: PricingPackage[] = [
  {
    id: "mobile-app-starter",
    name: "Basic Business Mobile App",
    price: "₹15,000",
    pricePrefix: "Starting at",
    priceLabel: "Single platform · limited-scope catalogue app",
    summary:
      "Showcase your business profile, products, contact info, and WhatsApp enquiry flows in a lightweight mobile app.",
    category: "mobile",
    includes: [
      "Single platform starter build (Android or iOS scope agreed upfront)",
      "Business profile & info screens",
      "Product catalogue browsing",
      "Direct WhatsApp & call enquiries",
      "Basic navigation & contact page",
    ],
    terms: [
      "Android & iOS are not both included in ₹15,000 starter scope",
      "User login, payments, live tracking & custom backends quoted separately",
      "Google Play / Apple Developer store fees billed directly by platform",
    ],
    ctaLabel: "Build My Mobile App",
    serviceQuery: "Mobile Application",
  },
  {
    id: "whatsapp-automation",
    name: "WhatsApp Automation",
    price: "₹4,999",
    pricePrefix: "Starting at",
    priceLabel: "Basic setup · third-party API charges separate",
    summary:
      "Automate welcome messages, product replies, enquiry capture, and order alerts for faster customer response.",
    category: "automation",
    includes: [
      "WhatsApp Business workflow setup",
      "Automated greeting & FAQ replies",
      "Enquiry routing & lead capture",
      "Order confirmation notification setup",
      "Website-to-WhatsApp trigger integration",
    ],
    terms: [
      "Meta / WhatsApp BSP conversation fees are paid directly by business",
      "Custom CRM/ERP API sync quoted separately",
    ],
    ctaLabel: "Automate WhatsApp",
    serviceQuery: "WhatsApp Automation",
  },
  {
    id: "telegram-bot",
    name: "Telegram Bot Development",
    price: "₹4,999",
    pricePrefix: "Starting at",
    priceLabel: "Standard bot · custom workflows quoted separately",
    summary:
      "Custom Telegram bots for instant order notifications, product browsing, customer support, and team alerts.",
    category: "automation",
    includes: [
      "Custom command & menu flow",
      "Instant admin order/enquiry alerts",
      "Automated customer status responses",
      "Webhook / form notification connection",
      "Deployment guidance & handoff",
    ],
    terms: [
      "Cloud hosting & third-party API charges excluded where applicable",
      "Advanced payment or database bots require custom quotation",
    ],
    ctaLabel: "Build Telegram Bot",
    serviceQuery: "Telegram Bot",
  },
];

export interface ComparisonRow {
  feature: string;
  starter: string;
  business: string;
  ecommerce: string;
}

export const packageComparisonRows: ComparisonRow[] = [
  { feature: "Responsive mobile design", starter: "Included", business: "Included", ecommerce: "Included" },
  { feature: "Design customization", starter: "Standard layout", business: "Enhanced customization", ecommerce: "Storefront layout" },
  { feature: "Pages / catalogue", starter: "Up to 5 pages", business: "5 pages + extended catalogue", ecommerce: "Product listing & details" },
  { feature: "Shopping cart & checkout", starter: "Not included", business: "Separate quote", ecommerce: "Included" },
  { feature: "Payment gateway integration", starter: "Separate quote", business: "Separate quote", ecommerce: "Included*" },
  { feature: "Order management / admin", starter: "Separate quote", business: "Separate quote", ecommerce: "Basic dashboard" },
  { feature: "WhatsApp & Google Maps", starter: "Included", business: "Included", ecommerce: "Included" },
  { feature: "Basic SEO & SSL", starter: "Included", business: "Included", ecommerce: "Included" },
  { feature: "Analytics integration", starter: "Not included", business: "Included", ecommerce: "Included" },
  { feature: "Domain & hosting (Year 1)", starter: "Included*", business: "Included*", ecommerce: "Per agreed scope" },
];

export const secondaryMarketingItems = [
  "SEO",
  "Social Media Management",
  "Facebook Advertising",
  "Instagram Advertising",
  "Google Ads",
  "Local SEO",
];

export const secondaryCloudItems = [
  "Microsoft Azure",
  "AWS",
  "CI/CD",
  "Kubernetes",
  "Terraform",
  "Cloud Migration",
  "Infrastructure Automation",
];

export const serviceSubpages: ServiceSubpageData[] = [
  {
    slug: "website-development",
    title: "Website Development",
    seoTitle: "Website Development Company Kerala | Business Websites from ₹6,999",
    seoDescription:
      "Affordable, responsive business website design and development in Kerala (Kollam, Trivandrum & across India). Starter sites from ₹6,999 including 1-year domain & hosting.",
    division: "Primary",
    categoryLabel: "Website & E-commerce",
    eyebrow: "Website Development · Kerala & India",
    headline: "Professional Websites Built to Win Trust and Enquiries",
    summary:
      "Turn casual visitors into enquiries with fast, mobile-first business websites designed for shops, startups, clinics, restaurants, and service companies across Kerala (including Kollam and Thiruvananthapuram) and India.",
    startingPrice: "₹6,999",
    priceNote:
      "Starter Website includes 1-year domain registration (subject to availability) & 1-year hosting. Renewal applies after year one. Business Website is ₹7,999.",
    iconName: "Globe",
    image: "/images/product-kerala-spices.jpg",
    imageAlt: "Clean modern product showcase representing HYROPS website development",
    idealFor: [
      "Small businesses & local shops",
      "Supermarkets & grocery stores",
      "Restaurants & bakeries",
      "Clinics & educational institutes",
      "Startups & service providers",
      "Manufacturers & distributors",
    ],
    features: [
      { title: "Mobile-First Responsive Layouts", description: "Every page adapts cleanly to smartphones, tablets, laptops, and large desktops." },
      { title: "WhatsApp & Enquiry Integration", description: "One-tap WhatsApp buttons and validated enquiry forms so leads reach you instantly." },
      { title: "Product & Service Catalogues", description: "Structured pages that help customers browse offerings clearly without calling repeatedly." },
      { title: "Google Maps & Local SEO Setup", description: "Store location embeds, clean semantic headings, metadata, and sitemap basics." },
    ],
    deliverables: [
      "Responsive pages built per selected package scope",
      "SSL configuration & deployment",
      "Validated contact form + WhatsApp action links",
      "First-year domain registration & hosting (Starter / Business packages)",
      "Basic on-page SEO metadata & Google Maps embed",
    ],
    process: [
      { step: "01", title: "Discovery", description: "Gather business goals, pages, photos, and contact details." },
      { step: "02", title: "Design", description: "Prepare clean layout structure matching your brand." },
      { step: "03", title: "Development", description: "Build responsive pages, forms, and WhatsApp links." },
      { step: "04", title: "Launch", description: "Configure domain, SSL, hosting, and test on mobile." },
      { step: "05", title: "Support", description: "Provide agreed post-launch guidance and updates." },
    ],
    exclusions: [
      "Limited revisions apply per package; extra pages are chargeable.",
      "Annual domain and hosting renewal charges apply after the first year.",
      "Online checkout, payment gateways, and custom admin dashboards require separate quotes.",
      "Domain registration is subject to name availability.",
    ],
    faqs: [
      { question: "Are domain and hosting included in the ₹6,999 Starter Website?", answer: "Yes, first-year domain registration (subject to availability) and first-year hosting are included. Renewal charges apply annually after the first year." },
      { question: "What is the difference between ₹6,999 Starter and ₹7,999 Business Website?", answer: "The ₹7,999 Business Website adds enhanced design customization, an expanded product or service catalogue, social media integration, an improved enquiry flow, and analytics integration." },
      { question: "Do you build websites for businesses in Kollam and Trivandrum?", answer: "Yes. HYROPS works closely with businesses in Thiruvananthapuram, Kollam, across Kerala, all India, and internationally." },
    ],
    contactServiceValue: "Business Website",
  },
  {
    slug: "ecommerce-development",
    title: "E-commerce Development",
    seoTitle: "E-commerce Website Development Kerala | Online Stores from ₹14,999",
    seoDescription:
      "Start selling products online with custom e-commerce websites in Kerala & India. Product catalogue, cart, checkout, payment gateway & admin dashboard starting at ₹14,999.",
    division: "Primary",
    categoryLabel: "Website & E-commerce",
    eyebrow: "E-commerce & Online Selling",
    headline: "Start Selling Your Products Online Across Kerala and India",
    summary:
      "Launch a fast online store tailored for supermarkets, grocery shops, clothing brands, Kerala food manufacturers, bakeries, and cosmetics sellers—complete with shopping cart, checkout, payment integration, and order management.",
    startingPrice: "₹14,999",
    priceNote:
      "Custom E-commerce Platforms start at ₹24,999. Final pricing depends on product count, shipping rules, and third-party integrations.",
    iconName: "ShoppingCart",
    image: "/images/product-fashion-kurta.jpg",
    imageAlt: "Modern apparel and textile e-commerce product photography",
    idealFor: [
      "Supermarkets & grocery stores",
      "Textile shops & clothing brands",
      "Food & spice manufacturers",
      "Cosmetics & skincare brands",
      "Home-based product sellers",
      "Distributors & retail stores",
    ],
    features: [
      { title: "Organized Product Catalogues", description: "Categories, product images, pricing, variants, and clear stock labels." },
      { title: "Frictionless Cart & Checkout", description: "Mobile-friendly basket, quantity controls, delivery address capture, and summary." },
      { title: "Payment Gateway Integration", description: "Connect UPI, cards, net banking, or cash-on-delivery flows through verified providers." },
      { title: "Order Management Dashboard", description: "Review incoming orders, update fulfillment stages, and trigger WhatsApp/email alerts." },
    ],
    deliverables: [
      "Mobile-responsive storefront & product pages",
      "Shopping cart & checkout workflow",
      "Payment gateway integration setup",
      "Basic admin order management view",
      "WhatsApp quick enquiry & order notification links",
    ],
    process: [
      { step: "01", title: "Catalogue Scope", description: "Map product categories, pricing, delivery zones, and payment flow." },
      { step: "02", title: "Store Design", description: "Design crisp shopping layouts tailored to your products." },
      { step: "03", title: "Build & Integrate", description: "Implement cart, checkout, admin orders, and payment provider." },
      { step: "04", title: "Test & Launch", description: "Verify test orders on mobile and deploy live." },
      { step: "05", title: "Support", description: "Hand over admin guide and provide agreed ongoing support." },
    ],
    exclusions: [
      "Payment gateway transaction fees are charged directly by the gateway provider.",
      "SMS, WhatsApp Business API, courier APIs, and external plugin fees are excluded.",
      "Bulk product photography and catalog data entry beyond agreed count are quoted separately.",
      "Hosting and domain renewals apply after the agreed initial period.",
    ],
    faqs: [
      { question: "Can I launch with Cash on Delivery or WhatsApp ordering first?", answer: "Yes. Many local stores launch with catalog browsing and Cash on Delivery / WhatsApp ordering before enabling full online payment gateways." },
      { question: "Are payment gateway charges included in ₹14,999?", answer: "Integration setup is scoped into the build, while per-transaction gateway charges and merchant account approvals are handled directly with your chosen payment provider." },
    ],
    contactServiceValue: "E-commerce Website",
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    seoTitle: "Mobile App Development Kerala | Shopping & Business Apps from ₹15,000",
    seoDescription:
      "Custom Android, iOS, and cross-platform shopping applications built by HYROPS in Kerala. Basic business mobile apps start at ₹15,000.",
    division: "Primary",
    categoryLabel: "Mobile Applications",
    eyebrow: "Mobile Application Development",
    headline: "Bring Your Store and Services Straight to Customers' Phones",
    summary:
      "From lightweight starter catalogue apps to custom Android and iOS shopping applications for supermarkets, D2C brands, and food businesses, HYROPS builds practical mobile apps matched to your budget and roadmap.",
    startingPrice: "₹15,000",
    priceNote:
      "₹15,000 covers a limited-scope single-platform basic business catalogue app. Both Android & iOS together, logins, payments, tracking, and custom backends require separate quotes.",
    iconName: "Smartphone",
    image: "/images/product-fresh-grocery.jpg",
    imageAlt: "Fresh grocery items representing mobile grocery shopping app development",
    idealFor: ["Supermarkets & grocery delivery", "D2C retail & fashion brands", "Restaurants & bakeries", "Distributors & field sales", "Startups launching mobile products"],
    features: [
      { title: "Basic Business App (₹15,000+)", description: "Business profile, product catalogue, contact details, and WhatsApp enquiry flows." },
      { title: "Custom Shopping Apps", description: "Full cart, checkout, user accounts, order history, and online payment integration." },
      { title: "Grocery & Ordering Workflows", description: "Category browsing, quick reorder lists, delivery slots, and order status updates." },
      { title: "Cross-Platform Efficiency", description: "Shared architecture options to serve Android and iOS users cleanly when scoped." },
    ],
    deliverables: [
      "App UI/UX screens aligned to agreed scope",
      "Mobile application build for selected platform(s)",
      "Basic enquiry/catalogue or full API-backed shopping flow",
      "Testing & store submission guidance",
    ],
    process: [
      { step: "01", title: "Scope & Platform", description: "Choose starter catalogue or full shopping app features." },
      { step: "02", title: "App Wireframes", description: "Design intuitive mobile screens and checkout steps." },
      { step: "03", title: "Development", description: "Build app interface, integrations, and API connections." },
      { step: "04", title: "Launch", description: "Test on real devices and prepare store release." },
      { step: "05", title: "Support", description: "Deliver agreed updates and maintenance." },
    ],
    exclusions: [
      "Android and iOS are not both included in the ₹15,000 starter package.",
      "User authentication, payments, live tracking, backend servers, and admin dashboards require separate quotations.",
      "Google Play ($25 one-time) and Apple Developer ($99/year) account fees are paid directly to the stores.",
    ],
    faqs: [
      { question: "What is included in the ₹15,000 mobile app?", answer: "A single-platform basic business app featuring business profile, product catalogue, contact details, and WhatsApp enquiry integration." },
      { question: "Can you build a complete grocery shopping app for both Android and iOS?", answer: "Yes. Full shopping apps with accounts, payments, order tracking, backend APIs, and dual-platform publishing are quoted based on your exact requirements." },
    ],
    contactServiceValue: "Mobile Application",
  },
  {
    slug: "whatsapp-automation",
    title: "WhatsApp Automation",
    seoTitle: "WhatsApp Business Automation India | Order & Enquiry Flows from ₹4,999",
    seoDescription:
      "Automate customer enquiries, instant replies, and order notifications with WhatsApp Business automation in Kerala and India. Setup starts at ₹4,999.",
    division: "Primary",
    categoryLabel: "Business Automation",
    eyebrow: "Business Automation · WhatsApp",
    headline: "Respond Faster and Automate Orders on WhatsApp",
    summary:
      "Turn WhatsApp into a structured business channel. Automate greetings, product enquiries, order confirmations, payment reminders, and lead handoffs—built cleanly for online sellers, supermarkets, restaurants, and service teams.",
    startingPrice: "₹4,999",
    priceNote:
      "Setup fee only. Meta / WhatsApp Business API conversation charges and third-party BSP subscriptions are billed separately by the provider.",
    iconName: "MessageSquare",
    image: "/images/product-bakery-cakes.jpg",
    imageAlt: "Artisan bakery display representing WhatsApp order notification automation",
    idealFor: ["E-commerce & D2C stores", "Supermarkets & grocery shops", "Bakeries & restaurants", "Service businesses & clinics", "Online Instagram/Facebook sellers"],
    features: [
      { title: "Automated Welcome & FAQs", description: "Reply immediately to timings, delivery areas, price lists, and common questions." },
      { title: "Order Confirmation Alerts", description: "Send instant order received, packed, and dispatched updates to shoppers." },
      { title: "Lead Capture & Qualification", description: "Collect name, item interest, and location before passing hot leads to your team." },
      { title: "Storefront & API Triggers", description: "Connect website forms, e-commerce checkouts, and Google Sheets or CRM webhooks." },
    ],
    deliverables: [
      "Structured WhatsApp automation flow diagram",
      "Configured greeting, menu, and enquiry responses",
      "Webhook connection for form or order alerts",
      "Testing & team usage handoff",
    ],
    process: [
      { step: "01", title: "Map Messages", description: "List frequent customer questions and order triggers." },
      { step: "02", title: "Design Flow", description: "Draft concise menus, templates, and fallback routing." },
      { step: "03", title: "Integrate", description: "Connect WhatsApp setup with your website or store events." },
      { step: "04", title: "Test & Go Live", description: "Run real message checks across common scenarios." },
      { step: "05", title: "Refine", description: "Adjust replies based on agreed support terms." },
    ],
    exclusions: [
      "Official WhatsApp Business API verification and conversation charges are billed directly by Meta/BSP providers.",
      "Bulk promotional messaging requires template approvals and customer opt-in compliance.",
      "Custom ERP/CRM integrations are quoted separately.",
    ],
    faqs: [
      { question: "Are WhatsApp API message charges included in ₹4,999?", answer: "No. ₹4,999 covers HYROPS setup for a standard workflow. Platform subscriptions and per-conversation Meta charges are paid directly to your WhatsApp provider." },
      { question: "Can WhatsApp notifications trigger from my website orders?", answer: "Yes, we can connect checkout or enquiry form events via webhooks to notify both your store team and customers." },
    ],
    contactServiceValue: "WhatsApp Automation",
  },
  {
    slug: "telegram-bot-development",
    title: "Telegram Bot Development",
    seoTitle: "Telegram Bot Development India | Business & Order Bots from ₹4,999",
    seoDescription:
      "Custom Telegram bot development in India for order alerts, product catalogues, customer enquiries, and internal workflow automation starting at ₹4,999.",
    division: "Primary",
    categoryLabel: "Business Automation",
    eyebrow: "Business Automation · Telegram",
    headline: "Instant Order Alerts and Custom Bots on Telegram",
    summary:
      "Build fast, lightweight Telegram bots that alert your staff when new orders arrive, let customers check product details or order status, and automate repetitive tasks without heavy software overhead.",
    startingPrice: "₹4,999",
    priceNote:
      "Standard bot setup starts at ₹4,999. Hosting, external APIs, database backends, and payment integrations are quoted separately where required.",
    iconName: "Bot",
    image: "/images/demo-dashboard.jpg",
    imageAlt: "Workflow automation and order alert dashboard preview",
    idealFor: ["Online store owners & staff teams", "Digital product sellers", "Restaurants & dispatch counters", "Startups needing instant system alerts", "Communities & enquiry desks"],
    features: [
      { title: "Real-Time Admin Alerts", description: "Push new website enquiries, orders, and form submissions straight into your team group." },
      { title: "Interactive Menus & Commands", description: "Guide users with clean button menus for services, pricing, and quick requests." },
      { title: "Order Status Lookup", description: "Allow customers or staff to query order updates directly from the bot." },
      { title: "Custom Webhook Automation", description: "Connect Telegram with e-commerce checkouts, CRMs, or inventory notifications." },
    ],
    deliverables: [
      "Custom Telegram bot created via official BotFather flow",
      "Configured commands, menus, and alert templates",
      "Webhook integration to agreed website/form endpoints",
      "Deployment guide and source handoff",
    ],
    process: [
      { step: "01", title: "Define Commands", description: "Agree on bot commands, user inputs, and alert channels." },
      { step: "02", title: "Build Bot", description: "Implement message flows, buttons, and error handling." },
      { step: "03", title: "Connect APIs", description: "Wire up webhooks from your storefront or enquiry forms." },
      { step: "04", title: "Deploy & Test", description: "Verify live alerts and multi-user behavior." },
      { step: "05", title: "Support", description: "Maintain or extend workflows as needs grow." },
    ],
    exclusions: [
      "Ongoing server hosting and paid external API costs are excluded unless agreed.",
      "Complex database systems or in-bot payment workflows require separate quotations.",
    ],
    faqs: [
      { question: "Does Telegram charge per message like WhatsApp API?", answer: "Telegram's Bot API is generally free for standard messaging volume, though you may still need lightweight server hosting to run your bot continuously." },
    ],
    contactServiceValue: "Telegram Bot",
  },
  {
    slug: "custom-software-development",
    title: "Custom Software",
    seoTitle: "Custom Software Development Kerala | CRM, Inventory & Billing Systems",
    seoDescription:
      "Tailored CRM, ERP, inventory, billing, and custom business workflow software developed by HYROPS in Kerala for growing businesses and startups.",
    division: "Primary",
    categoryLabel: "Software & Systems",
    eyebrow: "Custom Software Engineering",
    headline: "Business Software Built Around Your Exact Workflow",
    summary:
      "When off-the-shelf spreadsheets slow your team down, HYROPS builds focused web applications for CRM tracking, stock inventory, billing, order fulfillment, and multi-branch operations.",
    priceNote: "Every custom software project is scoped and quoted after consultation.",
    iconName: "Layers",
    image: "/images/demo-dashboard.jpg",
    imageAlt: "Custom software admin console and operational dashboard",
    idealFor: ["Distributors & wholesalers", "Multi-branch retail stores", "Clinics & service agencies", "Startups building SaaS products", "Manufacturers managing orders"],
    features: [
      { title: "CRM & Lead Pipelines", description: "Track enquiries, quotations, follow-up dates, and customer notes." },
      { title: "Inventory & Billing", description: "Monitor stock levels, suppliers, invoices, and sales reports." },
      { title: "Order Fulfillment Portals", description: "Manage web, app, and WhatsApp orders in one clean queue." },
      { title: "Role-Based Dashboards", description: "Control access cleanly for owners, managers, and staff." },
    ],
    deliverables: [
      "Scoped functional specification",
      "Responsive web application & database backend",
      "Role-based access & core reporting views",
      "Deployment, testing & team onboarding",
    ],
    process: [
      { step: "01", title: "Discovery", description: "Document current manual steps and reporting goals." },
      { step: "02", title: "Architecture", description: "Design data model, screens, and milestones." },
      { step: "03", title: "Development", description: "Build modules iteratively with live previews." },
      { step: "04", title: "Launch", description: "Migrate agreed data and deploy securely." },
      { step: "05", title: "Support", description: "Provide agreed maintenance and enhancements." },
    ],
    exclusions: ["Hosting, third-party SaaS APIs, SMS/email gateways, and legacy data cleanup are quoted separately."],
    faqs: [
      { question: "How is custom software priced?", answer: "Pricing depends on modules, user roles, integrations, and timeline. We share a clear itemized proposal after understanding your requirements." },
    ],
    contactServiceValue: "Custom Software",
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    seoTitle: "Digital Marketing Services Kerala | Social Media & Google Ads | HYROPS",
    seoDescription:
      "Practical digital marketing, Instagram & Facebook advertising, and Google Ads management for businesses in Kerala and India. Management fees separated from ad budgets.",
    division: "Secondary",
    categoryLabel: "Growth & Marketing",
    eyebrow: "Secondary Service · Digital Marketing",
    headline: "Reach More Customers Once Your Website Is Live",
    summary:
      "Support your online store or website with structured social media management, Meta ads, and Google Ads campaigns tailored for local and regional audiences. Ad platform spend is always billed separately from management fees.",
    iconName: "Megaphone",
    image: "/images/product-natural-cosmetics.jpg",
    imageAlt: "Skincare brand products suitable for social media marketing campaigns",
    idealFor: ["Local shops & supermarkets", "D2C clothing & cosmetics brands", "Restaurants & bakeries", "Service businesses seeking enquiries"],
    features: [
      { title: "Social Media Management", description: "Consistent Instagram and Facebook post scheduling aligned to your catalog." },
      { title: "Facebook & Instagram Ads", description: "Targeted local or product-focused campaigns designed around clear objectives." },
      { title: "Google Ads Management", description: "Search campaigns reaching buyers actively looking for your products." },
      { title: "Performance Reporting", description: "Transparent summaries covering reach, clicks, and enquiry actions." },
    ],
    deliverables: ["Channel strategy & audience setup", "Campaign creation & creative guidance", "Monthly performance review"],
    process: [
      { step: "01", title: "Audit", description: "Review your website, product offer, and target region." },
      { step: "02", title: "Plan", description: "Define ad budget, channels, and messaging." },
      { step: "03", title: "Launch", description: "Deploy campaigns with tracking links." },
      { step: "04", title: "Optimize", description: "Refine targeting based on real response data." },
      { step: "05", title: "Report", description: "Share transparent results and next steps." },
    ],
    exclusions: [
      "Advertising platform budgets (Google Ads / Meta Ads) are billed separately from HYROPS management fees.",
      "We do not guarantee specific lead counts, sales volume, or search rankings.",
    ],
    faqs: [
      { question: "Do you guarantee sales or leads from ads?", answer: "No. Results depend on product pricing, offer strength, competition, landing page quality, and ad budget. We focus on clean setup, accurate tracking, and steady optimization." },
    ],
    contactServiceValue: "Digital Marketing / SEO",
  },
  {
    slug: "seo-services",
    title: "SEO Services",
    seoTitle: "SEO & Local SEO Services Kerala | HYROPS",
    seoDescription:
      "On-page SEO, technical hygiene, and local Google Business Profile optimization for businesses in Kerala and India. Honest practices with no fake ranking guarantees.",
    division: "Secondary",
    categoryLabel: "Growth & Marketing",
    eyebrow: "Secondary Service · SEO",
    headline: "Build Sustainable Search Visibility for Your Website",
    summary:
      "Improve how search engines understand your products, services, and location with clean technical structure, keyword-aligned page copy, and Google Business Profile optimization across Kerala and India.",
    iconName: "Search",
    image: "/images/demo-supermarket.jpg",
    imageAlt: "Supermarket website optimized for local search discovery",
    idealFor: ["Local Kerala businesses", "E-commerce stores", "Clinics & institutes", "Service agencies"],
    features: [
      { title: "On-Page Optimization", description: "Clean page titles, meta descriptions, semantic headings, and internal links." },
      { title: "Local SEO Basics", description: "Consistent business profile info, location context, and Google Maps setup." },
      { title: "Technical SEO Hygiene", description: "Sitemaps, robots rules, canonical URLs, alt text, and mobile usability." },
      { title: "Content Guidance", description: "Helpful topic outlines focused on real buyer questions." },
    ],
    deliverables: ["Baseline SEO & technical audit", "Metadata, schema & internal link improvements", "Progress review & priority checklist"],
    process: [
      { step: "01", title: "Audit", description: "Identify indexing, speed, and metadata gaps." },
      { step: "02", title: "Keywords", description: "Map realistic Kerala and product search terms." },
      { step: "03", title: "Optimize", description: "Update headings, links, schema, and copy." },
      { step: "04", title: "Local Setup", description: "Align Google Business Profile and location signals." },
      { step: "05", title: "Review", description: "Track visibility trends honestly over time." },
    ],
    exclusions: ["We do not guarantee #1 Google rankings or fixed traffic timelines."],
    faqs: [
      { question: "Can you guarantee top placement on Google?", answer: "No ethical SEO partner can guarantee rankings. We follow clean technical, content, and local SEO practices that strengthen discoverability over time." },
    ],
    contactServiceValue: "Digital Marketing / SEO",
  },
  {
    slug: "cloud-solutions",
    title: "Cloud Solutions",
    seoTitle: "Cloud Solutions & Migration | Azure & AWS | HYROPS",
    seoDescription:
      "Secondary enterprise capability: Microsoft Azure and AWS architecture, cloud migration, and infrastructure optimization for software teams and growing companies.",
    division: "Secondary",
    categoryLabel: "Cloud & DevOps",
    eyebrow: "Secondary Service · Cloud Solutions",
    headline: "Reliable Azure & AWS Foundations for Growing Software",
    summary:
      "Alongside our core web, mobile, and automation work, HYROPS supports startups and software teams with Microsoft Azure, AWS setup, cloud migration, cost hygiene, and scalable hosting architecture.",
    iconName: "Cloud",
    image: "/images/demo-dashboard.jpg",
    imageAlt: "Cloud infrastructure overview dashboard",
    idealFor: ["Startups & SaaS teams", "Software companies", "Growing e-commerce backends"],
    features: [
      { title: "Microsoft Azure & AWS", description: "Practical cloud environment setup, networking, and access controls." },
      { title: "Cloud Migration", description: "Carefully planned transitions from legacy servers to managed cloud services." },
      { title: "Infrastructure as Code", description: "Repeatable Terraform templates for safer environment provisioning." },
      { title: "Cost & Security Hygiene", description: "Right-sizing resources, backups, TLS, and least-privilege IAM." },
    ],
    deliverables: ["Architecture review & target setup plan", "Provisioned Azure or AWS environments", "Documentation & team handoff"],
    process: [
      { step: "01", title: "Assess", description: "Review workloads, traffic patterns, and constraints." },
      { step: "02", title: "Design", description: "Map secure network, storage, and compute setup." },
      { step: "03", title: "Implement", description: "Provision infrastructure with clean automation." },
      { step: "04", title: "Validate", description: "Verify backups, access rules, and deployment health." },
      { step: "05", title: "Support", description: "Offer agreed operational guidance." },
    ],
    exclusions: ["Cloud provider consumption bills (Azure / AWS) are paid directly by the client.", "No unverified uptime guarantees outside mutually agreed SLAs."],
    faqs: [{ question: "Do you support both Azure and AWS?", answer: "Yes, we assist teams with Microsoft Azure and AWS workloads based on their application requirements." }],
    contactServiceValue: "Cloud & DevOps",
  },
  {
    slug: "devops-services",
    title: "DevOps Services",
    seoTitle: "DevOps, CI/CD, Kubernetes & Terraform Services | HYROPS",
    seoDescription:
      "Azure DevOps, CI/CD automation, Docker, Kubernetes, and Terraform infrastructure engineering services for software teams.",
    division: "Secondary",
    categoryLabel: "Cloud & DevOps",
    eyebrow: "Secondary Service · DevOps",
    headline: "Faster, Safer Releases With CI/CD and Automation",
    summary:
      "Streamline software delivery with automated build and deployment pipelines across Azure DevOps, GitHub Actions, Docker, Kubernetes, and Terraform.",
    iconName: "Workflow",
    image: "/images/demo-dashboard.jpg",
    imageAlt: "Automated CI/CD and DevOps workflow monitoring",
    idealFor: ["Product engineering teams", "IT companies", "SaaS startups"],
    features: [
      { title: "CI/CD Pipelines", description: "Automated testing, build, and release workflows using Azure DevOps or GitHub Actions." },
      { title: "Containers & Kubernetes", description: "Docker packaging and Kubernetes orchestration aligned to application scale." },
      { title: "Terraform Automation", description: "Version-controlled infrastructure reducing manual configuration drift." },
      { title: "Monitoring Setup", description: "Actionable logging and alert configuration for deployment visibility." },
    ],
    deliverables: ["Automated CI/CD pipeline configuration", "Container / IaC repositories", "Runbook documentation"],
    process: [
      { step: "01", title: "Review", description: "Inspect current repo, build, and release steps." },
      { step: "02", title: "Design", description: "Plan branching, secrets, and deployment stages." },
      { step: "03", title: "Automate", description: "Implement pipelines and IaC scripts." },
      { step: "04", title: "Verify", description: "Test rollback and repeatable deployments." },
      { step: "05", title: "Handover", description: "Document pipelines for your engineering team." },
    ],
    exclusions: ["Cloud and CI/CD runner billing is handled directly by your cloud/repo provider."],
    faqs: [{ question: "Which DevOps tools do you work with?", answer: "We commonly work with Azure DevOps, GitHub Actions, Docker, Kubernetes, and Terraform." }],
    contactServiceValue: "Cloud & DevOps",
  },
  {
    slug: "ai-automation",
    title: "AI & Workflow Automation",
    seoTitle: "AI & Business Workflow Automation | HYROPS",
    seoDescription:
      "Practical business workflow automation, API integrations, WhatsApp/Telegram bots, and tailored automation setups by HYROPS.",
    division: "Secondary",
    categoryLabel: "Business Automation",
    eyebrow: "Automation & Integrations",
    headline: "Reduce Manual Work With Smart Integrations",
    summary:
      "Connect forms, storefronts, messaging apps, and spreadsheets to eliminate repetitive tasks. For instant customer communication, see our dedicated WhatsApp Automation and Telegram Bot services.",
    iconName: "Sparkles",
    image: "/images/demo-dashboard.jpg",
    imageAlt: "Business workflow automation overview",
    idealFor: ["Online stores", "Growing SMEs", "Operations teams"],
    features: [
      { title: "WhatsApp & Telegram Flows", description: "Customer enquiry automation and instant staff order notifications." },
      { title: "API & Webhook Sync", description: "Connect payment gateways, CRMs, spreadsheets, and email notifications." },
      { title: "Custom Automation Scripts", description: "Replace repetitive manual reporting and data movement." },
    ],
    deliverables: ["Workflow map & integration setup", "Connected webhook/API automations", "Testing & documentation"],
    process: [
      { step: "01", title: "Map", description: "Identify repetitive tasks worth automating." },
      { step: "02", title: "Design", description: "Plan triggers, data fields, and error handling." },
      { step: "03", title: "Build", description: "Implement connected APIs or bots." },
      { step: "04", title: "Test", description: "Verify end-to-end reliability." },
      { step: "05", title: "Support", description: "Maintain workflows per agreement." },
    ],
    faqs: [{ question: "Where should I start if I just need WhatsApp alerts?", answer: "Explore our WhatsApp Automation or Telegram Bot Development services starting at ₹4,999." }],
    contactServiceValue: "WhatsApp Automation",
  },
  {
    slug: "cloud-devops",
    title: "Cloud & DevOps",
    seoTitle: "Cloud & DevOps Services | Azure, AWS, Kubernetes & CI/CD | HYROPS",
    seoDescription:
      "Microsoft Azure, AWS, Kubernetes, CI/CD automation, Terraform, and cloud migration services offered as secondary engineering capabilities by HYROPS.",
    division: "Secondary",
    categoryLabel: "Cloud & DevOps",
    eyebrow: "Secondary Service · Cloud & DevOps",
    headline: "Cloud Architecture & DevOps Engineering When You Scale",
    summary:
      "Dedicated Azure, AWS, CI/CD, Kubernetes, Terraform, and cloud migration support for startups, SaaS companies, and software engineering teams.",
    iconName: "Cloud",
    image: "/images/demo-dashboard.jpg",
    imageAlt: "Cloud and DevOps engineering monitoring interface",
    idealFor: ["SaaS startups", "IT companies", "Software teams"],
    features: [
      { title: "Microsoft Azure & AWS", description: "Cloud infrastructure setup, security hygiene, and migration." },
      { title: "CI/CD Automation", description: "Automated build, test, and deployment pipelines." },
      { title: "Kubernetes & Docker", description: "Containerized workload orchestration and scaling." },
      { title: "Terraform IaC", description: "Repeatable, version-controlled infrastructure provisioning." },
    ],
    deliverables: ["Cloud & DevOps implementation plan", "Configured pipelines and infrastructure templates", "Operational handoff documentation"],
    process: [
      { step: "01", title: "Assess", description: "Understand workloads and release bottlenecks." },
      { step: "02", title: "Architect", description: "Define secure cloud and CI/CD structure." },
      { step: "03", title: "Build", description: "Implement automation and infrastructure." },
      { step: "04", title: "Validate", description: "Test deployments and recovery steps." },
      { step: "05", title: "Support", description: "Assist per agreed engagement scope." },
    ],
    exclusions: ["Direct cloud consumption bills are paid by the client.", "No unverified uptime guarantees outside mutually signed SLAs."],
    faqs: [{ question: "Do you offer separate Cloud Solutions and DevOps pages?", answer: "Yes—visit Cloud Solutions for Azure/AWS & migration, or DevOps Services for CI/CD, Kubernetes, and Terraform." }],
    contactServiceValue: "Cloud & DevOps",
  },
];

export const digitalMarketingServices = [
  { title: "SEO", description: "Clean on-page optimization, metadata, and technical hygiene." },
  { title: "Local SEO", description: "Google Business Profile and local search visibility across Kerala." },
  { title: "Social Media Management", description: "Consistent Facebook and Instagram content aligned to products." },
  { title: "Facebook & Instagram Ads", description: "Audience-targeted campaigns with separate ad platform spend." },
  { title: "Google Ads", description: "Search campaigns connecting active buyers to your offer." },
  { title: "Content & Creative Direction", description: "Product-focused copy and post planning for campaigns." },
];

export const localMarketingTargets = [
  "Supermarkets",
  "Grocery Shops",
  "Restaurants",
  "Bakeries",
  "Textile Shops",
  "Cosmetics Brands",
  "Clinics",
  "Retail Stores",
];

export const cloudDevOpsCapabilities = [
  { title: "Microsoft Azure", description: "App hosting, networking, IAM, and cloud hygiene." },
  { title: "AWS", description: "Compute, storage, RDS, and deployment setups." },
  { title: "Azure DevOps & CI/CD", description: "Automated build and release pipelines." },
  { title: "Kubernetes & Docker", description: "Containerized application deployment." },
  { title: "Terraform", description: "Repeatable infrastructure as code." },
  { title: "Cloud Migration", description: "Planned transition from legacy servers." },
];
