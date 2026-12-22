import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Breadcrumb, { type BreadcrumbItem } from "@/components/Breadcrumb";
import WhatsAppButton from "@/components/WhatsAppButton";
import AppScene from "@/components/scenes/AppScene";
import CrmScene from "@/components/scenes/CrmScene";
import EventScene from "@/components/scenes/EventScene";
import MarketingScene from "@/components/scenes/MarketingScene";
import WebsiteScene from "@/components/scenes/WebsiteScene";

export type Division = "website" | "app" | "crm" | "marketing" | "events";

const divisionStyles: Record<Division, { surface: string; button: string; Scene: React.ComponentType }> = {
  website: { surface: "bg-brand text-white", button: "bg-marigold text-navy", Scene: WebsiteScene },
  app: { surface: "bg-navy text-white", button: "bg-sky text-navy", Scene: AppScene },
  crm: { surface: "bg-sky text-navy", button: "bg-navy text-white", Scene: CrmScene },
  marketing: { surface: "bg-marigold text-navy", button: "bg-navy text-white", Scene: MarketingScene },
  events: { surface: "bg-navy text-white", button: "bg-marigold text-navy", Scene: EventScene },
};

interface DivisionHeroProps {
  division: Division;
  breadcrumb: BreadcrumbItem[];
  title: string;
  description: string;
  price: string;
  actionLabel: string;
  actionHref: string;
  whatsAppMessage?: string;
  whatsAppService?: string;
}

export default function DivisionHero({
  division,
  breadcrumb,
  title,
  description,
  price,
  actionLabel,
  actionHref,
  whatsAppMessage,
  whatsAppService,
}: DivisionHeroProps) {
  const { surface, button, Scene } = divisionStyles[division];

  return (
    <section className={`overflow-hidden px-4 pb-16 pt-8 sm:px-6 sm:pb-20 lg:px-8 ${surface}`}>
      <div className="mx-auto max-w-7xl">
        <Breadcrumb items={breadcrumb} inheritColor />
        <div className="mt-4 grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h1 className="text-balance text-4xl font-extrabold leading-[1.04] tracking-tight sm:text-5xl xl:text-6xl">
              {title}
            </h1>
            <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed">{description}</p>
            <p className="mt-5 font-display text-2xl font-extrabold tabular-nums">{price}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href={actionHref}
                className={`inline-flex min-h-13 items-center gap-2 rounded-full px-7 text-base font-bold transition-transform hover:-translate-y-0.5 ${button}`}
              >
                {actionLabel}
                <ArrowRight className="size-5" aria-hidden="true" />
              </Link>
              <WhatsAppButton
                message={whatsAppMessage}
                service={whatsAppService}
                label="Chat on WhatsApp"
                variant="light"
              />
            </div>
          </div>
          <Scene />
        </div>
      </div>
    </section>
  );
}
