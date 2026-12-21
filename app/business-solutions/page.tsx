import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Globe,
  Layers,
  Megaphone,
  MessageSquare,
  Search,
  ShoppingCart,
  Store,
  UtensilsCrossed,
} from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import EcommerceDemo from "@/components/EcommerceDemo";
import FaqAccordion from "@/components/FaqAccordion";
import CTA from "@/components/CTA";
import WhatsAppButton from "@/components/WhatsAppButton";
import {
  ScrollReveal,
  StaggerGrid,
  StaggerItem,
} from "@/components/MotionPrimitives";
import {
  contactConfig,
  getPackageWhatsAppMessage,
  WHATSAPP_MESSAGES,
} from "@/config/contactConfig";
import {
  mobileAndAutomationPackages,
  packageComparisonRows,
  websitePackages,
} from "@/lib/servicesData";

export const metadata: Metadata = {
  title: "Business Solutions | Websites, E-commerce, CRM & Automation | HYROPS",
  description:
    "Launch a professional business website (from ₹6,999), e-commerce online store (from ₹14,999), supermarket or restaurant ordering site, CRM, SEO, and WhatsApp automation in Kerala.",
  alternates: { canonical: `${contactConfig.websiteUrl}/business-solutions` },
  openGraph: {
    type: "website",
    url: `${contactConfig.websiteUrl}/business-solutions`,
    title: "Business Solutions | Websites, E-commerce, CRM & Automation | HYROPS",
    description:
      "Affordable websites from ₹6,999, e-commerce stores from ₹14,999, WhatsApp automation from ₹4,999, SEO, and digital marketing built for growing businesses.",
    images: [{ url: "/images/demo-supermarket.jpg", width: 1200, height: 900, alt: "HYROPS Business Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Business Solutions | HYROPS Kerala",
    description: "Websites from ₹6,999, E-commerce from ₹14,999, CRM, SEO & WhatsApp Automation.",
    images: ["/images/demo-supermarket.jpg"],
  },
};

const businessServiceCards = [
  {
    icon: Globe,
    title: "Business Websites",
    price: "From ₹6,999",
    description: "Clean, fast, mobile-first sites with service listings, enquiry forms, WhatsApp button, Google Maps, SSL, and Year-1 domain & hosting.",
    href: "/services/website-development",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Development",
    price: "From ₹14,999",
    description: "Full product catalogues, shopping cart, UPI/card payment gateway setup, and simple order management dashboards.",
    href: "/services/ecommerce-development",
  },
  {
    icon: Store,
    title: "Supermarket & Grocery",
    price: "Custom / Store",
    description: "Organized aisles, weekend offers, delivery slots, and direct WhatsApp or online order workflows for local shoppers.",
    href: "/solutions/supermarkets",
  },
  {
    icon: UtensilsCrossed,
    title: "Restaurants & Bakeries",
    price: "From ₹7,999",
    description: "Readable mobile digital menus, cake pre-order requests, directions, and direct commission-free ordering.",
    href: "/solutions/restaurants",
  },
  {
    icon: Layers,
    title: "CRM & Business Software",
    price: "Custom Quote",
    description: "Track customer leads, follow-ups, quotations, and inventory inside a streamlined system tailored to your team.",
    href: "/services/crm-development",
  },
  {
    icon: MessageSquare,
    title: "WhatsApp Automation",
    price: "From ₹4,999",
    description: "Automated greetings, instant FAQ replies, enquiry routing, and order notification alerts via WhatsApp or Telegram.",
    href: "/services/whatsapp-automation",
  },
  {
    icon: Search,
    title: "SEO & Local Search",
    price: "Custom Plan",
    description: "Technical SEO, structured data, local search visibility across Kerala cities, and clean landing page architecture.",
    href: "/services/seo-services",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    price: "Custom Plan",
    description: "Google Ads and social media campaign setup and landing page optimization focused on qualified leads.",
    href: "/services/digital-marketing",
  },
];

const businessFaqs = [
  {
    question: "What is included in the ₹6,999 Starter and ₹7,999 Business website packages?",
    answer:
      "Both include up to 5 responsive pages, mobile-first layout, WhatsApp integration, Google Maps directions, SSL certificate, and first-year domain registration (subject to availability) plus hosting. Annual renewal charges apply after year one.",
  },
  {
    question: "Do e-commerce stores support UPI, debit/credit cards, and Cash on Delivery?",
    answer:
      "Yes. E-commerce websites starting at ₹14,999 integrate supported payment gateways (UPI, cards, net banking) as well as Cash on Delivery or WhatsApp confirmation options. Gateway transaction fees are billed directly by the payment provider.",
  },
  {
    question: "Can I start with a simple catalogue website and upgrade to full e-commerce later?",
    answer:
      "Yes. Many Kerala retailers launch with a ₹6,999 or ₹7,999 website and WhatsApp ordering first, then upgrade seamlessly to full cart, checkout, and inventory management as order volume grows.",
  },
  {
    question: "Are ad spend or WhatsApp Business API charges included in package prices?",
    answer:
      "No. Third-party charges such as Google/Meta ad spend, Meta/WhatsApp API conversation fees, SMS credits, and post-year-1 domain/hosting renewals are paid separately to those providers.",
  },
];

export default function BusinessSolutionsPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "HYROPS Business Solutions",
    provider: { "@id": `${contactConfig.websiteUrl}/#organization` },
    areaServed: [{ "@type": "State", name: "Kerala" }, { "@type": "Country", name: "India" }],
    description:
      "Business website development (₹6,999+), e-commerce stores (₹14,999+), CRM development, WhatsApp automation (₹4,999+), SEO, and digital marketing.",
    offers: {
      "@type": "AggregateOffer",
      lowPrice: "4999",
      priceCurrency: "INR",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: businessFaqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <div className="bg-[#FAF9FF]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#E6E3F2] bg-gradient-to-br from-white via-[#F6F3FF] to-[#E8DFFF]/70 pt-10 pb-16 sm:pt-14 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Business Solutions" }]} />

          <div className="mt-4 grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#632BDB]">
                Business Solutions · Starting at ₹6,999
              </p>
              <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-[#0F1021] sm:text-5xl lg:text-6xl text-balance leading-[1.06]">
                Your Business Deserves a Strong Digital Presence.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5C5F7A] sm:text-lg">
                From neighborhood supermarkets and boutiques to growing D2C brands, we build fast
                websites, online stores, CRM systems, and WhatsApp automation engineered for daily
                enquiries and real orders.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact?service=Business+Website"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#09091B] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#09091B]/15 transition-all hover:bg-[#632BDB]"
                >
                  <span>Start Your Website</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <WhatsAppButton
                  message={WHATSAPP_MESSAGES.website}
                  label="WhatsApp Enquiry"
                  variant="primary"
                  className="px-6 py-3.5"
                />
              </div>

              <p className="mt-6 text-xs text-[#5C5F7A]">
                Starter Website ₹6,999 · Business Website ₹7,999 · E-commerce ₹14,999+ · Automation ₹4,999+
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[2rem] border border-[#E6E3F2] bg-white p-2.5 shadow-2xl shadow-[#09091B]/12">
                <div className="aspect-[4/3] overflow-hidden rounded-[1.5rem]">
                  <img
                    src="/images/demo-supermarket.jpg"
                    alt="Modern supermarket and retail e-commerce platform demo"
                    className="size-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#632BDB]">
              Core Capabilities
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0F1021] sm:text-4xl">
              Built to convert visitors into direct enquiries and orders.
            </h2>
          </ScrollReveal>

          <StaggerGrid className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {businessServiceCards.map((card) => {
              const Icon = card.icon;
              return (
                <StaggerItem key={card.title}>
                  <Link
                    href={card.href}
                    className="group flex h-full flex-col rounded-3xl border border-[#E6E3F2] bg-white p-6 transition-all hover:border-[#632BDB]/45 hover:shadow-lg"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex size-10 items-center justify-center rounded-xl bg-[#E8DFFF]/75 text-[#632BDB] group-hover:bg-[#632BDB] group-hover:text-white transition-colors">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[11px] font-bold text-[#632BDB] tabular-nums">
                        {card.price}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-[#0F1021]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#5C5F7A] flex-1">
                      {card.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#632BDB]">
                      <span>Explore</span>
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Interactive E-commerce Store Simulator */}
      <section className="bg-white py-20 sm:py-24 border-y border-[#E6E3F2] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal className="max-w-2xl mb-10">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#632BDB]">
              Interactive Store Demo
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0F1021] sm:text-4xl">
              Try how your customers will browse, add to cart, and place orders.
            </h2>
            <p className="mt-2 text-sm text-[#5C5F7A]">
              Simulated storefront experience — switch to the Admin Orders tab after placing a demo order. No real payment is processed.
            </p>
          </ScrollReveal>
          <EcommerceDemo />
        </div>
      </section>

      {/* Transparent Pricing */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal className="max-w-2xl mb-12">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#632BDB]">
              Business Packages
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0F1021] sm:text-4xl">
              Transparent starting prices in INR.
            </h2>
            <p className="mt-2 text-sm text-[#5C5F7A]">
              Starter (₹6,999) and Business (₹7,999) packages include first-year domain registration (subject to availability) and hosting; annual renewal applies after year one.
            </p>
          </ScrollReveal>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {websitePackages.map((pkg) => (
              <div
                key={pkg.id}
                className={`flex flex-col rounded-3xl border p-6 ${
                  pkg.recommended
                    ? "border-[#632BDB] bg-white shadow-xl shadow-[#632BDB]/10 ring-1 ring-[#632BDB]/20"
                    : "border-[#E6E3F2] bg-white"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-[#0F1021]">{pkg.name}</h3>
                  {pkg.recommended && (
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#632BDB]">
                      Popular
                    </span>
                  )}
                </div>
                <div className="mt-4">
                  {pkg.pricePrefix && (
                    <span className="block font-mono text-[11px] text-[#5C5F7A]">{pkg.pricePrefix}</span>
                  )}
                  <span className="font-mono text-3xl font-bold text-[#0F1021] tabular-nums">{pkg.price}</span>
                  <p className="mt-1 text-xs text-[#5C5F7A]">{pkg.priceLabel}</p>
                </div>
                <p className="mt-3 text-sm text-[#5C5F7A] leading-relaxed">{pkg.summary}</p>
                <ul className="mt-5 space-y-2 border-t border-[#E6E3F2] pt-5 text-xs text-[#0F1021]/90 flex-1">
                  {pkg.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <Check className="size-3.5 text-[#632BDB] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 space-y-2">
                  <Link
                    href={`/contact?service=${encodeURIComponent(pkg.serviceQuery)}`}
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                      pkg.recommended
                        ? "bg-[#632BDB] text-white hover:bg-[#5220C2]"
                        : "bg-[#09091B] text-white hover:bg-[#632BDB]"
                    }`}
                  >
                    <span>{pkg.ctaLabel}</span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                  <WhatsAppButton
                    message={getPackageWhatsAppMessage(pkg)}
                    label="WhatsApp"
                    variant="compact"
                    className="w-full py-2.5"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Automation & Mobile strip */}
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {mobileAndAutomationPackages.map((pkg) => (
              <div key={pkg.id} className="rounded-3xl border border-[#E6E3F2] bg-white p-6 flex flex-col">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#632BDB]">
                      {pkg.category === "mobile" ? "Mobile App" : "Automation"}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-[#0F1021]">{pkg.name}</h3>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="block font-mono text-[10px] text-[#5C5F7A]">{pkg.pricePrefix}</span>
                    <span className="font-mono text-xl font-bold text-[#0F1021] tabular-nums">{pkg.price}</span>
                  </div>
                </div>
                <p className="mt-2.5 text-sm text-[#5C5F7A] flex-1">{pkg.summary}</p>
                <div className="mt-4 pt-3 border-t border-[#E6E3F2] flex items-center justify-between">
                  <Link href={`/contact?service=${encodeURIComponent(pkg.serviceQuery)}`} className="text-xs font-semibold text-[#632BDB] hover:underline">
                    Get Started →
                  </Link>
                  <WhatsAppButton message={getPackageWhatsAppMessage(pkg)} label="WhatsApp" variant="compact" />
                </div>
              </div>
            ))}
          </div>

          {/* Comparison table */}
          <div className="mt-12 overflow-x-auto rounded-3xl border border-[#E6E3F2] bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#FAF9FF] border-b border-[#E6E3F2]">
                <tr className="text-xs font-mono uppercase tracking-wider text-[#5C5F7A]">
                  <th className="py-3.5 px-5">Feature</th>
                  <th className="py-3.5 px-4">Starter (₹6,999)</th>
                  <th className="py-3.5 px-4 text-[#632BDB]">Business (₹7,999)</th>
                  <th className="py-3.5 px-5">E-commerce (₹14,999+)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6E3F2]">
                {packageComparisonRows.map((row) => (
                  <tr key={row.feature}>
                    <td className="py-3 px-5 font-medium text-[#0F1021]">{row.feature}</td>
                    <td className="py-3 px-4 text-[#5C5F7A]">{row.starter}</td>
                    <td className="py-3 px-4 font-semibold text-[#0F1021]">{row.business}</td>
                    <td className="py-3 px-5 text-[#0F1021]">{row.ecommerce}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 rounded-2xl border border-[#E6E3F2] bg-white p-5 flex items-start gap-3">
            <CheckCircle2 className="size-5 text-[#632BDB] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs leading-relaxed text-[#5C5F7A]">
              <strong className="text-[#0F1021]">Third-party &amp; renewal disclosures:</strong> Payment gateway transaction fees, SMS/WhatsApp Business API charges, Google Play ($25) &amp; Apple Developer ($99/yr) fees, ad spend, cloud usage bills, and post-Year-1 domain &amp; hosting renewals are billed separately by their respective providers.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-white py-20 border-t border-[#E6E3F2] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center font-display text-3xl font-extrabold text-[#0F1021] mb-10">
            Business Solutions FAQs
          </h2>
          <FaqAccordion items={businessFaqs} />
        </div>
      </section>

      <CTA
        title="Ready to launch your business website or online store?"
        description="Share your requirement and receive a clear timeline, scope, and INR quotation from our team in Kerala."
        primaryLabel="Request Business Quote"
        primaryHref="/contact?service=Business+Website"
        whatsAppService="Business Website"
        secondaryLabel="Full Pricing Terms"
        secondaryHref="/pricing"
      />
    </div>
  );
}
