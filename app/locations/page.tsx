import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, MapPin } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";
import { contactConfig } from "@/config/contactConfig";
import { localLandingPages } from "@/lib/localPagesData";

export const metadata: Metadata = {
  title: "Kerala Service Areas | Thiruvananthapuram, Kollam, Kochi & Beyond | HYROPS",
  description: "HYROPS serves businesses and families across Kerala, India, and international remote clients.",
  alternates: { canonical: `${contactConfig.websiteUrl}/locations` },
};

export default function LocationsPage() {
  return (
    <div className="bg-[#FAF9FF]">
      <section className="border-b border-[#E6E3F2] bg-white pt-10 pb-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Locations" }]} />
          <h1 className="mt-3 font-display text-4xl font-extrabold text-[#0F1021]">Kerala Service Areas</h1>
          <p className="mt-3 max-w-2xl text-base text-[#5C5F7A]">
            Based near Technopark, Thiruvananthapuram—working with clients across Kerala, India, and worldwide.
          </p>
        </div>
      </section>
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {localLandingPages.map((loc) => (
            <Link key={loc.slug} href={`/locations/${loc.slug}`} className="rounded-3xl border border-[#E6E3F2] bg-white p-6 hover:border-[#632BDB]/45 transition-all">
              <MapPin className="size-5 text-[#632BDB]" aria-hidden="true" />
              <h2 className="mt-3 font-display text-xl font-bold text-[#0F1021]">{loc.title}</h2>
              <p className="mt-2 text-sm text-[#5C5F7A]">{loc.summary}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#632BDB]">
                <span>Explore {loc.city}</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>
      <CTA title="Working outside these cities?" description="We collaborate seamlessly online across all 14 districts of Kerala, India, and international time zones." />
    </div>
  );
}
