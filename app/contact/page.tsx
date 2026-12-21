import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import ContactFormWithQuery from "@/components/ContactFormWithQuery";
import WhatsAppButton from "@/components/WhatsAppButton";
import { contactConfig, WHATSAPP_MESSAGES } from "@/config/contactConfig";

export const metadata: Metadata = {
  title: "Contact HYROPS | Business, Event Website & Technology Enquiries",
  description:
    "Contact HYROPS in Thiruvananthapuram, Kerala for business websites (₹6,999+), e-commerce stores (₹14,999+), mobile apps (₹15,000+), CRM software, digital marketing (₹3,999/mo+), and event websites (₹999+).",
  alternates: { canonical: `${contactConfig.websiteUrl}/contact` },
};

export default function ContactPage() {
  const office = contactConfig.offices[0];

  return (
    <div className="bg-[#FAF9FF]">
      <section className="border-b border-[#E6E3F2] bg-white pt-10 pb-14 sm:pt-14 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Contact" }]} />
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#632BDB]">
            Get In Touch
          </p>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#0F1021] sm:text-5xl">
            Tell us about your project or celebration.
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#5C5F7A] sm:text-lg">
            Whether you need a business website, an event invitation link, or custom engineering,
            reach out via form, email, or our official WhatsApp number.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="rounded-3xl border border-[#E6E3F2] bg-white p-8 text-sm text-[#5C5F7A]">
                  Loading enquiry form...
                </div>
              }
            >
              <ContactFormWithQuery />
            </Suspense>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl border border-[#E6E3F2] bg-white p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#0F1021]">Direct Contact Details</h2>
              <div className="space-y-3 text-sm">
                <a href={`mailto:${contactConfig.emails.info}`} className="flex items-center gap-3 text-[#0F1021] hover:text-[#632BDB]">
                  <Mail className="size-4 text-[#632BDB] shrink-0" aria-hidden="true" />
                  <span>{contactConfig.emails.info}</span>
                </a>
                <a href={`mailto:${contactConfig.emails.sales}`} className="flex items-center gap-3 text-[#5C5F7A] hover:text-[#632BDB]">
                  <Mail className="size-4 text-[#632BDB] shrink-0" aria-hidden="true" />
                  <span>Sales: {contactConfig.emails.sales}</span>
                </a>
                {contactConfig.phoneNumbers.primary && (
                  <a href={`tel:${contactConfig.phoneNumbers.primary.replace(/\s+/g, "")}`} className="flex items-center gap-3 text-[#0F1021] hover:text-[#632BDB] tabular-nums">
                    <Phone className="size-4 text-[#632BDB] shrink-0" aria-hidden="true" />
                    <span>{contactConfig.phoneNumbers.primary}</span>
                  </a>
                )}
              </div>
              <div className="border-t border-[#E6E3F2] pt-4 space-y-2.5">
                <p className="text-xs font-mono uppercase tracking-wider text-[#5C5F7A]">Official Business WhatsApp</p>
                <WhatsAppButton
                  message={WHATSAPP_MESSAGES.general}
                  label={`Chat on WhatsApp (${contactConfig.phoneNumbers.whatsappDisplay})`}
                  variant="primary"
                  className="w-full"
                />
              </div>
            </div>

            {office && (
              <div className="rounded-3xl border border-[#E6E3F2] bg-white p-6 flex items-start gap-3">
                <MapPin className="size-5 text-[#632BDB] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-base font-bold text-[#0F1021]">Office Location</h3>
                  <p className="mt-1 text-sm text-[#5C5F7A]">
                    {office.officeName}<br />
                    {office.address}<br />
                    {office.city}, {office.region} {office.postalCode}, {office.country}
                  </p>
                </div>
              </div>
            )}

            <div className="rounded-3xl border border-[#E6E3F2] bg-white p-6 flex items-start gap-3">
              <Clock className="size-5 text-[#632BDB] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="font-display text-base font-bold text-[#0F1021]">Consultation Hours</h3>
                <p className="mt-1 text-sm text-[#5C5F7A]">{contactConfig.businessHours.consultations}</p>
                <p className="mt-1 text-xs text-[#5C5F7A]">{contactConfig.businessHours.timezones}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
