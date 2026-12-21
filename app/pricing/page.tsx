import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";
import WhatsAppButton from "@/components/WhatsAppButton";
import {
  contactConfig,
  getPackageWhatsAppMessage,
} from "@/config/contactConfig";
import {
  marketingPackages,
  mobileAndAutomationPackages,
  packageComparisonRows,
  websitePackages,
} from "@/lib/servicesData";
import { eventPackages } from "@/lib/eventTemplatesData";

export const metadata: Metadata = {
  title: "Pricing & Packages | Websites ₹6,999+, Apps ₹15,000+, Marketing ₹3,999/mo+, Events ₹999+ | HYROPS",
  description:
    "Transparent INR pricing across HYROPS Business Websites (₹6,999, ₹7,999), E-commerce (₹14,999+), Mobile Apps (₹15,000+), Digital Marketing (₹3,999/mo+), Automation (₹4,999+), and Event Websites (₹999+).",
  alternates: { canonical: `${contactConfig.websiteUrl}/pricing` },
};

export default function PricingPage() {
  return (
    <div className="bg-[#FAF9FF]">
      <section className="border-b border-[#E6E3F2] bg-white pt-10 pb-14 sm:pt-14 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Pricing" }]} />
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#632BDB]">
            Transparent Pricing
          </p>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#0F1021] sm:text-5xl">
            Clear packages in INR for every goal.
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#5C5F7A] sm:text-lg">
            Compare Website Development, E-commerce, Digital Marketing, Event Invitation Websites,
            Mobile Apps, and Automation packages—with hosting terms and third-party costs clearly disclosed.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Websites & E-commerce */}
        <div className="mx-auto max-w-7xl">
          <h2 className="font-display text-2xl font-extrabold text-[#0F1021] sm:text-3xl mb-6">
            Business Websites &amp; E-commerce
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {websitePackages.map((pkg) => (
              <div
                key={pkg.id}
                className={`flex flex-col rounded-3xl border p-6 bg-white ${
                  pkg.recommended ? "border-[#632BDB] ring-1 ring-[#632BDB]/20 shadow-lg" : "border-[#E6E3F2]"
                }`}
              >
                <h3 className="font-display text-lg font-bold text-[#0F1021]">{pkg.name}</h3>
                <div className="mt-3">
                  {pkg.pricePrefix && <span className="block font-mono text-[10px] text-[#5C5F7A]">{pkg.pricePrefix}</span>}
                  <span className="font-mono text-3xl font-bold text-[#0F1021] tabular-nums">{pkg.price}</span>
                  <p className="mt-1 text-xs text-[#5C5F7A]">{pkg.priceLabel}</p>
                </div>
                <ul className="mt-4 space-y-2 border-t border-[#E6E3F2] pt-4 text-xs text-[#0F1021]/90 flex-1">
                  {pkg.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <Check className="size-3.5 text-[#632BDB] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 space-y-2">
                  <Link href={`/contact?service=${encodeURIComponent(pkg.serviceQuery)}`} className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#09091B] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#632BDB]">
                    <span>{pkg.ctaLabel}</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                  <WhatsAppButton message={getPackageWhatsAppMessage(pkg)} label="WhatsApp" variant="compact" className="w-full py-2" />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 overflow-x-auto rounded-3xl border border-[#E6E3F2] bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#FAF9FF] border-b border-[#E6E3F2]">
                <tr className="text-xs font-mono uppercase tracking-wider text-[#5C5F7A]">
                  <th className="py-3.5 px-5">Feature</th>
                  <th className="py-3.5 px-4">Starter (₹6,999)</th>
                  <th className="py-3.5 px-4 text-[#632BDB]">Business (₹7,999)</th>
                  <th className="py-3.5 px-5">E-commerce (₹14,999+)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6E3F2]">
                {packageComparisonRows.map((row) => (
                  <tr key={row.feature}>
                    <td className="py-3 px-5 font-medium text-[#0F1021]">{row.feature}</td>
                    <td className="py-3 px-4 text-[#5C5F7A]">{row.starter}</td>
                    <td className="py-3 px-4 font-semibold text-[#0F1021]">{row.business}</td>
                    <td className="py-3 px-5 text-[#0F1021]">{row.ecommerce}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Digital Marketing Plans */}
        <div className="mx-auto max-w-7xl">
          <h2 className="font-display text-2xl font-extrabold text-[#0F1021] sm:text-3xl mb-6">
            Digital Marketing Monthly Plans
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {marketingPackages.map((pkg) => (
              <div
                key={pkg.id}
                className={`flex flex-col rounded-3xl border p-6 bg-white ${
                  pkg.recommended ? "border-[#632BDB] ring-1 ring-[#632BDB]/20 shadow-lg" : "border-[#E6E3F2]"
                }`}
              >
                <h3 className="font-display text-lg font-bold text-[#0F1021]">{pkg.name}</h3>
                <div className="mt-3">
                  {pkg.pricePrefix && <span className="block font-mono text-[10px] text-[#5C5F7A]">{pkg.pricePrefix}</span>}
                  <span className="font-mono text-3xl font-bold text-[#0F1021] tabular-nums">{pkg.price}</span>
                  <p className="mt-1 text-xs text-[#5C5F7A]">{pkg.priceLabel}</p>
                </div>
                <ul className="mt-4 space-y-2 border-t border-[#E6E3F2] pt-4 text-xs text-[#0F1021]/90 flex-1">
                  {pkg.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <Check className="size-3.5 text-[#632BDB] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 space-y-2">
                  <Link href={`/contact?service=${encodeURIComponent(pkg.serviceQuery)}`} className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#09091B] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#632BDB]">
                    <span>{pkg.ctaLabel}</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                  <WhatsAppButton message={getPackageWhatsAppMessage(pkg)} label="WhatsApp" variant="compact" className="w-full py-2" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Event Websites */}
        <div className="mx-auto max-w-7xl">
          <h2 className="font-display text-2xl font-extrabold text-[#0F1021] sm:text-3xl mb-6">
            Event Websites &amp; Digital Invitations
          </h2>
          <div className="grid gap-6 lg:grid-cols-3">
            {eventPackages.map((pkg) => (
              <div
                key={pkg.id}
                className={`flex flex-col rounded-3xl border p-6 bg-white ${
                  pkg.recommended ? "border-[#632BDB] shadow-lg ring-1 ring-[#632BDB]/20" : "border-[#E6E3F2]"
                }`}
              >
                <h3 className="font-display text-xl font-bold text-[#0F1021]">{pkg.name} Event Website</h3>
                <p className="mt-2 font-mono text-3xl font-bold text-[#632BDB] tabular-nums">{pkg.price}</p>
                <p className="text-xs font-semibold text-[#5C5F7A] mt-0.5">{pkg.hostingDuration}</p>
                <ul className="mt-4 space-y-2 border-t border-[#E6E3F2] pt-4 text-xs text-[#0F1021]/90 flex-1">
                  {pkg.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <Check className="size-3.5 text-[#632BDB] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/event-websites#templates" className="mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#632BDB] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#5220C2]">
                  <span>Preview Templates</span>
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Apps & Automation */}
        <div className="mx-auto max-w-7xl">
          <h2 className="font-display text-2xl font-extrabold text-[#0F1021] sm:text-3xl mb-6">
            Mobile Apps &amp; Automation
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {mobileAndAutomationPackages.map((pkg) => (
              <div key={pkg.id} className="rounded-3xl border border-[#E6E3F2] bg-white p-6 flex flex-col">
                <h3 className="font-display text-lg font-bold text-[#0F1021]">{pkg.name}</h3>
                <p className="mt-2 font-mono text-2xl font-bold text-[#0F1021] tabular-nums">
                  {pkg.pricePrefix ? `${pkg.pricePrefix} ` : ""}{pkg.price}
                </p>
                <p className="mt-2 text-xs text-[#5C5F7A] flex-1">{pkg.summary}</p>
                <div className="mt-4 pt-3 border-t border-[#E6E3F2] flex items-center justify-between">
                  <Link href={`/contact?service=${encodeURIComponent(pkg.serviceQuery)}`} className="text-xs font-semibold text-[#632BDB]">
                    Get Quote →
                  </Link>
                  <WhatsAppButton message={getPackageWhatsAppMessage(pkg)} label="WhatsApp" variant="compact" />
                </div>
              </div>
            ))}
          </div>

          <p className="mt-8 rounded-2xl border border-[#E6E3F2] bg-white p-5 text-xs leading-relaxed text-[#5C5F7A]">
            *Starter (₹6,999) and Business (₹7,999) websites include first-year domain registration (subject to availability) and hosting; annual renewal charges apply after year 1. Payment gateway transaction fees, Meta/WhatsApp Business API fees, SMS costs, Google Play ($25) &amp; Apple Developer ($99/yr) fees, and digital marketing ad spend are excluded and billed directly by their respective providers.
          </p>
        </div>
      </section>

      <CTA
        title="Need a custom quotation?"
        description="Share your scope for CRM systems, school management, inventory/billing software, mobile apps, or multi-event packages."
      />
    </div>
  );
}
