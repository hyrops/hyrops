import type { Metadata } from "next";
import Link from "next/link";
import {
  Globe,
  Cpu,
  TrendingUp,
  Cloud,
  ArrowRight,
  Check,
  Smartphone,
  ShoppingCart,
  Layers,
  Megaphone,
  Search,
  Sparkles,
} from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";
import { coreDivisions, serviceSubpages } from "@/lib/servicesData";

export const metadata: Metadata = {
  title: "Services – Web, Mobile, Software, Marketing & Cloud",
  description:
    "Explore HYROPS services: Website Development, Mobile App Development, E-commerce, Custom Software, Digital Marketing, SEO, AI Automation, and Cloud & DevOps.",
  alternates: { canonical: "/services" },
};

const divisionIcons = { Globe, Cpu, TrendingUp, Cloud };
const serviceIcons = {
  Globe,
  Smartphone,
  ShoppingCart,
  Layers,
  Megaphone,
  Search,
  Sparkles,
  Cloud,
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-[#10233F] px-4 py-16 text-white sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <Breadcrumb items={[{ label: "Services" }]} />
          <div className="mt-8 max-w-3xl">
            <p className="text-sm font-semibold text-[#10B981]">HYROPS Services</p>
            <h1 className="mt-3 text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-tight tracking-tight text-balance">
              Digital Solutions for Small Businesses, Startups &amp; Enterprises
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Choose an individual service or combine web development, custom software, digital marketing, and cloud engineering under one partner.
            </p>
          </div>
        </div>
      </section>

      {/* Four Core Divisions */}
      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-200/70">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold text-[#10233F] sm:text-3xl">
            Four Core Business Divisions
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {coreDivisions.map((division) => {
              const Icon = divisionIcons[division.iconName];
              return (
                <div
                  key={division.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-7"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex size-11 items-center justify-center rounded-lg bg-[#10233F] text-white">
                        <Icon className="size-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-sm font-semibold text-slate-400">
                        {division.number}
                      </span>
                    </div>
                    <h3 className="mt-4 text-xl font-bold text-[#10233F]">
                      {division.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600">{division.description}</p>
                    <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 text-sm text-[#172033]">
                      {division.services.map((svc) => (
                        <li key={svc} className="flex items-center gap-2">
                          <Check className="size-4 text-[#10B981] shrink-0" aria-hidden="true" />
                          <span>{svc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-200">
                    <Link
                      href={division.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#10233F]"
                    >
                      <span>{division.ctaLabel}</span>
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* All 8 Service Subpages */}
      <section className="bg-[#F8FAFC] py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold text-[#10233F] sm:text-3xl">
              Explore Detailed Service Pages
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Select a service below to review deliverables, scope, process, and enquiry options.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {serviceSubpages.map((service) => {
              const Icon = serviceIcons[service.iconName];
              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-[#2563EB]"
                >
                  <div>
                    <div className="flex size-10 items-center justify-center rounded-lg bg-blue-50 text-[#2563EB]">
                      <Icon className="size-5" aria-hidden="true" />
                    </div>
                    <p className="mt-4 text-xs font-medium text-slate-500">
                      {service.division}
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-[#10233F] group-hover:text-[#2563EB]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 line-clamp-3">
                      {service.summary}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold">
                    <span className="text-[#10233F] tabular-nums">
                      {service.startingPrice ? `From ${service.startingPrice}` : "Custom quote"}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#2563EB]">
                      Details
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <CTA
            eyebrow="Transparent Scope"
            title="Not sure which service fits your business best?"
            description="Share your goals with HYROPS and we will recommend a clear, practical starting scope."
            primaryLabel="Get a Free Consultation"
            primaryHref="/contact"
            secondaryLabel="View Pricing"
            secondaryHref="/pricing"
          />
        </div>
      </section>
    </>
  );
}
