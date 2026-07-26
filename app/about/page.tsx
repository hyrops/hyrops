import type { Metadata } from "next";

import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "About Hyrops IT Services",
  description:
    "Learn how Hyrops IT Services helps businesses build secure, scalable, and modern digital solutions through cloud, DevOps, and software engineering.",
};

const values = [
  {
    number: "01",
    title: "Clarity",
    description:
      "We turn technical complexity into practical decisions your business can act on.",
  },
  {
    number: "02",
    title: "Craft",
    description:
      "We apply thoughtful engineering, disciplined delivery, and attention to the details that matter.",
  },
  {
    number: "03",
    title: "Commitment",
    description:
      "We focus on dependable relationships and technology outcomes that continue to create value.",
  },
];

const capabilities = [
  "Cloud technologies and platform engineering",
  "DevOps automation and delivery enablement",
  "Modern website and application development",
  "Managed services and continuous improvement",
];

export default function AboutPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#0F172A] px-6 py-16 sm:px-10 sm:py-20 lg:px-16">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_12%_18%,rgba(37,99,235,0.28),transparent_22%),radial-gradient(circle_at_88%_78%,rgba(6,182,212,0.2),transparent_28%)]"
        />

        <div className="mx-auto max-w-7xl">
          <Breadcrumb items={[{ label: "About Us" }]} />

          <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-end">
            <div>
              <p className="text-sm font-semibold tracking-[0.2em] text-cyan-400 uppercase">
                About Hyrops
              </p>

              <h1 className="mt-5 max-w-4xl text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                Technology partners for meaningful digital progress.
              </h1>
            </div>

            <p className="max-w-2xl text-lg leading-8 text-slate-300">
              We work with ambitious businesses that want technology to become
              a source of momentum—not a source of complexity.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-24">
          <div>
            <p className="text-sm font-semibold tracking-[0.2em] text-[#2563EB] uppercase">
              Our story
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-[#0F172A] sm:text-5xl">
              Engineering with purpose, from strategy through delivery.
            </h2>

            <div className="mt-8 border-l-2 border-cyan-400 pl-6">
              <p className="text-xl leading-9 text-slate-700">
                Hyrops IT Services helps businesses build secure, scalable and
                modern digital solutions using cloud technologies, DevOps
                automation and software engineering.
              </p>
            </div>

            <p className="mt-7 max-w-2xl leading-8 text-slate-600">
              We bring technical depth and business awareness into the same
              conversation. That means every recommendation is grounded in
              practical delivery, long-term maintainability, and the outcomes
              your organization needs to achieve.
            </p>
          </div>

          <div className="relative rounded-3xl bg-[#0F172A] p-8 text-white shadow-2xl shadow-blue-950/20 sm:p-10">
            <div
              aria-hidden="true"
              className="absolute right-5 top-3 text-8xl font-bold tracking-[-0.12em] text-white/5"
            >
              H
            </div>

            <p className="relative text-sm font-semibold tracking-[0.2em] text-cyan-400 uppercase">
              What we bring
            </p>

            <ul className="relative mt-8 space-y-5">
              {capabilities.map((capability, index) => (
                <li key={capability} className="flex items-start gap-4">
                  <span className="mt-0.5 text-sm font-semibold text-cyan-400">
                    0{index + 1}
                  </span>

                  <span className="text-lg leading-7 text-slate-100">
                    {capability}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-[0.2em] text-[#2563EB] uppercase">
              How we think
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-[#0F172A] sm:text-5xl">
              The principles behind our work.
            </h2>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {values.map((value) => (
              <article
                key={value.number}
                className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/10"
              >
                <span className="text-sm font-semibold text-[#2563EB]">
                  {value.number}
                </span>

                <h3 className="mt-10 text-3xl font-semibold tracking-tight text-[#0F172A]">
                  {value.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {value.description}
                </p>

                <div className="mt-8 h-px w-10 bg-cyan-400 transition duration-300 group-hover:w-full" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <CTA
            eyebrow="Build the next chapter"
            title="Looking for a technology team that understands the bigger picture?"
            description="Hyrops brings cloud, DevOps, and digital engineering expertise to the challenges that matter most to your business."
            primaryLabel="Start a Conversation"
            primaryHref="/contact"
            secondaryLabel="Explore Our Services"
            secondaryHref="/services"
          />
        </div>
      </section>
    </>
  );
}