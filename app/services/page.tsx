import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";
import { contactConfig } from "@/config/contactConfig";
import { serviceSubpages } from "@/lib/servicesData";

export const metadata: Metadata = {
  title: "All Services | Websites, Apps, CRM Software, Marketing & Events | HYROPS",
  description:
    "Explore all HYROPS services across Website Development, E-commerce, Mobile Apps, CRM & Business Software, Digital Marketing, SEO, and Automation.",
  alternates: { canonical: `${contactConfig.websiteUrl}/services` },
};

export default function ServicesIndexPage() {
  return (
    <div className="bg-[#FAF9FF]">
      <section className="border-b border-[#E6E3F2] bg-white pt-10 pb-14 sm:pt-14 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Services" }]} />
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#632BDB]">
            Complete Service Directory
          </p>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#0F1021] sm:text-5xl">
            Every HYROPS Service
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#5C5F7A]">
            Browse individual capabilities across websites, e-commerce, mobile apps, CRM &amp; business software, digital marketing, and automation.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {serviceSubpages.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group flex flex-col rounded-3xl border border-[#E6E3F2] bg-white p-6 transition-all hover:border-[#632BDB]/45 hover:shadow-lg"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#632BDB]">
                  {service.eyebrow}
                </span>
                <span className="font-mono text-xs font-bold text-[#0F1021] tabular-nums">
                  {service.startingPrice}
                </span>
              </div>
              <h2 className="mt-3 font-display text-xl font-bold text-[#0F1021] group-hover:text-[#632BDB] transition-colors">
                {service.title}
              </h2>
              <p className="mt-2 text-sm text-[#5C5F7A] leading-relaxed flex-1">
                {service.summary}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#632BDB]">
                <span>View Details</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>
      <CTA title="Not sure which service fits best?" description="Message us on WhatsApp or send an enquiry and we will recommend the simplest starting path." />
    </div>
  );
}
