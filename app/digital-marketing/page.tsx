import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  BarChart3,
  Check,
  CheckCircle2,
  MapPin,
  Megaphone,
  Search,
  Share2,
  Target,
} from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import PortfolioGrid from "@/components/PortfolioGrid";
import FaqAccordion from "@/components/FaqAccordion";
import ContactForm from "@/components/ContactForm";
import WhatsAppButton from "@/components/WhatsAppButton";
import {
  contactConfig,
  getPackageWhatsAppMessage,
  WHATSAPP_MESSAGES,
} from "@/config/contactConfig";
import { marketingPackages } from "@/lib/servicesData";

export const metadata: Metadata = {
  title: "Digital Marketing Kerala | SEO, Social Media, Google & Meta Ads from ₹3,999/mo | HYROPS",
  description:
    "Grow enquiries with practical SEO, social media marketing, Google Ads, Meta Ads, and local search optimization starting at ₹3,999/month in Kerala.",
  alternates: { canonical: `${contactConfig.websiteUrl}/digital-marketing` },
  openGraph: {
    type: "website",
    url: `${contactConfig.websiteUrl}/digital-marketing`,
    title: "Digital Marketing Services | HYROPS Kerala",
    description: "SEO, Google Ads, Meta Ads & social media marketing plans starting at ₹3,999/month.",
    images: [{ url: "/images/service-digital-marketing.jpg", width: 1200, height: 900, alt: "HYROPS Digital Marketing" }],
  },
};

const services = [
  { icon: Search, title: "SEO Services", desc: "Technical SEO, clean site architecture, metadata & organic ranking growth." },
  { icon: MapPin, title: "Local SEO", desc: "Google Business Profile optimization & regional search visibility across Kerala." },
  { icon: Target, title: "Google Ads", desc: "High-intent Search campaigns structured around qualified enquiries." },
  { icon: Megaphone, title: "Meta Ads", desc: "Instagram & Facebook lead campaigns with audience testing and clarity." },
  { icon: Share2, title: "Social Media Marketing", desc: "Consistent content planning, visual direction & engagement support." },
  { icon: BarChart3, title: "Conversion Optimization", desc: "Fast landing pages paired with WhatsApp & form enquiry tracking." },
];

const faqs = [
  {
    question: "Is ad spend included in the ₹3,999/month starting plan?",
    answer:
      "No. Management plans cover strategy, optimization, and reporting. Ad spend for Google Ads and Meta Ads is paid directly to those platforms by the client.",
  },
  {
    question: "Do you guarantee #1 Google rankings?",
    answer:
      "No ethical agency can guarantee specific Google rankings. We focus on technical SEO best practices, clear content alignment, and transparent monthly progress reporting.",
  },
  {
    question: "Can Digital Marketing be paired with a new business website?",
    answer:
      "Yes. Pairing a fast mobile-first website (₹6,999+) with local SEO or paid campaigns improves lead quality and conversion rates.",
  },
];

export default function DigitalMarketingPage() {
  return (
    <div className="bg-[#FAF9FF]">
      {/* Hero */}
      <section className="border-b border-[#E6E3F2] bg-gradient-to-br from-white via-[#F6F3FF] to-[#E8DFFF]/70 pt-10 pb-16 sm:pt-14 sm:pb-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Breadcrumb items={[{ label: "Digital Marketing" }]} />
          <div className="mt-4 grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#632BDB]">
                Digital Marketing · Starting at ₹3,999/month
              </p>
              <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#0F1021] sm:text-5xl lg:text-6xl leading-[1.06] text-balance">
                Turn Search &amp; Social Attention Into Real Enquiries.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5C5F7A] sm:text-lg">
                Practical SEO, social media marketing, Google Ads, and Meta Ads focused on measurable
                calls, WhatsApp chats, and store sales across Kerala and India.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="#pricing"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#09091B] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#632BDB] transition-colors"
                >
                  <span>View Monthly Plans</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <WhatsAppButton
                  message={WHATSAPP_MESSAGES.digitalMarketing}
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
                    src="/images/service-digital-marketing.jpg"
                    alt="Laptop showing digital marketing growth analytics charts"
                    referrerPolicy="no-referrer"
                    className="size-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#632BDB]">Growth Channels</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-[#0F1021] sm:text-4xl">
            Full-funnel digital marketing built for clarity.
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.title} className="rounded-3xl border border-[#E6E3F2] bg-white p-6">
                  <span className="inline-flex size-10 items-center justify-center rounded-xl bg-[#E8DFFF] text-[#632BDB]">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#0F1021]">{s.title}</h3>
                  <p className="mt-2 text-sm text-[#5C5F7A] leading-relaxed">{s.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="border-y border-[#E6E3F2] bg-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#632BDB]">Monthly Plans</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-[#0F1021] sm:text-4xl">
            Simple Digital Marketing Packages
          </h2>
          <p className="mt-2 text-sm text-[#5C5F7A]">
            Transparent management fees. Ad spend on Google Ads and Meta Ads is paid directly by the client.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {marketingPackages.map((pkg) => (
              <div
                key={pkg.id}
                className={`flex flex-col rounded-3xl border p-6 bg-[#FAF9FF] ${
                  pkg.recommended ? "border-[#632BDB] shadow-xl shadow-[#632BDB]/10 ring-1 ring-[#632BDB]/20 bg-white" : "border-[#E6E3F2]"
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

          <div className="mt-6 rounded-2xl border border-[#E6E3F2] bg-[#FAF9FF] p-5 flex items-start gap-3">
            <CheckCircle2 className="size-5 text-[#632BDB] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs leading-relaxed text-[#5C5F7A]">
              Platform advertising budgets (Google Ads, Meta Ads) are billed directly by the respective ad networks with zero hidden markups.
            </p>
          </div>
        </div>
      </section>

      {/* Demo */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-display text-3xl font-extrabold text-[#0F1021] mb-8">Campaign Reporting Showcase</h2>
          <PortfolioGrid showFilters={false} initialCategory="Digital Marketing" limit={3} />
        </div>
      </section>

      {/* FAQs & Contact */}
      <section className="border-t border-[#E6E3F2] bg-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl font-extrabold text-[#0F1021] mb-6">Marketing FAQs</h2>
            <FaqAccordion items={faqs} />
          </div>
          <div className="lg:col-span-6">
            <ContactForm
              compact
              defaultService="Digital Marketing / SEO"
              heading="Grow Your Enquiries"
              subheading="Share your target location and monthly marketing goal."
            />
          </div>
        </div>
      </section>
    </div>
  );
}
