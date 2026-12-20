import type { Metadata } from "next";
import Link from "next/link";
import {
  ShoppingCart,
  Store,
  UtensilsCrossed,
  Croissant,
  Shirt,
  Pill,
  Stethoscope,
  ShoppingBag,
  GraduationCap,
  Briefcase,
  ArrowRight,
} from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";
import { businessCategories, solutionSubpages } from "@/lib/solutionsData";

export const metadata: Metadata = {
  title: "Business Solutions – Supermarkets, Retail, Clinics & CRM",
  description:
    "Tailored digital solutions by HYROPS for supermarkets, grocery stores, restaurants, bakeries, textile shops, medical shops, clinics, retail stores, CRM, and inventory management.",
  alternates: { canonical: "/solutions" },
};

const categoryIcons = {
  ShoppingCart,
  Store,
  UtensilsCrossed,
  Croissant,
  Shirt,
  Pill,
  Stethoscope,
  ShoppingBag,
  GraduationCap,
  Briefcase,
};

export default function SolutionsPage() {
  return (
    <>
      <section className="bg-[#10233F] px-4 py-16 text-white sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <Breadcrumb items={[{ label: "Solutions" }]} />
          <div className="mt-8 max-w-3xl">
            <p className="text-sm font-semibold text-[#10B981]">
              Digital Solutions by Business Type
            </p>
            <h1 className="mt-3 text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-tight tracking-tight text-balance">
              Technology Solutions Designed for Your Business.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Practical websites, online ordering catalogues, custom software, and marketing setups tailored to local businesses in Kerala and growing organizations everywhere.
            </p>
          </div>
        </div>
      </section>

      {/* 10 Business Categories */}
      <section className="bg-[#F8FAFC] py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200/70">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {businessCategories.map((cat) => {
              const Icon = categoryIcons[cat.iconName];
              return (
                <article
                  key={cat.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-[#2563EB]"
                >
                  <div>
                    <div className="flex size-11 items-center justify-center rounded-lg bg-blue-50 text-[#2563EB]">
                      <Icon className="size-5" aria-hidden="true" />
                    </div>
                    <h2 className="mt-4 text-xl font-bold text-[#10233F]">
                      {cat.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {cat.description}
                    </p>
                    <p className="mt-4 text-xs font-medium text-slate-500">
                      Recommended: {cat.recommendedServices.join(" · ")}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <Link
                      href={cat.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#10233F]"
                    >
                      <span>View Solution</span>
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Direct Solution Guides */}
      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold text-[#10233F] sm:text-3xl">
            Dedicated Solution Pages
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {solutionSubpages.map((sol) => (
              <Link
                key={sol.slug}
                href={`/solutions/${sol.slug}`}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] px-5 py-4 text-sm font-semibold text-[#10233F] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
              >
                <span>{sol.title}</span>
                <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <CTA
            eyebrow="Custom Fit"
            title="Don't see your exact business type listed?"
            description="Every business workflow is unique. Tell us what you do and we will recommend a simple, cost-effective digital plan."
            primaryLabel="Start Your Project"
            primaryHref="/contact"
            secondaryLabel="See Pricing"
            secondaryHref="/pricing"
          />
        </div>
      </section>
    </>
  );
}
