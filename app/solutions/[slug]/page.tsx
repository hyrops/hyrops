import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ArrowRight } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import ContactForm from "@/components/ContactForm";
import FaqAccordion from "@/components/FaqAccordion";
import MediaFrame from "@/components/MediaFrame";
import { solutionSubpages, getSolutionBySlug } from "@/lib/solutionsData";
import { contactConfig } from "@/config/contactConfig";

export function generateStaticParams() {
  return solutionSubpages.map((sol) => ({ slug: sol.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);
  if (!solution) return {};

  return {
    title: solution.seoTitle,
    description: solution.seoDescription,
    alternates: { canonical: `/solutions/${solution.slug}` },
    openGraph: {
      title: `${solution.seoTitle} | HYROPS`,
      description: solution.seoDescription,
      url: `${contactConfig.websiteUrl}/solutions/${solution.slug}`,
      images: solution.image ? [{ url: solution.image }] : undefined,
    },
  };
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);
  if (!solution) notFound();

  return (
    <>
      <section className="bg-[#10233F] px-4 py-14 text-white sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <Breadcrumb
            items={[
              { label: "Solutions", href: "/solutions" },
              { label: solution.title },
            ]}
          />

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className={solution.image ? "lg:col-span-7" : "lg:col-span-9"}>
              <p className="text-sm font-semibold text-[#10B981]">
                {solution.eyebrow}
              </p>
              <h1 className="mt-3 text-[clamp(2rem,4vw,3.15rem)] font-extrabold leading-tight tracking-tight text-balance">
                {solution.headline}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {solution.summary}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#solution-enquiry"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white hover:bg-blue-500"
                >
                  <span>{solution.recommendedPackage.ctaLabel}</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
                <Link
                  href="/pricing"
                  className="inline-flex items-center rounded-lg border border-white/25 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
                >
                  Compare Packages
                </Link>
              </div>
            </div>

            {solution.image && (
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-white/15">
                  <MediaFrame
                    src={solution.image}
                    alt={solution.imageAlt || solution.title}
                    title={solution.title}
                    aspectClass="aspect-[4/3]"
                    priority
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Challenges + Features */}
      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-200/70">
        <div className="mx-auto max-w-7xl grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-[#10233F]">
                Common Challenges We Solve
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-slate-700">
                {solution.challenges.map((ch) => (
                  <li key={ch} className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                    {ch}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#2563EB]/30 bg-blue-50/50 p-6">
              <p className="text-xs font-semibold text-[#2563EB]">
                Recommended Starting Option
              </p>
              <h3 className="mt-1 text-lg font-bold text-[#10233F]">
                {solution.recommendedPackage.name}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-700">
                {solution.recommendedPackage.note}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="text-2xl font-bold text-[#10233F]">
              Key Features &amp; Capabilities
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {solution.features.map((feat) => (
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

            <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-base font-bold text-[#10233F]">
                Services You Can Combine
              </h3>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2 text-sm text-[#172033]">
                {solution.servicesIncluded.map((svc) => (
                  <li key={svc} className="flex items-center gap-2">
                    <Check className="size-4 text-[#10B981] shrink-0" aria-hidden="true" />
                    <span>{svc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Enquiry & FAQ */}
      <section id="solution-enquiry" className="bg-[#F8FAFC] py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-[#10233F]">FAQ</h2>
              <div className="mt-4">
                <FaqAccordion items={solution.faqs} />
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[#10233F]">
                Explore More Solutions
              </h3>
              <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-[#2563EB]">
                {solutionSubpages
                  .filter((other) => other.slug !== solution.slug)
                  .map((other) => (
                    <li key={other.slug}>
                      <Link
                        href={`/solutions/${other.slug}`}
                        className="hover:underline"
                      >
                        {other.title.replace(" Solutions", "")}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm
              defaultService={solution.recommendedPackage.serviceQuery}
              heading={`Plan Your ${solution.title.replace(" Solutions", "")} Setup`}
              subheading="Share your location, business size, and goals. We will respond with practical options."
            />
          </div>
        </div>
      </section>
    </>
  );
}
