export interface BusinessCategoryCard {
  id: string;
  title: string;
  description: string;
  recommendedServices: string[];
  href: string;
  image?: string;
  tone: "indigo" | "teal" | "amber" | "slate" | "rose";
  iconName:
    | "ShoppingCart"
    | "Store"
    | "UtensilsCrossed"
    | "Croissant"
    | "Shirt"
    | "Sparkles"
    | "Stethoscope"
    | "ShoppingBag"
    | "GraduationCap"
    | "Package";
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
    | "Automation";
  description: string;
  technologies: string[];
  image: string;
  imageAlt: string;
  demoLabel: string;
  features: string[];
  previewAccent: string;
  liveDemoUrl?: string;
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

export const valuePropositions = [
  { number: "01", title: "Professional Digital Presence", description: "Replace scattered social links with a fast, trustworthy website built for mobile shoppers." },
  { number: "02", title: "Sell Products Online", description: "Organized catalogues, shopping carts, and smooth checkout flows tailored to your inventory." },
  { number: "03", title: "Accept Digital Payments", description: "Connect trusted payment gateways so customers can pay securely via UPI, cards, or net banking." },
  { number: "04", title: "Automate Customer Communication", description: "Send order confirmations and handle frequent enquiries faster via WhatsApp and Telegram." },
];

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
    imageAlt: "Frosted amber and teal botanical skincare dropper bottles and cream jar",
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

export const ecommerceIndustries: EcommerceIndustryCard[] = [
  { id: "grocery-stores", title: "Grocery Stores", description: "Let customers browse your products, place orders and make payments online.", image: "/images/product-fresh-grocery.jpg", imageAlt: "Fresh grocery produce basket", highlight: "Catalogue · Quick Cart", href: "/solutions/grocery-stores" },
  { id: "supermarkets", title: "Supermarkets", description: "Organize hundreds of daily essentials by aisle with delivery slots and order tracking.", image: "/images/demo-supermarket.jpg", imageAlt: "Supermarket e-commerce storefront preview", highlight: "Categories · Order Mgmt", href: "/solutions/supermarkets" },
  { id: "clothing-brands", title: "Clothing Brands", description: "Create your own online fashion store with product collections, shopping cart and checkout.", image: "/images/product-fashion-kurta.jpg", imageAlt: "Handloom cotton apparel and textiles", highlight: "Size Variants · Checkout", href: "/solutions/retail-business" },
  { id: "food-manufacturers", title: "Food Manufacturers", description: "Sell your products directly to customers across India.", image: "/images/product-kerala-spices.jpg", imageAlt: "Kerala spice and food product jars", highlight: "D2C Packs · Nationwide", href: "/services/ecommerce-development" },
  { id: "cosmetics-brands", title: "Cosmetics Brands", description: "Present skincare and beauty collections with crisp galleries, ingredients, and checkout.", image: "/images/product-natural-cosmetics.jpg", imageAlt: "Minimalist botanical skincare bottles", highlight: "Brand Store · Payments", href: "/services/ecommerce-development" },
  { id: "restaurants", title: "Restaurants", description: "Display visual menus, combo offers, location maps, and direct ordering options.", image: "/images/demo-restaurant.jpg", imageAlt: "Restaurant online menu website preview", highlight: "Menu · Direct Orders", href: "/solutions/restaurants" },
  { id: "home-businesses", title: "Home Businesses", description: "Move beyond scattered DMs with a clean product link, bakery pre-orders, and WhatsApp alerts.", image: "/images/product-bakery-cakes.jpg", imageAlt: "Artisan bakery croissants and cake", highlight: "Pre-Orders · WhatsApp", href: "/services/website-development" },
  { id: "retail-stores", title: "Retail Stores", description: "Connect your physical shop with online buyers, inventory updates, and digital payments.", image: "/images/demo-ecommerce.jpg", imageAlt: "Modern retail online shopping platform", highlight: "Storefront · Inventory", href: "/solutions/retail-business" },
];

export const businessCategories: BusinessCategoryCard[] = [
  { id: "supermarkets", title: "Supermarkets", description: "Aisle-based product catalogue, offers section, WhatsApp ordering, and optional online checkout.", recommendedServices: ["E-commerce", "Mobile App", "WhatsApp Alerts"], href: "/solutions/supermarkets", tone: "indigo", iconName: "ShoppingCart" },
  { id: "grocery-shops", title: "Grocery Shops", description: "Simple mobile shopping experience for neighborhood families to browse essentials and order quickly.", recommendedServices: ["Starter Website", "WhatsApp Ordering"], href: "/solutions/grocery-stores", tone: "teal", iconName: "Store" },
  { id: "restaurants", title: "Restaurants", description: "Fast digital menu, table enquiries, store directions, and direct takeaway order flows.", recommendedServices: ["Menu Website", "WhatsApp Automation"], href: "/solutions/restaurants", tone: "amber", iconName: "UtensilsCrossed" },
  { id: "textile-shops", title: "Textile Shops", description: "Seasonal apparel collections with crisp photography, size options, and online checkout.", recommendedServices: ["E-commerce", "Product Catalogue"], href: "/solutions/retail-business", tone: "indigo", iconName: "Shirt" },
  { id: "food-manufacturers", title: "Food Manufacturers", description: "Direct-to-consumer store for spices, oils, snacks, and packaged food brands across India.", recommendedServices: ["D2C Store", "Payment Gateway"], href: "/services/ecommerce-development", tone: "teal", iconName: "Package" },
  { id: "bakeries", title: "Bakeries", description: "Showcase cakes and daily bakes with custom pre-order enquiry forms and instant WhatsApp alerts.", recommendedServices: ["Catalogue Site", "WhatsApp Alerts"], href: "/solutions/retail-business", tone: "rose", iconName: "Croissant" },
  { id: "cosmetics-brands", title: "Cosmetics Brands", description: "Editorial beauty storefronts built for clean product storytelling and mobile conversion.", recommendedServices: ["E-commerce", "Custom Storefront"], href: "/services/ecommerce-development", tone: "rose", iconName: "Sparkles" },
  { id: "retail-stores", title: "Retail Stores", description: "Link your physical store to online buyers with catalogue management and order tracking.", recommendedServices: ["Online Store", "Inventory System"], href: "/solutions/retail-business", tone: "slate", iconName: "ShoppingBag" },
  { id: "clinics", title: "Clinics", description: "Clear doctor profiles, timings, departments, maps, and simple patient appointment requests.", recommendedServices: ["Business Website", "WhatsApp Enquiries"], href: "/solutions/clinics", tone: "teal", iconName: "Stethoscope" },
  { id: "educational-institutions", title: "Educational Institutions", description: "Structured course listings, admissions notices, campus info, and parent enquiry forms.", recommendedServices: ["Business Website", "Custom Portal"], href: "/services/website-development", tone: "slate", iconName: "GraduationCap" },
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
    imageAlt: "Supermarket website catalogue preview on laptop and mobile phone",
    challenges: ["Customers call repeatedly just to check product availability or delivery timing.", "Weekly offers and combo packs are hard to share neatly beyond printed flyers.", "Local shoppers increasingly expect quick mobile ordering."],
    recommendedPackage: { name: "Business Website (₹7,999) or E-commerce (₹14,999+)", note: "Start with a catalogue and WhatsApp ordering site, or launch full checkout and order management.", ctaLabel: "Discuss Supermarket Solution", serviceQuery: "E-commerce Website" },
    features: [
      { title: "Category Product Catalogue", description: "Group produce, groceries, dairy, beverages, and essentials cleanly." },
      { title: "WhatsApp Ordering & Alerts", description: "Route customer orders and confirmations rapidly via WhatsApp." },
      { title: "Offer Highlights", description: "Showcase weekend combos and seasonal deals clearly." },
      { title: "Maps & Store Info", description: "Store hours, delivery coverage, and Google Maps directions." },
    ],
    servicesIncluded: ["Website / E-commerce Development", "WhatsApp Automation Option", "Optional Mobile Shopping App", "Inventory Integration Quote"],
    faqs: [{ question: "Can we start without an online payment gateway?", answer: "Yes. Many supermarkets begin with product browsing and WhatsApp/Cash-on-Delivery orders, then add online payments later." }],
  },
  {
    slug: "grocery-stores",
    title: "Grocery Store Solutions",
    seoTitle: "Grocery Store Website & WhatsApp Ordering | HYROPS",
    seoDescription: "Affordable online storefront for neighborhood grocery stores in Kerala with Starter Website packages from ₹6,999 and WhatsApp order enquiries.",
    eyebrow: "Industry Solution",
    headline: "Simple Online Ordering for Neighborhood Grocery Shops",
    summary: "Help regular shoppers view daily essentials, find your store on Google Maps, and send quick grocery lists directly over WhatsApp without complex software.",
    image: "/images/product-fresh-grocery.jpg",
    imageAlt: "Fresh grocery produce basket for online store demo",
    challenges: ["Limited time to operate heavy e-commerce dashboards.", "Customers prefer messaging simple lists on WhatsApp.", "New residents nearby struggle to locate your shop online."],
    recommendedPackage: { name: "Starter Website (₹6,999)", note: "Includes up to 5 pages, WhatsApp integration, Google Maps, SSL, and first-year domain & hosting (renewals apply after year 1).", ctaLabel: "Get Grocery Store Website", serviceQuery: "Business Website" },
    features: [
      { title: "One-Tap WhatsApp Enquiries", description: "Send grocery lists directly to your store counter." },
      { title: "Fast Mobile Reading", description: "Lightweight layout tailored for budget and mid-range phones." },
      { title: "Directions & Timings", description: "Embedded Google Maps and delivery zone clarity." },
      { title: "Upgradeable Later", description: "Move to full e-commerce or a mobile app as demand grows." },
    ],
    servicesIncluded: ["Starter Website", "WhatsApp Integration", "Google Maps & Basic SEO"],
    faqs: [{ question: "Are domain and hosting included for the first year?", answer: "Yes, first-year domain (subject to availability) and hosting are included in the ₹6,999 Starter Website. Renewals apply annually after year 1." }],
  },
  {
    slug: "restaurants",
    title: "Restaurant Digital Solutions",
    seoTitle: "Restaurant Website & Direct Ordering Solutions | HYROPS",
    seoDescription: "Showcase your menu, ambience, location directions, and WhatsApp order/table enquiries with a fast mobile-first restaurant website.",
    eyebrow: "Industry Solution",
    headline: "Turn Hungry Mobile Visitors Into Direct Orders",
    summary: "Give diners a clean digital menu, appetizing food photography, accurate directions, and one-tap enquiry or takeaway ordering without high marketplace commissions.",
    image: "/images/demo-restaurant.jpg",
    imageAlt: "Restaurant online menu preview",
    challenges: ["PDF menus are slow and hard to zoom on smartphones.", "High dependency on third-party delivery aggregators cuts margins.", "Missing timings or location details lose walk-in diners."],
    recommendedPackage: { name: "Business Website (₹7,999)", note: "Ideal for digital menus, photography, Google Maps, and WhatsApp enquiries. Full checkout quoted separately.", ctaLabel: "Build Restaurant Website", serviceQuery: "Business Website" },
    features: [
      { title: "Mobile Digital Menu", description: "Readable categories, prices, and chef specials." },
      { title: "WhatsApp Takeaway Enquiries", description: "Accept direct orders and catering requests quickly." },
      { title: "Table Reservation Form", description: "Simple validated enquiry form with instant notifications." },
      { title: "Maps & Hours", description: "Clear parking, directions, and opening hours." },
    ],
    servicesIncluded: ["Business Website", "WhatsApp Automation Option", "Google Maps & Basic Local SEO"],
    faqs: [{ question: "Can customers order directly without paying marketplace fees?", answer: "Yes, direct WhatsApp enquiries or a custom online ordering checkout can be scoped for your restaurant." }],
  },
  {
    slug: "retail-business",
    title: "Retail, Textiles & Bakery Solutions",
    seoTitle: "E-commerce & Websites for Retail, Textiles & Bakeries | HYROPS",
    seoDescription: "Bring clothing stores, textile shops, bakeries, and local retail brands online with HYROPS websites, online stores, and WhatsApp automation.",
    eyebrow: "Industry Solution",
    headline: "Showcase Collections and Sell Beyond Your Street",
    summary: "From Kerala handloom boutiques and fashion labels to artisan bakeries and gift shops, launch a store that highlights photography and streamlines customer orders.",
    image: "/images/product-fashion-kurta.jpg",
    imageAlt: "Handloom textiles and linen apparel collection",
    challenges: ["Customers miss new stock buried in old social media posts.", "Manual DM replies about prices and sizes waste hours daily.", "Custom cake and gift orders lack structured pickup details."],
    recommendedPackage: { name: "E-commerce Website (from ₹14,999)", note: "Launch full product listings, cart, checkout, and payment integration, or start with a ₹7,999 Business Website catalogue.", ctaLabel: "Launch Retail Store", serviceQuery: "E-commerce Website" },
    features: [
      { title: "Editorial Product Galleries", description: "Crisp photos for apparel, sarees, cakes, and seasonal drops." },
      { title: "Size & Variant Selections", description: "Present sizes, colors, and pack weights clearly." },
      { title: "Order Notifications", description: "Instant alerts via email, WhatsApp, or Telegram when orders arrive." },
      { title: "UPI & Card Checkout", description: "Connect verified payment gateways for seamless sales." },
    ],
    servicesIncluded: ["E-commerce Website", "WhatsApp Automation", "Payment Gateway Integration"],
    faqs: [{ question: "Can bakeries take scheduled cake pre-orders?", answer: "Yes. We can configure date/weight notes in either a simple enquiry form or a custom checkout flow." }],
  },
  {
    slug: "clinics",
    title: "Clinics & Medical Solutions",
    seoTitle: "Website Development for Clinics & Healthcare | HYROPS Kerala",
    seoDescription: "Clear, trustworthy websites for clinics, dental practices, and medical shops in Kerala with doctor schedules, maps, and appointment enquiry forms.",
    eyebrow: "Industry Solution",
    headline: "Make Patient Information and Appointments Effortless",
    summary: "Help patients find doctor timings, services, location directions, and WhatsApp enquiry numbers calmly and clearly from any mobile phone.",
    image: "/images/demo-dashboard.jpg",
    imageAlt: "Clean digital clinic overview interface",
    challenges: ["Patients call repeatedly for consultation hours and directions.", "Outdated listings confuse new visitors.", "No central mobile link for appointment requests."],
    recommendedPackage: { name: "Starter Website (₹6,999) or Business Website (₹7,999)", note: "Custom patient portals or booking backends are scoped separately.", ctaLabel: "Discuss Clinic Website", serviceQuery: "Business Website" },
    features: [
      { title: "Doctor & Department Profiles", description: "Clear specialties, qualifications, and consultation hours." },
      { title: "Appointment Request Form", description: "Simple validated form with instant email or Telegram/WhatsApp alert." },
      { title: "Google Maps Directions", description: "One-tap navigation to your clinic." },
      { title: "Mobile-First Clarity", description: "Large readable text and accessible contrast." },
    ],
    servicesIncluded: ["Business Website", "WhatsApp Integration", "Basic Local SEO"],
    faqs: [{ question: "Are medical records stored in the ₹6,999 website?", answer: "No. Starter and Business websites handle public info and enquiry requests only; secure patient management systems require custom development." }],
  },
  {
    slug: "crm",
    title: "CRM & Lead Management",
    seoTitle: "Custom CRM Development for Small Businesses | HYROPS",
    seoDescription: "Organize customer enquiries, follow-ups, quotations, and team pipelines with custom lightweight CRM systems built by HYROPS.",
    eyebrow: "Operations Solution",
    headline: "Never Lose Track of a Customer Enquiry Again",
    summary: "Replace messy spreadsheets and forgotten chat threads with a clean CRM tailored around how your sales or service team actually follows up.",
    image: "/images/demo-dashboard.jpg",
    imageAlt: "Custom CRM dashboard layout preview",
    challenges: ["Leads arrive across phone, WhatsApp, and website forms with no single list.", "Follow-ups slip through the cracks during busy weeks.", "Owners lack visibility into pending quotes and conversions."],
    recommendedPackage: { name: "Custom Quotation", note: "Scoped by modules, user roles, and WhatsApp/email integrations.", ctaLabel: "Request CRM Quote", serviceQuery: "Custom Software" },
    features: [
      { title: "Central Lead Inbox", description: "Capture website, WhatsApp, and manual enquiries together." },
      { title: "Follow-Up Reminders", description: "Track next actions and pending quotations clearly." },
      { title: "Role Permissions", description: "Simple views for owners and staff members." },
      { title: "Pipeline Summaries", description: "See enquiry status at a glance." },
    ],
    servicesIncluded: ["Custom Software Development", "WhatsApp / Telegram Integration"],
    faqs: [{ question: "Can it send instant alerts when a new lead arrives?", answer: "Yes, we can connect email, WhatsApp, or Telegram alerts when new enquiries enter the CRM." }],
  },
  {
    slug: "inventory-management",
    title: "Inventory Management Systems",
    seoTitle: "Custom Inventory & Stock Management Software | HYROPS",
    seoDescription: "Track products, stock levels, suppliers, and order fulfillment accurately with tailored inventory management software from HYROPS.",
    eyebrow: "Operations Solution",
    headline: "Know Exactly What Is in Stock Across Every Shelf",
    summary: "Keep your online store and physical counter aligned with lightweight stock tracking, low-stock notifications, and clear daily sales views.",
    image: "/images/demo-dashboard.jpg",
    imageAlt: "Inventory and stock dashboard preview",
    challenges: ["Items sell out online while staff still think stock is available.", "Manual end-of-day stock counts take hours.", "Reorder decisions happen too late."],
    recommendedPackage: { name: "Custom Quotation", note: "Scoped around SKU count, branches, and billing/storefront sync.", ctaLabel: "Discuss Inventory System", serviceQuery: "Custom Software" },
    features: [
      { title: "Live Stock Tracking", description: "Track incoming stock, sales deductions, and adjustments." },
      { title: "Low-Stock Alerts", description: "Notify owners via email or Telegram when essentials run low." },
      { title: "Supplier Records", description: "Keep purchase orders and vendor details organized." },
      { title: "Storefront Sync Option", description: "Connect directly with custom e-commerce websites." },
    ],
    servicesIncluded: ["Custom Software", "Telegram / Email Alerts", "E-commerce Sync Option"],
    faqs: [{ question: "Can inventory connect to my HYROPS online store?", answer: "Yes, custom e-commerce platforms can share stock counts cleanly with your inventory module." }],
  },
];

