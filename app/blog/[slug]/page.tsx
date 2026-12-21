import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, BookOpen, Calendar, Clock } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import FaqAccordion from "@/components/FaqAccordion";
import CTA from "@/components/CTA";
import { contactConfig } from "@/config/contactConfig";
import { blogPosts } from "@/lib/blogData";
import { serviceSubpages } from "@/lib/servicesData";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};

  const url = `${contactConfig.websiteUrl}/blog/${post.slug}`;
  return {
    title: post.seoTitle,
    description: post.seoDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.seoTitle,
      description: post.seoDescription,
      publishedTime: post.isoDate,
      authors: [post.author],
      images: [
        {
          url: `${contactConfig.websiteUrl}${post.image}`,
          alt: post.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.seoTitle,
      description: post.seoDescription,
      images: [`${contactConfig.websiteUrl}${post.image}`],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const url = `${contactConfig.websiteUrl}/blog/${post.slug}`;
  const relatedServices = post.relatedServiceSlugs
    .map((s) => serviceSubpages.find((srv) => srv.slug === s))
    .filter((srv): srv is NonNullable<typeof srv> => Boolean(srv));

  const otherPosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.seoDescription,
    image: `${contactConfig.websiteUrl}${post.image}`,
    datePublished: post.isoDate,
    dateModified: post.isoDate,
    author: {
      "@type": "Organization",
      name: "HYROPS",
      url: contactConfig.websiteUrl,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${contactConfig.websiteUrl}/#organization`,
      name: "HYROPS",
      logo: {
        "@type": "ImageObject",
        url: `${contactConfig.websiteUrl}/logo.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    articleSection: post.category,
  };

  const faqSchema =
    post.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.faqs.map((faq) => ({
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
    <div className="bg-[#F8F9FC]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <article>
        <section className="border-b border-[#E5E7EB] bg-white pt-12 pb-12 sm:pt-16 sm:pb-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Breadcrumb
              items={[
                { label: "Blog & Guides", href: "/blog" },
                { label: post.title },
              ]}
            />

            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#635BFF]">
              {post.category}
            </p>
            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#111827] sm:text-5xl text-balance">
              {post.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-[#64748B]">{post.summary}</p>

            <div className="mt-6 flex flex-wrap items-center gap-5 text-xs text-[#64748B]">
              <span className="inline-flex items-center gap-1.5">
                <BookOpen className="size-3.5 text-[#635BFF]" aria-hidden="true" />
                {post.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="size-3.5 text-[#009B86]" aria-hidden="true" />
                {post.date}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="size-3.5 text-[#64748B]" aria-hidden="true" />
                {post.readTime}
              </span>
            </div>

            <div className="mt-8 overflow-hidden rounded-3xl border border-[#E5E7EB] bg-[#F8F9FC] shadow-lg shadow-[#101426]/[0.06]">
              <img
                src={post.image}
                alt={post.imageAlt}
                decoding="async"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-18">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="space-y-10 rounded-3xl border border-[#E5E7EB] bg-white p-6 sm:p-10 shadow-xs">
              {post.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="font-display text-2xl font-bold text-[#111827]">
                    {section.heading}
                  </h2>
                  <div className="mt-3 space-y-4 text-base leading-relaxed text-[#374151]">
                    {section.paragraphs.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="mt-4 space-y-2.5 pl-5 list-disc text-base leading-relaxed text-[#374151]">
                      {section.bullets.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            {relatedServices.length > 0 && (
              <div className="mt-10 rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8">
                <h2 className="font-display text-xl font-bold text-[#111827]">
                  Related HYROPS Services
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  {relatedServices.map((srv) => (
                    <Link
                      key={srv.slug}
                      href={`/services/${srv.slug}`}
                      className="group flex flex-col rounded-xl border border-[#E5E7EB] bg-[#F8F9FC] p-4 transition-colors hover:border-[#635BFF]/40 hover:bg-white"
                    >
                      <span className="font-display text-sm font-bold text-[#111827] group-hover:text-[#635BFF] transition-colors">
                        {srv.title}
                      </span>
                      {srv.startingPrice && (
                        <span className="mt-1 font-mono text-xs text-[#009B86] tabular-nums">
                          From {srv.startingPrice}
                        </span>
                      )}
                      <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#635BFF]">
                        <span>View Service</span>
                        <ArrowRight className="size-3.5" aria-hidden="true" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8">
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#635BFF] hover:text-[#111827] transition-colors"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                <span>Back to All Guides</span>
              </Link>
            </div>
          </div>
        </section>
      </article>

      {post.faqs.length > 0 && (
        <section className="border-t border-[#E5E7EB] bg-white py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-8 text-center font-display text-2xl font-extrabold text-[#111827]">
              Frequently Asked Questions
            </h2>
            <FaqAccordion items={post.faqs} />
          </div>
        </section>
      )}

      {otherPosts.length > 0 && (
        <section className="border-t border-[#E5E7EB] bg-[#F8F9FC] py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-extrabold text-[#111827]">
              More Practical Guides
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {otherPosts.map((other) => (
                <Link
                  key={other.slug}
                  href={`/blog/${other.slug}`}
                  className="group flex flex-col rounded-2xl border border-[#E5E7EB] bg-white p-5 transition-all hover:border-[#635BFF]/40 hover:shadow-md"
                >
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#635BFF]">
                    {other.category}
                  </span>
                  <h3 className="mt-2 font-display text-base font-bold text-[#111827] group-hover:text-[#635BFF] transition-colors">
                    {other.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#64748B] flex-1">
                    {other.summary}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#635BFF]">
                    <span>Read Guide</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTA
        title="Ready to turn this guide into action?"
        description="Talk to HYROPS about building a practical website, online store, mobile app, CRM, or automation setup for your business."
        primaryLabel="Start Your Project"
        primaryHref="/contact"
        secondaryLabel="View Pricing"
        secondaryHref="/pricing"
      />
    </div>
  );
}
