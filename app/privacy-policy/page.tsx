import React from "react";
import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import { contactConfig } from "@/config/contactConfig";

export const metadata: Metadata = {
  title: "Privacy Policy | HYROPS",
  description: "How HYROPS handles contact enquiry details and website privacy.",
  alternates: { canonical: `${contactConfig.websiteUrl}/privacy-policy` },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-background py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <Breadcrumb items={[{ label: "Privacy Policy" }]} />
        <h1 className="mt-3 font-display text-4xl font-extrabold text-foreground">Privacy Policy</h1>
        <div className="mt-6 space-y-4 rounded-3xl border border-border bg-white p-7 text-sm leading-relaxed text-muted">
          <p>HYROPS respects your privacy. Information submitted through our enquiry form or WhatsApp links is used solely to review your request, prepare quotations, and communicate regarding your project or event website.</p>
          <p>Photos selected inside the Event Websites preview studio remain strictly inside your browser session for local previewing and are never automatically uploaded to any server.</p>
          <p>We do not sell personal contact details to third parties. For questions or removal requests, email <a href={`mailto:${contactConfig.emails.info}`} className="font-semibold text-brand">{contactConfig.emails.info}</a>.</p>
        </div>
      </div>
    </div>
  );
}
