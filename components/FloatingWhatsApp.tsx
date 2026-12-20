"use client";

import React from "react";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, getWhatsAppPresetMessage } from "@/config/contactConfig";

export default function FloatingWhatsApp() {
  const whatsappUrl = buildWhatsAppUrl(getWhatsAppPresetMessage());

  if (whatsappUrl) {
    return (
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with HYROPS on WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#00C2A8] px-4 py-3 text-sm font-bold text-[#101426] shadow-xl shadow-[#101426]/20 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C2A8] focus-visible:ring-offset-2"
      >
        <MessageCircle className="size-5" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    );
  }

  return (
    <Link
      href="/contact"
      aria-label="Start a project enquiry with HYROPS"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#635BFF] px-4 py-3 text-sm font-semibold text-white shadow-xl shadow-[#635BFF]/30 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF] focus-visible:ring-offset-2"
    >
      <MessageCircle className="size-5" aria-hidden="true" />
      <span className="hidden sm:inline">Enquire Now</span>
    </Link>
  );
}
