import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Globe,
  Heart,
  Layers,
  MapPin,
  Smartphone,
  Sparkles,
} from "lucide-react";
import HeroSection from "@/components/HeroSection";
import PortfolioGrid from "@/components/PortfolioGrid";
import FaqAccordion from "@/components/FaqAccordion";
import CTA from "@/components/CTA";
import {
  ScrollReveal,
  StaggerGrid,
  StaggerItem,
} from "@/components/MotionPrimitives";
import { contactConfig } from "@/config/contactConfig";
import { homeFaqItems, workflowSteps } from "@/lib/solutionsData";
import { localLandingPages } from "@/lib/localPagesData";

export const metadata: Metadata = {
  title:
    "HYROPS | Websites, Mobile Apps, CRM Software, Digital Marketing & Event Websites",
  description:
    "Your Vision. Our Creativity. Digital Excellence. Business websites from ₹6,999, e-commerce from ₹14,999, mobile apps from ₹15,000, CRM software, digital marketing from ₹3,999/mo, and event websites from ₹999.",
  alternates: { canonical: contactConfig.websiteUrl },
};

const divisions = [
  {
    icon: Globe,
    title: "Website Development",
    price: "From ₹6,999",
    desc: "Fast, mobile-first business websites (₹6,999–₹7,999) and full e-commerce online stores (₹14,999+) with UPI/card checkout.",
    href: "/website-development",
    accent: "bg-white border-[#E6E3F2]",
  },
  {
    icon: Smartphone,
    title: "App Development",
    price: "From ₹15,000",
    desc: "Clean Android, iOS, and cross-platform mobile applications for shopping, service bookings, and daily customer engagement.",
    href: "/app-development",
    accent: "bg-[#09091B] text-white border-white/10",
    dark: true,
  },
  {
    icon: Layers,
    title: "CRM & Business Software",
    price: "Custom Pricing",
    desc: "Tailored CRM pipelines, school management systems, inventory & billing tools, and WhatsApp workflow automation.",
    href: "/crm-software",
    accent: "bg-white border-[#E6E3F2]",
  },
  {
    icon: BarChart3,
    title: "Digital Marketing",
    price: "From ₹3,999/mo",
    desc: "SEO, local search visibility, social media marketing, Google Ads, and Meta Ads focused on measurable enquiries.",
    href: "/digital-marketing",
    accent: "bg-white border-[#E6E3F2]",
  },
  {
    icon: Heart,
    title: "Event Websites",
    price: "From ₹999",
    desc: "Shareable digital invitations for weddings, engagements, baby showers, birthdays, anniversaries, baptisms & ceremonies.",
    href: "/event-websites",
    accent: "bg-gradient-to-br from-[#F7F2FF] to-white border-[#E1D4F9]",
  },
];

const pricingStrip = [
  { label: "Starter Website", price: "₹6,999", note: "Year-1 domain & hosting included", href: "/website-development#pricing" },
  { label: "Business Website", price: "₹7,999", note: "Enhanced 5–7 page showcase", href: "/website-development#pricing" },
  { label: "E-commerce Store", price: "₹14,999+", note: "Cart, checkout & UPI/cards", href: "/website-development#pricing" },
  { label: "Starter Mobile App", price: "₹15,000+", note: "Single-platform business app", href: "/app-development" },
  { label: "Digital Marketing", price: "₹3,999/mo+", note: "SEO & social media support", href: "/digital-marketing#pricing" },
  { label: "Event Website", price: "₹999+", note: "Basic ₹999 · Luxury ₹2,999", href: "/event-websites" },
];

const whyHyrops = [
  { title: "Transparent INR Pricing", desc: "Clear starting prices, hosting durations, and third-party fee disclosures upfront." },
  { title: "Mobile-First Design", desc: "Crafted for smooth thumb-friendly browsing across everyday smartphones and desktops." },
  { title: "Honest Concept Showcases", desc: "Every portfolio item is clearly labeled as a DEMO PROJECT—zero fabricated claims." },
  { title: "Direct Kerala Team", desc: "Reach our Thiruvananthapuram studio directly on WhatsApp or scheduled calls." },
];

