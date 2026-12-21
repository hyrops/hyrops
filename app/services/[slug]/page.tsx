import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
} from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import FaqAccordion from "@/components/FaqAccordion";
import CTA from "@/components/CTA";
import WhatsAppButton from "@/components/WhatsAppButton";
import { AnimatedTimeline } from "@/components/MotionPrimitives";
import { contactConfig } from "@/config/contactConfig";
import { serviceSubpages } from "@/lib/servicesData";
import { blogPosts } from "@/lib/blogData";

const defaultRelatedMap: Record<string, string[]> = {
  "website-development": ["ecommerce-development", "mobile-app-development", "local-seo", "seo-services"],
  "ecommerce-development": ["website-development", "mobile-app-development", "whatsapp-automation", "inventory-management"],
  "mobile-app-development": ["ecommerce-development", "website-development", "business-automation", "crm-development"],
  "whatsapp-automation": ["business-automation", "telegram-bot-development", "ecommerce-development", "crm-development"],
  "telegram-bot-development": ["business-automation", "whatsapp-automation", "inventory-management", "ecommerce-development"],
  "custom-software-development": ["crm-development", "erp-development", "inventory-management", "business-automation"],
  "digital-marketing": ["seo-services", "google-ads", "social-media-marketing", "local-seo"],
  "seo-services": ["local-seo", "digital-marketing", "google-ads", "website-development"],
  "cloud-solutions": ["devops-services", "cloud-devops", "custom-software-development"],
  "devops-services": ["cloud-solutions", "cloud-devops", "custom-software-development"],
  "ai-automation": ["business-automation", "whatsapp-automation", "telegram-bot-development", "crm-development"],
  "cloud-devops": ["cloud-solutions", "devops-services", "custom-software-development"],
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
  if (!service) return {};

  const canonicalUrl = `${contactConfig.websiteUrl}/services/${service.slug}`;
  const ogImage = service.image || "/images/product-kerala-spices.jpg";

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      url: canonicalUrl,
      siteName: "HYROPS",
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 900,
          alt: service.imageAlt || service.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: service.seoTitle,
      description: service.seoDescription,
      images: [ogImage],
    },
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

  const relatedSlugs = service.relatedSlugs ?? defaultRelatedMap[service.slug] ?? [];
  const relatedServices = relatedSlugs
    .map((s) => serviceSubpages.find((item) => item.slug === s))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const relatedGuides = blogPosts.filter((post) =>
    post.relatedServiceSlugs.includes(service.slug)
  );

  const serviceUrl = `${contactConfig.websiteUrl}/services/${service.slug}`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    url: serviceUrl,
    provider: {
      "@type": "Organization",
      "@id": `${contactConfig.websiteUrl}/#organization`,
      name: contactConfig.brandName,
      url: contactConfig.websiteUrl,
    },
    areaServed: ["Kerala", "Kollam", "Thiruvananthapuram", "India"],
    description: service.seoDescription,
  };

  const faqSchema =
    service.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: service.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <div className="bg-[#F8F9FC]">
        {/* Hero */}
        <section className="border-b border-[#E5E7EB] bg-white pt-12 pb-16 sm:pt-16 sm:pb-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Breadcrumb
              items={[
                { label: "Services", href: "/services" },
                { label: service.title },
              ]}
            />

            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#635BFF]">
                  {service.eyebrow}
                </p>
                <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#111827] sm:text-5xl text-balance">
                  {service.headline}
                </h1>
                <p className="mt-5 text-base leading-relaxed text-[#64748B] sm:text-lg">
                  {service.summary}
                </p>

                {(service.startingPrice || service.priceNote) && (
                  <div className="mt-6 rounded-2xl border border-[#E5E7EB] bg-[#F8F9FC] p-4 max-w-xl">
                    {service.startingPrice && (
                      <p className="font-display text-sm font-bold text-[#111827]">
                        Starting at{" "}
                        <span className="font-mono text-xl text-[#635BFF] tabular-nums">
                          {service.startingPrice}
                        </span>
                      </p>
                    )}
                    {service.priceNote && (
                      <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                        {service.priceNote}
                      </p>
                    )}
                  </div>
                )}

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <Link
                    href={`/contact?service=${encodeURIComponent(service.contactServiceValue)}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#635BFF] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#635BFF]/20 hover:bg-[#4F46E5] transition-colors"
                  >
                    <span>Request Quotation</span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                  <WhatsAppButton
                    service={service.contactServiceValue}
                    label="Chat on WhatsApp"
                    variant="primary"
                    className="px-5 py-3.5"
                  />
                </div>
              </div>

              {service.image && (
                <div className="lg:col-span-5">
                  <div className="overflow-hidden rounded-3xl border border-[#E5E7EB] bg-[#F8F9FC] shadow-xl shadow-[#101426]/[0.08]">
                    <img
                      src={service.image}
                      alt={service.imageAlt || service.title}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Features & Deliverables */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h2 className="font-display text-2xl font-extrabold text-[#111827] sm:text-3xl">
                  Key Features
                </h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {service.features.map((feat) => (
                    <div
                      key={feat.title}
                      className="rounded-2xl border border-[#E5E7EB] bg-white p-5"
                    >
                      <h3 className="font-display text-base font-bold text-[#111827]">
                        {feat.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                        {feat.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 space-y-6">
                <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
                  <h2 className="font-display text-xl font-bold text-[#111827]">
                    Deliverables Included
                  </h2>
                  <ul className="mt-4 space-y-2.5 text-sm text-[#111827]/90">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="size-4 text-[#00C2A8] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
                  <h3 className="font-display text-base font-bold text-[#111827]">
                    Ideal For
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                    {service.idealFor.join(" · ")}
                  </p>
                </div>

                {service.exclusions && service.exclusions.length > 0 && (
                  <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5">
                    <div className="flex items-center gap-2 text-amber-900">
                      <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
                      <h3 className="font-display text-sm font-bold">
                        Important Terms &amp; Exclusions
                      </h3>
                    </div>
                    <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-amber-900/90">
                      {service.exclusions.map((note) => (
                        <li key={note}>• {note}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="bg-[#101426] py-16 sm:py-20 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-12 font-display text-2xl font-extrabold sm:text-3xl">
              Our Delivery Process
            </h2>
            <AnimatedTimeline steps={service.process} dark />
          </div>
        </section>

        {/* FAQs */}
        {service.faqs.length > 0 && (
          <section className="bg-white py-16 sm:py-20 border-b border-[#E5E7EB]">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
              <h2 className="mb-8 font-display text-2xl font-extrabold text-[#111827] text-center sm:text-3xl">
                Questions About {service.title}
              </h2>
              <FaqAccordion items={service.faqs} />
            </div>
          </section>
        )}

        {/* Contextual Related Services (Internal Linking) */}
        {relatedServices.length > 0 && (
          <section className="bg-[#F8F9FC] py-14 border-b border-[#E5E7EB]">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <h2 className="font-display text-xl font-extrabold text-[#111827]">
                Related Services
              </h2>
              <p className="mt-1 text-sm text-[#64748B]">
                Pair {service.title.toLowerCase()} with complementary solutions from HYROPS.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {relatedServices.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/services/${rel.slug}`}
                    className="group rounded-2xl border border-[#E5E7EB] bg-white p-5 transition-all hover:border-[#635BFF]/40 hover:shadow-md"
                  >
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#009B86]">
                      {rel.categoryLabel}
                    </p>
                    <h3 className="mt-1.5 font-display text-base font-bold text-[#111827] group-hover:text-[#635BFF] transition-colors">
                      {rel.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#64748B] line-clamp-2">
                      {rel.seoDescription}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#635BFF]">
                      <span>Explore {rel.title}</span>
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Helpful Reading Guides (Blog Internal Linking) */}
        {relatedGuides.length > 0 && (
          <section className="bg-white py-12 border-b border-[#E5E7EB]">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <h2 className="font-display text-lg font-extrabold text-[#111827]">
                Helpful Guides &amp; Checklists
              </h2>
              <div className="mt-4 grid gap-4 md:grid-cols-3">
                {relatedGuides.map((guide) => (
                  <Link
                    key={guide.slug}
                    href={`/blog/${guide.slug}`}
                    className="group flex items-start gap-3 rounded-2xl border border-[#E5E7EB] bg-[#F8F9FC]/60 p-4 transition-colors hover:border-[#635BFF]/40 hover:bg-white"
                  >
                    <BookOpen className="size-4 text-[#635BFF] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-display text-sm font-bold text-[#111827] group-hover:text-[#635BFF] transition-colors">
                        {guide.title}
                      </p>
                      <p className="mt-1 text-xs text-[#64748B]">{guide.readTime}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        <CTA
          title={`Ready to start your ${service.title.toLowerCase()} project?`}
          description="Share your goals with HYROPS and get a transparent INR proposal matched to your scope."
          primaryLabel="Request Quotation"
          primaryHref={`/contact?service=${encodeURIComponent(service.contactServiceValue)}`}
          whatsAppService={service.contactServiceValue}
        />
      </div>
    </>
  );
}
