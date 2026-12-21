"use client";

import React from "react";
import {
  buildWhatsAppUrl,
  WHATSAPP_DISPLAY_NUMBER,
  WHATSAPP_MESSAGES,
} from "@/config/contactConfig";
import { WhatsAppIcon } from "@/components/WhatsAppButton";

export default function FloatingWhatsApp() {
  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.general);

  return (
    <div className="fixed bottom-5 right-5 z-40">
      <span
        className="whatsapp-pulse-ring pointer-events-none absolute inset-0 rounded-full bg-[#25D366]"
        aria-hidden="true"
      />
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with HYROPS on WhatsApp"
        title={`Chat with HYROPS on WhatsApp (${WHATSAPP_DISPLAY_NUMBER})`}
        className="relative inline-flex items-center justify-center gap-2 rounded-full bg-[#1FAF54] size-13 sm:h-12 sm:w-auto sm:px-4.5 text-sm font-bold text-white shadow-xl shadow-[#101426]/25 transition-all hover:bg-[#189446] hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
      >
        <WhatsAppIcon className="size-6 sm:size-5 shrink-0" />
        <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
      </a>
    </div>
  );
}
