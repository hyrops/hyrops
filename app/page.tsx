import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  Bot,
  Check,
  CheckCircle2,
  Cloud,
  Croissant,
  Globe,
  GraduationCap,
  Layers,
  MapPin,
  Megaphone,
  Package,
  Shirt,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Stethoscope,
  Store,
  UtensilsCrossed,
} from "lucide-react";
import HeroSection from "@/components/HeroSection";
import EcommerceDemo from "@/components/EcommerceDemo";
import PortfolioGrid from "@/components/PortfolioGrid";
import FaqAccordion from "@/components/FaqAccordion";
import CTA from "@/components/CTA";
import WhatsAppButton from "@/components/WhatsAppButton";
import {
  AnimatedTimeline,
  ScrollReveal,
  StaggerGrid,
  StaggerItem,
} from "@/components/MotionPrimitives";
import {
  contactConfig,
  getPackageWhatsAppMessage,
} from "@/config/contactConfig";
import {
  coreDivisions,
  mobileAndAutomationPackages,
  packageComparisonRows,
  websitePackages,
} from "@/lib/servicesData";
import {
  businessCategories,
  ecommerceIndustries,
  homeFaqItems,
  valuePropositions,
  whyChooseHyropsItems,
  workflowSteps,
} from "@/lib/solutionsData";
import { localLandingPages } from "@/lib/localPagesData";

export const metadata: Metadata = {
  title: "HYROPS | Website, App & Digital Marketing Company Kerala",
  description:
    "HYROPS provides affordable website development, mobile applications, e-commerce, digital marketing, CRM and business automation services in Kerala, India. Websites starting at ₹6,999.",
  alternates: { canonical: contactConfig.websiteUrl },
  openGraph: {
    title: "HYROPS | Website, App & Digital Marketing Company Kerala",
    description:
      "HYROPS provides affordable website development, mobile applications, e-commerce, digital marketing, CRM and business automation services in Kerala, India. Websites starting at ₹6,999.",
    url: contactConfig.websiteUrl,
    siteName: "HYROPS",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/product-kerala-spices.jpg",
        width: 1200,
        height: 900,
        alt: "HYROPS website development and e-commerce solutions for businesses in Kerala",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HYROPS | Website, App & Digital Marketing Company Kerala",
    description:
      "Affordable website development, mobile apps, e-commerce, digital marketing, CRM and automation in Kerala, India. Websites from ₹6,999.",
    images: ["/images/product-kerala-spices.jpg"],
  },
};

const divisionIcons = {
  Globe,
  Smartphone,
  Megaphone,
  Layers,
  Cloud,
};

const categoryIcons = {
  ShoppingCart,
  Store,
  UtensilsCrossed,
  Croissant,
  Shirt,
  Sparkles,
  Stethoscope,
  ShoppingBag,
  GraduationCap,
  Package,
};

