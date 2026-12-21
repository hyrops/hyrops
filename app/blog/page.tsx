import React from "react";
import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import BlogFilter from "@/components/BlogFilter";
import CTA from "@/components/CTA";
import { contactConfig } from "@/config/contactConfig";

export const metadata: Metadata = {
  title: "Blog & Practical Guides | Websites, E-commerce, Apps & SEO | HYROPS",
  description:
    "Read 8 practical guides on website costs in Kerala, taking grocery shops and supermarkets online, website vs mobile app, CRM software, digital marketing, WhatsApp automation, and Google visibility.",
  alternates: { canonical: `${contactConfig.websiteUrl}/blog` },
  openGraph: {
    type: "website",
    url: `${contactConfig.websiteUrl}/blog`,
    title: "Blog & Practical Guides | Websites, E-commerce, Apps & SEO | HYROPS",
    description:
      "Practical advice on website pricing in Kerala, online grocery stores, mobile apps, CRM, WhatsApp automation, and local SEO.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog & Practical Guides | HYROPS",
    description:
      "Practical advice on website pricing in Kerala, online grocery stores, mobile apps, CRM, WhatsApp automation, and local SEO.",
  },
};

export default function BlogPage() {
  return (
    <div className="bg-[#F8F9FC]">
      <section className="border-b border-[#E5E7EB] bg-white pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Blog & Guides" }]} />
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#635BFF]">
              Guides &amp; Insights
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#111827] sm:text-5xl text-balance">
              Practical advice for taking your business online.
            </h1>
            <p className="mt-4 text-lg text-[#64748B]">
              Straightforward checklists covering websites, online stores, WhatsApp &amp; Telegram
              automation, and mobile app planning.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BlogFilter />
        </div>
      </section>

      <CTA
        title="Ready to put these ideas into action?"
        description="Speak with HYROPS about building a clean website, online store, or automation workflow."
        primaryLabel="Start Your Project"
        primaryHref="/contact"
      />
    </div>
  );
}
