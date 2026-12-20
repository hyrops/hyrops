export interface BusinessCategoryCard {
  id: string;
  title: string;
  description: string;
  recommendedServices: string[];
  href: string;
  iconName:
    | "ShoppingCart"
    | "Store"
    | "UtensilsCrossed"
    | "Croissant"
    | "Shirt"
    | "Pill"
    | "Stethoscope"
    | "ShoppingBag"
    | "GraduationCap"
    | "Briefcase";
}

export interface SolutionSubpageData {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  headline: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  challenges: string[];
  recommendedPackage: {
    name: string;
    note: string;
    ctaLabel: string;
    serviceQuery: string;
  };
  features: { title: string; description: string }[];
  servicesIncluded: string[];
  faqs: { question: string; answer: string }[];
}

export interface PortfolioProject {
  id: string;
  title: string;
  category:
    | "Business Websites"
    | "E-commerce Websites"
    | "Mobile Applications"
    | "Custom Software"
    | "Digital Marketing"
    | "Cloud & DevOps";
  description: string;
  technologies: string[];
  image?: string;
  imageAlt: string;
  demoLabel: string;
  highlights: string[];
  liveDemoUrl?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface BlogArticle {
  id: string;
  category: string;
  title: string;
  summary: string;
  date: string;
  readTime: string;
  author: string;
  tags: string[];
  featured?: boolean;
  relatedServiceHref: string;
}

export const businessCategories: BusinessCategoryCard[] = [
  {
    id: "supermarkets",
    title: "Supermarkets",
    description:
      "Take your supermarket online with a professional website, product catalogue, WhatsApp ordering and customer-friendly digital experience.",
    recommendedServices: ["Website", "Catalogue", "WhatsApp Ordering", "Local SEO"],
    href: "/solutions/supermarkets",
    iconName: "ShoppingCart",
  },
  {
    id: "grocery-stores",
    title: "Grocery Shops",
    description:
      "Help neighborhood families browse daily essentials, check offers, and send quick grocery lists directly over WhatsApp.",
    recommendedServices: ["Starter Website", "WhatsApp Integration", "Google Maps"],
    href: "/solutions/grocery-stores",
    iconName: "Store",
  },
  {
    id: "restaurants",
    title: "Restaurants",
    description:
      "Showcase your menu, dining ambience, location directions, and online enquiry or table booking flow cleanly on mobile.",
    recommendedServices: ["Menu Website", "Local SEO", "Instagram Marketing"],
    href: "/solutions/restaurants",
    iconName: "UtensilsCrossed",
  },
  {
    id: "bakeries",
    title: "Bakeries",
    description:
      "Display cakes, snacks, and seasonal specials with crisp photography and instant WhatsApp order requests for custom cakes.",
    recommendedServices: ["Product Catalogue", "WhatsApp Enquiries", "Social Media"],
    href: "/solutions/retail-business",
    iconName: "Croissant",
  },
  {
    id: "textile-shops",
    title: "Textile Shops",
    description:
      "Bring seasonal collections and festive apparel online with organized galleries, e-commerce options, and targeted social ads.",
    recommendedServices: ["E-commerce", "Instagram Ads", "Product Catalogue"],
    href: "/solutions/retail-business",
    iconName: "Shirt",
  },
  {
    id: "medical-shops",
    title: "Medical Shops",
    description:
      "Build local trust with accurate store hours, location maps, service information, and simple prescription enquiry contact options.",
    recommendedServices: ["Business Website", "Google Business Profile", "Maps"],
    href: "/solutions/clinics",
    iconName: "Pill",
  },
  {
    id: "clinics",
    title: "Clinics",
    description:
      "Make it effortless for patients to view doctors, clinic timings, departments, and contact details from their smartphones.",
    recommendedServices: ["Clinic Website", "Appointment Form", "Local SEO"],
    href: "/solutions/clinics",
    iconName: "Stethoscope",
  },
  {
    id: "retail-stores",
    title: "Retail Stores",
    description:
      "Connect your physical shop with online buyers using product showcases, billing software, inventory tracking, and promotions.",
    recommendedServices: ["E-commerce", "Inventory System", "Google Ads"],
    href: "/solutions/retail-business",
    iconName: "ShoppingBag",
  },
  {
    id: "educational-institutions",
    title: "Educational Institutions",
    description:
      "Present courses, admissions details, campus highlights, and enquiry forms clearly for students and parents.",
    recommendedServices: ["Institution Website", "Management Software", "SEO"],
    href: "/services/website-development",
    iconName: "GraduationCap",
  },
  {
    id: "service-businesses",
    title: "Service Businesses",
    description:
      "Generate consistent enquiries with a trustworthy website, clear service descriptions, CRM tracking, and local search visibility.",
    recommendedServices: ["Business Website", "CRM System", "Digital Marketing"],
    href: "/solutions/crm",
    iconName: "Briefcase",
  },
];

export const solutionSubpages: SolutionSubpageData[] = [
  {
    slug: "supermarkets",
    title: "Supermarket Digital Solutions",
    seoTitle: "Website Development for Supermarkets | HYROPS Kerala",
    seoDescription:
      "Take your supermarket online with a mobile-friendly website, product catalogue, WhatsApp ordering, Google Maps, and local SEO by HYROPS.",
    eyebrow: "Business Solution",
    headline: "Bring Your Supermarket Online for Local Shoppers",
    summary:
      "Give customers a fast, organized way to explore categories, check store timings and offers, and place quick WhatsApp or online orders directly from their phone.",
    image: "/images/demo-supermarket.jpg",
    imageAlt: "Supermarket website catalogue preview on laptop and mobile phone",
    challenges: [
      "Customers call repeatedly just to check product availability or delivery timing.",
      "Competitors appear first on Google Maps and local mobile searches.",
      "Weekly offers and festive combos are hard to share neatly beyond printed flyers.",
    ],
    recommendedPackage: {
      name: "Business Website (₹7,999) or Custom E-commerce",
      note: "Start with a catalogue + WhatsApp ordering website, or request a custom quote for full online checkout and inventory integration.",
      ctaLabel: "Discuss Supermarket Solution",
      serviceQuery: "Business Website",
    },
    features: [
      { title: "Category Product Catalogue", description: "Group fresh produce, groceries, dairy, beverages, and household essentials clearly." },
      { title: "WhatsApp Ordering Flow", description: "Let shoppers send product lists or quick orders straight to your store counter." },
      { title: "Offer Highlights Section", description: "Display weekend deals, combo packs, and seasonal announcements cleanly." },
      { title: "Location & Local SEO", description: "Google Maps directions, store hours, and local search basics for your area." },
    ],
    servicesIncluded: [
      "Website Development",
      "E-commerce Upgrade Option",
      "Inventory Management Option",
      "Local SEO & Google Business Profile",
    ],
    faqs: [
      {
        question: "Can we start simple without a full payment gateway?",
        answer: "Yes. Many supermarkets launch with a clean product catalogue and WhatsApp ordering first, then upgrade to online checkout when ready.",
      },
    ],
  },
  {
    slug: "grocery-stores",
    title: "Grocery Store Solutions",
    seoTitle: "Grocery Store Website & WhatsApp Ordering | HYROPS",
    seoDescription:
      "Affordable digital presence for neighborhood grocery stores in Kerala with Starter Website packages, product highlights, and WhatsApp order enquiries.",
    eyebrow: "Business Solution",
    headline: "Make Ordering Simple for Your Neighborhood Customers",
    summary:
      "Even a compact local grocery shop can look professional online. Help regular customers view essentials, find your store on maps, and message grocery lists quickly.",
    image: "/images/demo-supermarket.jpg",
    imageAlt: "Grocery store online catalogue on laptop and smartphone",
    challenges: [
      "Limited time to manage complicated e-commerce software.",
      "Customers prefer messaging simple lists on WhatsApp instead of long forms.",
      "New residents nearby cannot find your shop easily online.",
    ],
    recommendedPackage: {
      name: "Starter Website (₹6,999)",
      note: "Includes up to 5 pages, WhatsApp integration, Google Maps, SSL, and 1-year domain & hosting (renewals apply after year 1).",
      ctaLabel: "Get Grocery Store Website",
      serviceQuery: "Business Website",
    },
    features: [
      { title: "One-Tap WhatsApp Enquiries", description: "Shoppers send grocery lists directly to your store WhatsApp number." },
      { title: "Mobile-First Product View", description: "Designed for fast reading on budget and mid-range smartphones." },
      { title: "Directions & Store Timings", description: "Built-in Google Maps and clear delivery area details." },
      { title: "Upgradeable Later", description: "Expand to a larger catalogue, billing software, or mobile app when business grows." },
    ],
    servicesIncluded: [
      "Starter Website",
      "WhatsApp Integration",
      "Google Maps & Basic Local SEO",
      "Optional Mobile App",
    ],
    faqs: [
      {
        question: "How easy is it for customers to use on mobile?",
        answer: "Every layout is tested on narrow smartphone screens so customers can tap WhatsApp or directions immediately.",
      },
    ],
  },
  {
    slug: "restaurants",
    title: "Restaurant & Cafe Solutions",
    seoTitle: "Restaurant Website & Digital Marketing Solutions | HYROPS",
    seoDescription:
      "Modern restaurant and cafe websites with digital menus, WhatsApp enquiries, Google Maps directions, and local Instagram & Facebook marketing.",
    eyebrow: "Business Solution",
    headline: "Turn Local Searches Into Dining Tables and Direct Orders",
    summary:
      "Present your menu cleanly, highlight signature dishes, share table booking or takeaway enquiries, and promote seasonal specials across Instagram and Google.",
    image: "/images/demo-restaurant.jpg",
    imageAlt: "Modern restaurant website and reservation interface preview",
    challenges: [
      "Heavy PDF menus are slow and awkward to pinch-zoom on smartphones.",
      "Dependence on third-party apps reduces direct customer relationships.",
      "Diners checking Google Maps need up-to-date hours, menu highlights, and contact links.",
    ],
    recommendedPackage: {
      name: "Business Website (₹7,999) + Optional Marketing",
      note: "Menu website with WhatsApp & Maps included; social media marketing and Google Ads are quoted separately.",
      ctaLabel: "Plan Restaurant Website",
      serviceQuery: "Business Website",
    },
    features: [
      { title: "Mobile-Friendly Menu Pages", description: "Readable dish categories, dietary indicators, and clear pricing without awkward PDFs." },
      { title: "Direct Takeaway & Event Enquiries", description: "Route catering requests, party bookings, and direct orders via WhatsApp or form." },
      { title: "Google Maps & Directions", description: "Make parking details, branch timings, and directions easy to find." },
      { title: "Social Media Promotion", description: "Optional Instagram and Facebook campaign support for local diners." },
    ],
    servicesIncluded: [
      "Responsive Menu Website",
      "WhatsApp & Reservation Enquiry Form",
      "Google Business Profile Optimization",
      "Instagram & Facebook Marketing Option",
    ],
    faqs: [
      {
        question: "Can we display catering or bulk order enquiry options?",
        answer: "Yes. We can add dedicated enquiry forms for party bookings, corporate lunches, or festive catering.",
      },
    ],
  },
  {
    slug: "retail-business",
    title: "Retail, Bakery & Textile Solutions",
    seoTitle: "Website & E-commerce Solutions for Retail Shops | HYROPS",
    seoDescription:
      "Digital storefronts, product catalogues, billing software, inventory tracking, and social media marketing for retail stores, bakeries, and textile shops.",
    eyebrow: "Business Solution",
    headline: "Showcase Your Products Beyond Walk-In Foot Traffic",
    summary:
      "Help textile boutiques, bakeries, and specialty retail shops reach nearby and out-of-town customers with clean online catalogues, optional e-commerce, and organized inventory.",
    image: "/images/demo-ecommerce.jpg",
    imageAlt: "Retail clothing e-commerce website mockup on tablet and smartphone",
    challenges: [
      "Seasonal launches and festive offers only reach people who walk past the shop.",
      "Manual stock notes make it difficult to track sizes, colors, or fast-moving items.",
      "Responding to identical price and availability messages takes staff time.",
    ],
    recommendedPackage: {
      name: "Business Website (₹7,999) or Custom E-commerce",
      note: "Choose a showcase catalogue website or request a custom quote for online checkout, inventory, and billing.",
      ctaLabel: "Explore Retail Setup",
      serviceQuery: "E-commerce Website",
    },
    features: [
      { title: "Organized Collections", description: "Sort apparel, baked goods, or retail lines clearly by category and occasion." },
      { title: "Custom E-commerce Option", description: "Add shopping cart, online payments, and order tracking when ready." },
      { title: "Inventory & Billing Add-ons", description: "Connect operations with custom stock tracking and invoice software." },
      { title: "Promotional Campaigns", description: "Optional Meta and Google Ads management to highlight festive collections." },
    ],
    servicesIncluded: [
      "Catalogue or E-commerce Website",
      "WhatsApp Product Enquiries",
      "Inventory & Billing Software Options",
      "Social Media Advertising Option",
    ],
    faqs: [
      {
        question: "Can bakeries take custom cake order requests online?",
        answer: "Yes. Customers can select flavours or designs and send event date and weight requirements via form or WhatsApp.",
      },
    ],
  },
  {
    slug: "clinics",
    title: "Clinic & Medical Shop Solutions",
    seoTitle: "Clinic & Healthcare Website Development Kerala | HYROPS",
    seoDescription:
      "Trustworthy, accessible websites, appointment enquiry forms, local SEO, and optional management software for clinics and medical shops.",
    eyebrow: "Business Solution",
    headline: "Help Patients Find Accurate Information Quickly",
    summary:
      "Give patients a calm, reliable online experience with doctor profiles, clinic timings, department listings, Google Maps directions, and easy appointment enquiries.",
    challenges: [
      "Patients struggle to verify clinic hours, available doctors, or phone numbers online.",
      "Appointment enquiries happen informally across scattered calls and messages.",
      "Local search listings are incomplete or inconsistent.",
    ],
    recommendedPackage: {
      name: "Business Website (₹7,999) or Custom Clinic Software",
      note: "Appointment enquiry website included in Business scope; full hospital/clinic management portals are quoted separately.",
      ctaLabel: "Discuss Clinic Solution",
      serviceQuery: "Business Website",
    },
    features: [
      { title: "Doctor & Department Directory", description: "Present qualifications, specialties, and consultation timings clearly." },
      { title: "Appointment Enquiry Forms", description: "Capture patient name, preferred day, and contact number securely." },
      { title: "Google Maps & Directions", description: "Clear clinic location, landmark notes, and direct contact links." },
      { title: "Hospital / Clinic Software Option", description: "Custom web dashboards for patient records, billing, and schedules when required." },
    ],
    servicesIncluded: [
      "Clinic or Pharmacy Website",
      "Appointment Enquiry Workflow",
      "Local SEO & Google Business Profile",
      "Optional Clinic Management Software",
    ],
    faqs: [
      {
        question: "Can we include multiple clinic branches on one website?",
        answer: "Yes. Additional branch pages can be added with separate timings, maps, and contact options.",
      },
    ],
  },
  {
    slug: "crm",
    title: "Custom CRM Solutions",
    seoTitle: "Custom CRM Software Development Kerala | HYROPS",
    seoDescription:
      "Tailored CRM development to track leads, follow-ups, customer records, quotations, and sales pipelines without bloated unused features.",
    eyebrow: "Business Solution",
    headline: "Keep Every Lead, Follow-Up, and Customer Note Organized",
    summary:
      "Replace scattered spreadsheets and missed messages with a straightforward CRM built specifically around how your sales and service team works.",
    image: "/images/demo-dashboard.jpg",
    imageAlt: "Custom CRM dashboard interface on a studio monitor",
    challenges: [
      "Leads arriving from website forms, phone calls, and WhatsApp get forgotten.",
      "No clear view of pending quotations or overdue customer follow-ups.",
      "Off-the-shelf CRM subscriptions become expensive and overly complex for small teams.",
    ],
    recommendedPackage: {
      name: "Requirement-Based Custom Quotation",
      note: "Designed around your user count, pipeline stages, roles, and reporting needs.",
      ctaLabel: "Request CRM Proposal",
      serviceQuery: "CRM / ERP",
    },
    features: [
      { title: "Lead & Pipeline Management", description: "Move enquiries clearly from new lead through proposal, negotiation, and won/lost." },
      { title: "Follow-Up Reminders", description: "Track scheduled calls, site visits, and quote follow-ups per team member." },
      { title: "Customer History Timeline", description: "View previous notes, quotations, and service records in one screen." },
      { title: "Role-Based Access & Reports", description: "Control visibility for staff vs. managers with simple exportable summaries." },
    ],
    servicesIncluded: [
      "Workflow Discovery",
      "Custom Web CRM Interface",
      "Website Form Integration",
      "Cloud Hosting Setup & Support Options",
    ],
    faqs: [
      {
        question: "Can website contact enquiries flow directly into our CRM?",
        answer: "Yes. Custom CRM builds can receive leads automatically from your website forms.",
      },
    ],
  },
  {
    slug: "inventory-management",
    title: "Inventory Management Solutions",
    seoTitle: "Custom Inventory Management Software | HYROPS",
    seoDescription:
      "Custom inventory management and billing software to monitor stock levels, suppliers, purchase entries, and low-stock alerts across stores and warehouses.",
    eyebrow: "Business Solution",
    headline: "Know What Is in Stock Before You Run Out",
    summary:
      "Track products, supplier purchases, sales deductions, and low-stock alerts through a clean browser-based system designed for supermarkets, retail shops, and distributors.",
    image: "/images/demo-dashboard.jpg",
    imageAlt: "Inventory analytics and stock tracking dashboard screen",
    challenges: [
      "Stockouts on popular items lead to missed sales.",
      "Manual registers take hours to reconcile at month-end.",
      "Multi-branch businesses lack a shared real-time view of inventory.",
    ],
    recommendedPackage: {
      name: "Requirement-Based Custom Quotation",
      note: "Scoped by number of items, branches, billing integration, and barcode requirements.",
      ctaLabel: "Discuss Inventory System",
      serviceQuery: "Custom Software",
    },
    features: [
      { title: "Stock In / Stock Out Ledger", description: "Record purchases, sales, returns, and adjustments cleanly with timestamps." },
      { title: "Low-Stock Alerts", description: "Highlight items approaching reorder level so purchasing happens on time." },
      { title: "Supplier & Billing Support", description: "Link vendor details, purchase records, and basic invoice generation." },
      { title: "Summary Reports", description: "Export clear daily and monthly stock summaries for accounting review." },
    ],
    servicesIncluded: [
      "Custom Inventory Web App",
      "User Roles & Branch Support",
      "Optional Billing Module",
      "Training & Deployment Support",
    ],
    faqs: [
      {
        question: "Can the inventory system be accessed from multiple computers or branches?",
        answer: "Yes. Because it is built as a cloud-ready web application, authorized staff can sign in securely from supported devices.",
      },
    ],
  },
];

export function getSolutionBySlug(slug: string): SolutionSubpageData | undefined {
  return solutionSubpages.find((sol) => sol.slug === slug);
}

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "supermarket-demo",
    title: "Supermarket Website Demo",
    category: "Business Websites",
    description:
      "Demonstration storefront showing product categories, weekly offers, store directions, and WhatsApp grocery list ordering for local supermarkets.",
    technologies: ["Next.js", "Tailwind CSS", "WhatsApp Link", "Google Maps"],
    image: "/images/demo-supermarket.jpg",
    imageAlt: "Supermarket Website Demo shown on laptop and mobile",
    demoLabel: "Demo Project",
    highlights: ["Category browsing", "Mobile-first layout", "WhatsApp ordering CTA"],
  },
  {
    id: "restaurant-demo",
    title: "Restaurant Website Demo",
    category: "Business Websites",
    description:
      "Demonstration hospitality website featuring structured menus, table reservation enquiries, gallery highlights, and mobile directions.",
    technologies: ["Next.js", "TypeScript", "Responsive Menu", "Enquiry Form"],
    image: "/images/demo-restaurant.jpg",
    imageAlt: "Restaurant Website Demo displayed on laptop and phone",
    demoLabel: "Demo Project",
    highlights: ["Readable digital menu", "Reservation enquiry", "Local SEO structure"],
  },
  {
    id: "grocery-demo",
    title: "Grocery Store Website Demo",
    category: "Business Websites",
    description:
      "Demonstration starter website tailored for neighborhood grocery shops with essential item listings, timings, and direct messaging.",
    technologies: ["Responsive Web", "WhatsApp Integration", "Basic SEO", "SSL"],
    image: "/images/demo-supermarket.jpg",
    imageAlt: "Grocery Store Website Demo preview",
    demoLabel: "Demo Project",
    highlights: ["Starter package blueprint", "Simple mobile navigation", "Quick contact flow"],
  },
  {
    id: "clothing-ecommerce-demo",
    title: "Clothing Store E-commerce Demo",
    category: "E-commerce Websites",
    description:
      "Demonstration apparel storefront displaying collection grids, size/variant UI patterns, mobile shopping cart layout, and clean checkout flow.",
    technologies: ["Next.js", "Tailwind CSS", "Cart Flow", "Product Filters"],
    image: "/images/demo-ecommerce.jpg",
    imageAlt: "Clothing Store E-commerce Demo on tablet and phone",
    demoLabel: "Demo Project",
    highlights: ["Collection filtering", "Mobile storefront UX", "Checkout-ready design"],
  },
  {
    id: "mobile-app-demo",
    title: "Business Mobile App Demo",
    category: "Mobile Applications",
    description:
      "Demonstration concept illustrating the ₹15,000 starter business app flow: business profile, product catalogue, contact details, and WhatsApp enquiries.",
    technologies: ["Mobile UI", "Catalogue Screens", "WhatsApp Flow", "Responsive UX"],
    image: "/images/hero-ecosystem.jpg",
    imageAlt: "Business Mobile App Demo shown across modern devices",
    demoLabel: "Demo Project",
    highlights: ["Clean tab navigation", "Catalogue browsing", "Direct customer enquiry"],
  },
  {
    id: "admin-dashboard-demo",
    title: "Admin Dashboard Demo",
    category: "Custom Software",
    description:
      "Demonstration operations dashboard illustrating sales summaries, stock alerts, lead status tracking, and structured data tables for custom software.",
    technologies: ["React", "TypeScript", "Charts", "Role-Based UI"],
    image: "/images/demo-dashboard.jpg",
    imageAlt: "Admin Dashboard Demo on a desktop monitor",
    demoLabel: "Demo Project",
    highlights: ["Metrics & trend charts", "Filterable records", "Clean navy interface"],
  },
];

