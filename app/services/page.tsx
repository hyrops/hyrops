import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  Bot,
  Cloud,
  Globe,
  Layers,
  Megaphone,
  MessageSquare,
  Search,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Workflow,
} from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";
import { contactConfig } from "@/config/contactConfig";
import { serviceSubpages } from "@/lib/servicesData";

export const metadata: Metadata = {
  title: "Services | Websites, Apps, Digital Marketing, CRM & Cloud | HYROPS",
  description:
    "Explore all five HYROPS divisions: Website & E-commerce Development, Mobile Apps, Digital Marketing & SEO, CRM / Custom Software & Business Automation, and Cloud & DevOps.",
  alternates: { canonical: `${contactConfig.websiteUrl}/services` },
  openGraph: {
    type: "website",
    url: `${contactConfig.websiteUrl}/services`,
    title: "Services | Websites, Apps, Digital Marketing, CRM & Cloud | HYROPS",
    description:
      "Websites, e-commerce stores, mobile apps, digital marketing & SEO, CRM, automation, and cloud engineering for Kerala & India.",
  },
  twitter: {
    card: "summary_large_image",
    title: "HYROPS Services | Kerala & India",
    description:
      "Websites, e-commerce, mobile apps, digital marketing, SEO, CRM, automation, and cloud & DevOps.",
  },
};

const iconMap = {
  Globe,
  Smartphone,
  ShoppingCart,
  Layers,
  Megaphone,
  Search,
  Sparkles,
  Cloud,
  MessageSquare,
  Bot,
  Workflow,
};

export default function ServicesPage() {
  const primaryServices = serviceSubpages.filter((s) => s.division === "Primary");
  const secondaryServices = serviceSubpages.filter((s) => s.division === "Secondary");

  return (
    <div className="bg-[#F8F9FC]">
      <section className="border-b border-[#E5E7EB] bg-white pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Services" }]} />
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#635BFF]">
              HYROPS Services · Kerala &amp; India
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#111827] sm:text-5xl text-balance">
              Digital products built to help your business sell and operate online.
            </h1>
            <p className="mt-4 text-lg text-[#64748B]">
              Five focused divisions: Website &amp; E-commerce Development, Mobile Applications,
              Digital Marketing &amp; SEO, CRM / Custom Software &amp; Automation, and Cloud &amp;
              DevOps.
            </p>
          </div>
        </div>
      </section>

      {/* Primary Services */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-extrabold text-[#111827] sm:text-3xl">
            Core Divisions &amp; Primary Services
          </h2>
          <p className="mt-2 text-sm text-[#64748B]">
            Direct, transparent starting prices in INR for standard packages.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {primaryServices.map((service) => {
              const Icon = iconMap[service.iconName];
              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group flex flex-col rounded-2xl border border-[#E5E7EB] bg-white p-6 transition-all hover:border-[#635BFF]/40 hover:shadow-lg"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex size-11 items-center justify-center rounded-xl bg-[#635BFF]/10 text-[#635BFF] group-hover:bg-[#635BFF] group-hover:text-white transition-colors">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    {service.startingPrice && (
                      <span className="font-mono text-sm font-bold text-[#111827] tabular-nums">
                        From {service.startingPrice}
                      </span>
                    )}
                  </div>
                  <p className="mt-4 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#009B86]">
                    {service.categoryLabel}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#111827] group-hover:text-[#635BFF] transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B] flex-1">
                    {service.summary}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#635BFF]">
                    <span>Explore Service</span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Secondary Services */}
      <section className="border-t border-[#E5E7EB] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-[#111827]">
            Cloud, DevOps &amp; Specialized Engineering
          </h2>
          <p className="mt-2 text-sm text-[#64748B]">
            Microsoft Azure, AWS, CI/CD automation, Kubernetes, Terraform, and workflow integration
            support for growing platforms.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {secondaryServices.map((service) => {
              const Icon = iconMap[service.iconName];
              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group flex flex-col rounded-2xl border border-[#E5E7EB] bg-[#F8F9FC]/70 p-5 transition-colors hover:border-[#635BFF]/40 hover:bg-white"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex size-9 items-center justify-center rounded-lg bg-white border border-[#E5E7EB] text-[#64748B] group-hover:text-[#635BFF]">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-base font-bold text-[#111827]">
                      {service.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#64748B] flex-1">
                    {service.summary}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#635BFF]">
                    <span>Learn More</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <CTA
        title="Not sure which package fits your business?"
        description="Send us a brief note about your products or goals and we will recommend the cleanest starting option."
        primaryLabel="Get a Free Recommendation"
        primaryHref="/contact"
        secondaryLabel="View Pricing"
        secondaryHref="/pricing"
      />
    </div>
  );
}
