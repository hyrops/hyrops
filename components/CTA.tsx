import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import WhatsAppButton from "@/components/WhatsAppButton";
import { ScrollReveal } from "@/components/MotionPrimitives";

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
  primaryLabel = "Start your project",
  primaryHref = "/contact",
  secondaryLabel,
  secondaryHref,
  showWhatsApp = true,
  whatsAppService,
}: CTAProps) {
  return (
    <section className="bg-marigold px-4 py-20 text-navy sm:px-6 sm:py-24 lg:px-8">
      <ScrollReveal className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-balance text-4xl font-extrabold leading-[1.04] tracking-tight sm:text-6xl">
            {title}
          </h2>
          <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed">{description}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href={primaryHref}
            className="inline-flex min-h-13 items-center gap-2 rounded-full bg-navy px-7 text-base font-bold text-white transition-transform hover:-translate-y-0.5"
          >
            {primaryLabel}
            <ArrowRight className="size-5" aria-hidden="true" />
          </Link>
          {showWhatsApp && (
            <WhatsAppButton service={whatsAppService} label="Chat on WhatsApp" variant="light" />
          )}
          {secondaryLabel && secondaryHref && (
            <Link
              href={secondaryHref}
              className="inline-flex min-h-13 items-center rounded-full border-2 border-navy px-7 text-base font-bold transition-colors hover:bg-navy hover:text-white"
            >
              {secondaryLabel}
            </Link>
          )}
        </div>
      </ScrollReveal>
    </section>
  );
}
