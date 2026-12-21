export interface LocalLandingPage {
  slug: string;
  title: string;
  shortLabel: string;
  seoTitle: string;
  seoDescription: string;
  locationLabel: string;
  areaServed: string[];
  eyebrow: string;
  headline: string;
  summary: string;
  localContextHeading: string;
  localContextParagraphs: string[];
  industriesServed: string[];
  offerings: { title: string; description: string }[];
  startingPrice?: string;
  priceNote: string;
  serviceNote: string;
  image: string;
  imageAlt: string;
  relatedServiceSlugs: string[];
  relatedBlogSlugs: string[];
  faqs: { question: string; answer: string }[];
  contactServiceValue: string;
}

export const localLandingPages: LocalLandingPage[] = [
  {
    slug: "website-development-kerala",
    title: "Website Development Kerala",
    shortLabel: "Websites in Kerala",
    seoTitle: "Website Development Company Kerala | From ₹6,999 | HYROPS",
    seoDescription:
      "Affordable, mobile-first website development in Kerala starting at ₹6,999. Business websites, product catalogues, and e-commerce stores built by HYROPS with transparent pricing.",
    locationLabel: "Kerala, India",
    areaServed: ["Kerala", "Thiruvananthapuram", "Kollam", "Kochi", "Kozhikode"],
    eyebrow: "Local Service · Kerala",
    headline: "Website Development for Businesses Across Kerala",
    summary:
      "From local supermarkets and clinics to clothing brands, bakeries, and B2B distributors across Kerala, HYROPS builds fast, mobile-friendly websites and online stores engineered to turn visitors into direct enquiries and orders.",
    localContextHeading: "Built for How Kerala Customers Actually Browse and Buy",
    localContextParagraphs: [
      "Across Kerala, most shoppers discover businesses through Google Maps, Instagram reels, or forwarded WhatsApp links on their smartphones. A slow desktop-only page loses enquiries in seconds.",
      "Every HYROPS website combines clean mobile-first typography, one-tap WhatsApp enquiry buttons, clear INR pricing or catalogues, Google Maps location details, and foundational on-page SEO so your business looks trustworthy from the first tap.",
    ],
    industriesServed: [
      "Supermarkets & Grocery Stores",
      "Textile Shops & Clothing Brands",
      "Restaurants & Bakeries",
      "Clinics & Pharmacies",
      "Food & Spice Manufacturers",
      "Distributors & Service Firms",
    ],
    offerings: [
      { title: "Starter Website (₹6,999)", description: "Up to 5 responsive pages, WhatsApp button, enquiry form, Maps, SSL, and first-year domain/hosting (renewal applies after year 1)." },
      { title: "Business Website (₹7,999)", description: "Enhanced customization, expanded catalogue sections, social links, analytics, and improved enquiry experience." },
      { title: "E-commerce Website (₹14,999+)", description: "Product categories, cart, checkout, UPI/card payment gateway setup, and order management." },
      { title: "Custom Web Platforms (₹24,999+)", description: "Multi-branch ordering, custom delivery zones, CRM connections, and tailored admin workflows." },
    ],
    startingPrice: "₹6,999",
    priceNote: "First-year domain (subject to availability) and hosting included on Starter and Business packages. Annual renewals apply from year two.",
    serviceNote: "Delivered from our Thiruvananthapuram office with remote consultation, previews, and onboarding across all 14 districts of Kerala.",
    image: "/images/hero-ecosystem.jpg",
    imageAlt: "Modern responsive website development preview for Kerala businesses",
    relatedServiceSlugs: ["website-development", "ecommerce-development", "local-seo", "seo-services"],
    relatedBlogSlugs: ["how-much-does-a-website-cost-in-kerala", "website-vs-mobile-app-for-your-business"],
    faqs: [
      { question: "Can HYROPS work with businesses in Kochi, Kozhikode, Thrissur, and Kottayam?", answer: "Yes. While our office is located in Thiruvananthapuram, we collaborate smoothly via phone, WhatsApp, and video calls with clients across all Kerala districts." },
      { question: "Are annual domain and hosting renewals transparent?", answer: "Yes. Starter (₹6,999) and Business (₹7,999) packages cover standard first-year domain and hosting; straightforward annual renewal applies after year one." },
      { question: "Will my Kerala business website include WhatsApp integration?", answer: "Yes. Every standard package includes direct click-to-WhatsApp integration with prefilled enquiry text." },
    ],
    contactServiceValue: "Business Website",
  },
  {
    slug: "website-development-kollam",
    title: "Website Development Kollam",
    shortLabel: "Websites in Kollam",
    seoTitle: "Website Development Kollam | Business & E-commerce Sites | HYROPS",
    seoDescription:
      "Mobile-first website development and e-commerce stores for businesses in Kollam, Kerala—cashew exporters, retail shops, clinics, bakeries, and startups. Starter sites from ₹6,999.",
    locationLabel: "Kollam District, Kerala",
    areaServed: ["Kollam", "Karunagappally", "Kottarakkara", "Punalur", "Kerala"],
    eyebrow: "Local Service · Kollam",
    headline: "Website & Online Store Development for Kollam Businesses",
    summary:
      "HYROPS helps shops, cashew and food exporters, textile showrooms, clinics, and service providers across Kollam launch clean, fast websites and online stores starting at ₹6,999.",
    localContextHeading: "Serving Kollam's Trade, Export & Neighborhood Retail",
    localContextParagraphs: [
      "Kollam businesses serve both local households and buyers outside the state—from cashew processors, spice packers, and wholesale traders to clinics, wedding boutiques, and supermarkets around Chinnakada, Karunagappally, and Kottarakkara.",
      "We serve Kollam remotely from our nearby Thiruvananthapuram base (Janvi Building, Technopark Road), offering fast communication over phone, WhatsApp, and video reviews with no fabricated branch office listings.",
    ],
    industriesServed: [
      "Cashew, Spice & Food Manufacturers",
      "Supermarkets & Grocery Stores in Kollam",
      "Textile & Jewellery Showrooms",
      "Clinics, Dental Practices & Labs",
      "Restaurants, Bakeries & Catering",
      "B2B Suppliers & Contractors",
    ],
    offerings: [
      { title: "Product Catalogue & Export Sites", description: "Present product grades, packaging options, certifications you hold, and wholesale enquiry forms cleanly." },
      { title: "Starter & Business Websites", description: "Mobile-friendly pages from ₹6,999–₹7,999 featuring Google Maps, WhatsApp enquiry links, and SSL." },
      { title: "Local E-commerce Storefronts", description: "Start selling locally or across India with UPI/card checkout and order notifications from ₹14,999+." },
      { title: "Local SEO Alignment", description: "Clear service headings, metadata, and Google Business Profile checklists tailored to Kollam search terms." },
    ],
    startingPrice: "₹6,999",
    priceNote: "First-year domain and hosting included on Starter & Business packages (renewal applies from year two). E-commerce starts at ₹14,999+.",
    serviceNote: "Remote service coverage across Kollam district from our verified Thiruvananthapuram office—no separate Kollam branch office is claimed.",
    image: "/images/product-kerala-spices.jpg",
    imageAlt: "Packaged Kerala food and spice products suited for Kollam D2C websites",
    relatedServiceSlugs: ["website-development", "ecommerce-development", "local-seo", "whatsapp-automation"],
    relatedBlogSlugs: ["how-much-does-a-website-cost-in-kerala", "how-to-improve-your-business-visibility-on-google"],
    faqs: [
      { question: "Does HYROPS have a physical branch office in Kollam?", answer: "No. Our sole verified office is in Thiruvananthapuram (Technopark Road, Kazhakkoottam), and we actively serve Kollam clients remotely via WhatsApp, phone, and online reviews." },
      { question: "Can you build a website for cashew or packaged food sales from Kollam?", answer: "Yes. We build clean D2C e-commerce storefronts with weight variants, nationwide shipping details, and UPI/card checkout starting at ₹14,999+." },
      { question: "How quickly can a Kollam business website launch?", answer: "Standard Starter and Business sites typically launch in 5–10 working days once your logo, photos, and business details are shared." },
    ],
    contactServiceValue: "Business Website",
  },
  {
    slug: "website-development-trivandrum",
    title: "Website Development Trivandrum",
    shortLabel: "Websites in Trivandrum",
    seoTitle: "Website Development Trivandrum | Business Websites from ₹6,999 | HYROPS",
    seoDescription:
      "Based near Technopark in Thiruvananthapuram (Trivandrum), HYROPS builds fast business websites (₹6,999+), e-commerce stores (₹14,999+), mobile apps, and CRM systems.",
    locationLabel: "Thiruvananthapuram (Trivandrum), Kerala",
    areaServed: ["Thiruvananthapuram", "Kazhakkoottam", "Technopark", "Attingal", "Neyyattinkara"],
    eyebrow: "Head Office · Trivandrum",
    headline: "Website Development & E-commerce in Thiruvananthapuram",
    summary:
      "Operating from Janvi Building, Technopark Road, Kazhakkoottam, HYROPS builds responsive websites, online stores, and custom web applications for Trivandrum startups, clinics, supermarkets, restaurants, and growing enterprises.",
    localContextHeading: "Local Engineering Support Right Next to Technopark",
    localContextParagraphs: [
      "Whether you are launching a neighbourhood retail store in Pattom or Kowdiar, a dental clinic near Kazhakkoottam, a restaurant serving Technopark professionals, or a B2B software startup needing a sharp landing site, working with a Trivandrum-based team keeps communication direct and accountable.",
      "Every build prioritizes fast smartphone load times, clean visual hierarchy, structured local SEO metadata, and direct WhatsApp or enquiry-form capture.",
    ],
    industriesServed: [
      "Startups & IT Companies near Technopark",
      "Supermarkets & Grocery Stores",
      "Restaurants, Cafés & Cloud Kitchens",
      "Clinics, Hospitals & Diagnostic Centers",
      "Boutiques, Textiles & Jewellery",
      "Tuition Centers & Institutes",
    ],
    offerings: [
      { title: "Starter Website (₹6,999)", description: "Clean 5-page mobile site with WhatsApp button, enquiry form, Maps, SSL, and Year-1 domain/hosting." },
      { title: "Business Website (₹7,999)", description: "Custom layouts, expanded service/product sections, social links, and analytics setup." },
      { title: "Online Ordering & E-commerce", description: "Grocery, restaurant, fashion, and D2C storefronts with UPI/card checkout starting at ₹14,999+." },
      { title: "CRM & Custom Web Apps", description: "Lead tracking, booking portals, inventory dashboards, and automation tailored to Trivandrum operations." },
    ],
    startingPrice: "₹6,999",
    priceNote: "Starter and Business websites include Year-1 domain and hosting (annual renewal applies after Year 1). Final custom scopes quoted in writing.",
    serviceNote: "Office: Janvi Building, Technopark Road, Kazhakkoottam, Thiruvananthapuram, Kerala 695582 (Mon–Fri, 9:00 AM – 6:00 PM IST).",
    image: "/images/demo-supermarket.jpg",
    imageAlt: "Supermarket and retail website design preview for Thiruvananthapuram businesses",
    relatedServiceSlugs: ["website-development", "ecommerce-development", "crm-development", "local-seo"],
    relatedBlogSlugs: ["why-every-supermarket-needs-a-website", "how-much-does-a-website-cost-in-kerala"],
    faqs: [
      { question: "Where is HYROPS located in Trivandrum?", answer: "Our office is at Janvi Building, Technopark Road, Kazhakkoottam, Thiruvananthapuram, Kerala 695582." },
      { question: "Can we meet or schedule a call before starting a Trivandrum website project?", answer: "Yes. Reach out on WhatsApp (+91 9656329642) or email info@hyrops.com during consultation hours (Mon–Fri, 9:00 AM – 6:00 PM IST)." },
      { question: "Do you handle Google Business Profile alignment along with the website?", answer: "Yes. We ensure consistent NAP details, embedded map info, and clean Local SEO basics—and also offer dedicated Local SEO optimization." },
    ],
    contactServiceValue: "Business Website",
  },
  {
    slug: "digital-marketing-kerala",
    title: "Digital Marketing Kerala",
    shortLabel: "Marketing in Kerala",
    seoTitle: "Digital Marketing Services Kerala | Google Ads, Social & Local SEO | HYROPS",
    seoDescription:
      "Practical digital marketing in Kerala covering Social Media Management, Instagram Marketing, Facebook Ads, Google Ads, Local SEO, content marketing, and lead generation.",
    locationLabel: "Kerala, India",
    areaServed: ["Kerala", "Thiruvananthapuram", "Kollam", "Kochi", "India"],
    eyebrow: "Local Service · Kerala",
    headline: "Digital Marketing & Lead Generation for Kerala Businesses",
    summary:
      "Connect your business with nearby buyers actively browsing Instagram, Facebook, and Google Search. HYROPS delivers transparent campaign management, Local SEO, content planning, and enquiry tracking—with ad spend billed separately.",
    localContextHeading: "Marketing Focused on Real Enquiries, Not Vanity Metrics",
    localContextParagraphs: [
      "Small and growing businesses in Kerala do not need bloated agency decks filled with confusing impressions charts. They need phone calls, WhatsApp chats, walk-in directions, and completed online orders.",
      "We pair targeted Google Ads, Instagram & Facebook campaigns, and Local SEO with fast landing pages and optional CRM or WhatsApp follow-up so every rupee of ad spend leads somewhere measurable.",
    ],
    industriesServed: [
      "Retail Shops & Supermarkets",
      "Clothing, Jewellery & Cosmetics Brands",
      "Restaurants & Bakeries",
      "Clinics & Healthcare Providers",
      "Education & Coaching Institutes",
      "Local Contractors & Service Firms",
    ],
    offerings: [
      { title: "Social Media & Instagram Marketing", description: "Planned post calendars, product highlights, and Reels guidance built around your offers." },
      { title: "Facebook & Google Ads", description: "Geo-targeted district/city campaigns with negative keywords and conversion tracking." },
      { title: "Local SEO & Google Maps", description: "Profile hygiene, category accuracy, and local landing optimization without fake reviews." },
      { title: "Content & Lead Generation", description: "Buyer-focused guides, enquiry pages, and click-to-WhatsApp funnels connected to CRM." },
    ],
    priceNote: "Management fees are quoted based on channels and cadence. Google Ads and Meta Ads platform spend is paid directly by the client.",
    serviceNote: "Serving businesses across Trivandrum, Kollam, Kochi, and all Kerala districts. No unverified lead or #1 ranking guarantees.",
    image: "/images/product-natural-cosmetics.jpg",
    imageAlt: "Skincare and D2C products styled for Kerala social media marketing campaigns",
    relatedServiceSlugs: ["digital-marketing", "social-media-marketing", "google-ads", "local-seo"],
    relatedBlogSlugs: ["how-digital-marketing-helps-small-businesses", "how-to-improve-your-business-visibility-on-google"],
    faqs: [
      { question: "Who pays for the Google Ads or Facebook Ads spend?", answer: "You pay the media spend directly to Google or Meta through your own ad account; HYROPS bills only the agreed setup and management fee." },
      { question: "Can we start with Local SEO before running paid ads?", answer: "Yes. Strengthening your Google Business Profile, website headings, and landing speed first helps both organic rankings and future paid campaigns perform better." },
    ],
    contactServiceValue: "Digital Marketing / SEO",
  },
  {
    slug: "mobile-app-development-kerala",
    title: "Mobile App Development Kerala",
    shortLabel: "Mobile Apps in Kerala",
    seoTitle: "Mobile App Development Kerala | Android & iOS Apps from ₹15,000+ | HYROPS",
    seoDescription:
      "Android and iOS mobile application development in Kerala for supermarkets, grocery delivery, D2C brands, and service businesses. Basic business starter apps from ₹15,000+.",
    locationLabel: "Kerala, India",
    areaServed: ["Kerala", "Thiruvananthapuram", "Kollam", "Kochi", "India"],
    eyebrow: "Local Service · Kerala",
    headline: "Android & iOS Mobile Apps for Kerala Retailers and Startups",
    summary:
      "Move repeat shoppers from one-time chats to a dedicated app on their home screen. HYROPS develops clean starter catalogue apps from ₹15,000+ as well as full custom Android & iOS shopping and operations apps.",
    localContextHeading: "Right-Sized App Development Without Overbuilding Day One",
    localContextParagraphs: [
      "Many Kerala supermarkets, milk/tiffin delivery services, pharmacies, and growing retail brands want an app customers actually reorder from—without paying lakhs upfront for features they do not need yet.",
      "Our starter business app covers a single-platform profile/catalogue/WhatsApp scope, while dual-platform Android & iOS builds with logins, online payments, notifications, and admin panels are itemized clearly based on scope.",
    ],
    industriesServed: [
      "Supermarkets & Grocery Delivery",
      "D2C Food, Spice & Cosmetics Brands",
      "Pharmacies & Local Clinics",
      "Field Staff & Service Booking",
      "Loyalty & Repeat Ordering Businesses",
    ],
    offerings: [
      { title: "Basic Business App (₹15,000+)", description: "Single-platform starter scope with profile, catalogue, contact info, and WhatsApp enquiry." },
      { title: "E-commerce Shopping App", description: "Product search, cart, UPI/card checkout, customer accounts, and order status updates." },
      { title: "Shared Website + App Backend", description: "Manage products, prices, and orders once across both your website and mobile app." },
      { title: "Staff & Delivery Companion Apps", description: "Focused internal apps for order packing, status updates, and field enquiries." },
    ],
    startingPrice: "₹15,000",
    priceNote: "₹15,000+ covers a basic single-platform starter catalogue scope. Dual Android/iOS, payments, logins, backend servers, and Google Play ($25) / Apple ($99/yr) store fees are separate.",
    serviceNote: "Developed by our Thiruvananthapuram engineering team for clients across Kerala, India, and international markets.",
    image: "/images/demo-ecommerce.jpg",
    imageAlt: "Mobile shopping app and responsive store interface for Kerala businesses",
    relatedServiceSlugs: ["mobile-app-development", "ecommerce-development", "website-development", "business-automation"],
    relatedBlogSlugs: ["website-vs-mobile-app-for-your-business", "how-to-take-your-grocery-shop-online"],
    faqs: [
      { question: "Should I build a website or a mobile app first in Kerala?", answer: "Most businesses benefit from launching a fast mobile-friendly website first for Google discovery, then adding a mobile app once repeat ordering grows." },
      { question: "Are Play Store and App Store developer account fees included?", answer: "No. Google Play ($25 one-time) and Apple Developer ($99/year) account fees are paid directly by the client." },
    ],
    contactServiceValue: "Mobile Application",
  },
  {
    slug: "crm-development-kerala",
    title: "CRM Development Kerala",
    shortLabel: "CRM in Kerala",
    seoTitle: "CRM Development Kerala | Custom Lead & Sales Software | HYROPS",
    seoDescription:
      "Custom CRM development in Kerala for lead tracking, quotation history, follow-up reminders, staff permissions, and WhatsApp/Telegram alerts built around your business workflow.",
    locationLabel: "Kerala, India",
    areaServed: ["Kerala", "Thiruvananthapuram", "Kollam", "Kochi", "India"],
    eyebrow: "Local Service · Kerala",
    headline: "Custom CRM Systems Built for Growing Kerala Sales Teams",
    summary:
      "Stop losing enquiries inside personal phone logs, notebooks, and buried WhatsApp threads. HYROPS develops clean, role-based CRM web apps tailored to distributors, agencies, clinics, real estate offices, and retail teams across Kerala.",
    localContextHeading: "A Lightweight CRM Your Team Will Actually Use Daily",
    localContextParagraphs: [
      "Complex enterprise CRMs often bury small sales teams under dozens of unused tabs and steep monthly per-user subscriptions. HYROPS focuses on the exact pipeline stages, quotation notes, and follow-up reminders your team needs.",
      "Every lead from your website forms, Google/Meta ads, or WhatsApp workflows can flow into one organized dashboard with clear ownership and daily callback visibility for business owners.",
    ],
    industriesServed: [
      "Wholesale Distributors & Traders",
      "Real Estate & Interior Studios",
      "Clinics & Healthcare Networks",
      "Travel & Visa Consultancies",
      "Education & Training Institutes",
      "B2B Service Companies",
    ],
    offerings: [
      { title: "Unified Lead Capture", description: "Automatically save website form submissions and campaign enquiries into one inbox." },
      { title: "Simple Visual Pipelines", description: "Track New, Contacted, Quoted, Follow-up, and Won/Lost stages at a glance." },
      { title: "Follow-Up Alerts & Notes", description: "Log calls, sent quotations, and reminders with optional Telegram or WhatsApp alerts." },
      { title: "Role-Based Access", description: "Keep owners in full view while sales executives focus cleanly on assigned accounts." },
    ],
    priceNote: "Custom CRM projects are itemized clearly by modules, user roles, integrations, and hosting needs after a short workflow review.",
    serviceNote: "Built in Thiruvananthapuram and deployed for growing teams across Kollam, Kochi, and all Kerala districts.",
    image: "/images/demo-dashboard.jpg",
    imageAlt: "Custom CRM pipeline and lead tracking dashboard for Kerala teams",
    relatedServiceSlugs: ["crm-development", "custom-software-development", "erp-development", "business-automation"],
    relatedBlogSlugs: ["what-is-crm-software-and-why-businesses-need-it", "how-digital-marketing-helps-small-businesses"],
    faqs: [
      { question: "Can our CRM capture leads from our website and ads automatically?", answer: "Yes. Enquiry forms and campaign landing pages can send leads straight into your CRM pipeline via clean API/webhook endpoints." },
      { question: "Is a custom CRM suitable for a small 3-to-10 person team in Kerala?", answer: "Yes. It removes scattered spreadsheet chaos immediately and avoids bloated monthly per-seat licensing fees as your team expands." },
    ],
    contactServiceValue: "Custom Software",
  },
  {
    slug: "business-automation-kerala",
    title: "Business Automation Kerala",
    shortLabel: "Automation in Kerala",
    seoTitle: "Business Automation Kerala | WhatsApp & Telegram Flows from ₹4,999 | HYROPS",
    seoDescription:
      "Business process automation in Kerala using WhatsApp automation, Telegram bots, instant order alerts, enquiry routing, and API/webhook integrations starting at ₹4,999.",
    locationLabel: "Kerala, India",
    areaServed: ["Kerala", "Thiruvananthapuram", "Kollam", "Kochi", "India"],
    eyebrow: "Local Service · Kerala",
    headline: "WhatsApp, Telegram & Workflow Automation for Kerala Businesses",
    summary:
      "Save hours of repetitive typing every week. HYROPS sets up WhatsApp enquiry automation, Telegram staff order bots, and website-to-CRM webhooks starting at ₹4,999 so customers get instant responses and your team stays organized.",
    localContextHeading: "Automate Repetitive Work Without Losing the Personal Touch",
    localContextParagraphs: [
      "Shoppers across Kerala expect fast replies on WhatsApp—even after closing hours. Answering the same questions about price lists, location, delivery pin codes, and order status manually drains valuable counter time.",
      "Our practical automation setups handle the repetitive greetings, catalogue sharing, order notifications, and lead logging automatically, then hand off smoothly to a real team member whenever human care is needed.",
    ],
    industriesServed: [
      "E-commerce Stores & Online Sellers",
      "Supermarkets & Grocery Shops",
      "Bakeries, Cafés & Restaurants",
      "Clinics & Appointment Businesses",
      "Distributors & Logistics Teams",
    ],
    offerings: [
      { title: "WhatsApp Automation (₹4,999+)", description: "Instant welcome messages, menu options, FAQ answers, and order/enquiry confirmations." },
      { title: "Telegram Bot Alerts (₹4,999+)", description: "Push new website leads, checkout summaries, and low-stock pings straight to staff groups." },
      { title: "Lead & Form Routing", description: "Connect contact forms and online orders directly into spreadsheets, email, or CRM pipelines." },
      { title: "Custom API Integrations", description: "Link payment updates, billing actions, and internal status alerts reliably." },
    ],
    startingPrice: "₹4,999",
    priceNote: "Standard WhatsApp or Telegram automation setup starts at ₹4,999. Official Meta/WhatsApp Business API conversation charges and external cloud hosting are excluded.",
    serviceNote: "Configured from Thiruvananthapuram with remote testing and handover across Kerala and India.",
    image: "/images/product-bakery-cakes.jpg",
    imageAlt: "Retail bakery orders supported by automated WhatsApp and Telegram alerts",
    relatedServiceSlugs: ["business-automation", "whatsapp-automation", "telegram-bot-development", "crm-development"],
    relatedBlogSlugs: ["how-whatsapp-automation-helps-retail-businesses", "what-is-crm-software-and-why-businesses-need-it"],
    faqs: [
      { question: "Are Meta/WhatsApp Business API conversation fees included in ₹4,999?", answer: "No. ₹4,999 covers standard setup; any third-party WhatsApp BSP or Meta conversation charges are billed directly by those providers." },
      { question: "When should I use Telegram bots instead of WhatsApp?", answer: "Use WhatsApp to communicate with customers, and Telegram bots for lightweight, instant internal team alerts such as new orders, low stock, or enquiry pings." },
    ],
    contactServiceValue: "WhatsApp Automation",
  },
];
