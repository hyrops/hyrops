import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, MapPin } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";
import { contactConfig } from "@/config/contactConfig";
import { localLandingPages } from "@/lib/localPagesData";

export const metadata: Metadata = {
  title: "Service Areas in Kerala | Trivandrum, Kollam & Statewide | HYROPS",
  description:
    "Explore HYROPS regional service pages for website development, e-commerce, mobile apps, digital marketing, CRM, and business automation across Thiruvananthapuram, Kollam, and Kerala.",
  alternates: { canonical: `${contactConfig.websiteUrl}/locations` },
  openGraph: {
    type: "website",
    url: `${contactConfig.websiteUrl}/locations`,
    title: "Service Areas in Kerala | Trivandrum, Kollam & Statewide | HYROPS",
    description:
      "Based in Thiruvananthapuram (Technopark Road) serving Kollam, Kochi, and businesses across Kerala.",
  },
  twitter: {
    card: "summary_large_image",
    title: "HYROPS Kerala Service Areas",
    description:
      "Regional website, app, digital marketing, CRM, and automation pages for Kerala.",
  },
};

export default function LocationsIndexPage() {
  const office = contactConfig.offices[0];

  return (
    <div className="bg-[#F8F9FC]">
      <section className="border-b border-[#E5E7EB] bg-white pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Kerala Service Areas" }]} />
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#635BFF]">
              Local SEO &amp; Regional Coverage
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#111827] sm:text-5xl text-balance">
              Serving businesses across Thiruvananthapuram, Kollam, and all of Kerala.
            </h1>
            <p className="mt-4 text-lg text-[#64748B]">
              Our sole verified physical office is at{" "}
              <strong className="text-[#111827]">
                {office.address}, {office.city}, {office.region} {office.postalCode}
              </strong>
              . We support businesses across Kollam and every district of Kerala remotely via call,
              WhatsApp, and online previews.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {localLandingPages.map((loc) => (
              <Link
                key={loc.slug}
                href={`/locations/${loc.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white transition-all hover:border-[#635BFF]/40 hover:shadow-lg"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#F8F9FC]">
                  <img
                    src={loc.image}
                    alt={loc.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#009B86]">
                    <MapPin className="size-3.5" aria-hidden="true" />
                    {loc.locationLabel}
                  </span>
                  <h2 className="mt-2 font-display text-lg font-bold text-[#111827] group-hover:text-[#635BFF] transition-colors">
                    {loc.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B] flex-1">
                    {loc.summary}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#635BFF]">
                    <span>Explore {loc.shortLabel}</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="Ready to discuss your Kerala project?"
        description="Get a clear INR quote and timeline tailored to your business location and goals."
        primaryLabel="Start Your Project"
        primaryHref="/contact"
        secondaryLabel="View Pricing"
        secondaryHref="/pricing"
      />
    </div>
  );
}
