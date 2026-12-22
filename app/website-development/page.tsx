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
import DivisionHero from "@/components/DivisionHero";
import JsonLd from "@/components/JsonLd";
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
import { faqSchema, serviceSchema } from "@/lib/structuredData";

export const metadata: Metadata = {
  title: "Website Development in Kerala from ₹6,999 | HYROPS",
  description:
    "Business websites from ₹6,999 and e-commerce stores from ₹14,999 in Kerala. Mobile-first design, WhatsApp, Google Maps, SSL, SEO setup and UPI or card checkout.",
  alternates: { canonical: `${contactConfig.websiteUrl}/website-development` },
  openGraph: {
    type: "website",
    url: `${contactConfig.websiteUrl}/website-development`,
    title: "Website Development in Kerala from ₹6,999 | HYROPS",
    description:
    "Business websites from ₹6,999 and e-commerce stores from ₹14,999 in Kerala. Mobile-first design, WhatsApp, Google Maps, SSL, SEO setup and UPI or card checkout.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "HYROPS Website Development" }],
  },
};

const websiteTypes = [
  { icon: Globe, title: "Business Websites", price: "₹6,999 – ₹7,999", desc: "Your services, photos and location in one trustworthy place, with WhatsApp chat, enquiry forms, Google Maps and SSL." },
  { icon: ShoppingCart, title: "E-commerce Stores", price: "From ₹14,999", desc: "A shop that never closes: catalogue, cart, UPI and card checkout, and a dashboard for every order." },
  { icon: Layout, title: "Landing Pages", price: "Custom Quote", desc: "One page with one job. Made for Google Ads, Meta Ads and product launches." },
  { icon: Store, title: "Supermarket & Grocery", price: "From ₹14,999", desc: "Aisles people can browse from the sofa, weekend offers, and orders by WhatsApp or online." },
  { icon: UtensilsCrossed, title: "Restaurants & Bakeries", price: "From ₹7,999", desc: "Menus that open fast, cake pre-orders, and enquiries that come straight to you without commission." },
  { icon: Zap, title: "Portfolio & Brand Sites", price: "From ₹6,999", desc: "A polished home for professionals, clinics, studios and consultants to show their best work." },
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
    <div className="bg-background">
      <JsonLd
        data={serviceSchema({
          name: "Website Development",
          description: "Business websites from ₹6,999 and e-commerce stores from ₹14,999 in Kerala. Mobile-first design, WhatsApp, Google Maps, SSL, SEO setup and UPI or card checkout.",
          path: "/website-development",
          lowPrice: "6999",
        })}
      />
      <JsonLd data={faqSchema(faqs)} />
      <DivisionHero
        division="website"
        breadcrumb={[{ label: "Website Development" }]}
        title="Websites that sell while you sleep."
        description="From a tidy five-page site to a full online store, we build fast, mobile-first websites for businesses in Kerala. Customers find you, trust you and message you."
        price="Business websites from ₹6,999. Online stores from ₹14,999."
        actionLabel="See the packages"
        actionHref="#pricing"
        whatsAppMessage={WHATSAPP_MESSAGES.website}
      />

      {/* Types */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="font-display text-sm font-bold text-brand">What We Build</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-foreground sm:text-4xl">
            A website for wherever your business is today.
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {websiteTypes.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-3xl border border-border bg-white p-6">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex size-10 items-center justify-center rounded-xl bg-ice text-brand">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-bold text-brand tabular-nums">{item.price}</span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive E-commerce Demo */}
      <section id="ecommerce-demo" className="border-y border-border bg-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl mb-10">
            <p className="font-display text-sm font-bold text-brand">Interactive Store Demo</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-foreground sm:text-4xl">
              Go on, place a pretend order.
            </h2>
            <p className="mt-2 text-sm text-muted">
              Add something to the cart, check out, then switch to Admin Orders to see it from the shopkeeper’s side. No real payment is taken.
            </p>
          </div>
          <EcommerceDemo />
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="font-display text-sm font-bold text-brand">Transparent Pricing</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-foreground sm:text-4xl">
            Pick a package, or start small and grow.
          </h2>
          <p className="mt-2 text-sm text-muted">
            Starter (₹6,999) and Business (₹7,999) include first-year domain (subject to availability) and hosting; annual renewal applies after year one.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {websitePackages.map((pkg) => (
              <div
                key={pkg.id}
                className={`flex flex-col rounded-3xl border p-6 bg-white ${
                  pkg.recommended ? "border-brand shadow-xl shadow-brand/10 ring-1 ring-brand/20" : "border-border"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-foreground">{pkg.name}</h3>
                  {pkg.recommended && <span className="font-mono text-xs font-bold uppercase text-brand">Popular</span>}
                </div>
                <div className="mt-4">
                  {pkg.pricePrefix && <span className="block font-mono text-xs text-muted">{pkg.pricePrefix}</span>}
                  <span className="font-mono text-3xl font-bold text-foreground tabular-nums">{pkg.price}</span>
                  <p className="mt-1 text-xs text-muted">{pkg.priceLabel}</p>
                </div>
                <p className="mt-3 text-sm text-muted">{pkg.summary}</p>
                <ul className="mt-5 space-y-2 border-t border-border pt-5 text-xs text-foreground/90 flex-1">
                  {pkg.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <Check className="size-3.5 text-brand shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 space-y-2">
                  <Link
                    href={`/contact?service=${encodeURIComponent(pkg.serviceQuery)}`}
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                      pkg.recommended ? "bg-brand text-white hover:bg-brand-hover" : "bg-navy text-white hover:bg-brand"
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

          <div className="mt-10 overflow-x-auto rounded-3xl border border-border bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-background border-b border-border">
                <tr className="text-xs font-mono uppercase tracking-wider text-muted">
                  <th className="py-3.5 px-5">Feature</th>
                  <th className="py-3.5 px-4">Starter (₹6,999)</th>
                  <th className="py-3.5 px-4 text-brand">Business (₹7,999)</th>
                  <th className="py-3.5 px-5">E-commerce (₹14,999+)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {packageComparisonRows.map((row) => (
                  <tr key={row.feature}>
                    <td className="py-3 px-5 font-medium text-foreground">{row.feature}</td>
                    <td className="py-3 px-4 text-muted">{row.starter}</td>
                    <td className="py-3 px-4 font-semibold text-foreground">{row.business}</td>
                    <td className="py-3 px-5 text-foreground">{row.ecommerce}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 rounded-2xl border border-border bg-white p-5 flex items-start gap-3">
            <CheckCircle2 className="size-5 text-brand shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs leading-relaxed text-muted">
              Payment gateway transaction fees and post-Year-1 domain &amp; hosting renewals are billed separately by their respective providers.
            </p>
          </div>
        </div>
      </section>

      {/* Portfolio examples */}
      <section className="border-t border-border bg-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-display text-3xl font-extrabold text-foreground mb-8">Demo stores to explore</h2>
          <PortfolioGrid showFilters={false} initialCategory="E-commerce" limit={3} />
        </div>
      </section>

      {/* FAQs & Contact */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl font-extrabold text-foreground mb-6">Website questions, answered</h2>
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
