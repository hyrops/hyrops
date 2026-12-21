import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, Layers, ShoppingBag, Smartphone, Zap } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import PortfolioGrid from "@/components/PortfolioGrid";
import FaqAccordion from "@/components/FaqAccordion";
import ContactForm from "@/components/ContactForm";
import WhatsAppButton from "@/components/WhatsAppButton";
import { contactConfig, WHATSAPP_MESSAGES } from "@/config/contactConfig";

export const metadata: Metadata = {
  title: "Mobile App Development Kerala | Android & iOS Apps from ₹15,000 | HYROPS",
  description:
    "Custom Android, iOS, and cross-platform mobile application development in Kerala. Starter single-platform business apps from ₹15,000 plus custom shopping and booking apps.",
  alternates: { canonical: `${contactConfig.websiteUrl}/app-development` },
  openGraph: {
    type: "website",
    url: `${contactConfig.websiteUrl}/app-development`,
    title: "Mobile App Development | HYROPS Kerala",
    description: "Android & iOS mobile apps built for retail stores, service bookings, and growing businesses.",
    images: [{ url: "/images/service-mobile-app.jpg", width: 1200, height: 900, alt: "HYROPS Mobile App Development" }],
  },
};

const appCapabilities = [
  { icon: Smartphone, title: "Starter Business Apps", price: "From ₹15,000", desc: "Single-platform Android catalogue & enquiry app with business profile and WhatsApp ordering." },
  { icon: ShoppingBag, title: "Shopping & Delivery Apps", price: "Custom Quote", desc: "Product categories, cart, checkout, UPI/card payments, and real-time order updates." },
  { icon: Layers, title: "Booking & Service Apps", price: "Custom Quote", desc: "Appointment scheduling, customer accounts, and automated reminder flows." },
  { icon: Zap, title: "API & Web Sync", price: "Custom Quote", desc: "Connect your mobile app directly to your existing website, CRM, or inventory database." },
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
    <div className="bg-[#09091B] text-white">
      {/* Dark Hero */}
      <section className="relative overflow-hidden border-b border-white/10 pt-10 pb-16 sm:pt-14 sm:pb-24 px-4 sm:px-6 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 size-96 rounded-full bg-[#632BDB]/25 blur-3xl"
        />
        <div className="mx-auto max-w-7xl relative">
          <div className="text-slate-400">
            <Breadcrumb items={[{ label: "App Development" }]} />
          </div>
          <div className="mt-4 grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#438BFF]">
                App Development · Starting at ₹15,000
              </p>
              <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.06] text-balance">
                Mobile Apps Designed for Smooth Everyday Use.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Put your store, booking flow, or service directly in your customers&apos; pockets with
                clean Android and iOS mobile applications built to scale with your business.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="#enquiry"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#632BDB] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#7A45E8] transition-colors"
                >
                  <span>Discuss Your App</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <WhatsAppButton
                  message={WHATSAPP_MESSAGES.mobileApp}
                  label="WhatsApp Enquiry"
                  variant="primary"
                  className="px-6 py-3.5"
                />
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[2rem] border border-white/15 bg-white/5 p-2.5 shadow-2xl">
                <div className="aspect-[4/3] overflow-hidden rounded-[1.5rem]">
                  <img
                    src="/images/service-mobile-app.jpg"
                    alt="Modern smartphone displaying mobile shopping application"
                    referrerPolicy="no-referrer"
                    className="size-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#438BFF]">App Solutions</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">
            From focused starter apps to custom multi-screen platforms.
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {appCapabilities.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex size-10 items-center justify-center rounded-xl bg-[#632BDB]/25 text-[#E8DFFF]">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] font-bold text-[#438BFF] tabular-nums">{item.price}</span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-5 flex items-start gap-3 text-xs text-slate-300">
            <CheckCircle2 className="size-5 text-[#438BFF] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              App store developer accounts (Google Play $25 one-time, Apple Developer $99/year) and third-party payment or notification fees are billed separately by their providers.
            </p>
          </div>
        </div>
      </section>

      {/* Light showcase strip */}
      <section className="bg-[#FAF9FF] text-[#0F1021] py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-display text-3xl font-extrabold text-[#0F1021] mb-8">Mobile App Showcase</h2>
          <PortfolioGrid showFilters={false} initialCategory="Mobile Applications" limit={3} />
        </div>
      </section>

      {/* FAQs & Contact */}
      <section id="enquiry" className="bg-white text-[#0F1021] py-20 border-t border-[#E6E3F2] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl font-extrabold text-[#0F1021] mb-6">App Development FAQs</h2>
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
