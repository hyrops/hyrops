import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Globe,
  Layout,
  ShoppingCart,
  Store,
  UtensilsCrossed,
  Zap,
} from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import EcommerceDemo from "@/components/EcommerceDemo";
import PortfolioGrid from "@/components/PortfolioGrid";
import FaqAccordion from "@/components/FaqAccordion";
import ContactForm from "@/components/ContactForm";
import WhatsAppButton from "@/components/WhatsAppButton";
import {
  contactConfig,
  getPackageWhatsAppMessage,
  WHATSAPP_MESSAGES,
} from "@/config/contactConfig";
import { packageComparisonRows, websitePackages } from "@/lib/servicesData";

export const metadata: Metadata = {
  title: "Website Development Kerala | Business ₹6,999 & E-commerce ₹14,999+ | HYROPS",
  description:
    "Modern mobile-first business websites starting at ₹6,999 and e-commerce online stores from ₹14,999 in Kerala with WhatsApp integration, SSL, SEO setup, and UPI/card payment gateway.",
  alternates: { canonical: `${contactConfig.websiteUrl}/website-development` },
  openGraph: {
    type: "website",
    url: `${contactConfig.websiteUrl}/website-development`,
    title: "Website Development | Business & E-commerce Websites | HYROPS",
    description:
      "Starter websites ₹6,999, Business websites ₹7,999, and E-commerce stores from ₹14,999 built for Kerala businesses.",
    images: [{ url: "/images/demo-supermarket.jpg", width: 1200, height: 900, alt: "HYROPS Website Development" }],
  },
};

const websiteTypes = [
  { icon: Globe, title: "Business Websites", price: "₹6,999 – ₹7,999", desc: "Trustworthy, mobile-first sites with enquiry forms, WhatsApp chat, Google Maps & SSL." },
  { icon: ShoppingCart, title: "E-commerce Stores", price: "From ₹14,999", desc: "Product catalogues, cart, checkout, UPI/card payment setup & order dashboard." },
  { icon: Layout, title: "Landing Pages", price: "Custom Quote", desc: "High-converting campaign pages designed for Google Ads, Meta Ads & product launches." },
  { icon: Store, title: "Supermarket & Grocery", price: "From ₹14,999", desc: "Organized aisle categories, weekend offers & quick WhatsApp or online orders." },
  { icon: UtensilsCrossed, title: "Restaurants & Bakeries", price: "From ₹7,999", desc: "Fast mobile digital menus, cake pre-order forms & direct commission-free enquiries." },
  { icon: Zap, title: "Portfolio & Brand Sites", price: "From ₹6,999", desc: "Clean editorial showcases for professionals, clinics, studios & consultants." },
];

const faqs = [
  {
    question: "Are domain and hosting included in ₹6,999 and ₹7,999 website packages?",
    answer:
      "Yes. Both include first-year domain registration (subject to availability) and hosting. Annual renewal fees apply after year one.",
  },
  {
    question: "Do e-commerce stores support UPI, debit/credit cards, and Cash on Delivery?",
    answer:
      "Yes. E-commerce websites starting at ₹14,999 integrate supported payment gateways (UPI, cards, net banking) plus COD or WhatsApp confirmation. Gateway transaction fees are billed separately by the provider.",
  },
  {
    question: "Can I upgrade a starter website to an e-commerce store later?",
    answer:
      "Yes. Start with a ₹6,999 or ₹7,999 catalogue website and WhatsApp ordering, then add full cart, checkout, and order management whenever your business is ready.",
  },
];

