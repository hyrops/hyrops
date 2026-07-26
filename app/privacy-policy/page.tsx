import type { Metadata } from "next";

import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read the Hyrops IT Services Privacy Policy, including how we collect, use, protect, and manage personal information.",
};

const informationTypes = [
  "Contact details, such as your name, business email address, phone number, and company name.",
  "Enquiry information, such as the project requirements, technology challenges, or messages you submit through our contact form.",
  "Technical information, such as browser type, device information, IP address, and website usage data where collected through website services.",
];

const useCases = [
  "Respond to your enquiries and provide requested information about Hyrops services.",
  "Evaluate potential business relationships, projects, and service requirements.",
  "Operate, secure, improve, and understand the performance of our website.",
  "Meet applicable legal, regulatory, security, and record-keeping obligations.",
];

const rights = [
  "Request access to personal information we hold about you.",
  "Request correction of inaccurate or incomplete personal information.",
  "Request deletion of personal information where applicable.",
  "Withdraw consent where processing is based on consent.",
  "Raise questions or concerns about how your personal information is handled.",
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#0F172A] px-6 py-16 sm:px-10 sm:py-20 lg:px-16">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_88%_18%,rgba(37,99,235,0.4),transparent_26%),radial-gradient(circle_at_15%_84%,rgba(6,182,212,0.16),transparent_28%)]"
        />

        <div className="mx-auto max-w-7xl">
          <Breadcrumb items={[{ label: "Privacy Policy" }]} />

          <div className="mt-16 max-w-4xl">
            <p className="text-sm font-semibold tracking-[0.2em] text-cyan-400 uppercase">
              Legal Information
            </p>

            <h1 className="mt-5 text-5xl font-semibold tracking-tight text-white sm:text-6xl">
              Privacy Policy
            </h1>

            <p className="mt-6 text-lg leading-8 text-slate-300">
              This policy explains how Hyrops IT Services collects, uses,
              protects, and manages personal information through this website
              and our business communications.
            </p>

            <p className="mt-6 text-sm text-slate-400">
              Last updated: July 26, 2026
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.32fr_0.68fr] lg:gap-24">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-sm font-semibold tracking-[0.2em] text-[#2563EB] uppercase">
              At a glance
            </p>

            <nav aria-label="Privacy policy sections" className="mt-6">
              <ul className="space-y-3 border-l border-slate-200 pl-5 text-sm">
                <li>
                  <a
                    href="#information-we-collect"
                    className="text-slate-600 transition hover:text-[#2563EB] focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  >
                    Information we collect
                  </a>
                </li>
                <li>
                  <a
                    href="#how-we-use-information"
                    className="text-slate-600 transition hover:text-[#2563EB] focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  >
                    How we use information
                  </a>
                </li>
                <li>
                  <a
                    href="#data-protection"
                    className="text-slate-600 transition hover:text-[#2563EB] focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  >
                    Data protection
                  </a>
                </li>
                <li>
                  <a
                    href="#your-rights"
                    className="text-slate-600 transition hover:text-[#2563EB] focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  >
                    Your rights
                  </a>
                </li>
                <li>
                  <a
                    href="#contact-us"
                    className="text-slate-600 transition hover:text-[#2563EB] focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  >
                    Contact us
                  </a>
                </li>
              </ul>
            </nav>
          </aside>

          <div className="max-w-3xl space-y-14">
            <div className="rounded-2xl border border-cyan-100 bg-cyan-50 p-6">
              <p className="text-sm font-semibold text-[#0F172A]">
                Important before launch
              </p>

              <p className="mt-3 leading-7 text-slate-700">
                This website policy is a general operational baseline. Before
                publishing your live website, review it with a qualified legal
                professional and update it with Hyrops&apos; registered legal
                entity, business address, service providers, analytics tools,
                retention periods, and jurisdiction-specific requirements.
              </p>
            </div>

            <section id="information-we-collect">
              <p className="text-sm font-semibold tracking-[0.2em] text-[#2563EB] uppercase">
                01 — Information we collect
              </p>

              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#0F172A]">
                Information you choose to share and information created through
                website use.
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                Hyrops may collect personal information when you contact us,
                submit an enquiry, request information, or otherwise interact
                with this website.
              </p>

              <ul className="mt-6 space-y-4">
                {informationTypes.map((information) => (
                  <li
                    key={information}
                    className="flex items-start gap-3 leading-7 text-slate-600"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-3 size-1.5 shrink-0 rounded-full bg-cyan-400"
                    />

                    {information}
                  </li>
                ))}
              </ul>
            </section>

            <section id="how-we-use-information">
              <p className="text-sm font-semibold tracking-[0.2em] text-[#2563EB] uppercase">
                02 — How we use information
              </p>

              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#0F172A]">
                Information is used to support legitimate business interactions.
              </h2>

              <ul className="mt-6 space-y-4">
                {useCases.map((useCase) => (
                  <li
                    key={useCase}
                    className="flex items-start gap-3 leading-7 text-slate-600"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="mt-1 size-5 shrink-0 text-cyan-500"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m5 12 4 4L19 6"
                      />
                    </svg>

                    {useCase}
                  </li>
                ))}
              </ul>
            </section>

            <section id="data-protection">
              <p className="text-sm font-semibold tracking-[0.2em] text-[#2563EB] uppercase">
                03 — Data protection and sharing
              </p>

              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#0F172A]">
                We aim to handle information with appropriate care.
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                Hyrops uses reasonable administrative, technical, and
                organizational measures designed to protect personal
                information. No internet transmission or storage method can be
                guaranteed completely secure, but we work to reduce
                unauthorized access, misuse, or disclosure.
              </p>

              <p className="mt-5 leading-8 text-slate-600">
                Personal information may be processed by trusted service
                providers that support website hosting, communication, security,
                or business operations. We do not sell personal information.
              </p>
            </section>

            <section id="your-rights">
              <p className="text-sm font-semibold tracking-[0.2em] text-[#2563EB] uppercase">
                04 — Your choices and rights
              </p>

              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#0F172A]">
                You can ask questions about your personal information.
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                Depending on applicable law and the context of the request, you
                may have rights to:
              </p>

              <ul className="mt-6 space-y-4">
                {rights.map((right) => (
                  <li
                    key={right}
                    className="flex items-start gap-3 leading-7 text-slate-600"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-3 size-1.5 shrink-0 rounded-full bg-[#2563EB]"
                    />

                    {right}
                  </li>
                ))}
              </ul>
            </section>

            <section id="contact-us">
              <p className="text-sm font-semibold tracking-[0.2em] text-[#2563EB] uppercase">
                05 — Contact us
              </p>

              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#0F172A]">
                Questions about this policy?
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                To raise a privacy-related question or request, contact Hyrops
                IT Services at:
              </p>

              <a
                href="mailto:hello@hyrops.com"
                className="mt-5 inline-flex text-lg font-semibold text-[#2563EB] transition hover:text-cyan-600 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              >
                hello@hyrops.com
              </a>
            </section>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <CTA
            eyebrow="Work with Hyrops"
            title="Have a technology initiative to discuss?"
            description="Explore how Hyrops can help you move forward with cloud, DevOps, and modern software engineering."
            primaryLabel="Contact Hyrops"
            primaryHref="/contact"
            secondaryLabel="View Services"
            secondaryHref="/services"
            variant="light"
          />
        </div>
      </section>
    </>
  );
}