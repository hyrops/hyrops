import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import DivisionHero, { type Division } from "@/components/DivisionHero";
import JsonLd from "@/components/JsonLd";
import FaqAccordion from "@/components/FaqAccordion";
import CTA from "@/components/CTA";
import { contactConfig } from "@/config/contactConfig";
import { serviceSubpages } from "@/lib/servicesData";
import { faqSchema, serviceSchema } from "@/lib/structuredData";

const divisionBySlug: Record<string, Division> = {
  "website-development": "website",
  "ecommerce-development": "website",
  "mobile-app-development": "app",
  "digital-marketing": "marketing",
  "seo-services": "marketing",
  "local-seo": "marketing",
};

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
    <div className="bg-background">
      <JsonLd
        data={serviceSchema({
          name: service.title,
          description: service.seoDescription,
          path: `/services/${service.slug}`,
          lowPrice: service.startingPrice.match(/₹([\d,]+)/)?.[1].replace(/,/g, ""),
        })}
      />
      {service.faqs.length > 0 && <JsonLd data={faqSchema(service.faqs)} />}
      <DivisionHero
        division={divisionBySlug[service.slug] ?? "crm"}
        breadcrumb={[{ label: "Services", href: "/services" }, { label: service.title }]}
        title={service.headline}
        description={service.summary}
        price={service.startingPrice}
        actionLabel="Get a quote"
        actionHref={`/contact?service=${encodeURIComponent(service.serviceQuery)}`}
        whatsAppService={service.serviceQuery}
      />

      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {service.features.map((feat) => (
              <div key={feat.title} className="rounded-3xl border border-border bg-white p-6">
                <CheckCircle2 className="size-5 text-brand" aria-hidden="true" />
                <h2 className="mt-3 font-display text-lg font-bold text-foreground">{feat.title}</h2>
                <p className="mt-2 text-sm text-muted leading-relaxed">{feat.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-3xl border border-border bg-white p-6">
            <h2 className="font-display text-lg font-bold text-foreground">Ideal For</h2>
            <p className="mt-2 text-sm text-muted">{service.idealFor.join(" · ")}</p>
          </div>

          {service.faqs.length > 0 && (
            <div className="mt-12 max-w-3xl">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">FAQs</h2>
              <FaqAccordion items={service.faqs} />
            </div>
          )}
        </div>
      </section>

      <CTA
        title={`Ready to start with ${service.title}?`}
        description="Tell us what you need and our Thiruvananthapuram team will reply with a clear scope and a price in rupees."
        whatsAppService={service.serviceQuery}
      />
    </div>
  );
}
