import React from "react";
import {
  buildWhatsAppUrl,
  getWhatsAppPresetMessage,
} from "@/config/contactConfig";

export function WhatsAppIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.88 11.88 0 0 0 5.76 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.46-8.42Zm-8.46 18.33h-.01a9.89 9.89 0 0 1-5.04-1.38l-.36-.21-3.73.98.99-3.64-.24-.37a9.86 9.86 0 0 1-1.51-5.27c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.46-4.44 9.89-9.9 9.89Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.21 5.08 4.5.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

export type WhatsAppButtonVariant =
  | "primary"
  | "outline"
  | "link"
  | "compact"
  | "icon";

interface WhatsAppButtonProps {
  message?: string;
  service?: string;
  label?: string;
  variant?: WhatsAppButtonVariant;
  className?: string;
  ariaLabel?: string;
  showIcon?: boolean;
  iconClassName?: string;
}

const variantClasses: Record<WhatsAppButtonVariant, string> = {
  primary:
    "inline-flex items-center justify-center gap-2 rounded-xl bg-[#1FAF54] px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-[#1FAF54]/25 transition-all hover:bg-[#189446] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2",
  outline:
    "inline-flex items-center justify-center gap-2 rounded-xl border border-[#1FAF54]/35 bg-[#25D366]/[0.07] px-4 py-2.5 text-sm font-semibold text-[#137A3A] transition-colors hover:border-[#1FAF54]/60 hover:bg-[#25D366]/[0.14] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2",
  compact:
    "inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#1FAF54]/30 bg-[#25D366]/[0.06] px-3.5 py-2 text-xs font-semibold text-[#137A3A] transition-colors hover:border-[#1FAF54]/60 hover:bg-[#25D366]/[0.13] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2",
  link:
    "inline-flex items-center gap-1.5 text-sm font-semibold text-[#137A3A] transition-colors hover:text-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] rounded-md",
  icon:
    "inline-flex items-center justify-center rounded-full bg-[#1FAF54] p-2 text-white transition-all hover:bg-[#189446] hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2",
};

export default function WhatsAppButton({
  message,
  service,
  label = "Chat on WhatsApp",
  variant = "primary",
  className = "",
  ariaLabel,
  showIcon = true,
  iconClassName = "size-4 shrink-0",
}: WhatsAppButtonProps) {
  const finalMessage = message ?? getWhatsAppPresetMessage(service);
  const href = buildWhatsAppUrl(finalMessage);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel ?? (variant === "icon" ? "Chat with HYROPS on WhatsApp" : undefined)}
      className={`${variantClasses[variant]} ${className}`.trim()}
    >
      {showIcon && <WhatsAppIcon className={iconClassName} />}
      {variant !== "icon" && <span>{label}</span>}
    </a>
  );
}
