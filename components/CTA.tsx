import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import WhatsAppButton from "@/components/WhatsAppButton";

interface CTAProps {
  title: string;
  description: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  showWhatsApp?: boolean;
  whatsAppService?: string;
}

export default function CTA({
  title,
  description,
  primaryLabel = "Start Your Project",
  primaryHref = "/contact",
  secondaryLabel,
  secondaryHref,
  showWhatsApp = true,
  whatsAppService,
}: CTAProps) {
  return (
    <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#101426] px-6 py-14 sm:px-12 sm:py-16 lg:px-16 text-center shadow-2xl shadow-[#101426]/15">
        <div
          className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full opacity-30 blur-3xl"
          style={{ background: "radial-gradient(circle, #635BFF 0%, transparent 70%)" }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full opacity-25 blur-3xl"
          style={{ background: "radial-gradient(circle, #00C2A8 0%, transparent 70%)" }}
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-2xl">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl text-balance">
            {title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            {description}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href={primaryHref}
              className="inline-flex items-center gap-2 rounded-xl bg-[#635BFF] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#635BFF]/25 transition-all hover:bg-[#4F46E5] hover:-translate-y-0.5"
            >
              <span>{primaryLabel}</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>

            {showWhatsApp && (
              <WhatsAppButton
                service={whatsAppService}
                label="Chat on WhatsApp"
                variant="primary"
                className="px-6 py-3.5"
              />
            )}

            {secondaryLabel && secondaryHref && (
              <Link
                href={secondaryHref}
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                <span>{secondaryLabel}</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}