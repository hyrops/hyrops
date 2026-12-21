import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  Bot,
  CalendarHeart,
  CheckCircle2,
  Cloud,
  Code2,
  Cpu,
  Globe,
  Layers,
  MapPin,
  MessageSquare,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Store,
  UtensilsCrossed,
  Workflow,
} from "lucide-react";
import HeroSection from "@/components/HeroSection";
import EventTemplatesStudio from "@/components/EventTemplatesStudio";
import PortfolioGrid from "@/components/PortfolioGrid";
import FaqAccordion from "@/components/FaqAccordion";
import CTA from "@/components/CTA";
import {
  AnimatedTimeline,
  ScrollReveal,
  StaggerGrid,
  StaggerItem,
} from "@/components/MotionPrimitives";
import { contactConfig } from "@/config/contactConfig";
import { homeFaqItems, workflowSteps } from "@/lib/solutionsData";
import { localLandingPages } from "@/lib/localPagesData";

export const metadata: Metadata = {
  title: "HYROPS | Business Websites, Event Websites & Technology Solutions",
  description:
    "Digital solutions for businesses, individuals, and enterprises in Kerala, India. Business websites from ₹6,999, event invitation websites from ₹999, e-commerce, mobile apps, AI, cloud & DevOps.",
  alternates: { canonical: contactConfig.websiteUrl },
  openGraph: {
    title: "HYROPS | Business Websites, Event Websites & Technology Solutions",
    description:
      "Building digital experiences, empowering businesses, celebrating moments. Websites from ₹6,999, event websites from ₹999, and custom technology solutions.",
    url: contactConfig.websiteUrl,
    siteName: "HYROPS",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/event-wedding-hero.jpg",
        width: 1200,
        height: 900,
        alt: "HYROPS Business Websites, Event Websites, and Technology Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HYROPS | Business Websites, Event Websites & Technology Solutions",
    description:
      "Websites from ₹6,999, Event Websites from ₹999, plus E-commerce, Mobile Apps, AI, Cloud & DevOps.",
    images: ["/images/event-wedding-hero.jpg"],
  },
};

const primaryDivisions = [
  {
    id: "business",
    eyebrow: "01 · For Brands & Local Businesses",
    title: "Business Solutions",
    price: "Starting at ₹6,999",
    description:
      "Fast, mobile-first business websites, e-commerce stores, restaurant menus, CRM workflows, SEO, and WhatsApp automation built to convert enquiries into customers.",
    cta: "Explore Business Solutions",
    href: "/business-solutions",
    image: "/images/demo-supermarket.jpg",
    imageAlt: "Modern supermarket and e-commerce storefront mockup",
    tone: "light" as const,
    highlights: ["Business Websites ₹6,999+", "E-commerce ₹14,999+", "WhatsApp Automation ₹4,999+"],
  },
  {
    id: "events",
    eyebrow: "02 · For Personal Celebrations",
    title: "Event Websites",
    price: "Starting at ₹999",
    description:
      "Shareable, beautifully crafted digital invitation websites for weddings, engagements, baby showers, birthdays, anniversaries, baptisms, and housewarmings.",
    cta: "Browse Event Templates",
    href: "/event-websites",
    image: "/images/event-wedding-hero.jpg",
    imageAlt: "Editorial wedding invitation website photography",
    tone: "lavender" as const,
    highlights: ["Basic ₹999", "Premium ₹1,999", "Luxury ₹2,999"],
  },
  {
    id: "technology",
    eyebrow: "03 · For Startups & Enterprises",
    title: "Technology Solutions",
    price: "Custom Quotation",
    description:
      "End-to-end engineering across mobile applications, AI-powered workflows, custom software, Microsoft Azure, AWS, Kubernetes, Terraform, DevOps, and CI/CD pipelines.",
    cta: "Explore Technology",
    href: "/technology-solutions",
    image: "/images/demo-dashboard.jpg",
    imageAlt: "Cloud architecture and software engineering dashboard console",
    tone: "dark" as const,
    highlights: ["Mobile Apps & AI", "Azure & AWS Cloud", "Kubernetes & DevOps"],
  },
];

