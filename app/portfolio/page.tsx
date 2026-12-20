import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";
import PortfolioGrid from "@/components/PortfolioGrid";

export const metadata: Metadata = {
  title: "Portfolio – Demo Projects & Digital Showcase",
  description:
    "Browse HYROPS demonstration projects across business websites, e-commerce stores, mobile applications, and custom software dashboards.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <section className="bg-[#10233F] px-4 py-16 text-white sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <Breadcrumb items={[{ label: "Portfolio" }]} />
          <div className="mt-8 max-w-3xl">
            <p className="text-sm font-semibold text-[#10B981]">
              Portfolio &amp; Concepts
            </p>
            <h1 className="mt-3 text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-tight tracking-tight text-balance">
              Demonstration Projects
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Explore design and workflow demonstrations across websites, e-commerce, mobile apps, and custom software. All listed entries are clearly labelled demonstration projects — not past client engagements.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <PortfolioGrid showAllFilters />
        </div>
      </section>

      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <CTA
            eyebrow="Build Your Project"
            title="Want a website or app tailored to your business?"
            description="Let's discuss your pages, catalogue, or custom features and prepare a transparent proposal."
            primaryLabel="Start Your Project"
            primaryHref="/contact"
            showWhatsApp
            whatsAppMessage="Hello HYROPS, I saw your demo portfolio and would like to discuss a similar project."
          />
        </div>
      </section>
    </>
  );
}
