"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { buildWhatsAppUrl } from "@/config/contactConfig";

export default function FloatingWhatsApp() {
  const pathname = usePathname();
  const contextText =
    pathname && pathname !== "/"
      ? `Hello HYROPS, I am visiting ${pathname} and would like to enquire about your services.`
      : "Hello HYROPS, I would like to discuss a website, app, marketing, or software requirement.";

  const whatsappUrl = buildWhatsAppUrl(contextText);

  const classes =
    "fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#10B981] px-4 py-3 text-sm font-semibold text-white shadow-lg transition-transform duration-150 hover:scale-105 hover:bg-[#059669] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2";

  if (whatsappUrl) {
    return (
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact HYROPS on WhatsApp"
        className={classes}
      >
        <MessageCircle className="size-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
      </a>
    );
  }

  return (
    <Link
      href="/contact"
      aria-label="Contact HYROPS for project enquiry"
      className={classes}
    >
      <MessageCircle className="size-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline whitespace-nowrap">Chat / Enquire</span>
    </Link>
  );
}