const featuredBusinessCapabilities = [
  {
    icon: Globe,
    title: "Business Websites",
    summary: "Starter (₹6,999) and Business (₹7,999) responsive sites with WhatsApp, Maps, SSL, and Year-1 domain & hosting.",
    href: "/services/website-development",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Stores",
    summary: "Product catalogues, cart, checkout, payment gateway integration, and admin order queues starting at ₹14,999.",
    href: "/services/ecommerce-development",
  },
  {
    icon: Store,
    title: "Supermarkets & Grocery",
    summary: "Aisle-based categories, weekend offers, delivery slots, and direct WhatsApp or online ordering.",
    href: "/solutions/supermarkets",
  },
  {
    icon: UtensilsCrossed,
    title: "Restaurants & Bakeries",
    summary: "Fast mobile digital menus, cake pre-order forms, directions, and commission-free enquiry flows.",
    href: "/solutions/restaurants",
  },
  {
    icon: Layers,
    title: "CRM & Lead Systems",
    summary: "Organize customer enquiries, quotations, follow-ups, and team pipelines inside one clean dashboard.",
    href: "/services/crm-development",
  },
  {
    icon: MessageSquare,
    title: "WhatsApp & Telegram Automation",
    summary: "Instant greetings, FAQ replies, and automated order/enquiry notifications starting at ₹4,999.",
    href: "/services/whatsapp-automation",
  },
];

const techCapabilities = [
  {
    icon: Sparkles,
    title: "AI Solutions",
    description: "Practical AI integrations, intelligent workflows, document processing, and customer support assistants.",
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description: "Android and iOS applications tailored for retail ordering, bookings, and customer engagement.",
  },
  {
    icon: Cloud,
    title: "Cloud Architecture",
    description: "Structured infrastructure design, migration planning, and cost-aware deployments on Azure and AWS.",
  },
  {
    icon: Workflow,
    title: "DevOps & CI/CD",
    description: "Automated build/release pipelines, containerization, Kubernetes orchestration, and Terraform IaC.",
  },
  {
    icon: Bot,
    title: "Automation Systems",
    description: "Webhook orchestration, WhatsApp/Telegram alerts, and scheduled operational workflows.",
  },
  {
    icon: Code2,
    title: "Custom Software",
    description: "Web portals, internal dashboards, billing flows, inventory systems, and API backends.",
  },
];

const whyHyropsPoints = [
  {
    title: "One Unified Partner",
    description: "From ₹999 family event invitations to business websites and cloud infrastructure under one roof.",
  },
  {
    title: "Transparent INR Pricing",
    description: "Upfront starting prices, clear hosting durations, and explicit third-party cost notes before work begins.",
  },
  {
    title: "Mobile-First Craft",
    description: "Every website, store, and invitation is designed primarily for the phones your guests and buyers use daily.",
  },
  {
    title: "Direct Engineering Access",
    description: "Work directly with our Thiruvananthapuram team via WhatsApp, email, or scheduled calls.",
  },
  {
    title: "Modern, Maintainable Stack",
    description: "Built on TypeScript, React, Next.js, and proven cloud tooling for speed, SEO, and reliability.",
  },
  {
    title: "Honest Scope & Deliverables",
    description: "Zero hidden renewals, fake reviews, or unverified claims—every demo is clearly labelled.",
  },
];

