import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";
import BlogFilter from "@/components/BlogFilter";

export const metadata: Metadata = {
  title: "Blog & Guides – Websites, Marketing, Software & Cloud",
  description:
    "Practical guides from HYROPS covering affordable websites in Kerala, supermarket WhatsApp ordering, local SEO, custom CRM software, and Azure DevOps.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <section className="bg-[#10233F] px-4 py-16 text-white sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <Breadcrumb items={[{ label: "Blog" }]} />
          <div className="mt-8 max-w-3xl">
            <p className="text-sm font-semibold text-[#10B981]">
              Guides &amp; Insights
            </p>
            <h1 className="mt-3 text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-tight tracking-tight text-balance">
              Practical Articles for Business Owners &amp; Engineering Teams
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Straightforward checklists and technical notes covering websites, local SEO, custom software, and cloud delivery.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <BlogFilter />
        </div>
      </section>

      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <CTA
            eyebrow="Have a Question?"
            title="Need guidance on your specific requirement?"
            description="Send us a brief note about your website, marketing, software, or cloud goals."
            primaryLabel="Contact HYROPS"
            primaryHref="/contact"
            secondaryLabel="View Services"
            secondaryHref="/services"
          />
        </div>
      </section>
    </>
  );
}
