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
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-brand">
          404 · Page Not Found
        </p>
        <h1 className="mt-3 font-display text-4xl font-extrabold text-foreground">
          We couldn&apos;t find that page.
        </h1>
        <p className="mt-3 text-sm text-muted">
          Explore our Business Solutions, Event Websites, or Technology Solutions from the homepage.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brand-hover"
        >
          <span>Back to Home</span>
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
