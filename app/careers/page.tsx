import React from "react";
import type { Metadata } from "next";
import { Mail } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import { contactConfig } from "@/config/contactConfig";

export const metadata: Metadata = {
  title: "Careers at HYROPS | Join Our Team in Kerala",
  description: "Interested in web development, UI/UX design, mobile apps, CRM software, digital marketing, or event websites at HYROPS in Thiruvananthapuram?",
  alternates: { canonical: `${contactConfig.websiteUrl}/careers` },
};

export default function CareersPage() {
  return (
    <div className="bg-background py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <Breadcrumb items={[{ label: "Careers" }]} />
        <h1 className="mt-3 font-display text-4xl font-extrabold text-foreground">Careers at HYROPS</h1>
        <p className="mt-4 text-base text-muted">
          We welcome introductions from thoughtful builders across website development, UI/UX design, mobile apps, CRM &amp; business software, digital marketing, and event invitation design.
        </p>
        <div className="mt-8 rounded-3xl border border-border bg-white p-7 space-y-4">
          <h2 className="font-display text-xl font-bold text-foreground">Send Your Portfolio or CV</h2>
          <p className="text-sm text-muted">
            We currently review applications on a rolling basis as project needs grow. Share your work links and areas of focus with us directly.
          </p>
          <a href={`mailto:${contactConfig.emails.careers}`} className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brand-hover">
            <Mail className="size-4" aria-hidden="true" />
            <span>{contactConfig.emails.careers}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
