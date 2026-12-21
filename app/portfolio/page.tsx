import React from "react";
import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import PortfolioGrid from "@/components/PortfolioGrid";
import CTA from "@/components/CTA";
import { contactConfig } from "@/config/contactConfig";

export const metadata: Metadata = {
  title: "Demo Portfolio | E-commerce, Websites, Mobile Apps & Automation | HYROPS",
  description:
    "Browse HYROPS concept demonstrations for supermarkets, grocery stores, Kerala food brands, fashion stores, restaurants, mobile shopping apps, and WhatsApp order automation.",
  alternates: { canonical: `${contactConfig.websiteUrl}/portfolio` },
  openGraph: {
    type: "website",
    url: `${contactConfig.websiteUrl}/portfolio`,
    title: "Demo Portfolio | E-commerce, Websites, Mobile Apps & Automation | HYROPS",
    description:
      "Interactive concept showcases (labelled DEMO PROJECT) illustrating HYROPS storefront, mobile app, and automation interfaces.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Demo Portfolio | HYROPS",
    description:
      "Concept demos for supermarkets, grocery stores, food brands, restaurants, mobile apps, and WhatsApp automation.",
  },
};

export default function PortfolioPage() {
  return (
    <div className="bg-[#F8F9FC]">
      <section className="border-b border-[#E5E7EB] bg-white pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Portfolio" }]} />
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#635BFF]">
              Concept Showcase · Demo Projects
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#111827] sm:text-5xl text-balance">
              Explore our interactive storefront, mobile, and automation demos.
            </h1>
            <p className="mt-4 text-lg text-[#64748B]">
              Every project shown here is transparently labelled as a{" "}
              <strong className="text-[#111827]">DEMO PROJECT</strong>—concept designs built to
              demonstrate layout polish, shopping flows, and mobile responsiveness.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PortfolioGrid showFilters />
        </div>
      </section>

      <CTA
        title="Want a website or store tailored like these demos?"
        description="Tell us which demo fits your vision best and we will prepare a clear quote for your brand and products."
        primaryLabel="Build Something Similar"
        primaryHref="/contact"
        secondaryLabel="View Pricing"
        secondaryHref="/pricing"
      />
    </div>
  );
}
