import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";
import { contactConfig } from "@/config/contactConfig";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read the HYROPS Privacy Policy covering how contact enquiries, personal information, and website data are handled.",
  alternates: { canonical: "/privacy-policy" },
};

const informationTypes = [
  "Contact details such as your name, business name, email address, phone number, and city/location.",
  "Enquiry details such as selected service, estimated budget range, and project description submitted via forms.",
  "Basic technical information such as browser type, device details, and website usage data where analytics are enabled.",
];

const useCases = [
  "Respond to your enquiries and prepare requested proposals or quotations.",
  "Evaluate and deliver agreed website, app, software, marketing, or cloud services.",
  "Operate, secure, and improve the usability of our website.",
  "Meet applicable legal, tax, and record-keeping obligations.",
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="bg-[#10233F] px-4 py-16 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Breadcrumb items={[{ label: "Privacy Policy" }]} />
          <div className="mt-8 max-w-3xl">
            <p className="text-sm font-semibold text-[#10B981]">Legal</p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
              Privacy Policy
            </h1>
            <p className="mt-4 text-base text-slate-300">
              How HYROPS collects, uses, and protects information shared through this website.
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
              This policy provides an operational baseline. Before commercial launch, review it with legal counsel and add your registered entity details, retention schedule, and any third-party analytics or payment providers used.
            </p>
          </div>

          <section>
            <h2 className="text-2xl font-bold text-[#10233F]">1. Information We Collect</h2>
            <ul className="mt-4 space-y-2 list-disc pl-5">
              {informationTypes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#10233F]">2. How We Use Information</h2>
            <ul className="mt-4 space-y-2 list-disc pl-5">
              {useCases.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#10233F]">3. Data Protection &amp; Third Parties</h2>
            <p className="mt-3">
              HYROPS takes reasonable administrative and technical measures to protect submitted information. Information may be processed by trusted service providers supporting website hosting, email delivery (such as EmailJS when configured), or communication tools. We do not sell personal information.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#10233F]">4. Your Rights</h2>
            <p className="mt-3">
              You may request access to, correction of, or deletion of personal information we hold about you, subject to applicable law.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#10233F]">5. Contact</h2>
            <p className="mt-3">
              For privacy enquiries, contact HYROPS at{" "}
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
            title="Have a question about our services?"
            description="Reach out to HYROPS for transparent scope and project details."
            primaryLabel="Contact HYROPS"
            primaryHref="/contact"
            variant="light"
          />
        </div>
      </section>
    </>
  );
}