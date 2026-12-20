import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/contactConfig";

type CTAProps = {
  eyebrow?: string;
  title: string;
  description: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  showWhatsApp?: boolean;
  whatsAppMessage?: string;
  variant?: "dark" | "light";
};

export default function CTA({
  eyebrow = "Ready to get started",
  title,
  description,
  primaryLabel = "Start Your Project",
  primaryHref = "/contact",
  secondaryLabel,
  secondaryHref,
  showWhatsApp = false,
  whatsAppMessage,
  variant = "dark",
}: CTAProps) {
  const isDark = variant === "dark";
  const whatsappUrl = showWhatsApp ? buildWhatsAppUrl(whatsAppMessage) : null;

  return (
    <section
      className={`rounded-2xl px-6 py-12 sm:px-10 sm:py-14 lg:px-12 ${
        isDark
          ? "bg-[#10233F] text-white"
          : "border border-slate-200 bg-white text-[#10233F]"
      }`}
    >
      <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
        <div className="max-w-2xl">
          <p
            className={`text-xs font-semibold tracking-wide ${
              isDark ? "text-[#10B981]" : "text-[#2563EB]"
            }`}
          >
            {eyebrow}
          </p>
          <h2 className="mt-2.5 text-2xl font-bold tracking-tight sm:text-3xl text-balance">
            {title}
          </h2>
          <p
            className={`mt-3 text-base leading-relaxed ${
              isDark ? "text-slate-300" : "text-slate-600"
            }`}
          >
            {description}
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row shrink-0">
          <Link
            href={primaryHref}
            className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 ${
              isDark
                ? "bg-[#2563EB] text-white hover:bg-blue-500 focus-visible:ring-offset-[#10233F]"
                : "bg-[#10233F] text-white hover:bg-[#2563EB] focus-visible:ring-offset-white"
            }`}
          >
            <span>{primaryLabel}</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>

          {showWhatsApp && whatsappUrl ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#10B981] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#059669] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              <span>Contact HYROPS on WhatsApp</span>
            </a>
          ) : showWhatsApp ? (
            <Link
              href="/contact"
              className={`inline-flex items-center justify-center gap-2 rounded-lg border px-5 py-3 text-sm font-semibold whitespace-nowrap transition-colors ${
                isDark
                  ? "border-white/25 text-white hover:bg-white/10"
                  : "border-slate-300 text-[#10233F] hover:border-[#2563EB] hover:text-[#2563EB]"
              }`}
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              <span>Contact HYROPS on WhatsApp</span>
            </Link>
          ) : secondaryLabel && secondaryHref ? (
            <Link
              href={secondaryHref}
              className={`inline-flex items-center justify-center rounded-lg border px-5 py-3 text-sm font-semibold whitespace-nowrap transition-colors ${
                isDark
                  ? "border-white/25 text-white hover:bg-white/10"
                  : "border-slate-300 text-[#10233F] hover:border-[#2563EB] hover:text-[#2563EB]"
              }`}
            >
              {secondaryLabel}
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}