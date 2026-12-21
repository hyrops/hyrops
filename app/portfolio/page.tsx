import React from "react";
import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import PortfolioGrid from "@/components/PortfolioGrid";
import CTA from "@/components/CTA";
import { contactConfig } from "@/config/contactConfig";

export const metadata: Metadata = {
  title: "Portfolio & Demo Projects | Business, E-commerce, Events & Tech | HYROPS",
  description:
    "Explore interactive concept showcases across Business Websites, E-commerce Stores, Event Invitation Websites, Mobile Applications, and Cloud/Technology dashboards.",
  alternates: { canonical: `${contactConfig.websiteUrl}/portfolio` },
};

export default function PortfolioPage() {
  return (
    <div className="bg-[#FAF9FF]">
      <section className="border-b border-[#E6E3F2] bg-white pt-10 pb-14 sm:pt-14 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Portfolio" }]} />
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#632BDB]">
            Concept Showcase · Demo Projects
          </p>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#0F1021] sm:text-5xl">
            Interactive Demo Portfolio
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#5C5F7A] sm:text-lg">
            Filter across Business, E-commerce, Events, Applications, and Technology. Every item
            below is clearly labelled as a <strong>DEMO PROJECT</strong> illustrating our design
            quality and architecture standards.
          </p>
        </div>
      </section>
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <PortfolioGrid showFilters />
        </div>
      </section>
      <CTA
        title="Want something crafted around your brand or event?"
        description="Tell us what caught your eye and receive a transparent INR scope and timeline."
        primaryLabel="Start Your Project"
        primaryHref="/contact"
      />
    </div>
  );
}
