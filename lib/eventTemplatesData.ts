export type EventCategory =
  | "Weddings"
  | "Engagements"
  | "Baby Showers"
  | "Birthdays"
  | "Anniversaries"
  | "Baptisms"
  | "Housewarming"
  | "Naming Ceremonies";

export const eventFilterCategories = [
  "All",
  "Weddings",
  "Engagements",
  "Baby Showers",
  "Birthdays",
  "Anniversaries",
  "Baptisms",
  "Housewarming",
  "Naming Ceremonies",
] as const;

export interface EventTemplate {
  id: string;
  name: string;
  category: EventCategory;
  styleTag: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  recommendedPackage: "Basic" | "Premium" | "Luxury";
  sampleHosts: string;
  sampleTitle: string;
  sampleDate: string;
  sampleVenue: string;
  sampleMessage: string;
  palette: {
    bg: string;
    surface: string;
    accent: string;
    text: string;
    muted: string;
    border: string;
  };
  features: string[];
}

export interface EventPackage {
  id: "basic" | "premium" | "luxury";
  name: "Basic" | "Premium" | "Luxury";
  price: string;
  hostingDuration: string;
  summary: string;
  recommended?: boolean;
  includes: string[];
  notes: string;
}

export const eventPackages: EventPackage[] = [
  {
    id: "basic",
    name: "Basic",
    price: "₹999",
    hostingDuration: "3 months live hosting included",
    summary: "A clean, mobile-first digital invitation link you can share effortlessly on WhatsApp.",
    includes: [
      "1 curated responsive invitation template",
      "Event date, time, schedule & venue details",
      "Google Maps directions button",
      "Up to 5 personal photos in gallery",
      "WhatsApp share-friendly preview link",
      "3 months hosting on HYROPS subdomain",
    ],
    notes: "Custom domain name (.com / .in) available as an optional add-on.",
  },
  {
    id: "premium",
    name: "Premium",
    price: "₹1,999",
    hostingDuration: "6 months live hosting included",
    recommended: true,
    summary: "Our most popular celebration experience with countdown, photo gallery, and RSVP enquiries.",
    includes: [
      "Choice of any signature template + color tweaks",
      "Live event countdown timer",
      "Up to 15 curated gallery photos",
      "Multiple ceremony events timeline",
      "RSVP / guest wish enquiry form (WhatsApp/Email)",
      "Add-to-Calendar button & Google Maps",
      "Optional background music toggle",
      "6 months hosting on HYROPS subdomain",
    ],
    notes: "Content edits before launch included. Custom domain available at actual registrar cost.",
  },
  {
    id: "luxury",
    name: "Luxury",
    price: "₹2,999",
    hostingDuration: "12 months live hosting included",
    summary: "A bespoke storytelling keepsake website designed around your family, photos, and traditions.",
    includes: [
      "Custom visual styling & section sequencing",
      "Story timeline, family welcome note & dress code",
      "Up to 30 high-resolution gallery photos",
      "Embedded invitation or pre-event video link",
      "Multi-day schedule with individual map pins",
      "Guest RSVP & blessings submission workflow",
      "QR code invitation card graphic for print",
      "12 months hosting on HYROPS subdomain",
    ],
    notes: "Includes dedicated design preview round prior to publishing. Custom domain optional.",
  },
];

