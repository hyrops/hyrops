import type { Metadata } from "next";
import Link from "next/link";
import {
  Globe,
  Cpu,
  TrendingUp,
  Cloud,
  ArrowRight,
  Check,
  ShoppingCart,
  Store,
  UtensilsCrossed,
  Croissant,
  Shirt,
  Pill,
  Stethoscope,
  ShoppingBag,
  GraduationCap,
  Briefcase,
  Smartphone,
} from "lucide-react";

import HeroSection from "@/components/HeroSection";
import CTA from "@/components/CTA";
import ContactForm from "@/components/ContactForm";
import PortfolioGrid from "@/components/PortfolioGrid";
import FaqAccordion from "@/components/FaqAccordion";
import MediaFrame from "@/components/MediaFrame";

import {
  coreDivisions,
  websitePackages,
  packageComparisonRows,
  mobileAppOfferings,
  customSoftwareSystems,
  digitalMarketingServices,
  localMarketingTargets,
  cloudDevOpsCapabilities,
} from "@/lib/servicesData";

import {
  businessCategories,
  whyChooseHyropsItems,
  workflowSteps,
  homeFaqItems,
} from "@/lib/solutionsData";

import { contactConfig } from "@/config/contactConfig";

export const metadata: Metadata = {
  title: "HYROPS – Web, Software, Digital Marketing & Cloud Solutions",
  description:
    "Affordable business websites starting at ₹6,999, mobile apps from ₹15,000, custom software, digital marketing, SEO, and Cloud & DevOps services in Kerala, India, and worldwide.",
  alternates: { canonical: "/" },
};

const divisionIcons = {
  Globe,
  Cpu,
  TrendingUp,
  Cloud,
};

const categoryIcons = {
  ShoppingCart,
  Store,
  UtensilsCrossed,
  Croissant,
  Shirt,
  Pill,
  Stethoscope,
  ShoppingBag,
  GraduationCap,
  Briefcase,
};

const homeJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "HYROPS",
  url: contactConfig.websiteUrl,
  description:
    "Your Complete Digital Growth Partner for Web & Mobile Development, Custom Software, Digital Marketing, and Cloud & DevOps.",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: homeFaqItems.slice(0, 8).map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* SECTION 1: HERO */}
      <HeroSection />

      {/* SECTION 2: FOUR CORE BUSINESS DIVISIONS */}
      <section className="bg-white py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200/70">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#2563EB]">Core Divisions</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#10233F] sm:text-4xl text-balance">
              Four Integrated Services Under One Partner
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Whether you need a local business website, custom operational software, digital marketing, or enterprise cloud automation, HYROPS covers every stage of digital growth.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {coreDivisions.map((division) => {
              const Icon = divisionIcons[division.iconName];
              return (
                <article
                  key={division.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-7 transition-colors hover:border-[#2563EB]/50 hover:bg-white"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex size-11 items-center justify-center rounded-lg bg-[#10233F] text-white">
                        <Icon className="size-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-sm font-semibold text-slate-400 tabular-nums">
                        {division.number}
                      </span>
                    </div>

                    <h3 className="mt-5 text-xl font-bold text-[#10233F]">
                      {division.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {division.description}
                    </p>

                    <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2 text-sm text-[#172033]">
                      {division.services.map((svc) => (
                        <li key={svc} className="flex items-center gap-2">
                          <Check
                            className="size-4 shrink-0 text-[#10B981]"
                            aria-hidden="true"
                          />
                          <span>{svc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 border-t border-slate-200 pt-5">
                    <Link
                      href={division.href}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:text-[#10233F] transition-colors"
                    >
                      <span>{division.ctaLabel}</span>
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3: DIGITAL SOLUTIONS FOR EVERY BUSINESS */}
      <section className="bg-[#F8FAFC] py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200/70">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#2563EB]">
                Solutions by Industry
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#10233F] sm:text-4xl text-balance">
                Technology Solutions Designed for Your Business.
              </h2>
            </div>
            <Link
              href="/solutions"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#10233F] hover:text-[#2563EB] whitespace-nowrap"
            >
              <span>View All Solutions</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {businessCategories.map((cat) => {
              const Icon = categoryIcons[cat.iconName];
              return (
                <article
                  key={cat.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-[#2563EB]/60"
                >
                  <div>
                    <div className="flex size-10 items-center justify-center rounded-lg bg-blue-50 text-[#2563EB]">
                      <Icon className="size-5" aria-hidden="true" />
                    </div>

                    <h3 className="mt-4 text-base font-bold text-[#10233F]">
                      {cat.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                      {cat.description}
                    </p>
                    <p className="mt-3 text-xs text-slate-500">
                      {cat.recommendedServices.join(" · ")}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-slate-100">
                    <Link
                      href={cat.href}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:text-[#10233F]"
                    >
                      <span>View Solution</span>
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: AFFORDABLE WEBSITE PACKAGES */}
      <section
        id="website-packages"
        className="bg-white py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200/70"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#2563EB]">
              Affordable Website Packages
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#10233F] sm:text-4xl text-balance">
              Get Your Business Online Without Spending a Fortune.
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Straightforward first-year packages designed for small businesses, startups, and local shops.
            </p>
          </div>

          {/* Package Cards */}
          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {websitePackages.map((pkg) => (
              <div
                key={pkg.id}
                className={`flex flex-col justify-between rounded-2xl border p-7 sm:p-8 ${
                  pkg.recommended
                    ? "border-[#2563EB] bg-[#F8FAFC]"
                    : "border-slate-200 bg-white"
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="text-2xl font-bold text-[#10233F]">{pkg.name}</h3>
                    {pkg.recommended && (
                      <span className="text-xs font-semibold text-[#2563EB]">
                        Enhanced Value
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-sm text-slate-600">{pkg.summary}</p>

                  <div className="mt-6 flex items-baseline gap-3 border-b border-slate-200 pb-6">
                    <span className="font-mono text-4xl font-extrabold tracking-tight text-[#10233F] tabular-nums">
                      {pkg.price}
                    </span>
                    <span className="text-xs text-slate-500">{pkg.priceLabel}</span>
                  </div>

                  <h4 className="mt-6 text-sm font-semibold text-[#10233F]">
                    What is included
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm text-[#172033]">
                    {pkg.includes.map((inc) => (
                      <li key={inc} className="flex items-start gap-2.5">
                        <Check
                          className="size-4 shrink-0 text-[#10B981] mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>

                  <h4 className="mt-6 text-xs font-semibold text-slate-500">
                    Important terms
                  </h4>
                  <ul className="mt-2 space-y-1 text-xs text-slate-600">
                    {pkg.terms.map((term) => (
                      <li key={term}>• {term}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <Link
                    href={`/contact?service=${encodeURIComponent(pkg.serviceQuery)}`}
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors ${
                      pkg.recommended
                        ? "bg-[#2563EB] text-white hover:bg-[#10233F]"
                        : "bg-[#10233F] text-white hover:bg-[#2563EB]"
                    }`}
                  >
                    <span>{pkg.ctaLabel}</span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Comparison Table */}
          <div className="mt-14 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-[#F8FAFC]">
                  <th className="px-6 py-4 font-semibold text-[#10233F]">Feature</th>
                  <th className="px-6 py-4 font-semibold text-[#10233F] tabular-nums">
                    Starter Website (₹6,999)
                  </th>
                  <th className="px-6 py-4 font-semibold text-[#2563EB] tabular-nums">
                    Business Website (₹7,999)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {packageComparisonRows.map((row) => (
                  <tr key={row.feature} className="hover:bg-slate-50/70">
                    <td className="px-6 py-3.5 text-[#172033]">{row.feature}</td>
                    <td className="px-6 py-3.5 text-slate-600">{row.starter}</td>
                    <td className="px-6 py-3.5 font-medium text-[#10233F]">
                      {row.business}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-slate-600">
            *Domain registration is included for one year subject to name availability; renewal charges apply annually after year one. E-commerce stores, advanced admin dashboards, payment gateway integration, and custom backend development are quoted separately.
          </p>
        </div>
      </section>

      {/* SECTION 5: MOBILE APPLICATION DEVELOPMENT */}
      <section className="bg-[#10233F] py-20 px-4 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="text-sm font-semibold text-[#10B981]">
                Mobile Application Development
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
                Your Business. In Your Customers&apos; Hands.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Start with a focused basic business app or build a full ordering and customer application for Android, iOS, or cross-platform devices.
              </p>

              <div className="mt-8 rounded-2xl border border-white/15 bg-white/5 p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold text-white">
                    Basic Business Mobile App
                  </h3>
                  <span className="font-mono text-2xl font-bold text-[#10B981] tabular-nums">
                    Starting at ₹15,000
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-300">
                  Limited-scope starter application (single platform).
                </p>

                <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 text-sm text-slate-200">
                  <li className="flex items-center gap-2">
                    <Check className="size-4 text-[#10B981] shrink-0" aria-hidden="true" />
                    Business profile
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="size-4 text-[#10B981] shrink-0" aria-hidden="true" />
                    Product catalogue
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="size-4 text-[#10B981] shrink-0" aria-hidden="true" />
                    Contact information
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="size-4 text-[#10B981] shrink-0" aria-hidden="true" />
                    WhatsApp enquiries
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="size-4 text-[#10B981] shrink-0" aria-hidden="true" />
                    Basic navigation
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="size-4 text-[#10B981] shrink-0" aria-hidden="true" />
                    Business information screens
                  </li>
                </ul>

                <p className="mt-4 border-t border-white/10 pt-4 text-xs leading-relaxed text-slate-300">
                  Note: Android and iOS apps are not both included in the ₹15,000 starter package. Advanced apps with user authentication, online payments, real-time order tracking, backend systems, and custom integrations require separate quotations.
                </p>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/services/mobile-app-development"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
                >
                  <span>Explore Mobile App Services</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact?service=Mobile%20Application"
                  className="inline-flex items-center rounded-lg border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Request App Quote
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              {mobileAppOfferings.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-4 rounded-xl border border-white/10 bg-white/[0.04] p-5"
                >
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#10B981]">
                    <Smartphone className="size-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-300">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: CUSTOM SOFTWARE DEVELOPMENT */}
      <section className="bg-white py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200/70">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#2563EB]">
                Custom Software Development
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#10233F] sm:text-4xl text-balance">
                Software Built Around the Way Your Business Works.
              </h2>
              <p className="mt-3 text-base text-slate-600">
                All custom software systems are scoped and quoted based on your workflow, modules, user roles, and integration requirements.
              </p>
            </div>
            <Link
              href="/contact?service=Custom%20Software"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#10233F] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#2563EB]"
            >
              <span>Discuss Your Software Requirements</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {customSoftwareSystems.map((sys) => (
              <Link
                key={sys.title}
                href={sys.href}
                className="group rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 transition-colors hover:border-[#2563EB] hover:bg-white"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-[#10233F] group-hover:text-[#2563EB] transition-colors">
                    {sys.title}
                  </h3>
                  <ArrowRight
                    className="size-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#2563EB]"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {sys.description}
                </p>
                <p className="mt-4 text-xs font-medium text-slate-500">
                  Requirement-based quotation
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: DIGITAL MARKETING SERVICES */}
      <section
        id="digital-marketing"
        className="bg-[#F8FAFC] py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200/70"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-[#2563EB]">
              Digital Marketing Services
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#10233F] sm:text-4xl text-balance">
              Get More Visibility. Attract More Customers. Grow Your Business.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              HYROPS helps businesses build a strong digital presence through strategic marketing, search engine optimization and targeted campaigns. Agency management fees are always kept separate from advertising platform budgets.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {digitalMarketingServices.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <h3 className="text-base font-bold text-[#10233F]">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Local Businesses + Consultation Form */}
          <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-start rounded-2xl border border-slate-200 bg-white p-6 sm:p-10">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-[#2563EB]">
                Kerala &amp; Regional Focus
              </p>
              <h3 className="mt-2 text-2xl font-bold text-[#10233F]">
                Digital Marketing for Local Businesses
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Practical local visibility, Google Business Profile optimization, social media management, and enquiry-focused campaigns tailored to neighborhood businesses.
              </p>

              <ul className="mt-6 grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm font-medium text-[#172033]">
                {localMarketingTargets.map((target) => (
                  <li key={target} className="flex items-center gap-2">
                    <Check
                      className="size-4 shrink-0 text-[#10B981]"
                      aria-hidden="true"
                    />
                    <span>{target}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-xs leading-relaxed text-slate-500 border-t border-slate-100 pt-4">
                Note: We do not guarantee specific search rankings, lead counts, or sales figures. Advertising platform spend (Google Ads / Meta Ads) is billed separately from HYROPS management fees.
              </p>

              <div className="mt-6">
                <Link
                  href="/services/digital-marketing"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:text-[#10233F]"
                >
                  <span>Explore All Marketing Services</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm
                defaultService="Digital Marketing"
                compact
                heading="Request Marketing Proposal"
                subheading="Tell us about your business location and goals. We will outline suitable channels and management scope."
                submitLabel="Request Marketing Proposal"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: CLOUD & DEVOPS SERVICES */}
      <section className="bg-[#10233F] py-20 px-4 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-[#10B981]">
                Cloud &amp; DevOps Services
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
                Infrastructure &amp; Automation for Software Teams
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Built for IT companies, software development teams, SaaS businesses, startups, and enterprise customers seeking dependable Azure, AWS, Kubernetes, and CI/CD engineering.
              </p>

              <div className="mt-6 overflow-hidden rounded-2xl border border-white/15">
                <MediaFrame
                  src="/images/demo-dashboard.jpg"
                  alt="Cloud monitoring and infrastructure dashboard interface on a desktop display"
                  title="Cloud & DevOps Engineering"
                  aspectClass="aspect-[4/3]"
                />
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/services/cloud-devops"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
                >
                  <span>Explore Cloud &amp; DevOps</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid gap-4 sm:grid-cols-2">
                {cloudDevOpsCapabilities.map((cap) => (
                  <div
                    key={cap.title}
                    className="rounded-xl border border-white/10 bg-white/[0.04] p-4"
                  >
                    <h3 className="text-sm font-semibold text-white">{cap.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      {cap.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: WHY CHOOSE HYROPS? */}
      <section className="bg-white py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200/70">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#2563EB]">Why Choose HYROPS</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#10233F] sm:text-4xl text-balance">
              Practical Technology Backed by Clear Scope
            </h2>
          </div>

          <div className="mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {whyChooseHyropsItems.map((item, idx) => (
              <div key={item.title} className="border-t border-slate-200 pt-5">
                <span className="font-mono text-xs font-semibold text-[#2563EB] tabular-nums">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-base font-bold text-[#10233F]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: PORTFOLIO (CLEARLY LABELLED DEMO PROJECTS) */}
      <section className="bg-[#F8FAFC] py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200/70">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#2563EB]">
                Portfolio &amp; Demo Showcase
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#10233F] sm:text-4xl text-balance">
                Demonstration Projects Across Business Categories
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                The projects below are clearly labelled demonstration concepts created to illustrate layout style, workflows, and digital capabilities — not past client engagements.
              </p>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#10233F] hover:text-[#2563EB] whitespace-nowrap"
            >
              <span>View Full Portfolio</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <PortfolioGrid showAllFilters />
        </div>
      </section>

      {/* SECTION 11: HOW WE WORK */}
      <section className="bg-white py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200/70">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#2563EB]">How We Work</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#10233F] sm:text-4xl text-balance">
              A Clear Four-Step Delivery Process
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {workflowSteps.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6"
              >
                <span className="font-mono text-2xl font-bold text-[#2563EB] tabular-nums">
                  {step.step}
                </span>
                <h3 className="mt-4 text-lg font-bold text-[#10233F]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 12: FAQ */}
      <section className="bg-[#F8FAFC] py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-10">
            <p className="text-sm font-semibold text-[#2563EB]">FAQ</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#10233F] sm:text-4xl text-balance">
              Frequently Asked Questions
            </h2>
          </div>

          <FaqAccordion items={homeFaqItems} />
        </div>
      </section>

      {/* SECTION 13: FINAL CTA */}
      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <CTA
            eyebrow="Start Today"
            title="Let's Build Something Great for Your Business."
            description="Whether you need a website, mobile application, digital marketing or enterprise technology support, HYROPS is ready to help."
            primaryLabel="Start Your Project"
            primaryHref="/contact"
            showWhatsApp
            whatsAppMessage="Hello HYROPS, I would like to start a project with your team."
          />
        </div>
      </section>
    </>
  );
}
