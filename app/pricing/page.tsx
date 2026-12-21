import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { AlertCircle, ArrowRight, Check } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";
import WhatsAppButton from "@/components/WhatsAppButton";
import {
  contactConfig,
  getPackageWhatsAppMessage,
} from "@/config/contactConfig";
import {
  mobileAndAutomationPackages,
  packageComparisonRows,
  websitePackages,
} from "@/lib/servicesData";

export const metadata: Metadata = {
  title: "Pricing | Business Websites ₹6,999, E-commerce ₹14,999+, Apps ₹15,000+ | HYROPS",
  description:
    "Transparent INR pricing for HYROPS Starter Website (₹6,999), Business Website (₹7,999), E-commerce (from ₹14,999), Mobile Apps (from ₹15,000), WhatsApp & Telegram Automation (from ₹4,999).",
  alternates: { canonical: `${contactConfig.websiteUrl}/pricing` },
  openGraph: {
    type: "website",
    url: `${contactConfig.websiteUrl}/pricing`,
    title: "Pricing | Websites ₹6,999, E-commerce ₹14,999+, Apps ₹15,000+ | HYROPS",
    description:
      "Clear starting packages in INR with explicit renewal and third-party fee disclosures.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pricing | HYROPS Kerala",
    description:
      "Starter Website ₹6,999, Business ₹7,999, E-commerce ₹14,999+, Mobile Apps ₹15,000+, Automation ₹4,999+.",
  },
};

const exclusionsList = [
  "Annual domain and hosting renewal charges apply after the first year on Starter and Business Website packages.",
  "Domain registration is subject to name availability.",
  "Payment gateway transaction fees and merchant approvals are handled directly with your gateway provider.",
  "Meta / WhatsApp Business API conversation fees, SMS charges, and third-party SaaS subscriptions are excluded.",
  "Google Play ($25 one-time) and Apple Developer ($99/year) store account fees are paid directly by the client.",
  "Advertising budgets (Google Ads, Facebook, Instagram) are billed separately from management fees.",
  "Cloud provider usage charges (Azure, AWS, runners) are billed directly by the cloud provider.",
];

export default function PricingPage() {
  return (
    <div className="bg-[#F8F9FC]">
      <section className="border-b border-[#E5E7EB] bg-white pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Pricing" }]} />
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#635BFF]">
              Transparent INR Pricing
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#111827] sm:text-5xl text-balance">
              Honest starting packages for every stage of your business.
            </h1>
            <p className="mt-4 text-lg text-[#64748B]">
              No hidden add-ons. Every quote clearly lists included deliverables, renewal terms,
              and third-party platform charges before development starts.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-extrabold text-[#111827]">
            Website &amp; E-commerce Packages
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {websitePackages.map((pkg) => (
              <div
                key={pkg.id}
                className={`flex flex-col rounded-2xl border p-6 ${
                  pkg.recommended
                    ? "border-[#635BFF] bg-white shadow-xl shadow-[#635BFF]/10 ring-1 ring-[#635BFF]/20"
                    : "border-[#E5E7EB] bg-white"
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
                <p className="mt-4 text-sm text-[#64748B]">{pkg.summary}</p>
                <ul className="mt-5 space-y-2 border-t border-[#E5E7EB] pt-5 text-xs text-[#111827]/90 flex-1">
                  {pkg.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <Check className="size-3.5 text-[#00C2A8] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 border-t border-[#E5E7EB] pt-3 space-y-1 text-[11px] text-[#64748B]">
                  {pkg.terms.map((t) => (
                    <p key={t}>• {t}</p>
                  ))}
                </div>
                <div className="mt-5 space-y-2.5">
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

          <h2 className="mt-16 font-display text-2xl font-extrabold text-[#111827]">
            Mobile App &amp; Business Automation Packages
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {mobileAndAutomationPackages.map((pkg) => (
              <div
                key={pkg.id}
                className="flex flex-col rounded-2xl border border-[#E5E7EB] bg-white p-6"
              >
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#009B86]">
                  {pkg.category === "mobile" ? "Mobile Application" : "Automation"}
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-[#111827]">{pkg.name}</h3>
                <div className="mt-3">
                  <span className="block font-mono text-[11px] text-[#64748B]">
                    {pkg.pricePrefix}
                  </span>
                  <span className="font-mono text-3xl font-bold text-[#111827] tabular-nums">
                    {pkg.price}
                  </span>
                  <p className="mt-1 text-xs text-[#64748B]">{pkg.priceLabel}</p>
                </div>
                <p className="mt-4 text-sm text-[#64748B]">{pkg.summary}</p>
                <ul className="mt-4 space-y-2 border-t border-[#E5E7EB] pt-4 text-xs text-[#111827]/90 flex-1">
                  {pkg.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <Check className="size-3.5 text-[#00C2A8] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 border-t border-[#E5E7EB] pt-3 space-y-1 text-[11px] text-[#64748B]">
                  {pkg.terms.map((t) => (
                    <p key={t}>• {t}</p>
                  ))}
                </div>
                <div className="mt-5 space-y-2.5">
                  <Link
                    href={`/contact?service=${encodeURIComponent(pkg.serviceQuery)}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#101426] px-4 py-3 text-sm font-semibold text-white hover:bg-[#635BFF] transition-colors"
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

          {/* Comparison Table */}
          <h2 className="mt-16 font-display text-2xl font-extrabold text-[#111827]">
            Side-by-Side Comparison
          </h2>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-[#E5E7EB] bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F8F9FC] border-b border-[#E5E7EB]">
                <tr className="text-xs font-mono uppercase tracking-wider text-[#64748B]">
                  <th className="py-3.5 px-5">Feature</th>
                  <th className="py-3.5 px-4">Starter (₹6,999)</th>
                  <th className="py-3.5 px-4 text-[#635BFF]">Business (₹7,999)</th>
                  <th className="py-3.5 px-5">E-commerce (₹14,999+)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB]">
                {packageComparisonRows.map((row) => (
                  <tr key={row.feature}>
                    <td className="py-3 px-5 font-medium text-[#111827]">{row.feature}</td>
                    <td className="py-3 px-4 text-[#64748B]">{row.starter}</td>
                    <td className="py-3 px-4 font-semibold text-[#111827]">{row.business}</td>
                    <td className="py-3 px-5 text-[#111827]">{row.ecommerce}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Exclusions */}
          <div className="mt-12 rounded-2xl border border-amber-200 bg-amber-50/70 p-6">
            <div className="flex items-center gap-2 text-amber-900">
              <AlertCircle className="size-5 shrink-0" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold">
                Third-Party Fees &amp; Renewal Policy
              </h2>
            </div>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2 text-sm text-amber-950/90">
              {exclusionsList.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CTA
        title="Need a custom quotation?"
        description="Tell us about your product count, custom features, or integration goals and receive an itemized proposal."
        primaryLabel="Request Custom Quote"
        primaryHref="/contact"
        whatsAppService="Pricing"
      />
    </div>
  );
}
