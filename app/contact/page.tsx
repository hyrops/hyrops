import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import ContactFormWithQuery from "@/components/ContactFormWithQuery";
import WhatsAppButton from "@/components/WhatsAppButton";
import { contactConfig, WHATSAPP_MESSAGES } from "@/config/contactConfig";

export const metadata: Metadata = {
  title: "Contact HYROPS | Start Your Website, App or Automation Project",
  description:
    "Get in touch with HYROPS in Thiruvananthapuram, Kerala for business websites (₹6,999+), e-commerce stores (₹14,999+), mobile apps (₹15,000+), or WhatsApp/Telegram automation.",
  alternates: { canonical: `${contactConfig.websiteUrl}/contact` },
  openGraph: {
    type: "website",
    url: `${contactConfig.websiteUrl}/contact`,
    title: "Contact HYROPS | Start Your Website, App or Automation Project",
    description:
      "Contact HYROPS in Thiruvananthapuram, Kerala via enquiry form, email, or official WhatsApp (+91 9656329642).",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact HYROPS | Kerala Web, App & Digital Solutions",
    description:
      "Contact HYROPS in Thiruvananthapuram, Kerala for websites, e-commerce, mobile apps, CRM, and automation.",
  },
};

export default function ContactPage() {
  const office = contactConfig.offices[0];

  const localBusinessSchema = office
    ? {
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        "@id": `${contactConfig.websiteUrl}/contact#localbusiness`,
        name: "HYROPS",
        url: contactConfig.websiteUrl,
        telephone: "+919656329642",
        email: contactConfig.emails.info,
        priceRange: "₹6,999+",
        image: `${contactConfig.websiteUrl}/logo.png`,
        address: {
          "@type": "PostalAddress",
          streetAddress: office.address,
          addressLocality: office.city,
          addressRegion: office.region,
          postalCode: office.postalCode,
          addressCountry: office.country,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 8.5581,
          longitude: 76.8812,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "09:00",
            closes: "18:00",
          },
        ],
        areaServed: [
          { "@type": "State", name: "Kerala" },
          { "@type": "Country", name: "India" },
        ],
        parentOrganization: {
          "@id": `${contactConfig.websiteUrl}/#organization`,
        },
      }
    : null;

  return (
    <div className="bg-[#F8F9FC]">
      {localBusinessSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      )}
      <section className="border-b border-[#E5E7EB] bg-white pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Contact" }]} />
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#635BFF]">
              Get In Touch
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#111827] sm:text-5xl text-balance">
              Tell us about your project.
            </h1>
            <p className="mt-4 text-lg text-[#64748B]">
              Share what you want to build—a business website, online store, mobile app, or
              WhatsApp/Telegram automation—and we will respond with clear options.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="rounded-3xl border border-[#E5E7EB] bg-white p-8 text-sm text-[#64748B]">
                    Loading enquiry form...
                  </div>
                }
              >
                <ContactFormWithQuery />
              </Suspense>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 space-y-4">
                <h2 className="font-display text-lg font-bold text-[#111827]">
                  Direct Contact Details
                </h2>

                <div className="space-y-3 text-sm">
                  <a
                    href={`mailto:${contactConfig.emails.info}`}
                    className="flex items-center gap-3 text-[#111827] hover:text-[#635BFF] transition-colors"
                  >
                    <Mail className="size-4 text-[#635BFF] shrink-0" aria-hidden="true" />
                    <span>{contactConfig.emails.info}</span>
                  </a>
                  <a
                    href={`mailto:${contactConfig.emails.sales}`}
                    className="flex items-center gap-3 text-[#64748B] hover:text-[#635BFF] transition-colors"
                  >
                    <Mail className="size-4 text-[#009B86] shrink-0" aria-hidden="true" />
                    <span>Sales: {contactConfig.emails.sales}</span>
                  </a>
                  <a
                    href={`mailto:${contactConfig.emails.support}`}
                    className="flex items-center gap-3 text-[#64748B] hover:text-[#635BFF] transition-colors"
                  >
                    <Mail className="size-4 text-[#009B86] shrink-0" aria-hidden="true" />
                    <span>Support: {contactConfig.emails.support}</span>
                  </a>

                  {contactConfig.phoneNumbers.primary && (
                    <a
                      href={`tel:${contactConfig.phoneNumbers.primary.replace(/\s+/g, "")}`}
                      className="flex items-center gap-3 text-[#111827] hover:text-[#635BFF] transition-colors tabular-nums"
                    >
                      <Phone className="size-4 text-[#635BFF] shrink-0" aria-hidden="true" />
                      <span>{contactConfig.phoneNumbers.primary}</span>
                    </a>
                  )}
                </div>

                <div className="border-t border-[#E5E7EB] pt-4 space-y-2.5">
                  <p className="text-xs font-mono uppercase tracking-wider text-[#64748B]">
                    Official Business WhatsApp
                  </p>
                  <WhatsAppButton
                    message={WHATSAPP_MESSAGES.general}
                    label={`Chat on WhatsApp (${contactConfig.phoneNumbers.whatsappDisplay})`}
                    variant="primary"
                    className="w-full"
                  />
                  <p className="text-xs leading-relaxed text-[#64748B]">
                    Opens WhatsApp with a prefilled message so you can review and press Send.
                  </p>
                </div>
              </div>

              {office && (
                <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
                  <div className="flex items-start gap-3">
                    <MapPin className="size-5 text-[#635BFF] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-base font-bold text-[#111827]">
                        Office Location
                      </h3>
                      <p className="mt-1 text-sm text-[#64748B]">
                        {office.officeName}
                        <br />
                        {office.address}
                        <br />
                        {office.city}, {office.region} {office.postalCode}, {office.country}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
                <div className="flex items-start gap-3">
                  <Clock className="size-5 text-[#009B86] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-base font-bold text-[#111827]">
                      Consultation Hours
                    </h3>
                    <p className="mt-1 text-sm text-[#64748B]">
                      {contactConfig.businessHours.consultations}
                    </p>
                    <p className="mt-1 text-xs text-[#64748B]">
                      {contactConfig.businessHours.timezones}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
