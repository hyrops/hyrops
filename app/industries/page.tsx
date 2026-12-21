import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";
import { contactConfig } from "@/config/contactConfig";
import { ecommerceIndustries } from "@/lib/solutionsData";

export const metadata: Metadata = {
  title: "Industries We Serve | Retail, Grocery, Food, Fashion & Clinics | HYROPS",
  description:
    "HYROPS builds websites, online stores, mobile apps, CRM, digital marketing, and WhatsApp automation for supermarkets, grocery stores, clothing brands, food manufacturers, bakeries, restaurants, cosmetics, and retail shops.",
  alternates: { canonical: `${contactConfig.websiteUrl}/industries` },
  openGraph: {
    type: "website",
    url: `${contactConfig.websiteUrl}/industries`,
    title: "Industries We Serve | Retail, Grocery, Food, Fashion & Clinics | HYROPS",
    description:
      "Websites, online stores, mobile apps, CRM, digital marketing, and automation built for real Kerala and Indian businesses.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Industries We Serve | HYROPS",
    description:
      "Digital storefronts, apps, CRM, and automation tailored for supermarkets, retail, restaurants, clinics, and D2C brands.",
  },
};

export default function IndustriesPage() {
  return (
    <div className="bg-[#F8F9FC]">
      <section className="border-b border-[#E5E7EB] bg-white pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Industries" }]} />
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#635BFF]">
              Industries We Serve
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#111827] sm:text-5xl text-balance">
              Tailored digital storefronts for real-world businesses.
            </h1>
            <p className="mt-4 text-lg text-[#64748B]">
              From local supermarkets and bakeries to D2C spice, apparel, and cosmetics brands
              selling across India.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ecommerceIndustries.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white transition-all hover:border-[#635BFF]/40 hover:shadow-lg"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#F8F9FC]">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#009B86]">
                    {item.highlight}
                  </p>
                  <h2 className="mt-1 font-display text-lg font-bold text-[#111827] group-hover:text-[#635BFF] transition-colors">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#64748B] flex-1">
                    {item.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#635BFF]">
                    <span>View Solution</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="Don't see your industry listed?"
        description="We build custom websites, stores, and automation flows for businesses of every type across Kerala and India."
        primaryLabel="Ask About Your Business"
        primaryHref="/contact"
      />
    </div>
  );
}
