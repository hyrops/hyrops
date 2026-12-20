"use client";

import { useSearchParams } from "next/navigation";
import ContactForm from "@/components/ContactForm";

export default function ContactFormWithQuery() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service") || "";
  return <ContactForm key={serviceParam} defaultService={serviceParam} />;
}