export const portfolioCategories = [
  "All",
  "Business Websites",
  "E-commerce Websites",
  "Mobile Applications",
  "Custom Software",
  "Digital Marketing",
  "Cloud & DevOps",
] as const;

export const workflowSteps = [
  {
    step: "01",
    title: "Consultation",
    description: "Understand the customer's business and requirements.",
  },
  {
    step: "02",
    title: "Planning & Proposal",
    description: "Prepare scope, features, delivery timeline and pricing.",
  },
  {
    step: "03",
    title: "Development & Review",
    description: "Build the solution and share progress.",
  },
  {
    step: "04",
    title: "Launch & Support",
    description: "Deploy the solution and provide agreed support.",
  },
];

export const whyChooseHyropsItems = [
  {
    title: "Affordable Digital Solutions",
    description: "Clear starter pricing for small businesses alongside scoped quotations for growing teams.",
  },
  {
    title: "Multiple Services Under One Company",
    description: "Work with one partner across websites, mobile apps, software, marketing, and cloud infrastructure.",
  },
  {
    title: "Modern Technology Stack",
    description: "Built with proven web frameworks, mobile technologies, and dependable cloud platforms.",
  },
  {
    title: "Business-Focused Development",
    description: "Every page and workflow is structured around enquiries, usability, and operational clarity.",
  },
  {
    title: "Transparent Project Scope",
    description: "Inclusions, exclusions, ad budgets, and renewal terms are explained clearly upfront.",
  },
  {
    title: "Responsive Website Design",
    description: "Optimized for Android smartphones, iPhones, tablets, laptops, and wide desktop screens.",
  },
  {
    title: "Technical Support Options",
    description: "Flexible post-launch maintenance and DevOps support agreements tailored to your needs.",
  },
  {
    title: "Scalable Software Solutions",
    description: "Start with a focused launch today and expand modules or infrastructure as your business grows.",
  },
];

