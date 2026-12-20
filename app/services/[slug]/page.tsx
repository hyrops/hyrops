import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ArrowRight } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";
import ContactForm from "@/components/ContactForm";
import FaqAccordion from "@/components/FaqAccordion";
import MediaFrame from "@/components/MediaFrame";
import { serviceSubpages, getServiceBySlug } from "@/lib/servicesData";
import { contactConfig } from "@/config/contactConfig";

export function generateStaticParams() {
  return serviceSubpages.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.seoTitle} | HYROPS`,
      description: service.seoDescription,
      url: `${contactConfig.websiteUrl}/services/${service.slug}`,
      images: service.image ? [{ url: service.image }] : undefined,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.seoDescription,
    provider: {
      "@type": "Organization",
      name: "HYROPS",
      url: contactConfig.websiteUrl,
    },
    areaServed: ["Kerala", "India", "Worldwide"],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="bg-[#10233F] px-4 py-14 text-white sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <Breadcrumb
            items={[
              { label: "Services", href: "/services" },
              { label: service.title },
            ]}
          />

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className={service.image ? "lg:col-span-7" : "lg:col-span-9"}>
              <p className="text-sm font-semibold text-[#10B981]">
                {service.eyebrow}
              </p>
              <h1 className="mt-3 text-[clamp(2rem,4vw,3.15rem)] font-extrabold leading-tight tracking-tight text-balance">
                {service.headline}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {service.summary}
              </p>

              {service.startingPrice && (
                <div className="mt-6 rounded-xl border border-white/15 bg-white/5 p-4 max-w-xl">
                  <p className="text-sm font-semibold text-white tabular-nums">
                    Starting at{" "}
                    <span className="font-mono text-xl text-[#10B981]">
                      {service.startingPrice}
                    </span>
                  </p>
                  {service.priceNote && (
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      {service.priceNote}
                    </p>
                  )}
                </div>
              )}

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#enquiry"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
                <Link
                  href="/pricing"
                  className="inline-flex items-center rounded-lg border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  View Pricing
                </Link>
              </div>
            </div>

            {service.image && (
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-white/15">
                  <MediaFrame
                    src={service.image}
                    alt={service.imageAlt || service.title}
                    title={service.title}
                    aspectClass="aspect-[4/3]"
                    priority
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Features & Deliverables */}
      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-200/70">
        <div className="mx-auto max-w-7xl grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-bold text-[#10233F] sm:text-3xl">
              What We Build &amp; Deliver
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {service.features.map((feat) => (
                <div
                  key={feat.title}
                  className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5"
                >
                  <h3 className="text-base font-bold text-[#10233F]">{feat.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {feat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
              <h3 className="text-lg font-bold text-[#10233F]">
                Typical Deliverables
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#172033]">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check
                      className="size-4 shrink-0 text-[#10B981] mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-base font-bold text-[#10233F]">Ideal For</h3>
              <ul className="mt-3 space-y-1.5 text-sm text-slate-600">
                {service.idealFor.map((audience) => (
                  <li key={audience}>• {audience}</li>
                ))}
              </ul>
            </div>

            {service.exclusions && service.exclusions.length > 0 && (
              <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-6">
                <h3 className="text-sm font-bold text-[#10233F]">
                  Scope Notes &amp; Exclusions
                </h3>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700">
                  {service.exclusions.map((note) => (
                    <li key={note}>• {note}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-[#F8FAFC] py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-200/70">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold text-[#10233F] sm:text-3xl">
            How We Deliver {service.title}
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.process.map((step) => (
              <div
                key={step.step}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <span className="font-mono text-xl font-bold text-[#2563EB] tabular-nums">
                  {step.step}
                </span>
                <h3 className="mt-3 text-base font-bold text-[#10233F]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ + Enquiry Form */}
      <section id="enquiry" className="bg-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <h2 className="text-2xl font-bold text-[#10233F] sm:text-3xl">
              Frequently Asked Questions
            </h2>
            <div className="mt-6">
              <FaqAccordion items={service.faqs} />
            </div>

            <div className="mt-8">
              <h3 className="text-sm font-semibold text-[#10233F]">
                Other Services
              </h3>
              <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-[#2563EB]">
                {serviceSubpages
                  .filter((other) => other.slug !== service.slug)
                  .slice(0, 5)
                  .map((other) => (
                    <li key={other.slug}>
                      <Link
                        href={`/services/${other.slug}`}
                        className="hover:underline"
                      >
                        {other.title}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm
              defaultService={service.contactServiceValue}
              heading={`Enquire About ${service.title}`}
              subheading="Tell us about your requirements and HYROPS will share clear scope and quotation details."
            />
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-14 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <CTA
            eyebrow="Direct Enquiry"
            title="Need a quick answer about scope or pricing?"
            description="Message our team directly or send a project brief to get started."
            primaryLabel="Contact HYROPS"
            primaryHref="/contact"
            showWhatsApp
            whatsAppMessage={`Hello HYROPS, I would like to enquire about ${service.title}.`}
          />
        </div>
      </section>
    </>
  );
}