export const portfolioCategories = [
  "All",
  "Business Websites",
  "E-commerce Websites",
  "Mobile Applications",
  "Custom Software",
  "Automation",
] as const;

export const portfolioProjects: PortfolioProject[] = [
  { id: "supermarket-ecommerce-demo", title: "Supermarket E-commerce Demo", category: "E-commerce Websites", description: "Full online supermarket concept featuring aisle categories, weekly offers, shopping cart, checkout flow, and order fulfillment dashboard.", technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Payment Gateway Ready"], image: "/images/demo-supermarket.jpg", imageAlt: "Supermarket e-commerce demonstration layout on desktop and mobile", demoLabel: "DEMO PROJECT", features: ["Category browsing", "Cart & checkout", "Admin order queue"], previewAccent: "#635BFF" },
  { id: "grocery-shopping-demo", title: "Grocery Shopping Website Demo", category: "E-commerce Websites", description: "Fast mobile-first neighborhood grocery storefront with quick add-to-basket controls, delivery slots, and WhatsApp order handoff.", technologies: ["React", "Responsive UI", "WhatsApp Integration"], image: "/images/product-fresh-grocery.jpg", imageAlt: "Fresh grocery shopping demonstration storefront", demoLabel: "DEMO PROJECT", features: ["Daily essentials grid", "Slot selector", "WhatsApp order summary"], previewAccent: "#00C2A8" },
  { id: "kerala-food-store-demo", title: "Kerala Food Products Store Demo", category: "E-commerce Websites", description: "Direct-to-consumer store concept for spices, organic honey, and cold-pressed coconut oil targeting buyers across India.", technologies: ["Next.js", "D2C Checkout", "UPI Ready"], image: "/images/product-kerala-spices.jpg", imageAlt: "Kerala food and spices online store demonstration", demoLabel: "DEMO PROJECT", features: ["Pack weight variants", "Nationwide shipping flow", "Clean product stories"], previewAccent: "#635BFF" },
  { id: "fashion-store-demo", title: "Fashion Store Demo", category: "E-commerce Websites", description: "Editorial handloom and apparel storefront with size selection, lookbook photography, shopping cart, and seamless mobile checkout.", technologies: ["Next.js", "Tailwind CSS", "Cart & Checkout"], image: "/images/product-fashion-kurta.jpg", imageAlt: "Handloom fashion and clothing e-commerce demonstration", demoLabel: "DEMO PROJECT", features: ["Collection filters", "Size selector", "High-contrast product cards"], previewAccent: "#101426" },
  { id: "restaurant-website-demo", title: "Restaurant Website Demo", category: "Business Websites", description: "Warm, fast-loading digital menu concept with signature dishes, opening hours, Google Maps integration, and direct WhatsApp enquiries.", technologies: ["Next.js", "Local SEO", "Google Maps"], image: "/images/demo-restaurant.jpg", imageAlt: "Restaurant business website demonstration", demoLabel: "DEMO PROJECT", features: ["Readable mobile menu", "Table enquiry form", "One-tap directions"], previewAccent: "#00C2A8" },
  { id: "mobile-shopping-app-demo", title: "Mobile Shopping Application Demo", category: "Mobile Applications", description: "Botanical cosmetics mobile app UI concept showing product discovery, shade/size selection, cart count, and order confirmation screen.", technologies: ["Cross-Platform", "Mobile UX", "API Ready"], image: "/images/product-natural-cosmetics.jpg", imageAlt: "Mobile shopping app skincare demonstration", demoLabel: "DEMO PROJECT", features: ["Thumb-friendly nav", "Quick add to cart", "Order status screens"], previewAccent: "#635BFF" },
  { id: "whatsapp-order-automation-demo", title: "WhatsApp Order Automation Demo", category: "Automation", description: "Bakery pre-order & WhatsApp alert workflow concept demonstrating automated greetings, order confirmation messages, and staff notifications.", technologies: ["WhatsApp API Ready", "Webhooks", "Telegram Alerts"], image: "/images/product-bakery-cakes.jpg", imageAlt: "Artisan bakery WhatsApp order automation demonstration", demoLabel: "DEMO PROJECT", features: ["Auto order reply", "Pickup time capture", "Admin Telegram/WhatsApp ping"], previewAccent: "#00C2A8" },
];

export const workflowSteps = [
  { step: "01", title: "Discovery", description: "Understand your business, products, target customers, and goals clearly." },
  { step: "02", title: "Design", description: "Prepare clean website, storefront, or mobile application layouts for review." },
  { step: "03", title: "Development", description: "Build, integrate payments or automation, and test thoroughly across devices." },
  { step: "04", title: "Launch", description: "Deploy your website or application live with SSL, domain, and handover." },
  { step: "05", title: "Support", description: "Provide the agreed maintenance, updates, and technical support services." },
];

export const whyChooseHyropsItems = [
  { title: "Affordable Digital Solutions", description: "Clear INR starter options for local shops alongside scalable custom builds." },
  { title: "Modern Website Design", description: "Crisp, contemporary layouts that immediately make your brand feel trustworthy." },
  { title: "Mobile-First Development", description: "Engineered for shoppers browsing on Android and iPhone screens every day." },
  { title: "E-commerce Expertise", description: "Catalogues, carts, checkouts, and order management tailored to real retail workflows." },
  { title: "Secure Payment Integration", description: "Connect verified payment gateways for UPI, cards, and net banking smoothly." },
  { title: "Custom Business Solutions", description: "Extend your storefront with inventory, billing, CRM, or tailored software modules." },
  { title: "WhatsApp & Telegram Automation", description: "Respond faster with automated greetings, enquiry routing, and instant order alerts." },
  { title: "Transparent Pricing & Scope", description: "Upfront inclusions, renewal notes, and third-party fee clarity before work begins." },
];

export const homeFaqItems: FAQItem[] = [
  { question: "How much does a basic business website cost at HYROPS?", answer: "The Starter Website is ₹6,999 and the enhanced Business Website is ₹7,999. Both include up to 5 responsive pages, WhatsApp integration, Google Maps, SSL, and first-year domain registration (subject to availability) and hosting. Renewal charges apply annually after year one." },
  { question: "What is included in an e-commerce website starting at ₹14,999?", answer: "Standard e-commerce builds include a mobile-responsive storefront, product catalogue and details, shopping cart, checkout, payment gateway integration setup, and basic order management. Final pricing depends on product count, shipping rules, and custom integrations." },
  { question: "Are payment gateway fees or WhatsApp API fees included in the package price?", answer: "No. Third-party charges such as payment gateway transaction fees, SMS costs, Meta/WhatsApp Business API conversation fees, app store developer fees, and post-year-1 hosting/domain renewals are billed separately by their respective providers." },
  { question: "What does the ₹15,000 Basic Business Mobile App include?", answer: "It covers a limited-scope single-platform starter app with business profile, product catalogue, contact details, and WhatsApp enquiry integration. Both Android & iOS together, logins, online payments, live tracking, and backend servers require separate quotations." },
  { question: "Are the portfolio projects real client websites or demos?", answer: "Every project currently displayed in our portfolio is clearly labelled as a DEMO PROJECT—concept showcases illustrating our layout quality, shopping flows, and automation capabilities." },
  { question: "How do WhatsApp Automation and Telegram Bots start at ₹4,999?", answer: "₹4,999 covers standard setup such as automated greetings, basic enquiry menus, and order or form notification webhooks. Custom CRM/ERP integrations and advanced bots are quoted based on scope." },
  { question: "Do you still offer Digital Marketing, SEO, Cloud, and DevOps?", answer: "Yes. While our primary focus is websites, e-commerce, mobile apps, and business automation, we continue to offer SEO, social media/Google Ads management, and Azure/AWS/DevOps engineering as secondary services." },
  { question: "Which locations does HYROPS serve?", answer: "We are based in Thiruvananthapuram, Kerala, and serve businesses across Kollam, Kochi, all Kerala, India, and international remote clients." },
];

export const blogArticles: BlogArticle[] = [
  { id: "guide-small-business-ecommerce-kerala", category: "E-commerce", title: "How Small Businesses in Kerala Can Start Selling Online", summary: "A practical checklist covering product photos, pricing clarity, Cash on Delivery vs UPI payment gateways, and simple order fulfillment.", date: "December 2026", readTime: "5 min read", author: "HYROPS Team", tags: ["E-commerce", "Kerala"], featured: true, relatedServiceHref: "/services/ecommerce-development" },
  { id: "whatsapp-automation-for-shops", category: "Automation", title: "Using WhatsApp Automation for Order Confirmations and Enquiries", summary: "How supermarkets, bakeries, and online stores structure quick replies, order updates, and enquiry routing while keeping API costs transparent.", date: "December 2026", readTime: "4 min read", author: "HYROPS Team", tags: ["WhatsApp", "Automation"], relatedServiceHref: "/services/whatsapp-automation" },
  { id: "website-vs-social-media-page", category: "Websites", title: "Why Your Business Needs a Website Beyond Instagram and Facebook", summary: "Social media builds discovery, but a structured website gives shoppers organized pricing, Google Maps trust, and reliable enquiry capture.", date: "November 2026", readTime: "4 min read", author: "HYROPS Team", tags: ["Websites", "Small Business"], relatedServiceHref: "/services/website-development" },
  { id: "starter-vs-ecommerce-choosing", category: "Pricing Guide", title: "Catalogue Website (₹6,999–₹7,999) vs Full Online Store (₹14,999+)", summary: "How to decide whether to launch with WhatsApp ordering first or go straight into cart, checkout, and online payments.", date: "November 2026", readTime: "3 min read", author: "HYROPS Team", tags: ["Pricing", "Planning"], relatedServiceHref: "/pricing" },
  { id: "telegram-bots-for-order-alerts", category: "Automation", title: "Instant Staff Order Alerts Using Lightweight Telegram Bots", summary: "Why growing online sellers use Telegram bots to receive instant checkout notifications without checking dashboards every five minutes.", date: "October 2026", readTime: "3 min read", author: "HYROPS Team", tags: ["Telegram", "Workflow"], relatedServiceHref: "/services/telegram-bot-development" },
  { id: "mobile-app-readiness-checklist", category: "Mobile Apps", title: "When Does a Retail Store Need Its Own Mobile Shopping App?", summary: "Practical advice on repeat buyers, catalogue starter apps vs full dual-platform apps, and store developer account costs.", date: "October 2026", readTime: "5 min read", author: "HYROPS Team", tags: ["Mobile Apps", "Retail"], relatedServiceHref: "/services/mobile-app-development" },
];