export default function HomePage() {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: contactConfig.brandName,
    url: contactConfig.websiteUrl,
    description: contactConfig.tagline,
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homeFaqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* 1. Signature Animated Split-Screen Hero */}
      <HeroSection />

      {/* 2. Three Primary Solution Cards */}
      <section id="solutions" className="scroll-mt-20 py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#632BDB]">
              Three Focused Divisions
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0F1021] sm:text-5xl text-balance">
              Digital solutions built for every stage of growth and life.
            </h2>
          </ScrollReveal>

          <StaggerGrid className="mt-12 grid gap-6 lg:grid-cols-3">
            {primaryDivisions.map((div) => {
              const isDark = div.tone === "dark";
              const isLavender = div.tone === "lavender";
              return (
                <StaggerItem key={div.id} className="h-full">
                  <Link
                    href={div.href}
                    className={`group flex h-full flex-col overflow-hidden rounded-[2rem] border p-3 transition-all duration-500 hover:-translate-y-1.5 ${
                      isDark
                        ? "border-white/10 bg-[#09091B] text-white shadow-xl shadow-[#09091B]/20 hover:shadow-2xl hover:shadow-[#632BDB]/20"
                        : isLavender
                        ? "border-[#E1D4F9] bg-gradient-to-br from-[#F7F2FF] via-white to-[#FCF0FA] text-[#0F1021] shadow-sm hover:border-[#632BDB]/45 hover:shadow-xl hover:shadow-[#632BDB]/10"
                        : "border-[#E6E3F2] bg-white text-[#0F1021] shadow-sm hover:border-[#632BDB]/45 hover:shadow-xl hover:shadow-[#09091B]/[0.08]"
                    }`}
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[1.5rem]">
                      <img
                        src={div.image}
                        alt={div.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>

                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <p
                        className={`font-mono text-[10px] font-semibold uppercase tracking-[0.15em] ${
                          isDark ? "text-[#438BFF]" : "text-[#632BDB]"
                        }`}
                      >
                        {div.eyebrow}
                      </p>

                      <div className="mt-2.5 flex items-baseline justify-between gap-3">
                        <h3 className="font-display text-2xl font-extrabold tracking-tight">
                          {div.title}
                        </h3>
                      </div>

                      <p
                        className={`mt-1 font-mono text-sm font-bold tabular-nums ${
                          isDark ? "text-[#E8DFFF]" : "text-[#632BDB]"
                        }`}
                      >
                        {div.price}
                      </p>

                      <p
                        className={`mt-3 text-sm leading-relaxed flex-1 ${
                          isDark ? "text-slate-300" : "text-[#5C5F7A]"
                        }`}
                      >
                        {div.description}
                      </p>

                      <p
                        className={`mt-4 pt-3.5 border-t text-[11px] font-mono ${
                          isDark
                            ? "border-white/10 text-slate-400"
                            : "border-[#E6E3F2] text-[#5C5F7A]"
                        }`}
                      >
                        {div.highlights.join(" · ")}
                      </p>

                      <span
                        className={`mt-5 inline-flex items-center gap-2 text-sm font-semibold ${
                          isDark
                            ? "text-white group-hover:text-[#438BFF]"
                            : "text-[#09091B] group-hover:text-[#632BDB]"
                        } transition-colors`}
                      >
                        <span>{div.cta}</span>
                        <ArrowRight
                          className="size-4 transition-transform group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* 3. Featured Business Solutions */}
      <section className="bg-white py-20 sm:py-24 border-y border-[#E6E3F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#632BDB]">
                Business Solutions
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0F1021] sm:text-4xl text-balance">
                Everything your business needs to attract buyers and sell online.
              </h2>
            </div>
            <Link
              href="/business-solutions"
              className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-[#09091B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#632BDB]"
            >
              <span>Explore Business Solutions</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </ScrollReveal>

          <StaggerGrid className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredBusinessCapabilities.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <Link
                    href={item.href}
                    className="group flex h-full flex-col rounded-3xl border border-[#E6E3F2] bg-[#FAF9FF]/70 p-6 transition-all hover:border-[#632BDB]/45 hover:bg-white hover:shadow-lg hover:shadow-[#09091B]/[0.05]"
                  >
                    <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-[#E8DFFF]/75 text-[#632BDB] transition-colors group-hover:bg-[#632BDB] group-hover:text-white">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-display text-xl font-bold text-[#0F1021]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5C5F7A] flex-1">
                      {item.summary}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#632BDB]">
                      <span>Learn more</span>
                      <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerGrid>

          <p className="mt-8 text-xs text-[#5C5F7A]">
            Starter (₹6,999) and Business (₹7,999) websites include first-year domain registration (subject to availability) and hosting; annual renewal applies after year 1. Third-party payment gateway, SMS, and WhatsApp API fees are billed separately.{" "}
            <Link href="/pricing" className="font-semibold text-[#632BDB] hover:underline">
              View full pricing →
            </Link>
          </p>
        </div>
      </section>

      {/* 4. Event Website Showcase */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F8F3FF] via-[#FAF9FF] to-[#FCF3FA] py-20 sm:py-24 border-b border-[#E6E3F2]">
        <div
          className="pointer-events-none absolute top-10 right-[-8%] h-80 w-80 rounded-full opacity-40 blur-3xl"
          style={{ background: "radial-gradient(circle, #F4D9F3 0%, transparent 70%)" }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#632BDB]">
                <CalendarHeart className="size-3.5" aria-hidden="true" />
                <span>Event Websites · Starting at ₹999</span>
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0F1021] sm:text-4xl text-balance">
                Every special moment deserves a beautiful digital invitation.
              </h2>
              <p className="mt-3 text-base text-[#5C5F7A]">
                Tap any template below to preview it inside a live mobile mockup, test your own
                names and photo, and compare our Basic (₹999), Premium (₹1,999), and Luxury
                (₹2,999) packages.
              </p>
            </div>
            <Link
              href="/event-websites"
              className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-[#632BDB] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#632BDB]/25 transition-colors hover:bg-[#5220C2]"
            >
              <span>View All Templates</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </ScrollReveal>

          <EventTemplatesStudio compact limit={6} />
        </div>
      </section>

      {/* 5. Technology Capabilities (Dark Engineering Band) */}
      <section className="relative overflow-hidden bg-[#09091B] py-20 sm:py-24 text-white">
        <div className="tech-grid-pattern pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full opacity-30 blur-3xl"
          style={{ background: "radial-gradient(circle, #632BDB 0%, transparent 70%)" }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 right-10 h-96 w-96 rounded-full opacity-25 blur-3xl"
          style={{ background: "radial-gradient(circle, #438BFF 0%, transparent 70%)" }}
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#438BFF]">
                Technology Solutions
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl text-balance">
                Engineering reliable apps, automation, and cloud infrastructure.
              </h2>
              <p className="mt-3 text-base text-slate-300">
                Custom-scoped software, AI integration, Microsoft Azure, AWS, Kubernetes,
                Terraform, and CI/CD delivery built for growing teams.
              </p>
            </div>
            <Link
              href="/technology-solutions"
              className="shrink-0 inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#09091B]"
            >
              <span>Explore Technology</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </ScrollReveal>

          <StaggerGrid className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {techCapabilities.map((cap) => {
              const Icon = cap.icon;
              return (
                <StaggerItem
                  key={cap.title}
                  className="rounded-3xl border border-white/12 bg-white/[0.04] p-6 backdrop-blur-sm transition-colors hover:border-[#438BFF]/45 hover:bg-white/[0.07]"
                >
                  <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-[#632BDB]/25 text-[#E8DFFF] border border-[#632BDB]/35">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-white">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {cap.description}
                  </p>
                </StaggerItem>
              );
            })}
          </StaggerGrid>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 font-mono text-xs text-slate-400">
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <Cpu className="size-3.5 text-[#438BFF]" aria-hidden="true" />
              Core Stack:
            </span>
            <span>Next.js &amp; TypeScript</span>
            <span>React Native / Mobile</span>
            <span>Microsoft Azure &amp; AWS</span>
            <span>Kubernetes &amp; Docker</span>
            <span>Terraform &amp; CI/CD</span>
          </div>
        </div>
      </section>

      {/* 6. Portfolio Preview with Category Filters */}
      <section className="bg-[#FAF9FF] py-20 sm:py-24 border-b border-[#E6E3F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#632BDB]">
                Interactive Portfolio · Demo Projects
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0F1021] sm:text-4xl text-balance">
                Sample storefronts, event invitations, apps, and consoles.
              </h2>
              <p className="mt-2 text-sm text-[#5C5F7A]">
                Every showcase item is explicitly labelled as a <strong>DEMO PROJECT</strong>{" "}
                demonstrating our design craft and interactive architecture.
              </p>
            </div>
            <Link
              href="/portfolio"
              className="shrink-0 inline-flex items-center gap-1.5 text-sm font-semibold text-[#632BDB] hover:text-[#09091B]"
            >
              <span>View Full Portfolio</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </ScrollReveal>

          <PortfolioGrid limit={6} showFilters />
        </div>
      </section>

      {/* 7. How We Work (4-Step Animated Timeline) */}
      <section className="bg-white py-20 sm:py-24 border-b border-[#E6E3F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="max-w-2xl mb-14">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#632BDB]">
              How We Work
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0F1021] sm:text-4xl text-balance">
              Four clear steps from idea to launch.
            </h2>
          </ScrollReveal>
          <AnimatedTimeline steps={workflowSteps} />
        </div>
      </section>

      {/* 8. Why HYROPS */}
      <section className="bg-[#FAF9FF] py-20 sm:py-24 border-b border-[#E6E3F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#632BDB]">
              Why HYROPS
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0F1021] sm:text-4xl text-balance">
              Built on clear scope, modern craft, and direct communication.
            </h2>
          </ScrollReveal>

          <StaggerGrid className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyHyropsPoints.map((item) => (
              <StaggerItem
                key={item.title}
                className="rounded-3xl border border-[#E6E3F2] bg-white p-6"
              >
                <CheckCircle2 className="size-5 text-[#632BDB]" aria-hidden="true" />
                <h3 className="mt-3.5 font-display text-lg font-bold text-[#0F1021]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C5F7A]">
                  {item.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerGrid>

          {/* Local Service Areas link strip for preserved SEO */}
          <div className="mt-12 pt-8 border-t border-[#E6E3F2]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-[#5C5F7A]">
                <MapPin className="size-3.5 text-[#632BDB]" aria-hidden="true" />
                <span>Serving Kerala, India &amp; Remote Clients</span>
              </p>
              <Link
                href="/locations"
                className="text-xs font-semibold text-[#632BDB] hover:text-[#09091B]"
              >
                All Service Areas →
              </Link>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {localLandingPages.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/locations/${loc.slug}`}
                  className="rounded-xl border border-[#E6E3F2] bg-white px-3.5 py-2 text-xs font-medium text-[#0F1021] transition-colors hover:border-[#632BDB]/40 hover:text-[#632BDB]"
                >
                  {loc.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center mb-10">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#632BDB]">
              Frequently Asked Questions
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0F1021] sm:text-4xl">
              Clear answers before you begin
            </h2>
          </ScrollReveal>
          <FaqAccordion items={homeFaqItems} />
          <p className="mt-6 flex items-center justify-center gap-1.5 text-xs text-[#5C5F7A]">
            <ShieldCheck className="size-3.5 text-[#632BDB]" aria-hidden="true" />
            <span>Need help picking a division? Message us on WhatsApp anytime during business hours.</span>
          </p>
        </div>
      </section>

      {/* 9. Final CTA */}
      <CTA
        title="Have an Idea? Let's Bring It to Life."
        description="Whether you're launching a business website, planning a special celebration, or architecting custom software and cloud infrastructure, HYROPS is ready to help."
        primaryLabel="Start Your Project"
        primaryHref="/contact"
        secondaryLabel="Explore Pricing"
        secondaryHref="/pricing"
      />
    </>
  );
}
