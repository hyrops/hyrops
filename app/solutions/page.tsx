import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  Croissant,
  GraduationCap,
  Package,
  Shirt,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Stethoscope,
  Store,
  UtensilsCrossed,
} from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";
import { contactConfig } from "@/config/contactConfig";
import { businessCategories, solutionSubpages } from "@/lib/solutionsData";

export const metadata: Metadata = {
  title: "Industry Solutions | Supermarkets, Grocery, Retail, Clinics & CRM | HYROPS",
  description:
    "Explore practical website, e-commerce, mobile app, CRM, inventory, and automation solutions tailored for supermarkets, grocery shops, restaurants, textile stores, bakeries, clinics, and distributors.",
  alternates: { canonical: `${contactConfig.websiteUrl}/solutions` },
  openGraph: {
    type: "website",
    url: `${contactConfig.websiteUrl}/solutions`,
    title: "Industry Solutions | Supermarkets, Grocery, Retail, Clinics & CRM | HYROPS",
    description:
      "Digital systems designed around how supermarkets, grocery stores, restaurants, clinics, and retail brands sell in Kerala.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Industry Solutions | HYROPS",
    description:
      "Practical website, e-commerce, CRM, inventory, and automation blueprints for businesses in Kerala.",
  },
};

const iconMap = {
  ShoppingCart,
  Store,
  UtensilsCrossed,
  Croissant,
  Shirt,
  Sparkles,
  Stethoscope,
  ShoppingBag,
  GraduationCap,
  Package,
};

export default function SolutionsPage() {
  return (
    <div className="bg-[#F8F9FC]">
      <section className="border-b border-[#E5E7EB] bg-white pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Solutions" }]} />
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#635BFF]">
              Industry &amp; Operations Solutions
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#111827] sm:text-5xl text-balance">
              Practical digital systems designed around how your business actually sells.
            </h1>
            <p className="mt-4 text-lg text-[#64748B]">
              Whether you run a neighborhood grocery store, a clothing brand, a clinic, or a
              distribution business, choose a focused digital setup matched to your customers.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-extrabold text-[#111827]">
            Business Categories We Serve
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {businessCategories.map((cat) => {
              const Icon = iconMap[cat.iconName];
              return (
                <Link
                  key={cat.id}
                  href={cat.href}
                  className="group flex flex-col rounded-2xl border border-[#E5E7EB] bg-white p-5 transition-all hover:border-[#635BFF]/40 hover:shadow-md"
                >
                  <span className="inline-flex size-10 items-center justify-center rounded-xl bg-[#F8F9FC] text-[#635BFF] group-hover:bg-[#635BFF] group-hover:text-white transition-colors">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-base font-bold text-[#111827]">
                    {cat.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#64748B] flex-1">
                    {cat.description}
                  </p>
                  <p className="mt-3 pt-3 border-t border-[#E5E7EB] font-mono text-[10px] text-[#009B86]">
                    {cat.recommendedServices.join(" · ")}
                  </p>
                </Link>
              );
            })}
          </div>

          <h2 className="mt-16 font-display text-2xl font-extrabold text-[#111827]">
            Dedicated Solution Blueprints
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {solutionSubpages.map((sol) => (
              <Link
                key={sol.slug}
                href={`/solutions/${sol.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white transition-all hover:border-[#635BFF]/40 hover:shadow-lg"
              >
                {sol.image && (
                  <div className="aspect-[16/10] overflow-hidden bg-[#F8F9FC]">
                    <img
                      src={sol.image}
                      alt={sol.imageAlt || sol.title}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#635BFF]">
                    {sol.eyebrow}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-[#111827] group-hover:text-[#635BFF] transition-colors">
                    {sol.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#64748B] flex-1">
                    {sol.summary}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#635BFF]">
                    <span>View Solution</span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="Have a specific industry workflow?"
        description="Tell us how customers currently order from you and we will outline the simplest digital setup."
        primaryLabel="Discuss Your Workflow"
        primaryHref="/contact"
      />
    </div>
  );
}
