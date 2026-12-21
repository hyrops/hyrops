import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Home } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found | HYROPS",
  description: "The requested page could not be found on HYROPS.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <section className="bg-[#F8F9FC] py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#635BFF]">
          Error 404
        </p>
        <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#111827] sm:text-5xl">
          We couldn&apos;t find that page.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#64748B]">
          The link may have moved or been mistyped. Explore our core services, pricing packages,
          or get in touch directly.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-[#635BFF] px-6 py-3 text-sm font-semibold text-white hover:bg-[#4F46E5] transition-colors"
          >
            <Home className="size-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-5 py-3 text-sm font-semibold text-[#111827] hover:border-[#635BFF]/40 transition-colors"
          >
            <span>Browse Services</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <nav
          aria-label="Helpful links"
          className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-semibold text-[#64748B]"
        >
          <Link href="/pricing" className="hover:text-[#635BFF]">Pricing</Link>
          <Link href="/solutions" className="hover:text-[#635BFF]">Industry Solutions</Link>
          <Link href="/portfolio" className="hover:text-[#635BFF]">Demo Portfolio</Link>
          <Link href="/blog" className="hover:text-[#635BFF]">Guides &amp; Blog</Link>
          <Link href="/contact" className="hover:text-[#635BFF]">Contact</Link>
        </nav>
      </div>
    </section>
  );
}
