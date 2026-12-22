import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import WhatsAppButton from "@/components/WhatsAppButton";
import HeroCollage from "@/components/scenes/HeroCollage";
import { WHATSAPP_MESSAGES } from "@/config/contactConfig";

export default function HeroSection() {
  return (
    <section className="overflow-hidden bg-brand px-4 pb-16 pt-10 text-white sm:px-6 sm:pb-20 lg:px-8 lg:pt-14">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-10">
        <div>
          <h1 className="text-balance text-5xl font-extrabold leading-none tracking-tight sm:text-6xl xl:text-7xl">
            Digital solutions in Kerala that make people{" "}
            <span className="text-marigold">look twice.</span>
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-white">
            HYROPS builds business websites, online stores, mobile apps and CRM software, runs your
            digital marketing, and turns weddings into invitations people actually open.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex min-h-13 items-center gap-2 rounded-full bg-marigold px-7 text-base font-bold text-navy transition-transform hover:-translate-y-0.5"
            >
              Start your project
              <ArrowRight className="size-5" aria-hidden="true" />
            </Link>
            <WhatsAppButton
              message={WHATSAPP_MESSAGES.general}
              label="Chat on WhatsApp"
              variant="light"
            />
          </div>
        </div>
        <HeroCollage />
      </div>
    </section>
  );
}