export default function HomePage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homeFaqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <div className="bg-[#FAF9FF]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* 5-Scene Animated Hero */}
      <HeroSection />

      {/* 5-Division Bento Grid */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#632BDB]">
              Five Focused Divisions
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0F1021] sm:text-4xl">
              Everything you need to build, grow, and celebrate online.
            </h2>
          </ScrollReveal>

          <StaggerGrid className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {divisions.map((div) => {
              const Icon = div.icon;
              return (
                <StaggerItem key={div.href}>
                  <Link
                    href={div.href}
                    className={`group flex h-full flex-col rounded-3xl border p-7 transition-all hover:shadow-xl ${div.accent} ${
                      div.dark ? "hover:border-[#438BFF]/50" : "hover:border-[#632BDB]/45"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex size-11 items-center justify-center rounded-2xl ${
                          div.dark
                            ? "bg-[#632BDB]/30 text-[#E8DFFF]"
                            : "bg-[#E8DFFF] text-[#632BDB]"
                        }`}
                      >
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span
                        className={`font-mono text-xs font-bold tabular-nums ${
                          div.dark ? "text-[#438BFF]" : "text-[#632BDB]"
                        }`}
                      >
                        {div.price}
                      </span>
                    </div>
                    <h3
                      className={`mt-5 font-display text-xl font-bold ${
                        div.dark ? "text-white" : "text-[#0F1021]"
                      }`}
                    >
                      {div.title}
                    </h3>
                    <p
                      className={`mt-2.5 text-sm leading-relaxed flex-1 ${
                        div.dark ? "text-slate-300" : "text-[#5C5F7A]"
                      }`}
                    >
                      {div.desc}
                    </p>
                    <span
                      className={`mt-5 inline-flex items-center gap-1.5 text-xs font-bold ${
                        div.dark ? "text-[#E8DFFF]" : "text-[#632BDB]"
                      }`}
                    >
                      <span>Explore Division</span>
                      <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Transparent Pricing Strip */}
      <section className="border-y border-[#E6E3F2] bg-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#632BDB]">
                Transparent Starting Prices
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-[#0F1021]">
                Clear INR packages built for every stage.
              </h2>
            </div>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#632BDB] hover:text-[#09091B]"
            >
              <span>Compare All Packages</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pricingStrip.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="flex items-center justify-between gap-4 rounded-2xl border border-[#E6E3F2] bg-[#FAF9FF] p-5 transition-colors hover:border-[#632BDB]/45"
              >
                <div>
                  <p className="font-display text-base font-bold text-[#0F1021]">{item.label}</p>
                  <p className="text-xs text-[#5C5F7A] mt-0.5">{item.note}</p>
                </div>
                <span className="font-mono text-lg font-bold text-[#632BDB] tabular-nums shrink-0">
                  {item.price}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Event Studio Spotlight */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="overflow-hidden rounded-[2rem] border border-[#E1D4F9] bg-gradient-to-br from-[#F7F2FF] via-white to-[#F4D9F3]/40 p-8 sm:p-12 grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#632BDB]">
                <Sparkles className="size-3.5" aria-hidden="true" />
                <span>Event Websites · From ₹999</span>
              </div>
              <h2 className="font-display text-3xl font-extrabold text-[#0F1021] sm:text-4xl">
                Replace static PDF invites with a shareable celebration link.
              </h2>
              <p className="text-base text-[#5C5F7A] max-w-xl">
                Weddings, engagements, baby showers, birthdays, anniversaries, baptisms, housewarmings,
                and naming ceremonies—preview templates interactively with your own photos locally before ordering.
              </p>
              <Link
                href="/event-websites#templates"
                className="inline-flex items-center gap-2 rounded-xl bg-[#632BDB] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#5220C2] transition-colors"
              >
                <span>Open Preview Studio</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-white bg-white p-2 shadow-xl">
                <img
                  src="/images/event-wedding-hero.jpg"
                  alt="Editorial wedding invitation website concept"
                  referrerPolicy="no-referrer"
                  className="aspect-[4/3] w-full rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="border-t border-[#E6E3F2] bg-white py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#632BDB]">
                Concept Showcase
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-[#0F1021]">
                Explore our Demo Portfolio.
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#632BDB]"
            >
              <span>View Full Portfolio</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <PortfolioGrid showFilters limit={6} />
        </div>
      </section>

      {/* Workflow */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-display text-3xl font-extrabold text-[#0F1021] text-center mb-12">
            How We Work
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {workflowSteps.map((ws) => (
              <div key={ws.step} className="rounded-3xl border border-[#E6E3F2] bg-white p-6">
                <p className="font-mono text-xs font-bold text-[#632BDB] tabular-nums">{ws.step}</p>
                <h3 className="mt-3 font-display text-xl font-bold text-[#0F1021]">{ws.title}</h3>
                <p className="mt-2 text-sm text-[#5C5F7A] leading-relaxed">{ws.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why HYROPS */}
      <section className="border-y border-[#E6E3F2] bg-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-display text-3xl font-extrabold text-[#0F1021] mb-10">
            Why Businesses &amp; Families Choose HYROPS
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whyHyrops.map((item) => (
              <div key={item.title} className="rounded-3xl border border-[#E6E3F2] bg-[#FAF9FF] p-6">
                <CheckCircle2 className="size-5 text-[#632BDB]" aria-hidden="true" />
                <h3 className="mt-3 font-display text-base font-bold text-[#0F1021]">{item.title}</h3>
                <p className="mt-2 text-xs text-[#5C5F7A] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kerala Service Locations */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2">
              <MapPin className="size-5 text-[#632BDB]" aria-hidden="true" />
              <h2 className="font-display text-xl font-bold text-[#0F1021]">Serving Across Kerala &amp; India</h2>
            </div>
            <Link href="/locations" className="text-xs font-semibold text-[#632BDB]">
              All Locations →
            </Link>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {localLandingPages.map((loc) => (
              <Link
                key={loc.slug}
                href={`/locations/${loc.slug}`}
                className="rounded-xl border border-[#E6E3F2] bg-white px-4 py-2 text-xs font-semibold text-[#0F1021] hover:border-[#632BDB]/45 hover:text-[#632BDB] transition-colors"
              >
                {loc.city}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="border-t border-[#E6E3F2] bg-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center font-display text-3xl font-extrabold text-[#0F1021] mb-10">
            Frequently Asked Questions
          </h2>
          <FaqAccordion items={homeFaqItems} />
        </div>
      </section>

      <CTA
        title="Ready to bring your vision online?"
        description="Start a business website, mobile app, CRM software, digital marketing plan, or celebration invitation with clear INR pricing."
      />
    </div>
  );
}