export const homeFaqItems: FAQItem[] = [
  {
    question: "How much does a business website cost?",
    answer:
      "HYROPS offers a Starter Website package at ₹6,999 and a Business Website package at ₹7,999. E-commerce stores, custom backends, payment gateways, and extra pages are quoted separately based on your requirements.",
  },
  {
    question: "Does the ₹6,999 package include hosting?",
    answer:
      "Yes. Both the ₹6,999 Starter Website and ₹7,999 Business Website include one year of web hosting and SSL configuration. Renewal charges apply after the first year.",
  },
  {
    question: "Is the domain included for one year?",
    answer:
      "Yes, one-year standard domain registration is included, subject to domain name availability at the time of registration.",
  },
  {
    question: "What are the renewal charges?",
    answer:
      "Renewal charges apply annually after the first year to cover domain registration, hosting, and SSL renewal. Exact renewal pricing depends on your domain extension and hosting plan and is shared transparently in your proposal.",
  },
  {
    question: "Can I update my website later?",
    answer:
      "Yes. You can request content updates, additional pages, or future upgrades such as e-commerce checkout or custom admin panels under a separate quotation or maintenance option.",
  },
  {
    question: "Do you develop Android applications?",
    answer:
      "Yes. We develop Android applications ranging from limited-scope Basic Business Apps (starting at ₹15,000) to custom ordering and backend-connected apps.",
  },
  {
    question: "Do you develop iOS applications?",
    answer:
      "Yes. We develop iOS and cross-platform mobile applications. Note that Android and iOS apps are not both included in the ₹15,000 basic starter package; multi-platform builds are quoted separately.",
  },
  {
    question: "Can I receive online orders through my website?",
    answer:
      "Yes. Starter and Business websites include WhatsApp integration so customers can send quick order enquiries. Full e-commerce carts with online payment gateways and order tracking are available as separately quoted projects.",
  },
  {
    question: "Do you provide digital marketing?",
    answer:
      "Yes. HYROPS offers SEO, Local SEO, Google Business Profile optimization, social media management, Instagram and Facebook marketing, content marketing, graphic design, and lead generation services.",
  },
  {
    question: "Do you manage Google Ads?",
    answer:
      "Yes. We set up, manage, and report on Google Ads campaigns. Agency management fees are always kept separate from the advertising budget you pay directly to Google.",
  },
  {
    question: "Can you build custom CRM software?",
    answer:
      "Yes. We design requirement-based CRM, ERP, billing, inventory, school, hospital, and HR management systems tailored to your business workflow.",
  },
  {
    question: "Do you provide monthly cloud support?",
    answer:
      "Yes. We offer ongoing Cloud and DevOps support options for Azure, AWS, CI/CD pipelines, Kubernetes, and infrastructure automation with scope and hours defined in your agreement.",
  },
  {
    question: "How can I request a quotation?",
    answer:
      "Submit your project details through our Contact page enquiry form or message HYROPS on WhatsApp (once configured). We will review your scope and share a clear proposal.",
  },
];

