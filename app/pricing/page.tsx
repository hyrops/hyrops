import type { Metadata } from "next";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";
import { websitePackages, packageComparisonRows } from "@/lib/servicesData";

export const metadata: Metadata = {
  title: "Pricing – Website, Mobile App & Custom Solution Costs",
  description:
    "Transparent pricing at HYROPS. Starter Website ₹6,999, Business Website ₹7,999, Basic Business Mobile App starting at ₹15,000, and custom quotes for e-commerce, software, marketing, and cloud.",
  alternates: { canonical: "/pricing" },
};

const quotedCategories = [
  {
    id: "ecommerce-pricing",
    number: "03",
    title: "E-commerce Pricing",
    priceLabel: "Contact us for a customized quotation.",
    description:
      "Online stores with product variants, cart checkout, payment gateway integration, order tracking, and product management dashboards are quoted based on catalogue size and features.",
    notes: [
      "Payment gateway transaction charges are billed directly by the provider.",
      "Hosting, domain renewals, and SMS/WhatsApp API costs are billed separately.",
    ],
    href: "/contact?service=E-commerce%20Website",
    ctaLabel: "Request E-commerce Quote",
  },
  {
    id: "software-pricing",
    number: "04",
    title: "Custom Software Pricing",
    priceLabel: "Contact us for a customized quotation.",
    description:
      "CRM, ERP, inventory management, billing software, school management, hospital management, HR software, SaaS applications, and AI workflows are priced according to module scope and user roles.",
    notes: [
      "Clear itemized milestones and deliverables shared before work begins.",
      "Cloud infrastructure or hosting costs depend on usage and provider selection.",
    ],
    href: "/contact?service=Custom%20Software",
    ctaLabel: "Discuss Software Requirements",
  },
  {
    id: "marketing-pricing",
    number: "05",
    title: "Digital Marketing Pricing",
    priceLabel: "Contact us for a customized quotation.",
    description:
      "SEO, Local SEO, social media management, Instagram & Facebook marketing, content marketing, and Google Ads management are scoped monthly based on channels and campaign goals.",
    notes: [
      "Agency management fees are always separate from advertising platform budgets (Google Ads / Meta Ads).",
      "No guaranteed search rankings, lead volumes, or sales commitments.",
    ],
    href: "/contact?service=Digital%20Marketing",
    ctaLabel: "Request Marketing Proposal",
  },
  {
    id: "cloud-pricing",
    number: "06",
    title: "Cloud & DevOps Pricing",
    priceLabel: "Contact us for a customized quotation.",
    description:
      "Microsoft Azure, AWS, Azure DevOps, CI/CD pipelines, Kubernetes, Docker, Terraform, cloud migration, and ongoing DevOps support are scoped by environment complexity and support hours.",
    notes: [
      "Cloud provider consumption bills (Azure, AWS, etc.) are paid directly by the client.",
      "Monthly support hours and escalation procedures are defined clearly in writing.",
    ],
    href: "/contact?service=Cloud%20Services",
    ctaLabel: "Request Cloud Proposal",
  },
];

