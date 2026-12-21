import React from "react";
import type { Metadata } from "next";
import { Mail } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";
import { contactConfig } from "@/config/contactConfig";

export const metadata: Metadata = {
  title: "Careers at HYROPS | Join Our Kerala Digital Team",
  description:
    "Connect with HYROPS in Thiruvananthapuram, Kerala. Share your portfolio or resume for web development, e-commerce, mobile app, digital marketing, CRM, automation, and cloud roles.",
  alternates: { canonical: `${contactConfig.websiteUrl}/careers` },
  openGraph: {
    type: "website",
    url: `${contactConfig.websiteUrl}/careers`,
    title: "Careers at HYROPS | Join Our Kerala Digital Team",
    description:
      "Share your portfolio or resume directly with HYROPS for web, mobile, marketing, CRM, automation, and cloud collaboration.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Careers at HYROPS",
    description:
      "Share your portfolio or resume directly with HYROPS in Thiruvananthapuram, Kerala.",
  },
};

const interestAreas = [
  {
    title: "Frontend & Next.js Developers",
    description: "React, TypeScript, Tailwind CSS, responsive UI design, and accessible storefronts.",
  },
  {
    title: "E-commerce & Full-Stack Engineers",
    description: "Cart/checkout flows, payment integrations, APIs, databases, and admin dashboards.",
  },
  {
    title: "Mobile App Developers",
    description: "Cross-platform Android/iOS shopping and business enquiry applications.",
  },
  {
    title: "Automation, CRM & Cloud Engineers",
    description: "Custom CRM workflows, WhatsApp/Telegram bots, webhooks, CI/CD, Azure, and AWS.",
  },
  {
    title: "Digital Marketing & SEO Specialists",
    description: "Local SEO, Google Ads, Instagram & Facebook campaigns, content marketing, and lead tracking.",
  },
];

export default function CareersPage() {
  return (
    <div className="bg-[#F8F9FC]">
      <section className="border-b border-[#E5E7EB] bg-white pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Careers" }]} />
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#635BFF]">
              Careers at HYROPS
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#111827] sm:text-5xl text-balance">
              Build practical digital products that help businesses grow.
            </h1>
            <p className="mt-4 text-lg text-[#64748B]">
              We do not list fake openings. When we expand our team or collaborate with
              specialists, we review portfolios sent directly to our careers email.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {interestAreas.map((area) => (
              <div
                key={area.title}
                className="rounded-2xl border border-[#E5E7EB] bg-white p-6"
              >
                <h2 className="font-display text-lg font-bold text-[#111827]">{area.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{area.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-xl font-bold text-[#111827]">
                Send Your Portfolio or CV
              </h3>
              <p className="mt-1 text-sm text-[#64748B]">
                Email us with links to live work, GitHub, or recent projects.
              </p>
            </div>
            <a
              href={`mailto:${contactConfig.emails.careers}`}
              className="inline-flex items-center gap-2 rounded-xl bg-[#635BFF] px-5 py-3 text-sm font-semibold text-white hover:bg-[#4F46E5] transition-colors shrink-0"
            >
              <Mail className="size-4" aria-hidden="true" />
              <span>{contactConfig.emails.careers}</span>
            </a>
          </div>
        </div>
      </section>

      <CTA
        title="Looking for a project quote instead?"
        description="Reach out via our project enquiry form and our team will review your requirements."
        primaryLabel="Start Your Project"
        primaryHref="/contact"
      />
    </div>
  );
}
