import React from "react";
import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";
import { contactConfig } from "@/config/contactConfig";

export const metadata: Metadata = {
  title: "Terms of Service | HYROPS",
  description:
    "Terms governing HYROPS website packages, e-commerce builds, mobile apps, automation setups, renewals, and third-party fee disclosures.",
  alternates: { canonical: `${contactConfig.websiteUrl}/terms` },
  openGraph: {
    type: "website",
    url: `${contactConfig.websiteUrl}/terms`,
    title: "Terms of Service | HYROPS",
    description:
      "Terms governing HYROPS website packages, e-commerce builds, mobile apps, automation setups, renewals, and third-party fee disclosures.",
  },
  twitter: {
    card: "summary",
    title: "Terms of Service | HYROPS",
    description:
      "Terms governing HYROPS packages, renewals, and third-party fee disclosures.",
  },
};

export default function TermsPage() {
  return (
    <div className="bg-[#F8F9FC]">
      <section className="border-b border-[#E5E7EB] bg-white pt-12 pb-12 sm:pt-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Terms of Service" }]} />
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#111827]">
            Terms of Service
          </h1>
          <p className="mt-2 text-sm text-[#64748B]">Last updated: December 2026</p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8 space-y-6 text-sm leading-relaxed text-[#64748B]">
            <div>
              <h2 className="font-display text-xl font-bold text-[#111827]">
                1. Indicative Package Pricing
              </h2>
              <p className="mt-2">
                Prices listed on this site—including Starter Website (₹6,999), Business Website
                (₹7,999), E-commerce Website (starting at ₹14,999), Custom E-commerce Platform
                (starting at ₹24,999), Basic Business Mobile App (starting at ₹15,000), WhatsApp
                Automation (starting at ₹4,999), and Telegram Bot Development (starting at
                ₹4,999)—represent standard starting scopes. Final pricing is confirmed in writing
                before project commencement.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-[#111827]">
                2. Domain, Hosting &amp; Renewals
              </h2>
              <p className="mt-2">
                Starter Website (₹6,999) and Business Website (₹7,999) packages include first-year
                domain registration (subject to availability) and first-year hosting. Annual
                renewal charges apply after the first year.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-[#111827]">
                3. Excluded Third-Party Fees
              </h2>
              <p className="mt-2">
                Unless explicitly itemized in a written proposal, third-party costs—including
                payment gateway transaction fees, SMS charges, Meta/WhatsApp Business API
                conversation charges, Google Play and Apple Developer account fees, advertising
                budgets, paid plugins, and cloud infrastructure usage (Azure/AWS)—are billed
                directly by the respective providers.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-[#111827]">
                4. Scope, Revisions &amp; Mobile App Starter Terms
              </h2>
              <p className="mt-2">
                Standard website packages include limited revisions; additional pages, e-commerce
                checkout, or custom dashboards require separate quotes. The ₹15,000 Basic Business
                Mobile App covers a single-platform starter catalogue scope only—dual Android &amp;
                iOS delivery, accounts, payments, and custom backends are quoted separately.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-[#111827]">
                5. Demo Projects &amp; No Unverified Guarantees
              </h2>
              <p className="mt-2">
                Portfolio items labelled &ldquo;DEMO PROJECT&rdquo; and the interactive storefront
                simulator are concept showcases and do not represent live transactions or client
                revenue claims. HYROPS does not guarantee specific search engine rankings, lead
                volumes, or advertising returns.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-[#111827]">
                6. Contact
              </h2>
              <p className="mt-2">
                Questions regarding these terms may be sent to{" "}
                <a
                  href={`mailto:${contactConfig.emails.info}`}
                  className="font-semibold text-[#635BFF] hover:underline"
                >
                  {contactConfig.emails.info}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTA
        title="Ready to request an itemized proposal?"
        description="Every HYROPS engagement starts with a clear written scope and timeline."
        primaryLabel="Request Quotation"
        primaryHref="/contact"
        showWhatsApp={false}
      />
    </div>
  );
}