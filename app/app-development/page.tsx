import React from "react";
import type { Metadata } from "next";
import { CheckCircle2, Layers, ShoppingBag, Smartphone, Zap } from "lucide-react";
import DivisionHero from "@/components/DivisionHero";
import JsonLd from "@/components/JsonLd";
import PortfolioGrid from "@/components/PortfolioGrid";
import FaqAccordion from "@/components/FaqAccordion";
import ContactForm from "@/components/ContactForm";
import { contactConfig, WHATSAPP_MESSAGES } from "@/config/contactConfig";
import { faqSchema, serviceSchema } from "@/lib/structuredData";

export const metadata: Metadata = {
  title: "Mobile App Development in Kerala from ₹15,000 | HYROPS",
  description:
    "Android, iOS and cross-platform app development in Kerala. Starter business apps from ₹15,000, plus custom shopping, delivery and booking apps.",
  alternates: { canonical: `${contactConfig.websiteUrl}/app-development` },
  openGraph: {
    type: "website",
    url: `${contactConfig.websiteUrl}/app-development`,
    title: "Mobile App Development in Kerala from ₹15,000 | HYROPS",
    description:
    "Android, iOS and cross-platform app development in Kerala. Starter business apps from ₹15,000, plus custom shopping, delivery and booking apps.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "HYROPS Mobile App Development" }],
  },
};

const appCapabilities = [
  { icon: Smartphone, title: "Starter Business Apps", price: "From ₹15,000", desc: "An Android app with your business profile, your catalogue and WhatsApp ordering built in." },
  { icon: ShoppingBag, title: "Shopping & Delivery Apps", price: "Custom Quote", desc: "Browse, cart, pay by UPI or card, and follow the order in real time." },
  { icon: Layers, title: "Booking & Service Apps", price: "Custom Quote", desc: "Appointments, customer accounts and reminders, so nobody forgets Tuesday at 4." },
  { icon: Zap, title: "API & Web Sync", price: "Custom Quote", desc: "Your app, website, CRM and stock all showing the same numbers." },
];

const faqs = [
  {
    question: "What is included in the ₹15,000 starter mobile app?",
    answer:
      "A focused single-platform Android starter app featuring your business profile, product or service catalogue, contact details, and WhatsApp enquiry integration.",
  },
  {
    question: "Are Google Play and Apple Developer account fees included?",
    answer:
      "No. Google Play ($25 one-time) and Apple Developer ($99/year) store fees are paid directly to Google and Apple by the client.",
  },
  {
    question: "Can you build both Android and iOS apps?",
    answer:
      "Yes. Custom cross-platform apps supporting both Android and iOS are scoped and quoted based on required screens and integrations.",
  },
];

export default function AppDevelopmentPage() {
  return (
    <div className="bg-navy text-white">
      <JsonLd
        data={serviceSchema({
          name: "App Development",
          description: "Android, iOS and cross-platform app development in Kerala. Starter business apps from ₹15,000, plus custom shopping, delivery and booking apps.",
          path: "/app-development",
          lowPrice: "15000",
        })}
      />
      <JsonLd data={faqSchema(faqs)} />
      <DivisionHero
        division="app"
        breadcrumb={[{ label: "App Development" }]}
        title="Your business, one thumb-tap away."
        description="We design and build Android, iOS and cross-platform apps for shopping, bookings and services. Simple enough for a first-time user, sturdy enough for your busiest day."
        price="Starter apps from ₹15,000."
        actionLabel="Tell us your app idea"
        actionHref="#enquiry"
        whatsAppMessage={WHATSAPP_MESSAGES.mobileApp}
      />

      {/* Capabilities */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="font-display text-sm font-bold text-sky">App Solutions</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">
            Start with one useful app. Grow from there.
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {appCapabilities.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex size-10 items-center justify-center rounded-xl bg-brand/25 text-ice">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-bold text-sky tabular-nums">{item.price}</span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-5 flex items-start gap-3 text-xs text-slate-300">
            <CheckCircle2 className="size-5 text-sky shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              App store developer accounts (Google Play $25 one-time, Apple Developer $99/year) and third-party payment or notification fees are billed separately by their providers.
            </p>
          </div>
        </div>
      </section>

      {/* Light showcase strip */}
      <section className="bg-background text-foreground py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-display text-3xl font-extrabold text-foreground mb-8">Mobile App Showcase</h2>
          <PortfolioGrid showFilters={false} initialCategory="Mobile Applications" limit={3} />
        </div>
      </section>

      {/* FAQs & Contact */}
      <section id="enquiry" className="bg-white text-foreground py-20 border-t border-border px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl font-extrabold text-foreground mb-6">App Development FAQs</h2>
            <FaqAccordion items={faqs} />
          </div>
          <div className="lg:col-span-6">
            <ContactForm
              compact
              defaultService="Mobile Application"
              heading="Discuss Your Mobile App"
              subheading="Share your target platform and key features for a scoped estimate."
            />
          </div>
        </div>
      </section>
    </div>
  );
}
