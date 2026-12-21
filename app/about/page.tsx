import React from "react";
import type { Metadata } from "next";
import { CheckCircle2, MapPin } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";
import { contactConfig } from "@/config/contactConfig";

export const metadata: Metadata = {
  title: "About HYROPS | Web, App, Marketing, CRM & Cloud Partner Kerala",
  description:
    "Learn about HYROPS in Thiruvananthapuram, Kerala. We deliver websites, e-commerce stores, mobile apps, digital marketing & SEO, CRM & automation, and cloud engineering with honest pricing.",
  alternates: { canonical: `${contactConfig.websiteUrl}/about` },
  openGraph: {
    type: "website",
    url: `${contactConfig.websiteUrl}/about`,
    title: "About HYROPS | Web, App, Marketing, CRM & Cloud Partner Kerala",
    description:
      "Based in Thiruvananthapuram, Kerala—websites, e-commerce, mobile apps, digital marketing & SEO, CRM/automation, and cloud engineering with honest pricing.",
  },
  twitter: {
    card: "summary_large_image",
    title: "About HYROPS | Digital Growth Partner in Kerala",
    description:
      "Websites, e-commerce, mobile apps, digital marketing & SEO, CRM, automation, and cloud engineering from Kerala.",
  },
};

const principles = [
  {
    title: "Transparency First",
    description:
      "Clear starting prices, honest first-year domain/hosting terms, and explicit notes about excluded third-party fees before work begins.",
  },
  {
    title: "Built for Real Shoppers",
    description:
      "Mobile-first layouts designed for fast browsing, clean product photography, and straightforward WhatsApp or checkout flows.",
  },
  {
    title: "No Fake Claims",
    description:
      "We label concept showcases clearly as demo projects and never fabricate client counts, testimonials, or ranking guarantees.",
  },
  {
    title: "Room to Grow",
    description:
      "Start with a ₹6,999 website or ₹4,999 automation setup, then expand into e-commerce, mobile apps, marketing, or cloud engineering as your business scales.",
  },
];

export default function AboutPage() {
  const office = contactConfig.offices[0];

  return (
    <div className="bg-[#F8F9FC]">
      <section className="border-b border-[#E5E7EB] bg-white pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "About" }]} />
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#635BFF]">
              About HYROPS
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#111827] sm:text-5xl text-balance">
              Helping traditional and growing businesses move online with confidence.
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-[#64748B]">
              Based in Thiruvananthapuram, Kerala, HYROPS builds modern business websites, online
              selling platforms, mobile shopping apps, and WhatsApp or Telegram automation for
              businesses across Kerala, India, and international markets.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="font-display text-2xl font-extrabold text-[#111827] sm:text-3xl">
                Our Focus
              </h2>
              <p className="text-base leading-relaxed text-[#64748B]">
                Many great shops, food manufacturers, clothing brands, and service businesses rely
                solely on social media messages and phone calls. We bridge that gap with clean,
                fast digital products that organize your products, accept enquiries or online
                payments, and automate repetitive customer updates.
              </p>
              <p className="text-base leading-relaxed text-[#64748B]">
                HYROPS works across five practical divisions: Website &amp; E-commerce Development,
                Mobile App Development, Digital Marketing &amp; SEO, CRM / Custom Software &amp;
                Business Automation, and Cloud &amp; DevOps. We never fabricate certifications,
                partner badges, uptime promises, or client case studies—every quote clearly states
                what is included and what third-party fees apply.
              </p>

              {office && (
                <div className="mt-6 rounded-2xl border border-[#E5E7EB] bg-white p-5">
                  <div className="flex items-start gap-3">
                    <MapPin className="size-5 text-[#635BFF] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-sm font-bold text-[#111827]">
                        {office.officeName} · {office.city}, {office.region}
                      </h3>
                      <p className="mt-1 text-sm text-[#64748B]">
                        {office.address}, {office.city}, {office.region} {office.postalCode},{" "}
                        {office.country}
                      </p>
                      <p className="mt-2 text-xs text-[#64748B]">
                        Serving {contactConfig.primaryMarket} &amp; {contactConfig.secondaryMarket}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-6 grid gap-4 sm:grid-cols-2">
              {principles.map((p) => (
                <div
                  key={p.title}
                  className="rounded-2xl border border-[#E5E7EB] bg-white p-6"
                >
                  <CheckCircle2 className="size-5 text-[#00C2A8]" aria-hidden="true" />
                  <h3 className="mt-3 font-display text-lg font-bold text-[#111827]">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                    {p.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTA
        title="Ready to work with HYROPS?"
        description="Start with a simple conversation about your business goals and preferred budget."
        primaryLabel="Contact Our Team"
        primaryHref="/contact"
        secondaryLabel="Explore Services"
        secondaryHref="/services"
      />
    </div>
  );
}
