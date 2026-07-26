import type { Metadata } from "next";

import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Cloud, DevOps & Software Services",
  description:
    "Explore Hyrops IT Services: cloud solutions, Azure DevOps, website development, application development, and managed services.",
};

const services = [
  {
    number: "01",
    title: "Cloud Solutions",
    description:
      "Cloud foundations designed to improve resilience, scalability, governance, and operational confidence.",
    outcomes: [
      "Cloud architecture and strategy",
      "Secure platform foundations",
      "Scalability and cost optimization",
    ],
  },
  {
    number: "02",
    title: "Azure DevOps",
    description:
      "Modern delivery practices that connect development, operations, automation, and quality assurance.",
    outcomes: [
      "CI/CD pipeline implementation",
      "Infrastructure automation",
      "Release process improvement",
    ],
  },
  {
    number: "03",
    title: "Website Development",
    description:
      "High-performing, accessible corporate websites that create a polished and credible digital presence.",
    outcomes: [
      "Corporate website development",
      "Performance and accessibility",
      "Conversion-focused experiences",
    ],
  },
  {
    number: "04",
    title: "Application Development",
    description:
      "Purpose-built web applications that solve business problems with maintainable, modern software.",
    outcomes: [
      "Product and platform engineering",
      "Workflow automation",
      "Secure API integrations",
    ],
  },
  {
    number: "05",
    title: "Managed Services",
    description:
      "Proactive technology support that helps keep systems stable, secure, and ready for business demand.",
    outcomes: [
      "Monitoring and maintenance",
      "Incident response support",
      "Continuous platform improvement",
    ],
  },
];

const deliveryApproach = [
  {
    number: "01",
    title: "Discover",
    description:
      "Understand your goals, technical landscape, risks, and opportunities.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Create a practical architecture and delivery plan built around outcomes.",
  },
  {
    number: "03",
    title: "Deliver",
    description:
      "Build, automate, and launch with quality, transparency, and momentum.",
  },
  {
    number: "04",
    title: "Evolve",
    description:
      "Support continuous improvement as your organization and technology grow.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#0F172A] px-6 py-16 sm:px-10 sm:py-20 lg:px-16">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_88%_15%,rgba(37,99,235,0.42),transparent_26%),radial-gradient(circle_at_70%_85%,rgba(6,182,212,0.18),transparent_30%)]"
        />

        <div className="mx-auto max-w-7xl">
          <Breadcrumb items={[{ label: "Services" }]} />

          <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-end">
            <div>
              <p className="text-sm font-semibold tracking-[0.2em] text-cyan-400 uppercase">
                Our Services
              </p>

              <h1 className="mt-5 max-w-4xl text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                Technology services designed for progress.
              </h1>
            </div>

            <p className="max-w-2xl text-lg leading-8 text-slate-300">
              From cloud strategy to managed operations, Hyrops delivers the
              technical capability businesses need to move faster with greater
              confidence.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid border-l border-t border-slate-200 lg:grid-cols-2">
            {services.map((service) => (
              <article
                key={service.number}
                className="group border-b border-r border-slate-200 bg-white p-7 transition duration-300 hover:bg-slate-50 sm:p-10"
              >
                <div className="flex items-start justify-between gap-6">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-[#2563EB] transition group-hover:bg-[#2563EB] group-hover:text-white">
                    {service.number}
                  </span>

                  <span className="text-sm font-semibold text-slate-400">
                    HYROPS SERVICE
                  </span>
                </div>

                <h2 className="mt-12 text-3xl font-semibold tracking-tight text-[#0F172A]">
                  {service.title}
                </h2>

                <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
                  {service.description}
                </p>

                <ul className="mt-8 space-y-3 border-t border-slate-200 pt-7">
                  {service.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-3 text-sm leading-6 text-slate-600"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan-400"
                      />

                      {outcome}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-[0.2em] text-[#2563EB] uppercase">
              How we work
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-[#0F172A] sm:text-5xl">
              A clear path from challenge to capability.
            </h2>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {deliveryApproach.map((step) => (
              <article
                key={step.number}
                className="rounded-2xl border border-slate-200 bg-white p-7"
              >
                <span className="text-sm font-semibold text-[#2563EB]">
                  {step.number}
                </span>

                <h3 className="mt-8 text-2xl font-semibold tracking-tight text-[#0F172A]">
                  {step.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <CTA
            eyebrow="Build with confidence"
            title="Need the right technology partner for your next initiative?"
            description="Talk with Hyrops about the cloud, DevOps, and software capabilities that can move your business forward."
            primaryLabel="Talk to Hyrops"
            primaryHref="/contact"
            secondaryLabel="Explore Solutions"
            secondaryHref="/solutions"
          />
        </div>
      </section>
    </>
  );
}