export default function WebsiteDevelopmentPage() {
  return (
    <div className="bg-[#FAF9FF]">
      {/* Hero */}
      <section className="border-b border-[#E6E3F2] bg-gradient-to-br from-white via-[#F6F3FF] to-[#E8DFFF]/70 pt-10 pb-16 sm:pt-14 sm:pb-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Breadcrumb items={[{ label: "Website Development" }]} />
          <div className="mt-4 grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#632BDB]">
                Website Development · Starting at ₹6,999
              </p>
              <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#0F1021] sm:text-5xl lg:text-6xl leading-[1.06] text-balance">
                Fast, Mobile-First Websites &amp; Online Stores That Convert.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5C5F7A] sm:text-lg">
                From clean business websites (₹6,999) to full e-commerce storefronts (₹14,999+), we
                design and launch digital experiences built for real customer enquiries and orders.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="#pricing"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#09091B] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#632BDB] transition-colors"
                >
                  <span>View Packages</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <WhatsAppButton
                  message={WHATSAPP_MESSAGES.website}
                  label="WhatsApp Enquiry"
                  variant="primary"
                  className="px-6 py-3.5"
                />
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[2rem] border border-[#E6E3F2] bg-white p-2.5 shadow-2xl shadow-[#09091B]/12">
                <div className="aspect-[4/3] overflow-hidden rounded-[1.5rem]">
                  <img
                    src="/images/demo-supermarket.jpg"
                    alt="Modern retail and supermarket website preview"
                    referrerPolicy="no-referrer"
                    className="size-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Types */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#632BDB]">What We Build</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-[#0F1021] sm:text-4xl">
            Website solutions tailored for every business stage.
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {websiteTypes.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-3xl border border-[#E6E3F2] bg-white p-6">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex size-10 items-center justify-center rounded-xl bg-[#E8DFFF] text-[#632BDB]">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-bold text-[#632BDB] tabular-nums">{item.price}</span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#0F1021]">{item.title}</h3>
                  <p className="mt-2 text-sm text-[#5C5F7A] leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive E-commerce Demo */}
      <section id="ecommerce-demo" className="border-y border-[#E6E3F2] bg-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl mb-10">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#632BDB]">Interactive Store Demo</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-[#0F1021] sm:text-4xl">
              Try how customers browse, add to cart, and place orders.
            </h2>
            <p className="mt-2 text-sm text-[#5C5F7A]">
              Simulated storefront experience — switch to Admin Orders after submitting a demo order. No real payment is processed.
            </p>
          </div>
          <EcommerceDemo />
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#632BDB]">Transparent Pricing</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-[#0F1021] sm:text-4xl">
            Website &amp; E-commerce Packages
          </h2>
          <p className="mt-2 text-sm text-[#5C5F7A]">
            Starter (₹6,999) and Business (₹7,999) include first-year domain (subject to availability) and hosting; annual renewal applies after year one.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {websitePackages.map((pkg) => (
              <div
                key={pkg.id}
                className={`flex flex-col rounded-3xl border p-6 bg-white ${
                  pkg.recommended ? "border-[#632BDB] shadow-xl shadow-[#632BDB]/10 ring-1 ring-[#632BDB]/20" : "border-[#E6E3F2]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-[#0F1021]">{pkg.name}</h3>
                  {pkg.recommended && <span className="font-mono text-[10px] font-bold uppercase text-[#632BDB]">Popular</span>}
                </div>
                <div className="mt-4">
                  {pkg.pricePrefix && <span className="block font-mono text-[11px] text-[#5C5F7A]">{pkg.pricePrefix}</span>}
                  <span className="font-mono text-3xl font-bold text-[#0F1021] tabular-nums">{pkg.price}</span>
                  <p className="mt-1 text-xs text-[#5C5F7A]">{pkg.priceLabel}</p>
                </div>
                <p className="mt-3 text-sm text-[#5C5F7A]">{pkg.summary}</p>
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
                      pkg.recommended ? "bg-[#632BDB] text-white hover:bg-[#5220C2]" : "bg-[#09091B] text-white hover:bg-[#632BDB]"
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

          <div className="mt-10 overflow-x-auto rounded-3xl border border-[#E6E3F2] bg-white">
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
              Payment gateway transaction fees and post-Year-1 domain &amp; hosting renewals are billed separately by their respective providers.
            </p>
          </div>
        </div>
      </section>

      {/* Portfolio examples */}
      <section className="border-t border-[#E6E3F2] bg-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-display text-3xl font-extrabold text-[#0F1021] mb-8">Demo Storefront Concepts</h2>
          <PortfolioGrid showFilters={false} initialCategory="E-commerce" limit={3} />
        </div>
      </section>

      {/* FAQs & Contact */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl font-extrabold text-[#0F1021] mb-6">Website FAQs</h2>
            <FaqAccordion items={faqs} />
          </div>
          <div className="lg:col-span-6">
            <ContactForm
              compact
              defaultService="Business Website"
              heading="Request a Website Quote"
              subheading="Share your business type and goals for a clear INR quote."
            />
          </div>
        </div>
      </section>
    </div>
  );
}