const thirdPartyExclusions = [
  "Payment gateway transaction fees (billed by provider)",
  "Meta / WhatsApp Business API & SMS charges",
  "Google Play ($25) & Apple Developer ($99/yr) fees",
  "Annual domain & hosting renewals after Year 1",
  "Ad spend budgets for Google / Meta Ads",
  "Cloud provider usage bills (Azure / AWS)",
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

      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Trust & Value Proposition */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#E5E7EB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#635BFF]">
              Why Businesses Go Digital With HYROPS
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl text-balance">
              Practical digital systems built for real customers and daily orders.
            </h2>
          </ScrollReveal>

          <StaggerGrid className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {valuePropositions.map((prop) => (
              <StaggerItem
                key={prop.number}
                className="rounded-2xl border border-[#E5E7EB] bg-[#F8F9FC]/60 p-6 transition-colors hover:border-[#635BFF]/40"
              >
                <span className="font-mono text-xs font-bold text-[#635BFF] tabular-nums">
                  {prop.number}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-[#111827]">
                  {prop.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                  {prop.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 3. Five Core Divisions */}
      <section className="bg-[#F8F9FC] py-20 sm:py-24 border-b border-[#E5E7EB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#635BFF]">
              Five Core Divisions
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl text-balance">
              Everything you need to build, market, manage, and scale online.
            </h2>
            <p className="mt-3 text-base text-[#64748B]">
              Integrated delivery across websites &amp; e-commerce, mobile apps, digital marketing
              &amp; SEO, CRM / custom software &amp; business automation, and cloud &amp; DevOps.
            </p>
          </ScrollReveal>

          <div className="mt-14 space-y-8">
            {coreDivisions.map((div, idx) => {
              const Icon = divisionIcons[div.iconName];
              const isDark = div.accent === "dark";
              const isTeal = div.accent === "teal";
              return (
                <ScrollReveal key={div.id} delay={idx * 0.05}>
                  <div
                    className={`rounded-3xl border p-7 sm:p-10 lg:p-12 transition-all ${
                      isDark
                        ? "border-white/10 bg-[#101426] text-white shadow-2xl shadow-[#101426]/15"
                        : "border-[#E5E7EB] bg-white text-[#111827] shadow-xs hover:border-[#635BFF]/30"
                    }`}
                  >
                    <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                      <div className={`lg:col-span-6 ${idx === 1 ? "lg:order-2" : ""}`}>
                        <div className="flex items-center gap-3">
                          <span
                            className={`inline-flex size-11 items-center justify-center rounded-xl ${
                              isDark
                                ? "bg-[#00C2A8]/15 text-[#00C2A8]"
                                : isTeal
                                ? "bg-[#00C2A8]/15 text-[#009B86]"
                                : "bg-[#635BFF]/10 text-[#635BFF]"
                            }`}
                          >
                            <Icon className="size-5" aria-hidden="true" />
                          </span>
                          <span
                            className={`font-mono text-xs font-semibold uppercase tracking-[0.14em] ${
                              isDark ? "text-[#00C2A8]" : isTeal ? "text-[#009B86]" : "text-[#635BFF]"
                            }`}
                          >
                            Division {div.number} · {div.title}
                          </span>
                        </div>

                        <h3
                          className={`mt-5 font-display text-2xl font-extrabold tracking-tight sm:text-3xl text-balance ${
                            isDark ? "text-white" : "text-[#111827]"
                          }`}
                        >
                          {div.headline}
                        </h3>

                        <p
                          className={`mt-4 text-base leading-relaxed ${
                            isDark ? "text-slate-300" : "text-[#64748B]"
                          }`}
                        >
                          {div.description}
                        </p>

                        <p
                          className={`mt-4 text-xs leading-relaxed ${
                            isDark ? "text-slate-400" : "text-[#64748B]"
                          }`}
                        >
                          <strong className={isDark ? "text-slate-200" : "text-[#111827]"}>
                            Ideal for:{" "}
                          </strong>
                          {div.targetCustomers}
                        </p>

                        <div className="mt-7 flex flex-wrap items-center gap-3">
                          <Link
                            href={div.href}
                            className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all ${
                              isDark
                                ? "bg-[#00C2A8] text-[#101426] hover:bg-[#00b098]"
                                : isTeal
                                ? "bg-[#101426] text-white hover:bg-[#009B86]"
                                : "bg-[#635BFF] text-white hover:bg-[#4F46E5]"
                            }`}
                          >
                            <span>{div.ctaLabel}</span>
                            <ArrowRight className="size-4" aria-hidden="true" />
                          </Link>
                          {div.secondaryLink && (
                            <Link
                              href={div.secondaryLink.href}
                              className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-3 text-sm font-semibold transition-colors ${
                                isDark
                                  ? "border-white/20 text-white hover:bg-white/10"
                                  : "border-[#E5E7EB] text-[#111827] hover:bg-[#F8F9FC]"
                              }`}
                            >
                              <span>{div.secondaryLink.label}</span>
                            </Link>
                          )}
                        </div>
                      </div>

                      <div className={`lg:col-span-6 ${idx === 1 ? "lg:order-1" : ""}`}>
                        <div className="grid gap-3 sm:grid-cols-2">
                          {div.features.map((feat) => (
                            <div
                              key={feat}
                              className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium ${
                                isDark
                                  ? "border-white/10 bg-white/[0.04] text-slate-100"
                                  : "border-[#E5E7EB] bg-[#F8F9FC]/70 text-[#111827]"
                              }`}
                            >
                              <CheckCircle2
                                className={`size-4 shrink-0 ${
                                  isDark || isTeal ? "text-[#00C2A8]" : "text-[#635BFF]"
                                }`}
                                aria-hidden="true"
                              />
                              <span>{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Interactive E-commerce Store Simulator + E-commerce Industries */}
      <section id="live-demo" className="scroll-mt-20 bg-white py-20 sm:py-24 border-b border-[#E5E7EB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#009B86]">
              Interactive Storefront Demo
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl text-balance">
              Experience how your customers will browse, add to cart, and order online.
            </h2>
            <p className="mt-3 text-base text-[#64748B]">
              Filter categories, inspect products, test checkout, then switch to the{" "}
              <strong className="text-[#111827]">Admin Orders</strong> tab to watch your simulated
              order arrive immediately.
            </p>
          </ScrollReveal>

          <ScrollReveal className="mt-10" delay={0.08}>
            <EcommerceDemo />
          </ScrollReveal>

          {/* 8 E-commerce Industries */}
          <div className="mt-20">
            <ScrollReveal className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#635BFF]">
                  Built For Online Sellers
                </p>
                <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
                  Industries selling online with HYROPS-style storefronts
                </h3>
              </div>
              <Link
                href="/services/ecommerce-development"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#635BFF] hover:text-[#111827]"
              >
                <span>Explore E-commerce</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </ScrollReveal>

            <StaggerGrid className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {ecommerceIndustries.map((item) => (
                <StaggerItem key={item.id}>
                  <Link
                    href={item.href}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white transition-all hover:border-[#635BFF]/40 hover:shadow-lg"
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-[#F8F9FC]">
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-4">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#009B86]">
                        {item.highlight}
                      </p>
                      <h4 className="mt-1 font-display text-base font-bold text-[#111827] group-hover:text-[#635BFF] transition-colors">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
                        {item.description}
                      </p>
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* 5. 10 Industry Solutions Grid */}
      <section className="bg-[#F8F9FC] py-20 sm:py-24 border-b border-[#E5E7EB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#635BFF]">
                Tailored Industry Solutions
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl text-balance">
                Digital packages matched to your business type.
              </h2>
            </div>
            <Link
              href="/solutions"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#635BFF] hover:text-[#111827]"
            >
              <span>View All Solutions</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </ScrollReveal>

          <StaggerGrid className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {businessCategories.map((cat) => {
              const Icon = categoryIcons[cat.iconName];
              return (
                <StaggerItem key={cat.id}>
                  <Link
                    href={cat.href}
                    className="group flex h-full flex-col rounded-2xl border border-[#E5E7EB] bg-white p-5 transition-all hover:border-[#635BFF]/40 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <span className="inline-flex size-10 items-center justify-center rounded-xl bg-[#F8F9FC] text-[#635BFF] group-hover:bg-[#635BFF] group-hover:text-white transition-colors">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-base font-bold text-[#111827]">
                      {cat.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#64748B] flex-1">
                      {cat.description}
                    </p>
                    <p className="mt-3 pt-3 border-t border-[#E5E7EB] font-mono text-[10px] text-[#009B86]">
                      {cat.recommendedServices.join(" · ")}
                    </p>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* 6. Transparent Pricing Section */}
      <section id="pricing" className="bg-white py-20 sm:py-24 border-b border-[#E5E7EB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#635BFF]">
              Transparent Pricing
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl text-balance">
              Clear starting prices in INR with no hidden surprises.
            </h2>
            <p className="mt-3 text-base text-[#64748B]">
              Starter and Business websites include first-year domain registration (subject to
              availability) and hosting; renewal applies annually after year one.
            </p>
          </ScrollReveal>

          {/* Website & E-commerce Packages */}
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {websitePackages.map((pkg) => (
              <div
                key={pkg.id}
                className={`flex flex-col rounded-2xl border p-6 transition-all ${
                  pkg.recommended
                    ? "border-[#635BFF] bg-[#635BFF]/[0.025] shadow-xl shadow-[#635BFF]/10 ring-1 ring-[#635BFF]/20"
                    : "border-[#E5E7EB] bg-white hover:border-[#635BFF]/40"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-[#111827]">{pkg.name}</h3>
                  {pkg.recommended && (
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#635BFF]">
                      Popular
                    </span>
                  )}
                </div>

                <div className="mt-4">
                  {pkg.pricePrefix && (
                    <span className="block font-mono text-[11px] text-[#64748B]">
                      {pkg.pricePrefix}
                    </span>
                  )}
                  <span className="font-mono text-3xl font-bold text-[#111827] tabular-nums">
                    {pkg.price}
                  </span>
                  <p className="mt-1 text-xs text-[#64748B]">{pkg.priceLabel}</p>
                </div>

                <p className="mt-4 text-sm text-[#64748B] leading-relaxed">{pkg.summary}</p>

                <ul className="mt-5 space-y-2 border-t border-[#E5E7EB] pt-5 text-xs text-[#111827]/90 flex-1">
                  {pkg.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <Check className="size-3.5 text-[#00C2A8] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 space-y-2.5">
                  <Link
                    href={`/contact?service=${encodeURIComponent(pkg.serviceQuery)}`}
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                      pkg.recommended
                        ? "bg-[#635BFF] text-white hover:bg-[#4F46E5]"
                        : "bg-[#101426] text-white hover:bg-[#635BFF]"
                    }`}
                  >
                    <span>{pkg.ctaLabel}</span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                  <WhatsAppButton
                    message={getPackageWhatsAppMessage(pkg)}
                    label="Enquire on WhatsApp"
                    variant="compact"
                    className="w-full py-2.5"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Mobile App & Automation Packages */}
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {mobileAndAutomationPackages.map((pkg) => (
              <div
                key={pkg.id}
                className="flex flex-col rounded-2xl border border-[#E5E7EB] bg-[#F8F9FC]/60 p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#009B86]">
                      {pkg.category === "mobile" ? "Mobile App" : "Business Automation"}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-[#111827]">
                      {pkg.name}
                    </h3>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="block font-mono text-[10px] text-[#64748B]">
                      {pkg.pricePrefix}
                    </span>
                    <span className="font-mono text-2xl font-bold text-[#111827] tabular-nums">
                      {pkg.price}
                    </span>
                  </div>
                </div>
                <p className="mt-3 text-sm text-[#64748B] leading-relaxed">{pkg.summary}</p>
                <ul className="mt-4 space-y-1.5 text-xs text-[#111827]/90 flex-1">
                  {pkg.includes.slice(0, 4).map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <Check className="size-3.5 text-[#00C2A8] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E5E7EB]">
                  <Link
                    href={`/contact?service=${encodeURIComponent(pkg.serviceQuery)}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#635BFF] hover:text-[#111827]"
                  >
                    <span>{pkg.ctaLabel}</span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                  <WhatsAppButton
                    message={getPackageWhatsAppMessage(pkg)}
                    label="WhatsApp"
                    variant="compact"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Comparison Table */}
          <div className="mt-12 overflow-x-auto rounded-2xl border border-[#E5E7EB]">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F8F9FC] border-b border-[#E5E7EB]">
                <tr className="text-xs font-mono uppercase tracking-wider text-[#64748B]">
                  <th className="py-3.5 px-5">Feature</th>
                  <th className="py-3.5 px-4">Starter (₹6,999)</th>
                  <th className="py-3.5 px-4 text-[#635BFF]">Business (₹7,999)</th>
                  <th className="py-3.5 px-5">E-commerce (₹14,999+)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB] bg-white">
                {packageComparisonRows.map((row) => (
                  <tr key={row.feature} className="hover:bg-[#F8F9FC]/60">
                    <td className="py-3 px-5 font-medium text-[#111827]">{row.feature}</td>
                    <td className="py-3 px-4 text-[#64748B]">{row.starter}</td>
                    <td className="py-3 px-4 font-semibold text-[#111827]">{row.business}</td>
                    <td className="py-3 px-5 text-[#111827]">{row.ecommerce}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Third-Party Fee Disclosures */}
          <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[#E5E7EB] bg-[#F8F9FC] p-5">
            <div>
              <h4 className="font-display text-sm font-bold text-[#111827]">
                Excluded Third-Party &amp; Renewal Costs
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                {thirdPartyExclusions.join(" · ")}.
              </p>
            </div>
            <Link
              href="/pricing"
              className="shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold text-[#635BFF] hover:text-[#111827] whitespace-nowrap"
            >
              <span>Full Pricing Terms</span>
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Demo Portfolio Showcase */}
      <section className="bg-[#F8F9FC] py-20 sm:py-24 border-b border-[#E5E7EB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#635BFF]">
                Concept Showcase · Demo Projects
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl text-balance">
                Explore sample storefronts, mobile apps, and automation flows.
              </h2>
              <p className="mt-2 text-sm text-[#64748B]">
                Every item below is clearly labelled as a <strong>DEMO PROJECT</strong> showing our
                interface design and functionality standards.
              </p>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#635BFF] hover:text-[#111827]"
            >
              <span>View All 7 Demos</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </ScrollReveal>

          <PortfolioGrid limit={6} showFilters={false} />
        </div>
      </section>

      {/* 8. Animated 5-Step Workflow */}
      <section className="bg-[#101426] py-20 sm:py-24 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="max-w-2xl mb-14">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#00C2A8]">
              How We Work
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl text-balance">
              From your first enquiry to a live digital storefront.
            </h2>
          </ScrollReveal>
          <AnimatedTimeline steps={workflowSteps} dark />
        </div>
      </section>

      {/* 9. Why Choose HYROPS */}
      <section className="bg-white py-20 sm:py-24 border-b border-[#E5E7EB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#635BFF]">
              Why Choose HYROPS
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl text-balance">
              Built for clarity, mobile speed, and honest execution.
            </h2>
          </ScrollReveal>

          <StaggerGrid className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whyChooseHyropsItems.map((item) => (
              <StaggerItem
                key={item.title}
                className="rounded-2xl border border-[#E5E7EB] bg-[#F8F9FC]/60 p-5"
              >
                <CheckCircle2 className="size-5 text-[#00C2A8]" aria-hidden="true" />
                <h3 className="mt-3 font-display text-base font-bold text-[#111827]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
                  {item.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 10. Kerala Service Areas & Local SEO Hub */}
      <section className="bg-[#F8F9FC] py-16 border-b border-[#E5E7EB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-xl">
              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#009B86]">
                <MapPin className="size-3.5" aria-hidden="true" />
                Serving Kerala &amp; India
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#111827]">
                Regional digital solutions across Kerala
              </h2>
              <p className="mt-2 text-sm text-[#64748B]">
                Based near Technopark, Thiruvananthapuram—working directly with businesses in
                Trivandrum, Kollam, Kochi, and all 14 districts of Kerala.
              </p>
            </div>
            <Link
              href="/locations"
              className="shrink-0 inline-flex items-center gap-1.5 text-sm font-semibold text-[#635BFF] hover:text-[#111827]"
            >
              <span>All Kerala Service Areas</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 flex flex-wrap gap-2.5">
            {localLandingPages.map((loc) => (
              <Link
                key={loc.slug}
                href={`/locations/${loc.slug}`}
                className="rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] shadow-xs transition-colors hover:border-[#635BFF]/40 hover:text-[#635BFF]"
              >
                {loc.title}
              </Link>
            ))}
          </div>

          <div className="mt-6 pt-5 border-t border-[#E5E7EB] flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-[#635BFF]">
            <Link href="/services/crm-development" className="hover:text-[#111827]">CRM Development →</Link>
            <Link href="/services/business-automation" className="hover:text-[#111827]">Business Automation →</Link>
            <Link href="/services/digital-marketing" className="hover:text-[#111827]">Digital Marketing →</Link>
            <Link href="/services/seo-services" className="hover:text-[#111827]">SEO Services →</Link>
            <Link href="/services/devops-services" className="hover:text-[#111827]">DevOps Services →</Link>
            <Link href="/services/telegram-bot-development" className="hover:text-[#111827] inline-flex items-center gap-1"><Bot className="size-3.5" aria-hidden="true" /> Telegram Bots →</Link>
          </div>
        </div>
      </section>

      {/* 11. FAQ Section */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center mb-10">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#635BFF]">
              Frequently Asked Questions
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
              Clear answers before you start
            </h2>
          </ScrollReveal>
          <FaqAccordion items={homeFaqItems} />
        </div>
      </section>

      {/* 12. Final CTA */}
      <CTA
        title="Ready to launch your website, online store, or automation?"
        description="Tell us about your business and receive a transparent scope, timeline, and INR quotation from our team in Kerala."
        primaryLabel="Start Your Project"
        primaryHref="/contact"
        secondaryLabel="Compare Pricing"
        secondaryHref="/pricing"
      />
    </>
  );
}
