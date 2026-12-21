import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";
import { contactConfig } from "@/config/contactConfig";
import { businessCategories } from "@/lib/solutionsData";

export const metadata: Metadata = {
  title: "Solutions by Industry & Need | Business, Events & Technology | HYROPS",
  description: "Explore digital solutions matched to supermarkets, grocery shops, restaurants, retail brands, personal celebrations, and engineering teams.",
  alternates: { canonical: `${contactConfig.websiteUrl}/solutions` },
};

export default function SolutionsPage() {
  return (
    <div className="bg-[#FAF9FF]">
      <section className="border-b border-[#E6E3F2] bg-white pt-10 pb-14 sm:pt-14 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Solutions" }]} />
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#0F1021] sm:text-5xl">
            Solutions Tailored to Your Goals
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#5C5F7A]">
            Pick the pathway that best fits your business, personal celebration, or product engineering roadmap.
          </p>
        </div>
      </section>
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {businessCategories.map((cat) => (
            <Link key={cat.id} href={cat.href} className="group flex flex-col rounded-3xl border border-[#E6E3F2] bg-white p-6 hover:border-[#632BDB]/45 hover:shadow-lg transition-all">
              <h2 className="font-display text-xl font-bold text-[#0F1021] group-hover:text-[#632BDB]">{cat.title}</h2>
              <p className="mt-2 text-sm text-[#5C5F7A] flex-1">{cat.description}</p>
              <p className="mt-4 pt-3 border-t border-[#E6E3F2] font-mono text-[11px] text-[#632BDB]">
                {cat.recommendedServices.join(" · ")}
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#0F1021]">
                <span>Explore</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>
      <CTA title="Need a tailored solution?" description="Tell us about your audience and goals for a clear recommendation." />
    </div>
  );
}
