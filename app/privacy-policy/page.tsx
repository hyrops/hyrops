import React from "react";
import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";
import { contactConfig } from "@/config/contactConfig";

export const metadata: Metadata = {
  title: "Privacy Policy | HYROPS",
  description:
    "How HYROPS handles contact form enquiries, email correspondence, and privacy commitments.",
  alternates: { canonical: `${contactConfig.websiteUrl}/privacy-policy` },
  openGraph: {
    type: "website",
    url: `${contactConfig.websiteUrl}/privacy-policy`,
    title: "Privacy Policy | HYROPS",
    description:
      "How HYROPS handles contact form enquiries, email correspondence, and privacy commitments.",
  },
  twitter: {
    card: "summary",
    title: "Privacy Policy | HYROPS",
    description:
      "How HYROPS handles contact form enquiries, email correspondence, and privacy commitments.",
  },
};

export default function PrivacyPolicyPage() {
  const office = contactConfig.offices[0];

  return (
    <div className="bg-[#F8F9FC]">
      <section className="border-b border-[#E5E7EB] bg-white pt-12 pb-12 sm:pt-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Privacy Policy" }]} />
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#111827]">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-[#64748B]">Last updated: December 2026</p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8 text-sm leading-relaxed text-[#111827]/90">
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="font-display text-xl font-bold text-[#111827]">
                1. Information You Share
              </h2>
              <p className="mt-2 text-[#64748B]">
                When you submit a project enquiry on {contactConfig.websiteUrl}, we collect the
                details you choose to enter—such as your name, business name, phone number, email
                address, location, selected service, optional budget range, and project message.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-[#111827]">
                2. How We Use Enquiry Details
              </h2>
              <p className="mt-2 text-[#64748B]">
                We use submitted information strictly to review your requirements, respond with
                quotations or clarifying questions, and deliver services you engage us for. We do
                not sell or rent contact details to third parties.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-[#111827]">
                3. Interactive Demos &amp; Local State
              </h2>
              <p className="mt-2 text-[#64748B]">
                Our interactive storefront simulator processes demo cart items and sample orders
                solely in your browser session. No real payments, card numbers, or customer orders
                are submitted or stored.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-[#111827]">
                4. Third-Party Services
              </h2>
              <p className="mt-2 text-[#64748B]">
                Enquiry emails submitted through our contact form are transmitted via EmailJS when
                configured. External links such as WhatsApp, LinkedIn, or GitHub are governed by
                their respective privacy policies.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-[#111827]">
                5. Contact Us
              </h2>
              <p className="mt-2 text-[#64748B]">
                For privacy questions or data deletion requests, email{" "}
                <a
                  href={`mailto:${contactConfig.emails.info}`}
                  className="font-semibold text-[#635BFF] hover:underline"
                >
                  {contactConfig.emails.info}
                </a>{" "}
                {office
                  ? `or write to ${office.officeName}, ${office.address}, ${office.city}, ${office.region} ${office.postalCode}, ${office.country}.`
                  : "."}
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTA
        title="Questions about your project or data privacy?"
        description="Contact our team directly and we will respond promptly."
        primaryLabel="Contact HYROPS"
        primaryHref="/contact"
        showWhatsApp={false}
      />
    </div>
  );
}