export interface BusinessCategoryCard {
  id: string;
  title: string;
  description: string;
  recommendedServices: string[];
  href: string;
}

export interface EcommerceIndustryCard {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  highlight: string;
  href: string;
}

export interface SolutionSubpageData {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  headline: string;
  summary: string;
  image: string;
  imageAlt: string;
  challenges: string[];
  recommendedPackage: {
    name: string;
    note: string;
    ctaLabel: string;
    serviceQuery: string;
  };
  features: { title: string; description: string }[];
  faqs: { question: string; answer: string }[];
}

export interface PortfolioProject {
  id: string;
  title: string;
  category:
    | "Websites"
    | "E-commerce"
    | "Mobile Applications"
    | "CRM"
    | "Business Software"
    | "Digital Marketing"
    | "Event Websites";
  description: string;
  technologies: string[];
  image: string;
  imageAlt: string;
  demoLabel: string;
  features: string[];
  previewAccent: string;
}

export interface DemoStoreProduct {
  id: string;
  name: string;
  category: "Groceries" | "Food & Spices" | "Apparel" | "Skincare" | "Bakery";
  price: number;
  unit: string;
  description: string;
  image: string;
  imageAlt: string;
  stockNote: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const demoStoreProducts: DemoStoreProduct[] = [
  {
    id: "wayanad-cardamom",
    name: "Wayanad Green Cardamom",
    category: "Food & Spices",
    price: 340,
    unit: "150 g Jar",
    description: "Single-origin aromatic green cardamom pods packed fresh in amber glass jars for direct online sales.",
    image: "/images/product-kerala-spices.jpg",
    imageAlt: "Amber jars of Kerala green cardamom, black pepper, organic honey, and cold-pressed coconut oil",
    stockNote: "Ready to ship",
  },
  {
    id: "fresh-grocery-basket",
    name: "Daily Fresh Produce Basket",
    category: "Groceries",
    price: 499,
    unit: "Family Pack",
    description: "Curated mix of ripe tomatoes, leafy greens, avocados, oranges, and fresh farm milk.",
    image: "/images/product-fresh-grocery.jpg",
    imageAlt: "Fresh vegetables, fruits, and glass milk bottle in a modern grocery basket",
    stockNote: "Same-day local slot",
  },
  {
    id: "handloom-linen-tunic",
    name: "Handloom Cotton Tunic",
    category: "Apparel",
    price: 1290,
    unit: "Sizes S – XL",
    description: "Breathable woven cotton tunic with minimal indigo stripes designed for boutique online stores.",
    image: "/images/product-fashion-kurta.jpg",
    imageAlt: "Folded indigo and cream handloom cotton textiles and linen tunic",
    stockNote: "Available in 4 sizes",
  },
  {
    id: "botanical-serum-set",
    name: "Botanical Skincare Duo",
    category: "Skincare",
    price: 890,
    unit: "30 ml + 50 ml",
    description: "Lightweight plant-based hydrating serum paired with a frosted glass botanical cream jar.",
    image: "/images/product-natural-cosmetics.jpg",
    imageAlt: "Frosted botanical skincare dropper bottle and cream jar on lavender stone",
    stockNote: "Limited batch",
  },
  {
    id: "artisan-berry-cake",
    name: "Fresh Berry Cream Cake",
    category: "Bakery",
    price: 950,
    unit: "1 kg Cake",
    description: "Soft vanilla sponge layered with fresh whipped cream and seasonal berries for advance orders.",
    image: "/images/product-bakery-cakes.jpg",
    imageAlt: "Flaky croissants, sourdough bread, and fresh berry cream cake on marble counter",
    stockNote: "Pre-order 4 hrs ahead",
  },
];

export const solutionSubpages: SolutionSubpageData[] = [
  {
    slug: "supermarkets",
    title: "Supermarket Digital Solutions",
    seoTitle: "Website & E-commerce for Supermarkets | HYROPS Kerala",
    seoDescription: "Take your supermarket online with an organized product catalogue, shopping cart, WhatsApp order alerts, and mobile-first UX built by HYROPS.",
    eyebrow: "Industry Solution",
    headline: "Bring Your Supermarket Online for Local Shoppers",
    summary: "Give customers a fast, organized way to browse aisles, check weekend offers, and place WhatsApp or online orders straight from their smartphone.",
    image: "/images/demo-supermarket.jpg",
    imageAlt: "Supermarket e-commerce storefront preview",
    challenges: ["Customers call repeatedly to check availability or delivery timings.", "Weekly offers are hard to share neatly beyond flyers.", "Local families increasingly expect quick mobile ordering."],
    recommendedPackage: { name: "Business Website (₹7,999) or E-commerce (₹14,999+)", note: "Start with a catalogue and WhatsApp ordering site, or launch full checkout and order management.", ctaLabel: "Discuss Supermarket Solution", serviceQuery: "E-commerce Website" },
    features: [
      { title: "Category Product Catalogue", description: "Group produce, groceries, dairy, beverages, and essentials cleanly." },
      { title: "WhatsApp Ordering & Alerts", description: "Route customer orders and confirmations rapidly via WhatsApp." },
      { title: "Offer Highlights", description: "Showcase weekend combos and seasonal deals clearly." },
      { title: "Maps & Store Info", description: "Store hours, delivery coverage, and Google Maps directions." },
    ],
    faqs: [{ question: "Can we start without an online payment gateway?", answer: "Yes. Many supermarkets begin with product browsing and WhatsApp/Cash-on-Delivery orders, then add online payments later." }],
  },
  {
    slug: "grocery-stores",
    title: "Grocery Store Solutions",
    seoTitle: "Grocery Store Website & WhatsApp Ordering | HYROPS",
    seoDescription: "Affordable online storefront for neighborhood grocery stores in Kerala with Starter Website packages from ₹6,999.",
    eyebrow: "Industry Solution",
    headline: "Simple Online Ordering for Neighborhood Grocery Shops",
    summary: "Help regular shoppers view daily essentials, find your store on Google Maps, and send quick grocery lists directly over WhatsApp.",
    image: "/images/product-fresh-grocery.jpg",
    imageAlt: "Fresh grocery produce basket",
    challenges: ["Limited time to operate complex dashboards.", "Customers prefer messaging simple lists on WhatsApp.", "New residents struggle to locate your shop online."],
    recommendedPackage: { name: "Starter Website (₹6,999)", note: "Includes up to 5 pages, WhatsApp integration, Google Maps, SSL, and Year-1 domain & hosting.", ctaLabel: "Get Grocery Website", serviceQuery: "Business Website" },
    features: [
      { title: "One-Tap WhatsApp Enquiries", description: "Send grocery lists directly to your store counter." },
      { title: "Fast Mobile Reading", description: "Lightweight layout tailored for everyday smartphones." },
      { title: "Directions & Timings", description: "Embedded Google Maps and delivery zone clarity." },
      { title: "Upgradeable Later", description: "Move to full e-commerce or a mobile app as demand grows." },
    ],
    faqs: [{ question: "Are domain and hosting included for the first year?", answer: "Yes, renewals apply annually after year one." }],
  },
  {
    slug: "restaurants",
    title: "Restaurant Digital Solutions",
    seoTitle: "Restaurant Website & Direct Ordering Solutions | HYROPS",
    seoDescription: "Showcase your menu, ambience, location directions, and WhatsApp takeaway enquiries with a fast mobile-first restaurant website.",
    eyebrow: "Industry Solution",
    headline: "Turn Hungry Mobile Visitors Into Direct Orders",
    summary: "Give diners a clean digital menu, appetizing food photography, accurate directions, and one-tap enquiry or takeaway ordering.",
    image: "/images/demo-restaurant.jpg",
    imageAlt: "Modern South Indian restaurant dining table",
    challenges: ["PDF menus are slow and hard to zoom on smartphones.", "Heavy reliance on delivery aggregators lowers margins.", "Missing timings or directions lose walk-in diners."],
    recommendedPackage: { name: "Business Website (₹7,999)", note: "Ideal for digital menus, photography, Google Maps, and WhatsApp enquiries.", ctaLabel: "Build Restaurant Website", serviceQuery: "Business Website" },
    features: [
      { title: "Mobile Digital Menu", description: "Readable categories, prices, and chef specials." },
      { title: "WhatsApp Takeaway Enquiries", description: "Accept direct orders and catering requests quickly." },
      { title: "Table Reservation Form", description: "Simple validated enquiry form with instant notifications." },
      { title: "Maps & Hours", description: "Clear parking, directions, and opening hours." },
    ],
    faqs: [],
  },
  {
    slug: "retail-business",
    title: "Retail, Textiles & Bakery Solutions",
    seoTitle: "E-commerce & Websites for Retail, Textiles & Bakeries | HYROPS",
    seoDescription: "Bring clothing stores, textile shops, bakeries, and local retail brands online with HYROPS websites and online stores.",
    eyebrow: "Industry Solution",
    headline: "Showcase Collections and Sell Beyond Your Street",
    summary: "From Kerala handloom boutiques to artisan bakeries and gift shops, launch a store that highlights photography and streamlines customer orders.",
    image: "/images/product-fashion-kurta.jpg",
    imageAlt: "Folded cream and indigo handloom cotton textiles",
    challenges: ["New stock gets buried in old social media posts.", "Manual DM replies about prices waste hours daily.", "Custom cake orders lack structured pickup details."],
    recommendedPackage: { name: "E-commerce Website (from ₹14,999)", note: "Full product listings, cart, checkout, and payment setup.", ctaLabel: "Launch Retail Store", serviceQuery: "E-commerce Website" },
    features: [
      { title: "Editorial Product Galleries", description: "Crisp photos for apparel, sarees, cakes, and seasonal drops." },
      { title: "Size & Variant Selections", description: "Present sizes, colors, and pack weights clearly." },
      { title: "Order Notifications", description: "Instant alerts via email, WhatsApp, or Telegram." },
      { title: "UPI & Card Checkout", description: "Connect verified payment gateways smoothly." },
    ],
    faqs: [],
  },
];

export const businessCategories: BusinessCategoryCard[] = [
  { id: "supermarkets", title: "Supermarkets", description: "Aisle-based product catalogue, offers section, WhatsApp ordering, and online checkout.", recommendedServices: ["E-commerce", "WhatsApp Alerts"], href: "/solutions/supermarkets" },
  { id: "grocery-shops", title: "Grocery Shops", description: "Simple mobile shopping experience for neighborhood families.", recommendedServices: ["Starter Website", "WhatsApp Ordering"], href: "/solutions/grocery-stores" },
  { id: "restaurants", title: "Restaurants", description: "Fast digital menu, table enquiries, store directions, and takeaway orders.", recommendedServices: ["Menu Website", "Automation"], href: "/solutions/restaurants" },
  { id: "textile-shops", title: "Textile & Retail", description: "Seasonal collections with crisp photography, size options, and checkout.", recommendedServices: ["E-commerce", "Catalogue"], href: "/solutions/retail-business" },
  { id: "events", title: "Personal Celebrations", description: "Wedding, engagement, baby shower, and milestone digital invitations.", recommendedServices: ["Basic ₹999", "Luxury ₹2,999"], href: "/event-websites" },
  { id: "software", title: "Schools & Growing Teams", description: "Custom CRM, school management, inventory, billing, and workflow automation.", recommendedServices: ["CRM", "Billing", "Mobile Apps"], href: "/crm-software" },
];

export const portfolioCategories = [
  "All",
  "Websites",
  "E-commerce",
  "Mobile Applications",
  "CRM",
  "Business Software",
  "Digital Marketing",
  "Event Websites",
] as const;

export const portfolioProjects: PortfolioProject[] = [
  { id: "supermarket-ecommerce-demo", title: "Supermarket E-commerce Demo", category: "E-commerce", description: "Full online supermarket concept featuring aisle categories, weekly offers, shopping cart, checkout flow, and order fulfillment dashboard.", technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Payment Gateway Ready"], image: "/images/demo-supermarket.jpg", imageAlt: "Supermarket e-commerce demonstration layout", demoLabel: "DEMO PROJECT", features: ["Category browsing", "Cart & checkout", "Admin order queue"], previewAccent: "#632BDB" },
  { id: "wedding-invitation-website-demo", title: "Kasavu & Orchid Wedding Site Demo", category: "Event Websites", description: "Mobile-first wedding invitation experience with editorial photography, ceremony schedule, countdown timer, Google Maps pin, and WhatsApp sharing.", technologies: ["Next.js", "Mobile-First UI", "Google Maps", "RSVP Ready"], image: "/images/event-wedding-hero.jpg", imageAlt: "South Indian wedding invitation website demonstration", demoLabel: "DEMO PROJECT", features: ["Event countdown", "Venue map directions", "Photo gallery"], previewAccent: "#632BDB" },
  { id: "engagement-invitation-demo", title: "Velvet Linen Engagement Demo", category: "Event Websites", description: "Minimal soft lavender digital save-the-date card created for engagements and intimate family celebrations with one-tap sharing.", technologies: ["Responsive Web", "WhatsApp Preview", "Custom Palette"], image: "/images/event-engagement.jpg", imageAlt: "Engagement invitation website concept on lavender linen", demoLabel: "DEMO PROJECT", features: ["Save-the-date link", "Directions button", "Guest RSVP flow"], previewAccent: "#7C52B5" },
  { id: "kerala-food-store-demo", title: "Kerala Food Products Store Demo", category: "E-commerce", description: "Direct-to-consumer store concept for spices, organic honey, and cold-pressed coconut oil targeting buyers across India.", technologies: ["Next.js", "D2C Checkout", "UPI Ready"], image: "/images/product-kerala-spices.jpg", imageAlt: "Kerala food and spices online store demonstration", demoLabel: "DEMO PROJECT", features: ["Pack weight variants", "Nationwide shipping flow", "Clean product stories"], previewAccent: "#402080" },
  { id: "restaurant-website-demo", title: "Restaurant Website Demo", category: "Websites", description: "Warm, fast-loading digital menu concept with signature dishes, opening hours, Google Maps integration, and direct WhatsApp enquiries.", technologies: ["Next.js", "Local SEO", "Google Maps"], image: "/images/demo-restaurant.jpg", imageAlt: "Restaurant business website demonstration", demoLabel: "DEMO PROJECT", features: ["Readable mobile menu", "Table enquiry form", "One-tap directions"], previewAccent: "#438BFF" },
  { id: "mobile-shopping-app-demo", title: "Mobile Shopping Application Demo", category: "Mobile Applications", description: "Android & iOS retail shopping app concept showing clean product discovery, shade/size selection, cart count, and order confirmation screen.", technologies: ["Cross-Platform", "Mobile UX", "API Ready"], image: "/images/service-mobile-app.jpg", imageAlt: "Modern smartphone displaying a sleek mobile shopping app interface", demoLabel: "DEMO PROJECT", features: ["Thumb-friendly nav", "Quick add to cart", "Order status screens"], previewAccent: "#632BDB" },
  { id: "crm-lead-pipeline-demo", title: "Lead & Sales CRM Dashboard Demo", category: "CRM", description: "Streamlined CRM concept illustrating lead capture pipelines, follow-up reminders, quotations, and team activity summaries.", technologies: ["React", "TypeScript", "Role-Based UI"], image: "/images/demo-dashboard.jpg", imageAlt: "Custom CRM pipeline dashboard demonstration", demoLabel: "DEMO PROJECT", features: ["Unified lead inbox", "Follow-up stages", "Team permissions"], previewAccent: "#09091B" },
  { id: "inventory-billing-software-demo", title: "Inventory & Billing Software Demo", category: "Business Software", description: "Bakery and retail operations concept combining stock tracking, purchase notes, automated WhatsApp order alerts, and daily billing summaries.", technologies: ["Web App", "WhatsApp API Ready", "Telegram Alerts"], image: "/images/product-bakery-cakes.jpg", imageAlt: "Inventory, billing, and WhatsApp order alert software demonstration", demoLabel: "DEMO PROJECT", features: ["Stock tracking", "Invoice workflows", "Admin WhatsApp ping"], previewAccent: "#632BDB" },
  { id: "digital-marketing-analytics-demo", title: "Digital Marketing Campaign Demo", category: "Digital Marketing", description: "Campaign performance showcase demonstrating SEO keyword growth, Google Ads landing page alignment, and monthly Meta Ads reporting views.", technologies: ["SEO", "Google Ads", "Meta Ads"], image: "/images/service-digital-marketing.jpg", imageAlt: "Laptop showing digital marketing campaign analytics dashboard", demoLabel: "DEMO PROJECT", features: ["Channel tracking", "Lead conversion view", "Monthly ROI summary"], previewAccent: "#1FAF54" },
  { id: "retail-lifestyle-store-demo", title: "Lifestyle Boutique Storefront Demo", category: "E-commerce", description: "Curated lifestyle and gifting store concept with crisp studio photography, clean collections, and mobile checkout flow.", technologies: ["Next.js", "Tailwind CSS", "Cart & Checkout"], image: "/images/demo-ecommerce.jpg", imageAlt: "Lifestyle retail e-commerce concept", demoLabel: "DEMO PROJECT", features: ["Editorial grid", "Quick cart", "Clean collections"], previewAccent: "#438BFF" },
];

export const workflowSteps = [
  { step: "01", title: "Discover", description: "Understand your business, marketing, or celebration goals, timeline, and budget clearly." },
  { step: "02", title: "Design", description: "Craft responsive layouts, interactive previews, and visual systems for your approval." },
  { step: "03", title: "Develop", description: "Build cleanly with payments, mobile UX, CRM workflows, SEO, or WhatsApp automation." },
  { step: "04", title: "Launch", description: "Test thoroughly across devices, deploy live with SSL, and hand over cleanly with agreed support." },
];

export const homeFaqItems: FAQItem[] = [
  { question: "How much does a basic business website cost at HYROPS?", answer: "The Starter Website is ₹6,999 and the enhanced Business Website is ₹7,999. Both include up to 5 responsive pages, WhatsApp integration, Google Maps, SSL, and first-year domain registration (subject to availability) and hosting. Renewal charges apply annually after year one." },
  { question: "How much do Event Websites cost?", answer: "Event invitation websites start at ₹999 (Basic, 3 months hosting), ₹1,999 (Premium, 6 months hosting), and ₹2,999 (Luxury, 12 months hosting) on a HYROPS subdomain. Custom domain names are optional add-ons." },
  { question: "What is included in an e-commerce website starting at ₹14,999?", answer: "Standard e-commerce builds include a mobile-responsive storefront, product catalogue, shopping cart, checkout, payment gateway integration setup, and basic order management. Final pricing depends on product count and custom integrations." },
  { question: "What is the starting price for Digital Marketing?", answer: "Digital Marketing plans start at ₹3,999/month, covering essential local SEO and social media support. Paid advertising budgets for Google Ads and Meta Ads are billed separately to the respective ad platforms." },
  { question: "Are payment gateway fees, ad spend, or WhatsApp API fees included?", answer: "No. Third-party charges such as payment gateway transaction fees, SMS costs, Meta/WhatsApp Business API fees, app store developer fees, ad spend, and post-year-1 domain/hosting renewals are billed separately by their respective providers." },
  { question: "Are the portfolio projects real client websites or demos?", answer: "Every project currently displayed in our portfolio is clearly labelled as a DEMO PROJECT—concept showcases illustrating our layout quality, shopping flows, CRM views, marketing dashboards, and event designs." },
  { question: "What kinds of CRM & Business Software do you build?", answer: "We deliver custom CRM systems, school management systems, inventory & billing software, customer management portals, workflow automation, and tailored web applications scoped to your operations." },
];
