import type { Metadata } from "next";

import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Industry Technology Solutions",
  description:
    "Hyrops helps startups, SMEs, enterprises, and service organizations modernize technology through cloud, DevOps, and software engineering.",
};

const industries = [
  {
    number: "01",
    title: "Startups & Scaleups",
    description:
      "Build the cloud and software foundations needed to move quickly without creating avoidable technical debt.",
    focus: ["Product engineering", "Cloud-ready architecture", "Delivery automation"],
  },
  {
    number: "02",
    title: "Small & Medium Businesses",
    description:
      "Modernize essential systems and digital experiences with a practical approach that respects business priorities.",
    focus: ["Operational improvement", "Business applications", "Managed technology support"],
  },
  {
    number: "03",
    title: "Enterprise Teams",
    description:
      "Strengthen platforms, delivery practices, and operational resilience across complex technology environments.",
    focus: ["Platform modernization", "DevOps transformation", "Governance and scalability"],
  },
  {
    number: "04",
    title: "Professional Services",
    description:
      "Create reliable client-facing and internal systems that improve collaboration, visibility, and service delivery.",
    focus: ["Workflow automation", "Client portals", "Secure integrations"],
  },
  {
    number: "05",
    title: "Digital-First Businesses",
    description:
      "Improve the performance and reliability of the technology experiences your customers rely on every day.",
    focus: ["Experience optimization", "Application performance", "Continuous delivery"],
  },
];

const engagementBenefits = [
  {
    title: "Context before complexity",
    description:
      "We take time to understand your market, team, priorities, and existing technology environment.",
  },
  {
    title: "Capability that fits",
    description:
      "We shape the right level of cloud, DevOps, and engineering support for your current stage.",
  },
  {
    title: "Progress you can measure",
    description:
      "We focus on practical improvements that create clearer operations and stronger technology outcomes.",
  },
];

export default function IndustriesPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#0F172A] px-6 py-16 sm:px-10 sm:py-20 lg:px-16">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_88%_20%,rgba(6,182,212,0.22),transparent_24%),radial-gradient(circle_at_75%_85%,rgba(37,99,235,0.4),transparent_30%)]"
        />

        <div className="mx-auto max-w-7xl">
          <Breadcrumb items={[{ label: "Industries" }]} />

          <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-end">
            <div>
              <p className="text-sm font-semibold tracking-[0.2em] text-cyan-400 uppercase">
                Industries
              </p>

              <h1 className="mt-5 max-w-4xl text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                Technology expertise shaped around your business context.
              </h1>
            </div>

            <p className="max-w-2xl text-lg leading-8 text-slate-300">
              Different industries face different pressures. Hyrops adapts its
              cloud, DevOps, and software engineering approach to what matters
              most in your environment.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-[0.2em] text-[#2563EB] uppercase">
              Built for your stage
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-[#0F172A] sm:text-5xl">
              The right technology foundation for the work ahead.
            </h2>
          </div>

          <div className="mt-14 grid gap-5 lg:grid-cols-2">
            {industries.map((industry) => (
              <article
                key={industry.number}
                className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/10 sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#2563EB]">
                    {industry.number}
                  </span>

                  <span className="h-px w-12 bg-slate-200 transition duration-300 group-hover:w-20 group-hover:bg-cyan-400" />
                </div>

                <h2 className="mt-10 text-3xl font-semibold tracking-tight text-[#0F172A]">
                  {industry.title}
                </h2>

                <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
                  {industry.description}
                </p>

                <div className="mt-8 flex flex-wrap gap-2">
                  {industry.focus.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 border-b border-slate-200 pb-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p className="text-sm font-semibold tracking-[0.2em] text-[#2563EB] uppercase">
                How we engage
              </p>

              <h2 className="mt-4 text-4xl font-semibold tracking-tight text-[#0F172A] sm:text-5xl">
                One standard of engineering. A tailored approach for every client.
              </h2>
            </div>

            <p className="max-w-2xl text-lg leading-8 text-slate-600">
              We do not force a standard delivery model onto every business.
              Instead, we match the engagement to your team, systems, and
              ambitions.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {engagementBenefits.map((benefit, index) => (
              <article
                key={benefit.title}
                className="rounded-2xl bg-[#0F172A] p-7 text-white"
              >
                <span className="text-sm font-semibold text-cyan-400">
                  0{index + 1}
                </span>

                <h3 className="mt-10 text-2xl font-semibold tracking-tight">
                  {benefit.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-300">
                  {benefit.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <CTA
            eyebrow="Your business, your context"
            title="Let’s build a technology plan that fits the way you work."
            description="Speak with Hyrops about the cloud, DevOps, or software challenges most important to your organization."
            primaryLabel="Talk to Hyrops"
            primaryHref="/contact"
            secondaryLabel="Explore Services"
            secondaryHref="/services"
          />
        </div>
      </section>
    </>
  );
}