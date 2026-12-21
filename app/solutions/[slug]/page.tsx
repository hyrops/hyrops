import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import FaqAccordion from "@/components/FaqAccordion";
import CTA from "@/components/CTA";
import { contactConfig } from "@/config/contactConfig";
import { solutionSubpages } from "@/lib/solutionsData";
import { serviceSubpages } from "@/lib/servicesData";

const solutionRelatedServices: Record<string, string[]> = {
  supermarkets: ["ecommerce-development", "mobile-app-development", "inventory-management", "whatsapp-automation"],
  "grocery-stores": ["ecommerce-development", "whatsapp-automation", "local-seo", "inventory-management"],
  restaurants: ["website-development", "ecommerce-development", "whatsapp-automation", "social-media-marketing"],
  "retail-business": ["ecommerce-development", "website-development", "inventory-management", "social-media-marketing"],
  clinics: ["website-development", "local-seo", "whatsapp-automation", "crm-development"],
  crm: ["crm-development", "custom-software-development", "business-automation", "whatsapp-automation"],
  "inventory-management": ["inventory-management", "erp-development", "custom-software-development", "ecommerce-development"],
};

export function generateStaticParams() {
  return solutionSubpages.map((sol) => ({ slug: sol.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const solution = solutionSubpages.find((s) => s.slug === slug);
  if (!solution) return {};

  const url = `${contactConfig.websiteUrl}/solutions/${solution.slug}`;
  return {
    title: solution.seoTitle,
    description: solution.seoDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: solution.seoTitle,
      description: solution.seoDescription,
      images: solution.image
        ? [{ url: `${contactConfig.websiteUrl}${solution.image}`, alt: solution.imageAlt || solution.title }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: solution.seoTitle,
      description: solution.seoDescription,
      images: solution.image ? [`${contactConfig.websiteUrl}${solution.image}`] : undefined,
    },
  };
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const solution = solutionSubpages.find((s) => s.slug === slug);
  if (!solution) notFound();

  const relatedSlugs = solutionRelatedServices[solution.slug] ?? [
    "website-development",
    "ecommerce-development",
    "whatsapp-automation",
  ];
  const relatedServices = relatedSlugs
    .map((s) => serviceSubpages.find((srv) => srv.slug === s))
    .filter((srv): srv is NonNullable<typeof srv> => Boolean(srv));

  const faqSchema =
    solution.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: solution.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        }
      : null;

  return (
    <div className="bg-[#F8F9FC]">
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <section className="border-b border-[#E5E7EB] bg-white pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: "Solutions", href: "/solutions" },
              { label: solution.title },
            ]}
          />

          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#635BFF]">
                {solution.eyebrow}
              </p>
              <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#111827] sm:text-5xl text-balance">
                {solution.headline}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#64748B] sm:text-lg">
                {solution.summary}
              </p>

              <div className="mt-6 rounded-2xl border border-[#E5E7EB] bg-[#F8F9FC] p-5 max-w-xl">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#009B86]">
                  Recommended Option
                </p>
                <p className="mt-1 font-display text-base font-bold text-[#111827]">
                  {solution.recommendedPackage.name}
                </p>
                <p className="mt-1 text-xs text-[#64748B]">
                  {solution.recommendedPackage.note}
                </p>
                <Link
                  href={`/contact?service=${encodeURIComponent(solution.recommendedPackage.serviceQuery)}`}
                  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#635BFF] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#4F46E5] transition-colors"
                >
                  <span>{solution.recommendedPackage.ctaLabel}</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {solution.image && (
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-3xl border border-[#E5E7EB] shadow-xl shadow-[#101426]/[0.08]">
                  <img
                    src={solution.image}
                    alt={solution.imageAlt || solution.title}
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

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-extrabold text-[#111827]">
              Key Capabilities
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {solution.features.map((feat) => (
                <div key={feat.title} className="rounded-2xl border border-[#E5E7EB] bg-white p-5">
                  <h3 className="font-display text-base font-bold text-[#111827]">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#64748B]">{feat.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
              <h2 className="font-display text-lg font-bold text-[#111827]">
                Common Challenges We Solve
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-[#64748B]">
                {solution.challenges.map((ch) => (
                  <li key={ch}>• {ch}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
              <h3 className="font-display text-lg font-bold text-[#111827]">
                Recommended Services
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#111827]/90">
                {solution.servicesIncluded.map((srv) => (
                  <li key={srv} className="flex items-center gap-2">
                    <CheckCircle2 className="size-4 text-[#00C2A8] shrink-0" aria-hidden="true" />
                    <span>{srv}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {relatedServices.length > 0 && (
        <section className="border-t border-[#E5E7EB] bg-[#F8F9FC] py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-extrabold text-[#111827]">
              Explore Related Services
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {relatedServices.map((srv) => (
                <Link
                  key={srv.slug}
                  href={`/services/${srv.slug}`}
                  className="group flex flex-col rounded-2xl border border-[#E5E7EB] bg-white p-5 transition-all hover:border-[#635BFF]/40 hover:shadow-md"
                >
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#009B86]">
                    {srv.categoryLabel}
                  </p>
                  <h3 className="mt-1.5 font-display text-base font-bold text-[#111827] group-hover:text-[#635BFF] transition-colors">
                    {srv.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#64748B] flex-1">
                    {srv.summary}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#635BFF]">
                    <span>View Service</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {solution.faqs.length > 0 && (
        <section className="border-t border-[#E5E7EB] bg-white py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-8 text-center font-display text-2xl font-extrabold text-[#111827]">
              Common Questions
            </h2>
            <FaqAccordion items={solution.faqs} />
          </div>
        </section>
      )}

      <CTA
        title={`Plan your ${solution.title.toLowerCase()}`}
        description="Get a practical recommendation and clear INR quotation tailored to your business."
        primaryLabel={solution.recommendedPackage.ctaLabel}
        primaryHref={`/contact?service=${encodeURIComponent(solution.recommendedPackage.serviceQuery)}`}
        whatsAppService={solution.recommendedPackage.serviceQuery}
      />
    </div>
  );
}