export default function PricingPage() {
  return (
    <>
      <section className="bg-[#10233F] px-4 py-16 text-white sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <Breadcrumb items={[{ label: "Pricing" }]} />
          <div className="mt-8 max-w-3xl">
            <p className="text-sm font-semibold text-[#10B981]">
              Transparent Pricing
            </p>
            <h1 className="mt-3 text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-tight tracking-tight text-balance">
              Clear Starting Packages &amp; Honest Scope
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              No hidden recurring costs. Review exact inclusions, exclusions, renewal expectations, and custom quotation options before you commit.
            </p>
          </div>
        </div>
      </section>

      {/* 1. Website Pricing */}
      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-200/70">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold text-[#2563EB]">01</p>
            <h2 className="mt-1 text-2xl font-bold text-[#10233F] sm:text-3xl">
              Website Pricing
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Both starter packages include one-year domain registration (subject to availability), one-year hosting, and SSL. Renewal charges apply annually after the first year.
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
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
                  <h3 className="text-2xl font-bold text-[#10233F]">{pkg.name}</h3>
                  <p className="mt-2 text-sm text-slate-600">{pkg.summary}</p>
                  <div className="mt-5 flex items-baseline gap-3 border-b border-slate-200 pb-5">
                    <span className="font-mono text-4xl font-extrabold text-[#10233F] tabular-nums">
                      {pkg.price}
                    </span>
                    <span className="text-xs text-slate-500">{pkg.priceLabel}</span>
                  </div>

                  <ul className="mt-5 space-y-2.5 text-sm text-[#172033]">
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

                  <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <p className="text-xs font-semibold text-[#10233F]">
                      Exclusions &amp; Renewal Terms
                    </p>
                    <ul className="mt-2 space-y-1 text-xs text-slate-600">
                      {pkg.terms.map((t) => (
                        <li key={t}>• {t}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <Link
                  href={`/contact?service=${encodeURIComponent(pkg.serviceQuery)}`}
                  className={`mt-7 inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors ${
                    pkg.recommended
                      ? "bg-[#2563EB] text-white hover:bg-[#10233F]"
                      : "bg-[#10233F] text-white hover:bg-[#2563EB]"
                  }`}
                >
                  <span>{pkg.ctaLabel}</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-12 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-[#F8FAFC]">
                  <th className="px-6 py-4 font-semibold text-[#10233F]">Feature</th>
                  <th className="px-6 py-4 font-semibold text-[#10233F] tabular-nums">
                    Starter (₹6,999)
                  </th>
                  <th className="px-6 py-4 font-semibold text-[#2563EB] tabular-nums">
                    Business (₹7,999)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {packageComparisonRows.map((row) => (
                  <tr key={row.feature}>
                    <td className="px-6 py-3 text-[#172033]">{row.feature}</td>
                    <td className="px-6 py-3 text-slate-600">{row.starter}</td>
                    <td className="px-6 py-3 font-medium text-[#10233F]">
                      {row.business}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-slate-600">
            E-commerce, advanced admin dashboards, payment gateway integration, and custom backend development are quoted separately.
          </p>
        </div>
      </section>

      {/* 2. Mobile App Pricing */}
      <section className="bg-[#F8FAFC] py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-200/70">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-xs font-semibold text-[#2563EB]">02</p>
          <h2 className="mt-1 text-2xl font-bold text-[#10233F] sm:text-3xl">
            Mobile App Pricing
          </h2>

          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-7 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl font-bold text-[#10233F]">
                  Basic Business App
                </h3>
                <span className="font-mono text-2xl font-bold text-[#10233F] tabular-nums">
                  Starting ₹15,000
                </span>
              </div>
              <p className="mt-2 text-sm text-slate-600">
                Limited-scope starter mobile application for a single platform (Android or iOS scope agreed upfront).
              </p>

              <ul className="mt-5 grid gap-2 sm:grid-cols-2 text-sm text-[#172033]">
                {[
                  "Business profile",
                  "Product catalogue",
                  "Contact information",
                  "WhatsApp enquiries",
                  "Basic navigation",
                  "Simple business info screens",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check className="size-4 text-[#10B981] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-xs leading-relaxed text-slate-700">
                <strong>Scope disclaimer:</strong> Android and iOS apps are not both included in the ₹15,000 starter package. Advanced applications with user authentication, online payments, real-time order tracking, backend systems, and custom integrations require separate quotations. App store developer account fees are paid directly by the client.
              </div>

              <Link
                href="/contact?service=Mobile%20Application"
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#10233F] px-5 py-3 text-sm font-semibold text-white hover:bg-[#2563EB]"
              >
                <span>Request Mobile App Quote</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-7 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-[#10233F]">
                  Custom Android, iOS &amp; Ordering Apps
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Contact us for a customized quotation for cross-platform apps, dual Android + iOS releases, online ordering systems, user logins, payments, and API-backed mobile applications.
                </p>
              </div>
              <Link
                href="/services/mobile-app-development"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#10233F]"
              >
                <span>View Mobile App Details</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3–6. Custom Quotation Categories */}
      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid gap-6 md:grid-cols-2">
          {quotedCategories.map((cat) => (
            <div
              key={cat.id}
              id={cat.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-7"
            >
              <div>
                <p className="font-mono text-xs font-semibold text-[#2563EB]">
                  {cat.number}
                </p>
                <h2 className="mt-1 text-2xl font-bold text-[#10233F]">
                  {cat.title}
                </h2>
                <p className="mt-2 text-sm font-semibold text-[#10B981]">
                  {cat.priceLabel}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {cat.description}
                </p>
                <ul className="mt-4 space-y-1.5 text-xs text-slate-600">
                  {cat.notes.map((n) => (
                    <li key={n}>• {n}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200">
                <Link
                  href={cat.href}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#10233F]"
                >
                  <span>{cat.ctaLabel}</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <CTA
            eyebrow="Written Proposal"
            title="Need a clear, itemized quotation for your project?"
            description="Share your requirements and we will reply with scope, inclusions, recurring third-party costs, and timeline."
            primaryLabel="Get a Quote"
            primaryHref="/contact"
            showWhatsApp
            whatsAppMessage="Hello HYROPS, I would like to request a quotation."
          />
        </div>
      </section>
    </>
  );
}
