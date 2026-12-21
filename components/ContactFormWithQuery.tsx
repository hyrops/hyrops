"use client";

import { useSearchParams } from "next/navigation";
import ContactForm from "@/components/ContactForm";

export default function ContactFormWithQuery() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service") || "";
  const templateParam = searchParams.get("template") || "";
  const packageParam = searchParams.get("package") || "";

  const prefillLines = [
    templateParam ? `Selected template: ${templateParam}` : "",
    packageParam ? `Preferred package: ${packageParam}` : "",
  ].filter(Boolean);

  const defaultBudget =
    packageParam.includes("₹999") || packageParam.includes("₹1,999")
      ? "₹999 – ₹1,999 (Basic / Premium Event Website)"
      : packageParam.includes("₹2,999")
      ? "₹2,000 – ₹2,999 (Luxury Event Website)"
      : "";

  return (
    <ContactForm
      key={`${serviceParam}-${templateParam}-${packageParam}`}
      defaultService={serviceParam}
      defaultBudget={defaultBudget}
      defaultMessage={prefillLines.length > 0 ? `${prefillLines.join("\n")}\n\n` : ""}
    />
  );
}
