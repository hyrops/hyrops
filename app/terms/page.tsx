import React from "react";
import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import { contactConfig } from "@/config/contactConfig";

export const metadata: Metadata = {
  title: "Terms of Service | HYROPS",
  description: "Terms covering website packages, event websites, hosting renewals, and third-party charges at HYROPS.",
  alternates: { canonical: `${contactConfig.websiteUrl}/terms` },
};

export default function TermsPage() {
  return (
    <div className="bg-[#FAF9FF] py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <Breadcrumb items={[{ label: "Terms of Service" }]} />
        <h1 className="mt-3 font-display text-4xl font-extrabold text-[#0F1021]">Terms of Service</h1>
        <div className="mt-6 space-y-4 rounded-3xl border border-[#E6E3F2] bg-white p-7 text-sm leading-relaxed text-[#5C5F7A]">
          <p>Starting prices published on this website reflect standard defined scopes. Final project deliverables, milestones, and payment terms are confirmed in writing before development begins.</p>
          <p>Starter (₹6,999) and Business (₹7,999) websites include first-year domain registration (subject to availability) and hosting; annual renewal fees apply after year one. Event Websites include hosting on a HYROPS subdomain for the duration specified per package (3, 6, or 12 months).</p>
          <p>Third-party charges—including payment gateway transaction fees, Meta/WhatsApp API fees, SMS credits, Google Play &amp; Apple app store developer accounts, digital marketing ad spend, and annual domain or hosting renewals—are billed separately by their respective providers.</p>
        </div>
      </div>
    </div>
  );
}
