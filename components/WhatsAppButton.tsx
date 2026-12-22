"use client";

import React from "react";
import {
  buildWhatsAppUrl,
  getWhatsAppPresetMessage,
} from "@/config/contactConfig";
import { trackEvent } from "@/lib/analytics";

export function WhatsAppIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.84 11.84 0 0 0 5.7 1.45h.01c6.55 0 11.89-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.64-.24-.37a9.84 9.84 0 0 1-1.51-5.27c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 7c0 5.45-4.44 9.88-9.89 9.88Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.65-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

interface WhatsAppButtonProps {
  message?: string;
  service?: string;
  label?: string;
  variant?: "primary" | "light" | "compact" | "link" | "icon";
  className?: string;
  iconClassName?: string;
  ariaLabel?: string;
}

export default function WhatsAppButton({
  message,
  service,
  label = "Chat on WhatsApp",
  variant = "primary",
  className = "",
  iconClassName = "size-4 shrink-0",
  ariaLabel,
}: WhatsAppButtonProps) {
  const url = buildWhatsAppUrl(message || getWhatsAppPresetMessage(service));
  const handleClick = () => trackEvent("whatsapp_click", { service: service || "general" });

  if (variant === "icon") {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        aria-label={ariaLabel || label}
        className={`inline-flex items-center justify-center text-[#25D366] hover:text-white transition-colors ${className}`}
      >
        <WhatsAppIcon className={iconClassName} />
      </a>
    );
  }

  if (variant === "link") {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className={`inline-flex items-center gap-2 transition-colors ${className}`}
      >
        <WhatsAppIcon className={iconClassName} />
        <span>{label}</span>
      </a>
    );
  }

  if (variant === "compact") {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className={`inline-flex items-center justify-center gap-1.5 rounded-xl border border-whatsapp/30 bg-whatsapp/[0.08] px-3 py-1.5 text-xs font-semibold text-whatsapp transition-colors hover:bg-whatsapp hover:text-white whitespace-nowrap ${className}`}
      >
        <WhatsAppIcon className="size-3.5 shrink-0" />
        <span>{label}</span>
      </a>
    );
  }

  if (variant === "light") {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className={`inline-flex min-h-13 items-center gap-2 rounded-full bg-white px-7 text-base font-bold text-navy transition-transform hover:-translate-y-0.5 whitespace-nowrap ${className}`}
      >
        <WhatsAppIcon className="size-5 shrink-0 text-whatsapp" />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className={`inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-whatsapp-hover whitespace-nowrap ${className}`}
    >
      <WhatsAppIcon className={iconClassName} />
      <span>{label}</span>
    </a>
  );
}
