import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found | HYROPS",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="flex min-h-[65vh] items-center justify-center px-4 py-20 text-center">
      <div className="max-w-md">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#632BDB]">
          404 · Page Not Found
        </p>
        <h1 className="mt-3 font-display text-4xl font-extrabold text-[#0F1021]">
          We couldn&apos;t find that page.
        </h1>
        <p className="mt-3 text-sm text-[#5C5F7A]">
          Explore our Business Solutions, Event Websites, or Technology Solutions from the homepage.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#632BDB] px-5 py-3 text-sm font-semibold text-white hover:bg-[#5220C2]"
        >
          <span>Back to Home</span>
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
