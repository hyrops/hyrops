import type { Metadata } from "next";

import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Contact Hyrops",
  description:
    "Contact Hyrops IT Services to discuss cloud solutions, Azure DevOps, website development, application development, or managed services.",
};

const conversationTopics = [
  "Cloud modernization or migration",
  "DevOps and delivery automation",
  "Website or application development",
  "Managed technology services",
];

export default function ContactPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#0F172A] px-6 py-16 sm:px-10 sm:py-20 lg:px-16">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_88%_18%,rgba(37,99,235,0.42),transparent_26%),radial-gradient(circle_at_14%_85%,rgba(6,182,212,0.18),transparent_28%)]"
        />

        <div className="mx-auto max-w-7xl">
          <Breadcrumb items={[{ label: "Contact" }]} />

          <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-end">
            <div>
              <p className="text-sm font-semibold tracking-[0.2em] text-cyan-400 uppercase">
                Contact Hyrops
              </p>

              <h1 className="mt-5 max-w-4xl text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                Let&apos;s turn your next technology challenge into progress.
              </h1>
            </div>

            <p className="max-w-2xl text-lg leading-8 text-slate-300">
              Tell us what you are working toward. We&apos;ll help you explore
              the practical next step for your cloud, DevOps, or software
              engineering needs.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <aside>
            <p className="text-sm font-semibold tracking-[0.2em] text-[#2563EB] uppercase">
              Start a conversation
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-[#0F172A]">
              The right conversation can create the right direction.
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Whether you have a defined project, a complex delivery challenge,
              or an early idea, our team is ready to understand your context.
            </p>

            <div className="mt-10 rounded-2xl bg-slate-50 p-7">
              <p className="text-sm font-semibold text-[#0F172A]">
                Common conversation topics
              </p>

              <ul className="mt-5 space-y-4">
                {conversationTopics.map((topic) => (
                  <li
                    key={topic}
                    className="flex items-start gap-3 text-sm leading-6 text-slate-600"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan-400"
                    />

                    {topic}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-l-2 border-cyan-400 pl-5">
              <p className="text-sm font-medium text-slate-500">
                Prefer email?
              </p>

              <a
                href="mailto:hello@hyrops.com"
                className="mt-2 inline-flex text-lg font-semibold text-[#2563EB] transition hover:text-cyan-600 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              >
                hello@hyrops.com
              </a>
            </div>
          </aside>

          <form
            action="#"
            method="post"
            className="rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8 lg:p-10"
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="text-sm font-semibold text-[#0F172A]"
                >
                  Name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Your name"
                  className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-[#0F172A] outline-none transition placeholder:text-slate-400 focus:border-[#2563EB] focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="text-sm font-semibold text-[#0F172A]"
                >
                  Work email
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@company.com"
                  className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-[#0F172A] outline-none transition placeholder:text-slate-400 focus:border-[#2563EB] focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="company"
                  className="text-sm font-semibold text-[#0F172A]"
                >
                  Company
                </label>

                <input
                  id="company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  placeholder="Your company"
                  className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-[#0F172A] outline-none transition placeholder:text-slate-400 focus:border-[#2563EB] focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="text-sm font-semibold text-[#0F172A]"
                >
                  Phone
                </label>

                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+91 00000 00000"
                  className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-[#0F172A] outline-none transition placeholder:text-slate-400 focus:border-[#2563EB] focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            <div className="mt-6">
              <label
                htmlFor="message"
                className="text-sm font-semibold text-[#0F172A]"
              >
                How can we help?
              </label>

              <textarea
                id="message"
                name="message"
                rows={6}
                required
                placeholder="Tell us about your project, technology goals, or current challenge..."
                className="mt-2 w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 text-[#0F172A] outline-none transition placeholder:text-slate-400 focus:border-[#2563EB] focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <button
              type="submit"
              className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-[#2563EB] px-6 py-4 text-sm font-semibold text-white transition duration-300 hover:bg-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:ring-offset-2"
            >
              Send Message
              <span aria-hidden="true" className="ml-3 text-lg">
                →
              </span>
            </button>

            <p className="mt-5 text-center text-xs leading-5 text-slate-500">
              By submitting this form, you agree to be contacted by Hyrops IT
              Services regarding your enquiry.
            </p>
          </form>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <CTA
            eyebrow="Explore before you contact us"
            title="Not sure where to begin?"
            description="Explore our services and solutions to see how Hyrops can support your next technology initiative."
            primaryLabel="View Services"
            primaryHref="/services"
            secondaryLabel="Explore Solutions"
            secondaryHref="/solutions"
            variant="light"
          />
        </div>
      </section>
    </>
  );
}