export const eventTemplates: EventTemplate[] = [
  {
    id: "kasavu-orchid-wedding",
    name: "Kasavu & Orchid",
    category: "Weddings",
    styleTag: "Editorial · Romantic",
    description: "Inspired by timeless Kerala silk and soft lavender florals, featuring story highlights, ceremony timings, and Google Maps.",
    image: "/images/event-wedding-hero.jpg",
    imageAlt: "Modern South Indian wedding couple in ivory and gold silk beneath white orchid floral arch",
    imagePosition: "object-center",
    recommendedPackage: "Premium",
    sampleHosts: "Meera & Arjun",
    sampleTitle: "Together with their families",
    sampleDate: "Sunday, 14 February 2027 · 10:30 AM",
    sampleVenue: "Uday Samudra Lawn, Kovalam, Thiruvananthapuram",
    sampleMessage: "With love and gratitude, we invite you to celebrate the beginning of our new chapter together.",
    palette: {
      bg: "#FAF7FC",
      surface: "#FFFFFF",
      accent: "#632BDB",
      text: "#18132B",
      muted: "#6B6482",
      border: "#EAE2F5",
    },
    features: ["Live countdown", "Multi-event timeline", "Google Maps pin", "Photo gallery"],
  },
  {
    id: "velvet-ring-engagement",
    name: "Velvet Linen",
    category: "Engagements",
    styleTag: "Minimal · Soft Lavender",
    description: "Calm, refined save-the-date layout pairing delicate blush roses with airy serif-feel display hierarchy and instant sharing.",
    image: "/images/event-engagement.jpg",
    imageAlt: "Gold and diamond engagement rings in velvet blush box on soft lavender linen",
    imagePosition: "object-center",
    recommendedPackage: "Basic",
    sampleHosts: "Ananya & Rohan",
    sampleTitle: "Are Getting Engaged",
    sampleDate: "Saturday, 22 November 2026 · 5:00 PM",
    sampleVenue: "The Leela Raviz Courtyard, Kollam",
    sampleMessage: "Join us for an intimate evening of laughter, blessings, and celebration as we exchange rings.",
    palette: {
      bg: "#F8F5FB",
      surface: "#FFFFFF",
      accent: "#7C52B5",
      text: "#221C30",
      muted: "#706880",
      border: "#E8E0F2",
    },
    features: ["Save-the-date link", "Directions map", "RSVP via WhatsApp"],
  },
  {
    id: "botanical-blush-shower",
    name: "Botanical Blush",
    category: "Baby Showers",
    styleTag: "Airy · Pastel Ivory",
    description: "Warm sunlit celebration theme crafted for baby showers and seemantham gatherings with gift notes and easy RSVP.",
    image: "/images/event-baby-shower.jpg",
    imageAlt: "Soft pastel blush pink and ivory botanical baby shower celebration table",
    imagePosition: "object-center",
    recommendedPackage: "Basic",
    sampleHosts: "Divya & Karthik",
    sampleTitle: "A Little One Is on the Way",
    sampleDate: "Sunday, 6 December 2026 · 11:30 AM",
    sampleVenue: "Palm Grove Pavilion, Kochi",
    sampleMessage: "Come shower our growing family with warm wishes, sweet treats, and happy memories.",
    palette: {
      bg: "#FCF8F7",
      surface: "#FFFFFF",
      accent: "#B86B77",
      text: "#2A1F21",
      muted: "#7A6A6D",
      border: "#EFE2E4",
    },
    features: ["Event schedule", "Guest wishes note", "One-tap map"],
  },
  {
    id: "twilight-milestone-birthday",
    name: "Twilight Gold",
    category: "Birthdays",
    styleTag: "Evening · Modern",
    description: "Atmospheric evening invitation tailored for 1st birthdays, 30th/50th milestones, and private dinner celebrations.",
    image: "/images/event-birthday-party.jpg",
    imageAlt: "Candlelit twilight birthday celebration table with minimalist cream cake and warm bokeh lights",
    imagePosition: "object-center",
    recommendedPackage: "Premium",
    sampleHosts: "Nikhil turns 30",
    sampleTitle: "You're Invited to Celebrate",
    sampleDate: "Friday, 18 December 2026 · 7:00 PM",
    sampleVenue: "Skyline Terrace Lounge, Trivandrum",
    sampleMessage: "Good food, warm music, and great company under the lights. Please RSVP so we can save your seat.",
    palette: {
      bg: "#101028",
      surface: "#19193A",
      accent: "#E3B873",
      text: "#FAF8FF",
      muted: "#B4B1CE",
      border: "#2E2C59",
    },
    features: ["Countdown clock", "Dress code card", "Photo gallery"],
  },
  {
    id: "candlelit-anniversary",
    name: "Golden Evening",
    category: "Anniversaries",
    styleTag: "Intimate · Classic",
    description: "Tasteful celebration card designed for silver, golden, or milestone wedding anniversaries with memory gallery support.",
    image: "/images/event-anniversary.jpg",
    imageAlt: "Candlelit luxury anniversary dinner table with cream and blush florals",
    imagePosition: "object-center",
    recommendedPackage: "Luxury",
    sampleHosts: "Lakshmi & Suresh",
    sampleTitle: "25 Years Together",
    sampleDate: "Saturday, 9 January 2027 · 6:30 PM",
    sampleVenue: "Brunton Boatyard Lawn, Fort Kochi",
    sampleMessage: "Celebrating twenty-five wonderful years surrounded by the family and friends who shaped our journey.",
    palette: {
      bg: "#17131B",
      surface: "#231D29",
      accent: "#D9AE8C",
      text: "#FAF6F2",
      muted: "#BEB3AD",
      border: "#382F40",
    },
    features: ["Memory timeline", "30-photo gallery", "QR print card"],
  },
  {
    id: "serene-jasmine-housewarming",
    name: "Jasmine Courtyard",
    category: "Housewarming",
    styleTag: "Warm · Contemporary Kerala",
    description: "Bright, welcoming home ceremony template inspired by fresh jasmine and teak interiors for housewarmings and gruhapravesam.",
    image: "/images/event-housewarming-ceremony.jpg",
    imageAlt: "Modern Kerala home entryway floral arrangement with white jasmine and orchids on teak console",
    imagePosition: "object-right",
    recommendedPackage: "Basic",
    sampleHosts: "The Menon Family",
    sampleTitle: "Home Blessing & Housewarming",
    sampleDate: "Thursday, 28 January 2027 · 9:00 AM",
    sampleVenue: "Greenfields Villa, Kazhakkoottam, Trivandrum",
    sampleMessage: "Our doors are open and our hearts are full. Join us for morning prayers and sadhya lunch.",
    palette: {
      bg: "#FAF9F5",
      surface: "#FFFFFF",
      accent: "#3D6B52",
      text: "#1B241E",
      muted: "#626E66",
      border: "#E5E5DC",
    },
    features: ["Morning & lunch timing", "Exact villa GPS pin", "Family welcome"],
  },
  {
    id: "grace-baptism",
    name: "White Orchid",
    category: "Baptisms",
    styleTag: "Pure · Serene",
    description: "Gentle floral invitation created for baptisms and christenings with church timing, reception venue, and photo keepsake.",
    image: "/images/event-baby-shower.jpg",
    imageAlt: "White ranunculus and greenery minimalist celebration decor in soft sunlight",
    imagePosition: "object-left",
    recommendedPackage: "Basic",
    sampleHosts: "Little Noah Thomas",
    sampleTitle: "Baptism & Thanksgiving",
    sampleDate: "Sunday, 7 February 2027 · 9:30 AM",
    sampleVenue: "St. Mary's Church & Parish Hall, Kottayam",
    sampleMessage: "We warmly invite you to join us in blessing little Noah as he begins his journey of faith.",
    palette: {
      bg: "#F8FAFC",
      surface: "#FFFFFF",
      accent: "#438BFF",
      text: "#121B2E",
      muted: "#64748B",
      border: "#E2E8F0",
    },
    features: ["Church & hall pins", "Blessings note", "Clean mobile share"],
  },
  {
    id: "naming-ceremony-bloom",
    name: "Lotus Morning",
    category: "Naming Ceremonies",
    styleTag: "Traditional · Fresh",
    description: "Warm, airy digital invitation for naming ceremonies and first celebrations with schedule cards and instant WhatsApp sharing.",
    image: "/images/event-housewarming-ceremony.jpg",
    imageAlt: "Sunlit minimal ceremony decor with white jasmine and orchids",
    imagePosition: "object-right",
    recommendedPackage: "Basic",
    sampleHosts: "Baby Aadhya",
    sampleTitle: "Naming Ceremony & Lunch",
    sampleDate: "Saturday, 20 February 2027 · 10:00 AM",
    sampleVenue: "Heritage Courtyard Hall, Thrissur",
    sampleMessage: "Join our family as we celebrate our little one with blessings, joy, and a traditional feast.",
    palette: {
      bg: "#FAF7F2",
      surface: "#FFFFFF",
      accent: "#632BDB",
      text: "#1E192B",
      muted: "#6A6378",
      border: "#EAE4DC",
    },
    features: ["Ceremony schedule", "Google Maps link", "Optional gallery"],
  },
];

export const eventHighlights = [
  "Weddings",
  "Engagements",
  "Baby Showers",
  "Birthdays",
  "Anniversaries",
  "Baptisms",
  "Housewarming",
  "Naming Ceremonies",
  "Graduation Celebrations",
  "Custom Event Websites",
];
