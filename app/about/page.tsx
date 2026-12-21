import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";
import { contactConfig } from "@/config/contactConfig";

export const metadata: Metadata = {
  title: "About HYROPS | Creative Digital Solutions in Kerala",
  description:
    "Learn about HYROPS in Thiruvananthapuram, Kerala—delivering Websites (₹6,999+), Mobile Apps (₹15,000+), CRM & Business Software, Digital Marketing (₹3,999/mo+), and Event Websites (₹999+).",
  alternates: { canonical: `${contactConfig.websiteUrl}/about` },
};

const divisions = [
  { num: "01", title: "Website Development", desc: "Business websites (₹6,999+) and e-commerce stores (₹14,999+).", href: "/website-development" },
  { num: "02", title: "App Development", desc: "Android, iOS, and cross-platform mobile apps starting at ₹15,000.", href: "/app-development" },
  { num: "03", title: "CRM & Business Software", desc: "CRM systems, school management, inventory, billing, and automation.", href: "/crm-software" },
  { num: "04", title: "Digital Marketing", desc: "SEO, social media, Google Ads, and Meta Ads from ₹3,999/month.", href: "/digital-marketing" },
  { num: "05", title: "Event Websites", desc: "Wedding, engagement, baby shower & celebration websites from ₹999.", href: "/event-websites" },
];

const values = [
  { title: "One Creative Partner", description: "Serving growing businesses, schools, retail brands, and personal celebrations under five clear divisions." },
  { title: "Honest Pricing & Scope", description: "Upfront INR starting prices with explicit renewal, hosting duration, and third-party cost clarity." },
  { title: "Mobile-First Craft", description: "Every storefront, business page, app UI, and wedding invitation is designed for everyday smartphone users." },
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
            Your Vision. Our Creativity. Digital Excellence.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#5C5F7A] sm:text-lg">
            Based near Technopark in Thiruvananthapuram, Kerala, HYROPS partners with local shops,
            D2C brands, schools, growing teams, and families to build reliable websites, mobile apps,
            CRM software, digital marketing campaigns, and celebration invitations.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 mb-14">
            {divisions.map((div) => (
              <Link
                key={div.href}
                href={div.href}
                className="group rounded-3xl border border-[#E6E3F2] bg-white p-6 hover:border-[#632BDB]/45 transition-all hover:shadow-md"
              >
                <p className="font-mono text-xs font-semibold text-[#632BDB]">Division {div.num}</p>
                <h2 className="mt-2 font-display text-xl font-bold text-[#0F1021] group-hover:text-[#632BDB] transition-colors">
                  {div.title}
                </h2>
                <p className="mt-2 text-sm text-[#5C5F7A]">{div.desc}</p>
              </Link>
            ))}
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
        description="Tell us about your business website, mobile app, CRM software, marketing goal, or upcoming celebration."
      />
    </div>
  );
}
