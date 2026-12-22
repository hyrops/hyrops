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
import DivisionHero from "@/components/DivisionHero";
import JsonLd from "@/components/JsonLd";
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
import { faqSchema, serviceSchema } from "@/lib/structuredData";

export const metadata: Metadata = {
  title: "Digital Marketing & SEO Company in Kerala | HYROPS",
  description:
    "SEO, local SEO, Google Ads, Meta Ads and social media marketing in Kerala from ₹3,999 a month, with clear monthly reporting and ad spend billed separately.",
  alternates: { canonical: `${contactConfig.websiteUrl}/digital-marketing` },
  openGraph: {
    type: "website",
    url: `${contactConfig.websiteUrl}/digital-marketing`,
    title: "Digital Marketing & SEO Company in Kerala | HYROPS",
    description:
    "SEO, local SEO, Google Ads, Meta Ads and social media marketing in Kerala from ₹3,999 a month, with clear monthly reporting and ad spend billed separately.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "HYROPS Digital Marketing" }],
  },
};

const services = [
  { icon: Search, title: "SEO Services", desc: "Technical fixes, clear page structure and content that helps Google understand what you do." },
  { icon: MapPin, title: "Local SEO", desc: "A well-kept Google Business Profile, so people nearby can find you across Kerala." },
  { icon: Target, title: "Google Ads", desc: "Show up when someone is already searching for what you sell." },
  { icon: Megaphone, title: "Meta Ads", desc: "Instagram and Facebook campaigns, tested on real audiences and explained in plain words." },
  { icon: Share2, title: "Social Media Marketing", desc: "A posting plan, a consistent look and help keeping the conversation going." },
  { icon: BarChart3, title: "Conversion Optimization", desc: "Fast landing pages with WhatsApp and form tracking, so you know what worked." },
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
    <div className="bg-background">
      <JsonLd
        data={serviceSchema({
          name: "Digital Marketing",
          description: "SEO, local SEO, Google Ads, Meta Ads and social media marketing in Kerala from ₹3,999 a month, with clear monthly reporting and ad spend billed separately.",
          path: "/digital-marketing",
          lowPrice: "3999",
        })}
      />
      <JsonLd data={faqSchema(faqs)} />
      <DivisionHero
        division="marketing"
        breadcrumb={[{ label: "Digital Marketing" }]}
        title="Get found, get clicked, get the call."
        description="SEO, local search, Google Ads, Meta Ads and social media for businesses across Kerala and India. We measure it in calls, chats and orders, not in likes."
        price="Monthly plans from ₹3,999."
        actionLabel="See monthly plans"
        actionHref="#pricing"
        whatsAppMessage={WHATSAPP_MESSAGES.digitalMarketing}
      />

      {/* Services Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="font-display text-sm font-bold text-brand">Growth Channels</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-foreground sm:text-4xl">
            Full-funnel digital marketing built for clarity.
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.title} className="rounded-3xl border border-border bg-white p-6">
                  <span className="inline-flex size-10 items-center justify-center rounded-xl bg-ice text-brand">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-foreground">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">{s.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="border-y border-border bg-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="font-display text-sm font-bold text-brand">Monthly Plans</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-foreground sm:text-4xl">
            Simple Digital Marketing Packages
          </h2>
          <p className="mt-2 text-sm text-muted">
            Transparent management fees. Ad spend on Google Ads and Meta Ads is paid directly by the client.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {marketingPackages.map((pkg) => (
              <div
                key={pkg.id}
                className={`flex flex-col rounded-3xl border p-6 bg-background ${
                  pkg.recommended ? "border-brand shadow-xl shadow-brand/10 ring-1 ring-brand/20 bg-white" : "border-border"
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

          <div className="mt-6 rounded-2xl border border-border bg-background p-5 flex items-start gap-3">
            <CheckCircle2 className="size-5 text-brand shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs leading-relaxed text-muted">
              Platform advertising budgets (Google Ads, Meta Ads) are billed directly by the respective ad networks with zero hidden markups.
            </p>
          </div>
        </div>
      </section>

      {/* Demo */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-display text-3xl font-extrabold text-foreground mb-8">Campaign Reporting Showcase</h2>
          <PortfolioGrid showFilters={false} initialCategory="Digital Marketing" limit={3} />
        </div>
      </section>

      {/* FAQs & Contact */}
      <section className="border-t border-border bg-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl font-extrabold text-foreground mb-6">Marketing FAQs</h2>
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
