import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";
import { contactConfig } from "@/config/contactConfig";
import { businessCategories } from "@/lib/solutionsData";

export const metadata: Metadata = {
  title: "Industries We Serve | Retail, Hospitality, Events & Startups | HYROPS",
  description: "Digital platforms built for supermarkets, grocery shops, restaurants, retail brands, personal celebrations, and growing technology teams.",
  alternates: { canonical: `${contactConfig.websiteUrl}/industries` },
};

export default function IndustriesPage() {
  return (
    <div className="bg-[#FAF9FF]">
      <section className="border-b border-[#E6E3F2] bg-white pt-10 pb-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Industries" }]} />
          <h1 className="mt-3 font-display text-4xl font-extrabold text-[#0F1021]">Industries We Serve</h1>
          <p className="mt-3 max-w-2xl text-base text-[#5C5F7A]">Focused solutions shaped around real customers, local businesses, personal events, and product teams.</p>
        </div>
      </section>
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {businessCategories.map((cat) => (
            <Link key={cat.id} href={cat.href} className="rounded-3xl border border-[#E6E3F2] bg-white p-6 hover:border-[#632BDB]/45 transition-all">
              <h2 className="font-display text-xl font-bold text-[#0F1021]">{cat.title}</h2>
              <p className="mt-2 text-sm text-[#5C5F7A]">{cat.description}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#632BDB]">
                <span>Explore</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>
      <CTA title="Planning something custom for your industry?" description="Let's map out a practical digital scope tailored to your customers." />
    </div>
  );
}
