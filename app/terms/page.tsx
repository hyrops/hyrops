import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";
import { contactConfig } from "@/config/contactConfig";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Read HYROPS Terms & Conditions covering website use, package scopes, renewals, quotations, and intellectual property.",
  alternates: { canonical: "/terms" },
};

const terms = [
  {
    title: "1. Acceptance of Terms",
    content:
      "By accessing this website, you agree to use it lawfully and in accordance with these Terms & Conditions.",
  },
  {
    title: "2. Website Information & Demo Projects",
    content:
      "Information on this website describes HYROPS services and illustrative demonstration projects. Demo portfolio entries represent concept showcases rather than past client engagements unless explicitly stated otherwise.",
  },
  {
    title: "3. Quotations, Packages & Renewals",
    content:
      "Published starting prices (such as ₹6,999 Starter Website, ₹7,999 Business Website, and ₹15,000 Basic Business Mobile App) apply strictly to their listed scope. Domain registration is subject to availability. Annual renewal charges apply after the first year for domain, hosting, and SSL. Third-party service charges, advertising platform budgets (Google Ads / Meta Ads), payment gateways, app store accounts, and custom features are billed separately.",
  },
  {
    title: "4. Service Agreements",
    content:
      "Submitting a contact form or WhatsApp message does not create a binding contract. Final deliverables, timelines, revision limits, payment schedules, and support terms are governed by a separate written proposal or agreement.",
  },
  {
    title: "5. Intellectual Property",
    content:
      "Website branding, text, layouts, and graphics belong to HYROPS or its licensors and may not be copied or redistributed without written permission.",
  },
  {
    title: "6. Disclaimer",
    content:
      "While we aim to keep website content accurate and current, the site is provided as-is. HYROPS does not guarantee uninterrupted website availability, search engine rankings, or specific marketing sales outcomes.",
  },
];

export default function TermsPage() {
  return (
    <>
      <section className="bg-[#10233F] px-4 py-16 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Breadcrumb items={[{ label: "Terms & Conditions" }]} />
          <div className="mt-8 max-w-3xl">
            <p className="text-sm font-semibold text-[#10B981]">Legal</p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
              Terms &amp; Conditions
            </h1>
            <p className="mt-4 text-base text-slate-300">
              Rules governing use of the HYROPS website and published service package information.
            </p>
            <p className="mt-3 text-sm text-slate-400">Last updated: December 2026</p>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl space-y-10 text-sm leading-relaxed text-slate-700">
          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-5">
            <p className="font-semibold text-[#10233F]">Legal Review Note</p>
            <p className="mt-1">
              These terms are a general operational baseline. Have a qualified legal advisor add your registered legal entity name, governing law, and jurisdiction before commercial publication.
            </p>
          </div>

          {terms.map((section) => (
            <section key={section.title}>
              <h2 className="text-xl font-bold text-[#10233F]">{section.title}</h2>
              <p className="mt-2.5">{section.content}</p>
            </section>
          ))}

          <section>
            <h2 className="text-xl font-bold text-[#10233F]">7. Contact</h2>
            <p className="mt-2.5">
              Questions regarding these terms may be sent to{" "}
              <a
                href={`mailto:${contactConfig.emails.info}`}
                className="font-semibold text-[#2563EB] hover:underline"
              >
                {contactConfig.emails.info}
              </a>
              .
            </p>
          </section>
        </div>
      </section>

      <section className="bg-[#F8FAFC] px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <CTA
            title="Ready to review your project scope?"
            description="Request a clear written proposal covering inclusions, exclusions, and timeline."
            primaryLabel="Contact HYROPS"
            primaryHref="/contact"
            variant="light"
          />
        </div>
      </section>
    </>
  );
}