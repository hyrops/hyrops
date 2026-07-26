import Link from "next/link";

type CTAProps = {
  eyebrow?: string;
  title: string;
  description: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  variant?: "dark" | "light";
};

export default function CTA({
  eyebrow = "Let’s work together",
  title,
  description,
  primaryLabel = "Book Consultation",
  primaryHref = "/contact",
  secondaryLabel,
  secondaryHref,
  variant = "dark",
}: CTAProps) {
  const isDark = variant === "dark";

  return (
    <section
      className={`relative isolate overflow-hidden rounded-3xl px-6 py-12 sm:px-10 sm:py-16 lg:px-14 ${
        isDark
          ? "bg-[#0F172A] text-white"
          : "border border-slate-200 bg-white text-[#0F172A]"
      }`}
    >
      {isDark && (
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_90%_15%,rgba(37,99,235,0.45),transparent_26%),radial-gradient(circle_at_72%_100%,rgba(6,182,212,0.2),transparent_30%)]"
        />
      )}

      <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="max-w-3xl">
          <p
            className={`text-sm font-semibold tracking-[0.2em] uppercase ${
              isDark ? "text-cyan-400" : "text-[#2563EB]"
            }`}
          >
            {eyebrow}
          </p>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            {title}
          </h2>

          <p
            className={`mt-5 max-w-2xl text-lg leading-8 ${
              isDark ? "text-slate-300" : "text-slate-600"
            }`}
          >
            {description}
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
          <Link
            href={primaryHref}
            className={`inline-flex items-center justify-center rounded-full px-6 py-3.5 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 ${
              isDark
                ? "bg-cyan-400 text-slate-950 hover:bg-cyan-300 focus:ring-offset-[#0F172A]"
                : "bg-[#2563EB] text-white hover:bg-[#0F172A] focus:ring-offset-white"
            }`}
          >
            {primaryLabel}
            <span aria-hidden="true" className="ml-3 text-lg">
              →
            </span>
          </Link>

          {secondaryLabel && secondaryHref && (
            <Link
              href={secondaryHref}
              className={`inline-flex items-center justify-center rounded-full border px-6 py-3.5 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 ${
                isDark
                  ? "border-white/25 text-white hover:border-cyan-300 hover:bg-white/10 focus:ring-offset-[#0F172A]"
                  : "border-slate-300 text-[#0F172A] hover:border-[#2563EB] hover:text-[#2563EB] focus:ring-offset-white"
              }`}
            >
              {secondaryLabel}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}