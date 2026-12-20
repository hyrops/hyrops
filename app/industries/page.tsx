import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";
import { businessCategories } from "@/lib/solutionsData";

export const metadata: Metadata = {
  title: "Industries We Serve – Retail, Healthcare, Education & IT",
  description:
    "HYROPS builds websites, mobile apps, custom software, digital marketing, and cloud solutions for retail, supermarkets, hospitality, healthcare, education, startups, and IT companies.",
  alternates: { canonical: "/industries" },
};

const technologyIndustries = [
  {
    title: "Startups & SaaS Products",
    description:
      "MVP web applications, customer portals, CI/CD pipelines, and scalable Azure/AWS deployment foundations.",
    href: "/services/custom-software-development",
  },
  {
    title: "IT & Software Engineering Teams",
    description:
      "Azure DevOps automation, Terraform Infrastructure as Code, Kubernetes orchestration, and DevOps support options.",
    href: "/services/cloud-devops",
  },
  {
    title: "Real Estate & Property Firms",
    description:
      "Project showcase websites, enquiry capture forms, Google Ads management, and local visibility campaigns.",
    href: "/services/digital-marketing",
  },
];

export default function IndustriesPage() {
  return (
    <>
      <section className="bg-[#10233F] px-4 py-16 text-white sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <Breadcrumb items={[{ label: "Industries" }]} />
          <div className="mt-8 max-w-3xl">
            <p className="text-sm font-semibold text-[#10B981]">Industries</p>
            <h1 className="mt-3 text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-tight tracking-tight text-balance">
              Supporting Local Businesses &amp; Technology Teams
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Practical digital setups across neighborhood retail, hospitality, healthcare, education, and software companies.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-200/70">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold text-[#10233F] sm:text-3xl">
            Local &amp; Commercial Businesses
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {businessCategories.map((cat) => (
              <Link
                key={cat.id}
                href={cat.href}
                className="group rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-[#2563EB]"
              >
                <h3 className="text-lg font-bold text-[#10233F] group-hover:text-[#2563EB]">
                  {cat.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{cat.description}</p>
                <p className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB]">
                  <span>View Solution</span>
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold text-[#10233F] sm:text-3xl">
            Technology &amp; Growth Sectors
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {technologyIndustries.map((ind) => (
              <div
                key={ind.title}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6"
              >
                <div>
                  <h3 className="text-lg font-bold text-[#10233F]">{ind.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{ind.description}</p>
                </div>
                <Link
                  href={ind.href}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#10233F]"
                >
                  <Check className="size-4 text-[#10B981]" aria-hidden="true" />
                  <span>Explore Services</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <CTA
            eyebrow="Work Together"
            title="Looking for solutions tailored to your industry?"
            description="Reach out to HYROPS with your goals and we will outline a clear starting plan."
            primaryLabel="Start Your Project"
            primaryHref="/contact"
            secondaryLabel="Explore Solutions"
            secondaryHref="/solutions"
          />
        </div>
      </section>
    </>
  );
}
