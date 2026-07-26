import type { Metadata } from "next";

import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Read the Hyrops IT Services website Terms & Conditions covering website use, intellectual property, service enquiries, and disclaimers.",
};

const termsSections = [
  {
    number: "01",
    id: "acceptance",
    title: "Acceptance of these terms",
    content:
      "By accessing or using this website, you agree to use it in accordance with these Terms & Conditions and applicable law. If you do not agree, please do not use this website.",
  },
  {
    number: "02",
    id: "website-purpose",
    title: "Website information",
    content:
      "This website is provided to share general information about Hyrops IT Services, our capabilities, and ways to contact us. Website content does not create a client, employment, partnership, or other contractual relationship.",
  },
  {
    number: "03",
    id: "service-enquiries",
    title: "Service enquiries",
    content:
      "Submitting a contact form, requesting information, or communicating with Hyrops through this website does not create a binding agreement. Any services will be governed by a separate written proposal, statement of work, or contract agreed by both parties.",
  },
  {
    number: "04",
    id: "intellectual-property",
    title: "Intellectual property",
    content:
      "Unless otherwise stated, website content, design, text, graphics, branding, and other materials are owned by or licensed to Hyrops IT Services. You may view the website for personal or business evaluation, but you may not copy, reproduce, modify, distribute, or use its content without prior written permission.",
  },
  {
    number: "05",
    id: "acceptable-use",
    title: "Acceptable use",
    content:
      "You agree not to misuse this website, attempt unauthorized access, interfere with website operation, introduce malicious code, or use the website in a way that violates applicable law or the rights of others.",
  },
  {
    number: "06",
    id: "external-links",
    title: "External links",
    content:
      "This website may contain links to external websites for convenience. Hyrops does not control and is not responsible for the availability, content, privacy practices, or accuracy of third-party websites.",
  },
  {
    number: "07",
    id: "disclaimer",
    title: "Disclaimer and limitation",
    content:
      "We aim to keep website information accurate and current, but the website is provided on an “as is” and “as available” basis. To the extent permitted by applicable law, Hyrops does not guarantee that the website will always be available, error-free, or suitable for a particular purpose.",
  },
  {
    number: "08",
    id: "changes",
    title: "Changes to these terms",
    content:
      "Hyrops may update these Terms & Conditions from time to time. The latest version will be published on this page, and continued use of the website after an update means you accept the revised terms.",
  },
];

export default function TermsPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#0F172A] px-6 py-16 sm:px-10 sm:py-20 lg:px-16">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_88%_18%,rgba(37,99,235,0.4),transparent_26%),radial-gradient(circle_at_15%_84%,rgba(6,182,212,0.16),transparent_28%)]"
        />

        <div className="mx-auto max-w-7xl">
          <Breadcrumb items={[{ label: "Terms & Conditions" }]} />

          <div className="mt-16 max-w-4xl">
            <p className="text-sm font-semibold tracking-[0.2em] text-cyan-400 uppercase">
              Legal Information
            </p>

            <h1 className="mt-5 text-5xl font-semibold tracking-tight text-white sm:text-6xl">
              Terms &amp; Conditions
            </h1>

            <p className="mt-6 text-lg leading-8 text-slate-300">
              These Terms &amp; Conditions explain the rules for using the
              Hyrops IT Services website and engaging with its content.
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
              On this page
            </p>

            <nav aria-label="Terms and conditions sections" className="mt-6">
              <ol className="space-y-3 border-l border-slate-200 pl-5 text-sm">
                {termsSections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="text-slate-600 transition hover:text-[#2563EB] focus:outline-none focus:ring-2 focus:ring-cyan-400"
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <div className="max-w-3xl">
            <div className="rounded-2xl border border-cyan-100 bg-cyan-50 p-6">
              <p className="text-sm font-semibold text-[#0F172A]">
                Important before launch
              </p>

              <p className="mt-3 leading-7 text-slate-700">
                These website terms are a general baseline. Before publishing,
                have a qualified legal professional review them and add
                Hyrops&apos; registered legal entity, business address, and
                jurisdiction-specific governing-law details.
              </p>
            </div>

            <div className="mt-14 space-y-14">
              {termsSections.map((section) => (
                <section key={section.id} id={section.id}>
                  <p className="text-sm font-semibold tracking-[0.2em] text-[#2563EB] uppercase">
                    {section.number}
                  </p>

                  <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#0F172A]">
                    {section.title}
                  </h2>

                  <p className="mt-5 leading-8 text-slate-600">
                    {section.content}
                  </p>
                </section>
              ))}

              <section id="contact">
                <p className="text-sm font-semibold tracking-[0.2em] text-[#2563EB] uppercase">
                  09
                </p>

                <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#0F172A]">
                  Contact us
                </h2>

                <p className="mt-5 leading-8 text-slate-600">
                  If you have questions about these Terms &amp; Conditions,
                  contact Hyrops IT Services at:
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
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <CTA
            eyebrow="Ready to collaborate?"
            title="Let’s discuss your next technology initiative."
            description="Explore how Hyrops can support your cloud, DevOps, and software engineering goals."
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