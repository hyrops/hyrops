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
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#09091B] px-6 py-16 sm:px-12 sm:py-20 lg:px-16 text-center shadow-2xl shadow-[#09091B]/20 border border-white/10">
        <div
          className="pointer-events-none absolute -top-28 -left-24 h-96 w-96 rounded-full opacity-40 blur-3xl"
          style={{ background: "radial-gradient(circle, #632BDB 0%, transparent 70%)" }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-28 -right-24 h-96 w-96 rounded-full opacity-30 blur-3xl"
          style={{ background: "radial-gradient(circle, #438BFF 0%, transparent 70%)" }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-64 w-[65%] rounded-full opacity-15 blur-3xl"
          style={{ background: "radial-gradient(circle, #F4D9F3 0%, transparent 70%)" }}
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-2xl">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl text-balance">
            {title}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            {description}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href={primaryHref}
              className="inline-flex items-center gap-2 rounded-xl bg-[#632BDB] px-6.5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#632BDB]/30 transition-all hover:bg-[#7A45E8] hover:-translate-y-0.5"
            >
              <span>{primaryLabel}</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>

            {showWhatsApp && (
              <WhatsAppButton
                service={whatsAppService}
                label="Chat on WhatsApp"
                variant="primary"
                className="px-6.5 py-3.5"
              />
            )}

            {secondaryLabel && secondaryHref && (
              <Link
                href={secondaryHref}
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/12"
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
