import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, BookOpen, CheckCircle2, MapPin } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import FaqAccordion from "@/components/FaqAccordion";
import CTA from "@/components/CTA";
import WhatsAppButton from "@/components/WhatsAppButton";
import { contactConfig } from "@/config/contactConfig";
import { localLandingPages } from "@/lib/localPagesData";
import { serviceSubpages } from "@/lib/servicesData";
import { blogPosts } from "@/lib/blogData";

export function generateStaticParams() {
  return localLandingPages.map((loc) => ({ slug: loc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = localLandingPages.find((l) => l.slug === slug);
  if (!page) return {};

  const url = `${contactConfig.websiteUrl}/locations/${page.slug}`;
  return {
    title: page.seoTitle,
    description: page.seoDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: page.seoTitle,
      description: page.seoDescription,
      locale: "en_IN",
      siteName: "HYROPS",
      images: [
        {
          url: page.image,
          width: 1200,
          height: 900,
          alt: page.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: page.seoTitle,
      description: page.seoDescription,
      images: [page.image],
    },
  };
}

export default async function LocalLandingPageDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = localLandingPages.find((l) => l.slug === slug);
  if (!page) notFound();

  const url = `${contactConfig.websiteUrl}/locations/${page.slug}`;
  const relatedServices = page.relatedServiceSlugs
    .map((s) => serviceSubpages.find((srv) => srv.slug === s))
    .filter((srv): srv is NonNullable<typeof srv> => Boolean(srv));
  const relatedGuides = page.relatedBlogSlugs
    .map((s) => blogPosts.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const otherLocations = localLandingPages.filter((l) => l.slug !== page.slug);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.title,
    serviceType: page.title,
    url,
    description: page.seoDescription,
    provider: {
      "@type": "Organization",
      "@id": `${contactConfig.websiteUrl}/#organization`,
      name: contactConfig.brandName,
      url: contactConfig.websiteUrl,
    },
    areaServed: page.areaServed,
  };

  const faqSchema =
    page.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: page.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        }
      : null;

  return (
    <div className="bg-[#F8F9FC]">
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

      {/* Hero */}
      <section className="border-b border-[#E5E7EB] bg-white pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: "Kerala Service Areas", href: "/locations" },
              { label: page.title },
            ]}
          />

          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#635BFF]">
                <MapPin className="size-3.5" aria-hidden="true" />
                {page.eyebrow}
              </p>
              <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#111827] sm:text-5xl text-balance">
                {page.headline}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#64748B] sm:text-lg">
                {page.summary}
              </p>

              <div className="mt-6 rounded-2xl border border-[#E5E7EB] bg-[#F8F9FC] p-4 max-w-xl">
                {page.startingPrice && (
                  <p className="font-display text-sm font-bold text-[#111827]">
                    Starting from{" "}
                    <span className="font-mono text-xl text-[#635BFF] tabular-nums">
                      {page.startingPrice}
                    </span>
                  </p>
                )}
                <p className="mt-1 text-xs leading-relaxed text-[#64748B]">{page.priceNote}</p>
                <p className="mt-2 pt-2 border-t border-[#E5E7EB] text-[11px] font-medium text-[#111827]/80">
                  {page.serviceNote}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  href={`/contact?service=${encodeURIComponent(page.contactServiceValue)}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#635BFF] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#635BFF]/20 hover:bg-[#4F46E5] transition-colors"
                >
                  <span>Request Quotation</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <WhatsAppButton
                  service={page.contactServiceValue}
                  label="Chat on WhatsApp"
                  variant="primary"
                  className="px-5 py-3.5"
                />
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-[#E5E7EB] bg-[#F8F9FC] shadow-xl shadow-[#101426]/[0.08]">
                <img
                  src={page.image}
                  alt={page.imageAlt}
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Local Context & Offerings */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-[#111827] sm:text-3xl">
                {page.localContextHeading}
              </h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-[#64748B]">
                {page.localContextParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 pt-2">
              {page.offerings.map((off) => (
                <div
                  key={off.title}
                  className="rounded-2xl border border-[#E5E7EB] bg-white p-5"
                >
                  <h3 className="font-display text-base font-bold text-[#111827]">
                    {off.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                    {off.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
              <h2 className="font-display text-lg font-bold text-[#111827]">
                Businesses We Support Here
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-[#111827]/90">
                {page.industriesServed.map((ind) => (
                  <li key={ind} className="flex items-start gap-2.5">
                    <CheckCircle2 className="size-4 text-[#00C2A8] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{ind}</span>
                  </li>
                ))}
              </ul>
            </div>

            {relatedGuides.length > 0 && (
              <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
                <h3 className="font-display text-base font-bold text-[#111827]">
                  Helpful Reading Guides
                </h3>
                <ul className="mt-3 space-y-3">
                  {relatedGuides.map((guide) => (
                    <li key={guide.slug}>
                      <Link
                        href={`/blog/${guide.slug}`}
                        className="group flex items-start gap-2 text-sm text-[#111827] hover:text-[#635BFF] transition-colors"
                      >
                        <BookOpen className="size-4 text-[#635BFF] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{guide.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Related Services */}
      {relatedServices.length > 0 && (
        <section className="border-t border-[#E5E7EB] bg-white py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-xl font-extrabold text-[#111827]">
              Explore Core Services
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {relatedServices.map((srv) => (
                <Link
                  key={srv.slug}
                  href={`/services/${srv.slug}`}
                  className="group rounded-2xl border border-[#E5E7EB] bg-[#F8F9FC]/60 p-5 transition-all hover:border-[#635BFF]/40 hover:bg-white hover:shadow-md"
                >
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#009B86]">
                    {srv.categoryLabel}
                  </p>
                  <h3 className="mt-1.5 font-display text-base font-bold text-[#111827] group-hover:text-[#635BFF] transition-colors">
                    {srv.title}
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#635BFF]">
                    <span>View Service</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      {page.faqs.length > 0 && (
        <section className="border-t border-[#E5E7EB] bg-[#F8F9FC] py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-8 text-center font-display text-2xl font-extrabold text-[#111827]">
              Frequently Asked Questions
            </h2>
            <FaqAccordion items={page.faqs} />
          </div>
        </section>
      )}

      {/* Other Kerala Areas */}
      <section className="border-t border-[#E5E7EB] bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
            Other Kerala Service Pages
          </h2>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {otherLocations.map((loc) => (
              <Link
                key={loc.slug}
                href={`/locations/${loc.slug}`}
                className="rounded-xl border border-[#E5E7EB] bg-[#F8F9FC] px-3.5 py-2 text-xs font-semibold text-[#111827] hover:border-[#635BFF]/40 hover:text-[#635BFF] transition-colors"
              >
                {loc.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title={`Start your ${page.title.toLowerCase()} project`}
        description="Speak directly with our team in Thiruvananthapuram for a transparent scope, timeline, and INR quote."
        primaryLabel="Request Quotation"
        primaryHref={`/contact?service=${encodeURIComponent(page.contactServiceValue)}`}
        whatsAppService={page.contactServiceValue}
      />
    </div>
  );
}
