import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";
import { contactConfig } from "@/config/contactConfig";
import { solutionSubpages } from "@/lib/solutionsData";

export function generateStaticParams() {
  return solutionSubpages.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const solution = solutionSubpages.find((s) => s.slug === slug);
  if (!solution) return { title: "Solution Not Found | HYROPS" };
  return {
    title: solution.seoTitle,
    description: solution.seoDescription,
    alternates: { canonical: `${contactConfig.websiteUrl}/solutions/${solution.slug}` },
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

  return (
    <div className="bg-[#FAF9FF]">
      <section className="border-b border-[#E6E3F2] bg-white pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <Breadcrumb items={[{ label: "Solutions", href: "/solutions" }, { label: solution.title }]} />
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#632BDB]">{solution.eyebrow}</p>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#0F1021] sm:text-5xl text-balance">{solution.headline}</h1>
            <p className="mt-4 text-base text-[#5C5F7A] sm:text-lg">{solution.summary}</p>
            <Link href={`/contact?service=${encodeURIComponent(solution.recommendedPackage.serviceQuery)}`} className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#632BDB] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#5220C2]">
              <span>{solution.recommendedPackage.ctaLabel}</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-[#E6E3F2] shadow-lg">
              <img src={solution.image} alt={solution.imageAlt} className="w-full aspect-[4/3] object-cover" />
            </div>
          </div>
        </div>
      </section>
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {solution.features.map((f) => (
            <div key={f.title} className="rounded-3xl border border-[#E6E3F2] bg-white p-6">
              <CheckCircle2 className="size-5 text-[#632BDB]" aria-hidden="true" />
              <h2 className="mt-3 font-display text-base font-bold text-[#0F1021]">{f.title}</h2>
              <p className="mt-1.5 text-xs text-[#5C5F7A]">{f.description}</p>
            </div>
          ))}
        </div>
      </section>
      <CTA title={solution.recommendedPackage.name} description={solution.recommendedPackage.note} whatsAppService={solution.recommendedPackage.serviceQuery} />
    </div>
  );
}
