import Link from "next/link";
import { ArrowRight } from "lucide-react";
import MediaFrame from "@/components/MediaFrame";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#F8FAFC] to-[#F8FAFC] border-b border-slate-200/80">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-stretch">
          {/* Left Content Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-semibold text-[#2563EB]">
              Your Complete Digital Growth Partner
            </p>

            <h1 className="mt-4 text-[clamp(2.25rem,4vw,3.5rem)] font-extrabold leading-[1.1] tracking-tight text-[#10233F] text-balance">
              Everything Your Business Needs to Grow Digitally.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              From professional websites and mobile applications to digital marketing, custom software and cloud solutions — HYROPS helps businesses build, grow and succeed in the digital world.
            </p>

            {/* Clear Price Indicator */}
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
              <span className="font-bold text-[#10233F] tabular-nums">
                Business Websites Starting at ₹6,999
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="text-slate-600">
                Serving Kerala, India &amp; global teams
              </span>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#10233F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-[#10233F] whitespace-nowrap transition-colors hover:border-[#2563EB] hover:text-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                Get a Free Consultation
              </Link>
            </div>
          </div>

          {/* Right Multi-Device Hero Visual */}
          <div className="lg:col-span-6 flex items-stretch">
            <div className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <MediaFrame
                src="/images/hero-ecosystem.jpg"
                alt="Laptop displaying a modern business website, smartphone showing a business mobile application, and tablet showing a marketing analytics dashboard"
                title="HYROPS Web, Mobile, Marketing & Cloud Solutions"
                aspectClass="aspect-[16/10] lg:h-full lg:aspect-auto"
                priority
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Pillar Strip Below Hero Split */}
        <div className="mt-12 grid gap-4 border-t border-slate-200 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-1">
            <p className="text-sm font-bold text-[#10233F]">Web &amp; Mobile Apps</p>
            <p className="text-sm text-slate-600 tabular-nums">
              Websites from ₹6,999 · Apps from ₹15,000
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-sm font-bold text-[#10233F]">Custom Software</p>
            <p className="text-sm text-slate-600">CRM, ERP, billing &amp; inventory systems</p>
          </div>
          <div className="space-y-1">
            <p className="text-sm font-bold text-[#10233F]">Digital Marketing</p>
            <p className="text-sm text-slate-600">SEO, social media, Google Ads &amp; local SEO</p>
          </div>
          <div className="space-y-1">
            <p className="text-sm font-bold text-[#10233F]">Cloud &amp; DevOps</p>
            <p className="text-sm text-slate-600">Azure, AWS, CI/CD, Kubernetes &amp; Terraform</p>
          </div>
        </div>
      </div>
    </section>
  );
}
