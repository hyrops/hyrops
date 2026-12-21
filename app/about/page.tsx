import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";
import { contactConfig } from "@/config/contactConfig";

export const metadata: Metadata = {
  title: "About HYROPS | Digital Solutions for Businesses, Events & Technology",
  description:
    "Learn about HYROPS in Thiruvananthapuram, Kerala—one unified digital partner delivering Business Solutions (₹6,999+), Event Websites (₹999+), and Technology Solutions.",
  alternates: { canonical: `${contactConfig.websiteUrl}/about` },
};

const values = [
  { title: "One Unified Brand", description: "Serving small businesses, personal celebrations, and engineering teams under clear divisions." },
  { title: "Honest Pricing & Scope", description: "Upfront INR starting prices with explicit renewal, hosting duration, and third-party cost clarity." },
  { title: "Mobile-First Craft", description: "Every storefront, business page, and wedding invitation is designed for everyday smartphone readers." },
  { title: "Direct Communication", description: "Work directly with our Thiruvananthapuram team via WhatsApp, email, or scheduled calls." },
];

export default function AboutPage() {
  return (
    <div className="bg-[#FAF9FF]">
      <section className="border-b border-[#E6E3F2] bg-white pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "About" }]} />
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#632BDB]">
            About HYROPS
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold tracking-tight text-[#0F1021] sm:text-5xl text-balance">
            Building Digital Experiences. Empowering Businesses. Celebrating Moments.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#5C5F7A] sm:text-lg">
            Based near Technopark in Thiruvananthapuram, Kerala, HYROPS operates across three
            focused divisions—Business Solutions, Event Websites, and Technology Solutions—so
            individuals, growing local brands, and startups can move forward with one trustworthy
            digital partner.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 md:grid-cols-3 mb-14">
            <Link href="/business-solutions" className="rounded-3xl border border-[#E6E3F2] bg-white p-6 hover:border-[#632BDB]/45 transition-colors">
              <p className="font-mono text-xs font-semibold text-[#632BDB]">Division 01</p>
              <h2 className="mt-2 font-display text-xl font-bold text-[#0F1021]">Business Solutions</h2>
              <p className="mt-2 text-sm text-[#5C5F7A]">Websites (₹6,999+), e-commerce stores (₹14,999+), CRM, SEO, and WhatsApp automation.</p>
            </Link>
            <Link href="/event-websites" className="rounded-3xl border border-[#E1D4F9] bg-gradient-to-br from-[#F7F2FF] to-white p-6 hover:border-[#632BDB]/45 transition-colors">
              <p className="font-mono text-xs font-semibold text-[#632BDB]">Division 02</p>
              <h2 className="mt-2 font-display text-xl font-bold text-[#0F1021]">Event Websites</h2>
              <p className="mt-2 text-sm text-[#5C5F7A]">Wedding, engagement, baby shower, birthday, and ceremony sites starting at ₹999.</p>
            </Link>
            <Link href="/technology-solutions" className="rounded-3xl border border-white/10 bg-[#09091B] p-6 text-white hover:border-[#438BFF]/50 transition-colors">
              <p className="font-mono text-xs font-semibold text-[#438BFF]">Division 03</p>
              <h2 className="mt-2 font-display text-xl font-bold text-white">Technology Solutions</h2>
              <p className="mt-2 text-sm text-slate-300">Mobile apps, AI integrations, custom software, Azure, AWS, Kubernetes, and DevOps.</p>
            </Link>
          </div>

          <h2 className="font-display text-3xl font-extrabold text-[#0F1021] mb-8">How We Work With Clients</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="rounded-3xl border border-[#E6E3F2] bg-white p-6">
                <CheckCircle2 className="size-5 text-[#632BDB]" aria-hidden="true" />
                <h3 className="mt-3 font-display text-lg font-bold text-[#0F1021]">{v.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#5C5F7A]">{v.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-3xl border border-[#E6E3F2] bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <MapPin className="size-5 text-[#632BDB] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="font-display text-base font-bold text-[#0F1021]">Thiruvananthapuram Office</h3>
                <p className="text-sm text-[#5C5F7A]">
                  Janvi Building, Technopark Road, Kazhakkoottam, Thiruvananthapuram, Kerala 695582, India
                </p>
              </div>
            </div>
            <Link href="/contact" className="shrink-0 inline-flex items-center gap-1.5 text-sm font-semibold text-[#632BDB]">
              <span>Contact Us</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
      <CTA
        title="Ready to start a conversation?"
        description="Tell us about your business, upcoming celebration, or software roadmap."
      />
    </div>
  );
}