export const blogArticles: BlogArticle[] = [
  {
    id: "small-business-website-guide-kerala",
    category: "Web & Mobile",
    title: "What Small Businesses in Kerala Should Check Before Building a Website",
    summary:
      "A practical checklist covering mobile speed, WhatsApp enquiries, Google Maps setup, domain ownership, and understanding annual renewal costs clearly.",
    date: "August 2026",
    readTime: "6 min read",
    author: "HYROPS Web Team",
    tags: ["Kerala", "Business Website", "Local Business", "Checklist"],
    featured: true,
    relatedServiceHref: "/services/website-development",
  },
  {
    id: "supermarket-whatsapp-ordering-guide",
    category: "Business Solutions",
    title: "How Supermarkets Can Start Taking Online Orders Without Complex Software",
    summary:
      "Compare starting with a structured catalogue and WhatsApp ordering flow versus launching a full e-commerce checkout platform.",
    date: "July 2026",
    readTime: "5 min read",
    author: "HYROPS Solutions Team",
    tags: ["Supermarkets", "Grocery", "WhatsApp Ordering", "Catalogue"],
    relatedServiceHref: "/solutions/supermarkets",
  },
  {
    id: "local-seo-google-business-profile",
    category: "Digital Marketing",
    title: "Local SEO Fundamentals for Shops, Clinics, and Restaurants",
    summary:
      "Learn how accurate Google Business Profile details, clear location pages, and genuine customer questions help nearby shoppers discover your business.",
    date: "June 2026",
    readTime: "7 min read",
    author: "HYROPS Marketing Team",
    tags: ["Local SEO", "Google Business", "Kerala", "Marketing"],
    relatedServiceHref: "/services/seo-services",
  },
  {
    id: "custom-crm-vs-spreadsheets",
    category: "Custom Software",
    title: "When to Move From Spreadsheets to a Custom CRM or Inventory System",
    summary:
      "Practical signs that manual tracking is slowing down follow-ups or stock accuracy, and how to scope a focused first version.",
    date: "May 2026",
    readTime: "6 min read",
    author: "HYROPS Engineering Team",
    tags: ["CRM", "Inventory", "Custom Software", "Operations"],
    relatedServiceHref: "/solutions/crm",
  },
  {
    id: "azure-devops-cicd-basics",
    category: "Cloud & DevOps",
    title: "Building Repeatable CI/CD Pipelines With Azure DevOps and Terraform",
    summary:
      "An architectural overview of separating environments, validating pull requests, and provisioning cloud resources consistently with Infrastructure as Code.",
    date: "April 2026",
    readTime: "8 min read",
    author: "HYROPS Cloud Team",
    tags: ["Azure DevOps", "Terraform", "CI/CD", "Cloud"],
    relatedServiceHref: "/services/cloud-devops",
  },
  {
    id: "practical-google-ads-budgeting",
    category: "Digital Marketing",
    title: "Understanding Agency Management Fees vs. Ad Spend in Google Ads",
    summary:
      "How transparent budgeting works for paid search and social campaigns so small businesses stay in complete control of advertising costs.",
    date: "March 2026",
    readTime: "5 min read",
    author: "HYROPS Marketing Team",
    tags: ["Google Ads", "Budgeting", "Lead Generation", "Transparency"],
    relatedServiceHref: "/services/digital-marketing",
  },
];
