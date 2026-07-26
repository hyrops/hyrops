import type { Metadata } from "next";
import Link from "next/link";

import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Cloud, DevOps & Digital Engineering",
  description:
    "Hyrops IT Services helps businesses accelerate digital transformation through cloud solutions, DevOps automation, and modern software engineering.",
};

const serviceHighlights = [
  {
    number: "01",
    title: "Cloud Solutions",
    description:
      "Secure, scalable cloud foundations designed around your business priorities.",
    href: "/services",
  },
  {
    number: "02",
    title: "DevOps Enablement",
    description:
      "Reliable delivery systems that improve speed, visibility, and software quality.",
    href: "/services",
  },
  {
    number: "03",
    title: "Digital Engineering",
    description:
      "Modern websites and applications built for real business outcomes.",
    href: "/solutions",
  },
];

const capabilities = [
  "Cloud strategy and migration",
  "DevOps automation and platform engineering",
  "Web and application development",
  "Managed technology services",
];

export default function HomePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#0F172A] px-6 py-20 sm:px-10 sm:py-28 lg:px-16 lg:py-32">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_82%_24%,rgba(37,99,235,0.45),transparent_23%),radial-gradient(circle_at_76%_70%,rgba(6,182,212,0.25),transparent_28%),radial-gradient(circle_at_50%_100%,rgba(124,58,237,0.25),transparent_34%)]"
        />

        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold tracking-[0.22em] text-cyan-400 uppercase">
              Hyrops IT Services
            </p>

            <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Engineering digital excellence for ambitious businesses.
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
              Hyrops helps organizations modernize with secure cloud platforms,
              streamlined DevOps practices, and software engineered for
              sustainable growth.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-cyan-400 px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-[#0F172A]"
              >
                Book Consultation
                <span aria-hidden="true" className="ml-3 text-lg">
                  →
                </span>
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center justify-center rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-cyan-300 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-[#0F172A]"
              >
                Explore Services
              </Link>
            </div>
          </div>

          <div
            aria-label="Abstract cloud infrastructure illustration"
            className="relative mx-auto w-full max-w-xl"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 scale-110 rounded-full bg-cyan-400/15 blur-3xl"
            />

            <div className="relative aspect-square">
              <div className="absolute inset-[6%] rounded-full border border-cyan-200/20" />
              <div className="absolute inset-[18%] rounded-full border border-blue-300/25" />
              <div className="absolute inset-[30%] rounded-full border border-white/20" />

              <div className="absolute left-[8%] top-[28%] size-3 rounded-full bg-cyan-300 shadow-[0_0_25px_8px_rgba(103,232,249,0.5)]" />
              <div className="absolute right-[11%] top-[23%] size-4 rounded-full bg-blue-400 shadow-[0_0_30px_10px_rgba(96,165,250,0.45)]" />
              <div className="absolute bottom-[16%] left-[30%] size-3 rounded-full bg-violet-400 shadow-[0_0_25px_8px_rgba(167,139,250,0.45)]" />

              <div className="absolute inset-[24%] flex items-center justify-center rounded-[2rem] border border-white/15 bg-slate-950/45 shadow-2xl shadow-blue-950/70 backdrop-blur-md">
                <svg
                  viewBox="0 0 160 160"
                  role="img"
                  aria-label="Cloud and software engineering symbol"
                  className="size-36 text-cyan-300 sm:size-44"
                >
                  <path
                    d="M47 118h67c19 0 34-14 34-32 0-17-13-30-30-32C113 35 97 22 78 22c-21 0-39 15-43 35-14 2-25 14-25 29 0 18 16 32 37 32Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M54 86h52M64 68l16-14 16 14M64 104l16 14 16-14"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="4"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-16 grid max-w-7xl divide-y divide-white/10 border-y border-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="py-6 sm:px-8">
            <p className="text-sm font-semibold text-cyan-400">01</p>
            <p className="mt-2 text-sm font-medium text-slate-200">
              Cloud-first transformation
            </p>
          </div>

          <div className="py-6 sm:px-8">
            <p className="text-sm font-semibold text-cyan-400">02</p>
            <p className="mt-2 text-sm font-medium text-slate-200">
              Reliable software delivery
            </p>
          </div>

          <div className="py-6 sm:px-8">
            <p className="text-sm font-semibold text-cyan-400">03</p>
            <p className="mt-2 text-sm font-medium text-slate-200">
              Technology built for growth
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 border-b border-slate-200 pb-12 lg:grid-cols-[1fr_1.1fr] lg:items-end">
            <div>
              <p className="text-sm font-semibold tracking-[0.2em] text-[#2563EB] uppercase">
                What we do
              </p>

              <h2 className="mt-4 max-w-xl text-4xl font-semibold tracking-tight text-[#0F172A] sm:text-5xl">
                Technology capability with business purpose.
              </h2>
            </div>

            <p className="max-w-2xl text-lg leading-8 text-slate-600">
              We bring strategy, engineering, and delivery together to help
              your organization move from complex technology challenges to
              meaningful momentum.
            </p>
          </div>

          <div className="grid border-l border-t border-slate-200 sm:grid-cols-3">
            {serviceHighlights.map((service) => (
              <article
                key={service.number}
                className="group relative min-h-80 border-b border-r border-slate-200 bg-white p-7 transition duration-300 hover:z-10 hover:-translate-y-1 hover:border-transparent hover:bg-[#0F172A] hover:shadow-2xl hover:shadow-slate-900/20 sm:p-8"
              >
                <span className="text-sm font-semibold text-[#2563EB] transition group-hover:text-cyan-300">
                  {service.number}
                </span>

                <div className="absolute bottom-8 left-7 right-7 sm:left-8 sm:right-8">
                  <h3 className="text-2xl font-semibold tracking-tight text-[#0F172A] transition group-hover:text-white">
                    {service.title}
                  </h3>

                  <p className="mt-4 leading-7 text-slate-600 transition group-hover:text-slate-300">
                    {service.description}
                  </p>

                  <Link
                    href={service.href}
                    className="mt-6 inline-flex items-center text-sm font-semibold text-[#2563EB] transition hover:text-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 group-hover:text-cyan-300"
                  >
                    Learn more
                    <span aria-hidden="true" className="ml-2">
                      →
                    </span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center lg:gap-24">
          <div>
            <p className="text-sm font-semibold tracking-[0.2em] text-[#2563EB] uppercase">
              Why Hyrops
            </p>

            <h2 className="mt-4 max-w-xl text-4xl font-semibold tracking-tight text-[#0F172A] sm:text-5xl">
              The right technology decisions create lasting advantage.
            </h2>

            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">
              We work alongside your team to create practical solutions that
              respect your current environment while preparing your business
              for what comes next.
            </p>

            <Link
              href="/about"
              className="mt-9 inline-flex items-center rounded-full bg-[#0F172A] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:ring-offset-2"
            >
              About Hyrops
              <span aria-hidden="true" className="ml-3 text-lg">
                →
              </span>
            </Link>
          </div>

          <div className="rounded-3xl bg-[#0F172A] p-7 text-white shadow-2xl shadow-blue-950/20 sm:p-10">
            <p className="text-sm font-semibold tracking-[0.2em] text-cyan-400 uppercase">
              Our focus
            </p>

            <ul className="mt-8 divide-y divide-white/10">
              {capabilities.map((capability, index) => (
                <li
                  key={capability}
                  className="flex items-center gap-5 py-5 first:pt-0 last:pb-0"
                >
                  <span className="text-sm font-semibold text-cyan-400">
                    0{index + 1}
                  </span>

                  <span className="text-lg font-medium text-slate-100">
                    {capability}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <CTA
            eyebrow="Start your transformation"
            title="Ready to make technology a growth engine?"
            description="Bring your cloud, delivery, and software ambitions into one practical roadmap with Hyrops."
            secondaryLabel="Explore Solutions"
            secondaryHref="/solutions"
          />
        </div>
      </section>
    </>
  );
}