import type { Metadata } from "next";
import Link from "next/link";

import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Explore career opportunities at Hyrops IT Services for cloud, DevOps, software engineering, and digital delivery professionals.",
};

const careerPillars = [
  {
    number: "01",
    title: "Solve meaningful problems",
    description:
      "Work on cloud, delivery, and digital engineering challenges that help businesses progress.",
  },
  {
    number: "02",
    title: "Keep learning",
    description:
      "Develop practical expertise across modern platforms, engineering methods, and client environments.",
  },
  {
    number: "03",
    title: "Own the outcome",
    description:
      "Bring thoughtful ideas, take responsibility for quality, and help shape dependable solutions.",
  },
];

const disciplines = [
  "Cloud Engineering",
  "DevOps & Platform Engineering",
  "Software Development",
  "Quality Engineering",
  "Technical Delivery",
  "Technology Operations",
];

export default function CareersPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#0F172A] px-6 py-16 sm:px-10 sm:py-20 lg:px-16">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_85%_20%,rgba(37,99,235,0.42),transparent_26%),radial-gradient(circle_at_15%_88%,rgba(6,182,212,0.18),transparent_28%)]"
        />

        <div className="mx-auto max-w-7xl">
          <Breadcrumb items={[{ label: "Careers" }]} />

          <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-end">
            <div>
              <p className="text-sm font-semibold tracking-[0.2em] text-cyan-400 uppercase">
                Careers at Hyrops
              </p>

              <h1 className="mt-5 max-w-4xl text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                Build technology that helps businesses move forward.
              </h1>
            </div>

            <p className="max-w-2xl text-lg leading-8 text-slate-300">
              We value curious, thoughtful people who care about strong
              engineering, practical outcomes, and the work it takes to create
              dependable digital solutions.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-24">
          <div>
            <p className="text-sm font-semibold tracking-[0.2em] text-[#2563EB] uppercase">
              Our environment
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-[#0F172A] sm:text-5xl">
              A place for people who care about the quality of their work.
            </h2>
          </div>

          <p className="text-lg leading-8 text-slate-600">
            Hyrops brings together cloud, DevOps, and software engineering.
            That creates an environment where people can learn across
            disciplines, contribute to real client challenges, and grow through
            meaningful technical work.
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-7xl gap-5 md:grid-cols-3">
          {careerPillars.map((pillar) => (
            <article
              key={pillar.number}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-7 transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl hover:shadow-blue-950/10"
            >
              <span className="text-sm font-semibold text-[#2563EB]">
                {pillar.number}
              </span>

              <h3 className="mt-10 text-2xl font-semibold tracking-tight text-[#0F172A]">
                {pillar.title}
              </h3>

              <p className="mt-4 leading-7 text-slate-600">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 border-b border-slate-200 pb-12 lg:grid-cols-[1fr_0.9fr] lg:items-end">
            <div>
              <p className="text-sm font-semibold tracking-[0.2em] text-[#2563EB] uppercase">
                Where you can contribute
              </p>

              <h2 className="mt-4 text-4xl font-semibold tracking-tight text-[#0F172A] sm:text-5xl">
                Disciplines that shape modern digital delivery.
              </h2>
            </div>

            <p className="max-w-2xl text-lg leading-8 text-slate-600">
              Our work spans the technology capabilities businesses need to
              plan, build, run, and continuously improve digital products and
              platforms.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {disciplines.map((discipline, index) => (
              <div
                key={discipline}
                className="flex items-center gap-5 rounded-xl border border-slate-200 bg-white px-6 py-5"
              >
                <span className="text-sm font-bold text-[#2563EB]">
                  0{index + 1}
                </span>

                <p className="font-semibold text-[#0F172A]">{discipline}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-blue-100 bg-blue-50 p-7 sm:flex sm:items-center sm:justify-between sm:gap-8">
            <div>
              <h3 className="text-xl font-semibold text-[#0F172A]">
                Interested in working with Hyrops?
              </h3>

              <p className="mt-2 leading-7 text-slate-600">
                Share your profile and tell us about the kind of work you want
                to do.
              </p>
            </div>

            <Link
              href="/contact"
              className="mt-5 inline-flex shrink-0 items-center rounded-full bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:ring-offset-2 sm:mt-0"
            >
              Contact Us
              <span aria-hidden="true" className="ml-2 text-lg">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <CTA
            eyebrow="Join the conversation"
            title="Bring your technical curiosity to Hyrops."
            description="If you are interested in cloud, DevOps, software engineering, or digital delivery, we would like to hear from you."
            primaryLabel="Get in Touch"
            primaryHref="/contact"
            secondaryLabel="About Hyrops"
            secondaryHref="/about"
          />
        </div>
      </section>
    </>
  );
}