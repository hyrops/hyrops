import React from "react";
import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import BlogFilter from "@/components/BlogFilter";
import { contactConfig } from "@/config/contactConfig";

export const metadata: Metadata = {
  title: "Blog & Practical Guides | Websites, Event Sites & Marketing | HYROPS",
  description: "Helpful guides on building business websites, launching online stores, digital wedding invitations, digital marketing, and WhatsApp automation.",
  alternates: { canonical: `${contactConfig.websiteUrl}/blog` },
};

export default function BlogPage() {
  return (
    <div className="bg-background">
      <section className="border-b border-border bg-white pt-10 pb-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Blog" }]} />
          <h1 className="mt-3 font-display text-4xl font-extrabold text-foreground">Guides &amp; Insights</h1>
          <p className="mt-3 max-w-2xl text-base text-muted">
            Practical checklists for business owners, couples planning digital invitations, and teams scaling online marketing and automation.
          </p>
        </div>
      </section>
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <BlogFilter />
        </div>
      </section>
    </div>
  );
}
