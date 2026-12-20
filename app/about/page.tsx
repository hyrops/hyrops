import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";
import { whyChooseHyropsItems, workflowSteps } from "@/lib/solutionsData";
import { coreDivisions } from "@/lib/servicesData";
import { contactConfig } from "@/config/contactConfig";

export const metadata: Metadata = {
  title: "About HYROPS – Your Complete Digital Growth Partner",
  description:
    "Learn about HYROPS, based in Kerala, India. We deliver affordable websites, mobile apps, custom software, digital marketing, and Cloud & DevOps engineering for local businesses and global teams.",
  alternates: { canonical: "/about" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  mainEntity: {
    "@type": "Organization",
    name: "HYROPS",
    url: contactConfig.websiteUrl,
    description:
      "Your Complete Digital Growth Partner providing Web & Mobile Development, Custom Software Development, Digital Marketing, and Cloud & DevOps Services.",
  },
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="bg-[#10233F] px-4 py-16 text-white sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <Breadcrumb items={[{ label: "About" }]} />
          <div className="mt-8 max-w-3xl">
            <p className="text-sm font-semibold text-[#10B981]">About HYROPS</p>
            <h1 className="mt-3 text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-tight tracking-tight text-balance">
              Your Complete Digital Growth Partner.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              HYROPS is an IT services and digital solutions company focused on practical, accessible technology. Based in Kerala, India, we serve local businesses across Kerala, growing companies across India, and international teams looking for software, cloud, and DevOps engineering.
            </p>
          </div>
        </div>
      </section>

      {/* Two Audiences, One Partner */}
      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-200/70">
        <div className="mx-auto max-w-7xl grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-7">
            <p className="text-xs font-semibold text-[#2563EB]">
              For Small &amp; Local Businesses
            </p>
            <h2 className="mt-2 text-2xl font-bold text-[#10233F]">
              Affordable Digital Foundations
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              From a neighborhood grocery shop or supermarket needing a clear online catalogue and WhatsApp ordering to clinics and restaurants seeking better local visibility, we keep scope transparent and pricing realistic.
            </p>
            <Link
              href="/pricing"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#10233F]"
            >
              <span>View Starter Packages</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-7">
            <p className="text-xs font-semibold text-[#10B981]">
              For Startups &amp; Enterprises
            </p>
            <h2 className="mt-2 text-2xl font-bold text-[#10233F]">
              Custom Software, Cloud &amp; DevOps
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              For software teams and growing organizations, we deliver custom CRM/ERP systems, AI-powered workflows, Azure and AWS architecture, automated CI/CD pipelines, Kubernetes orchestration, and Infrastructure as Code.
            </p>
            <Link
              href="/services/cloud-devops"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#10233F]"
            >
              <span>Explore Cloud &amp; DevOps</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Four Divisions Overview */}
      <section className="bg-[#F8FAFC] py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-200/70">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold text-[#10233F] sm:text-3xl">
            What We Do
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {coreDivisions.map((div) => (
              <div
                key={div.id}
                className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <span className="font-mono text-xs font-semibold text-[#2563EB]">
                  {div.number}
                </span>
                <h3 className="mt-2 text-lg font-bold text-[#10233F]">
                  {div.title}
                </h3>
                <ul className="mt-3 space-y-1.5 text-xs text-slate-600">
                  {div.services.slice(0, 5).map((s) => (
                    <li key={s} className="flex items-center gap-2">
                      <Check className="size-3.5 text-[#10B981] shrink-0" aria-hidden="true" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Principles / Why HYROPS */}
      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-200/70">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold text-[#10233F] sm:text-3xl">
            Why Businesses Work With HYROPS
          </h2>
          <div className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {whyChooseHyropsItems.map((item, idx) => (
              <div key={item.title} className="border-t border-slate-200 pt-5">
                <span className="font-mono text-xs font-semibold text-[#2563EB]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-base font-bold text-[#10233F]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section className="bg-[#F8FAFC] py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold text-[#10233F] sm:text-3xl">
            How We Work
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {workflowSteps.map((st) => (
              <div
                key={st.step}
                className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <span className="font-mono text-xl font-bold text-[#2563EB]">
                  {st.step}
                </span>
                <h3 className="mt-3 text-base font-bold text-[#10233F]">
                  {st.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">{st.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <CTA
            eyebrow="Start a Conversation"
            title="Let's build the right digital solution for your business."
            description="Reach out for a straightforward discussion on scope, timeline, and budget."
            primaryLabel="Contact HYROPS"
            primaryHref="/contact"
            showWhatsApp
          />
        </div>
      </section>
    </>
  );
}
