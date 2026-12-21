import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import FaqAccordion from "@/components/FaqAccordion";
import CTA from "@/components/CTA";
import WhatsAppButton from "@/components/WhatsAppButton";
import { contactConfig } from "@/config/contactConfig";
import { serviceSubpages } from "@/lib/servicesData";

export function generateStaticParams() {
  return serviceSubpages.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceSubpages.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found | HYROPS" };
  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: { canonical: `${contactConfig.websiteUrl}/services/${service.slug}` },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = serviceSubpages.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <div className="bg-[#FAF9FF]">
      <section className="border-b border-[#E6E3F2] bg-white pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Services", href: "/services" }, { label: service.title }]} />
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#632BDB]">
            {service.eyebrow} · {service.startingPrice}
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold tracking-tight text-[#0F1021] sm:text-5xl text-balance">
            {service.headline}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#5C5F7A] sm:text-lg">
            {service.summary}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href={`/contact?service=${encodeURIComponent(service.serviceQuery)}`}
              className="inline-flex items-center gap-2 rounded-xl bg-[#09091B] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#632BDB] transition-colors"
            >
              <span>Request Quote</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <WhatsAppButton service={service.serviceQuery} label="Enquire on WhatsApp" />
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {service.features.map((feat) => (
              <div key={feat.title} className="rounded-3xl border border-[#E6E3F2] bg-white p-6">
                <CheckCircle2 className="size-5 text-[#632BDB]" aria-hidden="true" />
                <h2 className="mt-3 font-display text-lg font-bold text-[#0F1021]">{feat.title}</h2>
                <p className="mt-2 text-sm text-[#5C5F7A] leading-relaxed">{feat.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-3xl border border-[#E6E3F2] bg-white p-6">
            <h2 className="font-display text-lg font-bold text-[#0F1021]">Ideal For</h2>
            <p className="mt-2 text-sm text-[#5C5F7A]">{service.idealFor.join(" · ")}</p>
          </div>

          {service.faqs.length > 0 && (
            <div className="mt-12 max-w-3xl">
              <h2 className="font-display text-2xl font-bold text-[#0F1021] mb-4">FAQs</h2>
              <FaqAccordion items={service.faqs} />
            </div>
          )}
        </div>
      </section>

      <CTA
        title={`Ready to start with ${service.title}?`}
        description="Get a clear, honest timeline and INR quotation from our team in Thiruvananthapuram."
        whatsAppService={service.serviceQuery}
      />
    </div>
  );
}
