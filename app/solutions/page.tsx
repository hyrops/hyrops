import type { Metadata } from "next";

import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Digital Transformation Solutions",
  description:
    "Hyrops delivers cloud modernization, DevOps transformation, digital experience, and managed technology solutions for growing businesses.",
};

const solutions = [
  {
    number: "01",
    title: "Cloud Modernization",
    description:
      "Move from legacy infrastructure to cloud-ready platforms that are more resilient, adaptable, and easier to manage.",
    highlights: [
      "Cloud readiness assessment",
      "Architecture modernization",
      "Migration and optimization planning",
    ],
  },
  {
    number: "02",
    title: "DevOps Transformation",
    description:
      "Improve the way your teams build, test, release, and operate software with automation and shared delivery practices.",
    highlights: [
      "Automated software delivery",
      "Infrastructure as code",
      "Observability and release confidence",
    ],
  },
  {
    number: "03",
    title: "Digital Experience",
    description:
      "Create websites and applications that deliver clarity, speed, accessibility, and value for your customers and teams.",
    highlights: [
      "Customer-focused web platforms",
      "Internal business applications",
      "Performance and accessibility engineering",
    ],
  },
  {
    number: "04",
    title: "Technology Operations",
    description:
      "Establish dependable technology operations through proactive support, platform care, and continuous improvement.",
    highlights: [
      "Managed cloud environments",
      "Operational visibility",
      "Ongoing security and reliability support",
    ],
  },
];

const principles = [
  "Built around business outcomes",
  "Designed for security and scale",
  "Delivered with transparency",
  "Improved continuously",
];

export default function SolutionsPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#0F172A] px-6 py-16 sm:px-10 sm:py-20 lg:px-16">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_12%,rgba(6,182,212,0.24),transparent_24%),radial-gradient(circle_at_88%_72%,rgba(37,99,235,0.42),transparent_30%)]"
        />

        <div className="mx-auto max-w-7xl">
          <Breadcrumb items={[{ label: "Solutions" }]} />

          <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-end">
            <div>
              <p className="text-sm font-semibold tracking-[0.2em] text-cyan-400 uppercase">
                Business Solutions
              </p>

              <h1 className="mt-5 max-w-4xl text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                Turn technology investment into business momentum.
              </h1>
            </div>

            <p className="max-w-2xl text-lg leading-8 text-slate-300">
              Hyrops brings cloud, DevOps, and product engineering together to
              solve the technology challenges that stand between your business
              and its next stage of growth.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-[0.2em] text-[#2563EB] uppercase">
              What we solve
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-[#0F172A] sm:text-5xl">
              Practical solutions for complex digital challenges.
            </h2>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {solutions.map((solution) => (
              <article
                key={solution.number}
                className="group rounded-3xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-950/10 sm:p-10"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#2563EB]">
                    {solution.number}
                  </span>

                  <div className="h-px w-16 bg-slate-200 transition duration-300 group-hover:w-24 group-hover:bg-cyan-400" />
                </div>

                <h2 className="mt-12 text-3xl font-semibold tracking-tight text-[#0F172A]">
                  {solution.title}
                </h2>

                <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
                  {solution.description}
                </p>

                <ul className="mt-8 space-y-3">
                  {solution.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-3 text-sm leading-6 text-slate-600"
                    >
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="mt-0.5 size-5 shrink-0 text-cyan-500"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="m5 12 4 4L19 6"
                        />
                      </svg>

                      {highlight}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-24">
          <div className="rounded-3xl bg-[#0F172A] p-8 text-white sm:p-10">
            <p className="text-sm font-semibold tracking-[0.2em] text-cyan-400 uppercase">
              The Hyrops approach
            </p>

            <p className="mt-6 text-2xl font-semibold leading-9 tracking-tight">
              Technology should simplify progress—not create more complexity.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold tracking-[0.2em] text-[#2563EB] uppercase">
              How we create value
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-[#0F172A] sm:text-5xl">
              Solutions that keep working after launch.
            </h2>

            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {principles.map((principle, index) => (
                <div
                  key={principle}
                  className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white px-5 py-4"
                >
                  <span className="text-sm font-bold text-[#2563EB]">
                    0{index + 1}
                  </span>

                  <p className="text-sm font-semibold text-[#0F172A]">
                    {principle}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <CTA
            eyebrow="Find your next opportunity"
            title="Let’s shape a solution around your business priorities."
            description="Whether you are modernizing a platform or improving delivery, Hyrops can help you turn a complex challenge into a clear next step."
            primaryLabel="Discuss Your Goals"
            primaryHref="/contact"
            secondaryLabel="View Our Services"
            secondaryHref="/services"
          />
        </div>
      </section>
    </>
  );
}