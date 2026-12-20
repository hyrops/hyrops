import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";
import { contactConfig } from "@/config/contactConfig";

export const metadata: Metadata = {
  title: "Careers at HYROPS",
  description:
    "Explore career opportunities with HYROPS across web & mobile development, custom software, digital marketing, and Cloud & DevOps.",
  alternates: { canonical: "/careers" },
};

const areas = [
  {
    title: "Web & Mobile Development",
    description: "Build responsive websites, e-commerce platforms, and mobile apps using modern frameworks.",
  },
  {
    title: "Custom Software Engineering",
    description: "Design CRM, ERP, inventory, billing, and API-driven web applications for growing businesses.",
  },
  {
    title: "Digital Marketing & SEO",
    description: "Plan local SEO, social media content, Google Business Profile optimization, and paid search campaigns.",
  },
  {
    title: "Cloud & DevOps",
    description: "Work with Microsoft Azure, AWS, Azure DevOps, Docker, Kubernetes, and Terraform.",
  },
];

export default function CareersPage() {
  return (
    <>
      <section className="bg-[#10233F] px-4 py-16 text-white sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <Breadcrumb items={[{ label: "Careers" }]} />
          <div className="mt-8 max-w-3xl">
            <p className="text-sm font-semibold text-[#10B981]">Careers</p>
            <h1 className="mt-3 text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-tight tracking-tight text-balance">
              Grow With HYROPS
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              We welcome enquiries from developers, designers, digital marketers, and cloud engineers who value practical problem solving and clear communication.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold text-[#10233F] sm:text-3xl">
            Practice Areas
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {areas.map((area) => (
              <div
                key={area.title}
                className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <h3 className="text-base font-bold text-[#10233F]">{area.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{area.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-7 sm:p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-lg font-bold text-[#10233F]">
                Share Your Profile
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Send your resume and portfolio links to our careers email for upcoming openings.
              </p>
            </div>
            <a
              href={`mailto:${contactConfig.emails.careers}?subject=${encodeURIComponent(
                "Career Enquiry – HYROPS"
              )}`}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#10233F] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap hover:bg-[#2563EB]"
            >
              <span>{contactConfig.emails.careers}</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <CTA
            eyebrow="General Enquiries"
            title="Looking for digital services instead?"
            description="Explore our services, pricing packages, and business solutions."
            primaryLabel="View Services"
            primaryHref="/services"
            secondaryLabel="Contact Us"
            secondaryHref="/contact"
          />
        </div>
      </section>
    </>
  );
}
