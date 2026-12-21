import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";
import { contactConfig } from "@/config/contactConfig";
import { localLandingPages } from "@/lib/localPagesData";

export function generateStaticParams() {
  return localLandingPages.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const loc = localLandingPages.find((l) => l.slug === slug);
  if (!loc) return { title: "Location Not Found | HYROPS" };
  return {
    title: loc.seoTitle,
    description: loc.seoDescription,
    alternates: { canonical: `${contactConfig.websiteUrl}/locations/${loc.slug}` },
  };
}

export default async function LocationDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const loc = localLandingPages.find((l) => l.slug === slug);
  if (!loc) notFound();

  return (
    <div className="bg-[#FAF9FF]">
      <section className="border-b border-[#E6E3F2] bg-white pt-10 pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Locations", href: "/locations" }, { label: loc.city }]} />
          <h1 className="mt-3 font-display text-4xl font-extrabold text-[#0F1021] sm:text-5xl">
            Digital Solutions in {loc.city}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#5C5F7A]">{loc.summary}</p>
          <Link href="/contact" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#632BDB] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#5220C2]">
            <span>Start a Project</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {loc.highlights.map((h) => (
            <div key={h} className="rounded-3xl border border-[#E6E3F2] bg-white p-6">
              <CheckCircle2 className="size-5 text-[#632BDB]" aria-hidden="true" />
              <p className="mt-3 font-display text-base font-bold text-[#0F1021]">{h}</p>
            </div>
          ))}
        </div>
      </section>
      <CTA title={`Serving ${loc.city} & surrounding areas`} description="Reach out via WhatsApp or enquiry form for business websites, apps, CRM software, digital marketing, or event invitations." />
    </div>
  );
}
