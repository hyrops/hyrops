import type { Metadata } from "next";

import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Technology Insights",
  description:
    "Read Hyrops perspectives on cloud modernization, DevOps, software engineering, and practical digital transformation.",
};

const insights = [
  {
    category: "Cloud Strategy",
    title: "Modernization starts with a clear view of the business outcome.",
    description:
      "Cloud transformation is most effective when architecture decisions connect directly to the capabilities your business needs next.",
    readTime: "5 min read",
  },
  {
    category: "DevOps",
    title: "Delivery speed is valuable only when it comes with confidence.",
    description:
      "Automation, shared ownership, and strong engineering practices help teams release more often without sacrificing reliability.",
    readTime: "6 min read",
  },
  {
    category: "Software Engineering",
    title: "A modern application should be easier to evolve, not just faster to launch.",
    description:
      "Maintainability, security, accessibility, and performance should be considered from the first product conversation.",
    readTime: "4 min read",
  },
];

const topics = [
  "Cloud modernization",
  "DevOps and delivery",
  "Software engineering",
  "Technology leadership",
  "Digital transformation",
];

export default function BlogPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#0F172A] px-6 py-16 sm:px-10 sm:py-20 lg:px-16">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_88%_18%,rgba(37,99,235,0.42),transparent_26%),radial-gradient(circle_at_18%_86%,rgba(6,182,212,0.18),transparent_28%)]"
        />

        <div className="mx-auto max-w-7xl">
          <Breadcrumb items={[{ label: "Blog" }]} />

          <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-end">
            <div>
              <p className="text-sm font-semibold tracking-[0.2em] text-cyan-400 uppercase">
                Hyrops Insights
              </p>

              <h1 className="mt-5 max-w-4xl text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                Practical thinking for modern technology leaders.
              </h1>
            </div>

            <p className="max-w-2xl text-lg leading-8 text-slate-300">
              Perspectives on cloud, DevOps, and software engineering for
              teams building stronger digital capabilities.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-stretch">
          <article className="rounded-3xl bg-[#0F172A] p-8 text-white sm:p-10">
            <p className="text-sm font-semibold tracking-[0.2em] text-cyan-400 uppercase">
              Featured Perspective
            </p>

            <p className="mt-12 text-sm font-medium text-slate-400">
              Digital Transformation
            </p>

            <h2 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              The strongest technology roadmaps make room for change.
            </h2>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              The goal is not simply to adopt new technology. It is to build
              the ability to respond to customer needs, market conditions, and
              business priorities with more confidence.
            </p>

            <div className="mt-12 flex items-center gap-4 border-t border-white/10 pt-6 text-sm text-slate-400">
              <span>Hyrops Editorial</span>
              <span aria-hidden="true">•</span>
              <span>7 min read</span>
            </div>
          </article>

          <aside className="rounded-3xl border border-slate-200 bg-slate-50 p-8 sm:p-10">
            <p className="text-sm font-semibold tracking-[0.2em] text-[#2563EB] uppercase">
              Topics we explore
            </p>

            <ul className="mt-8 space-y-4">
              {topics.map((topic, index) => (
                <li
                  key={topic}
                  className="flex items-center gap-4 border-b border-slate-200 pb-4 last:border-b-0 last:pb-0"
                >
                  <span className="text-sm font-bold text-[#2563EB]">
                    0{index + 1}
                  </span>

                  <span className="font-semibold text-[#0F172A]">{topic}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-[0.2em] text-[#2563EB] uppercase">
              Latest insights
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-[#0F172A] sm:text-5xl">
              Ideas for building more capable technology organizations.
            </h2>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {insights.map((insight, index) => (
              <article
                key={insight.title}
                className="group flex min-h-96 flex-col rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/10"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#2563EB]">
                    0{index + 1}
                  </span>

                  <span className="text-sm text-slate-500">
                    {insight.readTime}
                  </span>
                </div>

                <div className="mt-auto pt-12">
                  <p className="text-sm font-semibold text-cyan-600">
                    {insight.category}
                  </p>

                  <h3 className="mt-4 text-2xl font-semibold leading-8 tracking-tight text-[#0F172A]">
                    {insight.title}
                  </h3>

                  <p className="mt-4 leading-7 text-slate-600">
                    {insight.description}
                  </p>

                  <div className="mt-7 h-px w-10 bg-cyan-400 transition duration-300 group-hover:w-full" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <CTA
            eyebrow="Apply the insight"
            title="Have a technology challenge you want to work through?"
            description="Talk with Hyrops about the cloud, DevOps, or engineering decisions that will create the most value for your business."
            primaryLabel="Start a Conversation"
            primaryHref="/contact"
            secondaryLabel="Explore Solutions"
            secondaryHref="/solutions"
          />
        </div>
      </section>
    </>
  );
}