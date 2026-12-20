import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, MapPin, Phone, MessageCircle, Clock } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import ContactForm from "@/components/ContactForm";
import ContactFormWithQuery from "@/components/ContactFormWithQuery";
import { contactConfig, buildWhatsAppUrl } from "@/config/contactConfig";

export const metadata: Metadata = {
  title: "Contact HYROPS – Request a Quote or Consultation",
  description:
    "Contact HYROPS for affordable business websites, mobile apps, custom software, digital marketing, SEO, and Cloud & DevOps services in Kerala, India, and worldwide.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const office = contactConfig.offices[0];
  const whatsappUrl = buildWhatsAppUrl(
    "Hello HYROPS, I would like to discuss a project requirement."
  );

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${office.address}, ${office.city}, ${office.region} ${office.postalCode}, ${office.country}`
  )}`;

  const embeddedMapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    `${office.address} ${office.city} ${office.region} ${office.postalCode} ${office.country}`
  )}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <>
      <section className="bg-[#10233F] px-4 py-16 text-white sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <Breadcrumb items={[{ label: "Contact" }]} />
          <div className="mt-8 max-w-3xl">
            <p className="text-sm font-semibold text-[#10B981]">Contact HYROPS</p>
            <h1 className="mt-3 text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-tight tracking-tight text-balance">
              Let&apos;s Discuss Your Project
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Request a quotation for a Starter or Business Website, mobile app, custom software system, digital marketing plan, or Cloud &amp; DevOps engagement.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
              <h2 className="text-lg font-bold text-[#10233F]">
                Contact Details
              </h2>

              <div className="mt-5 space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <Mail className="size-5 shrink-0 text-[#2563EB] mt-0.5" aria-hidden="true" />
                  <div className="space-y-1">
                    <p className="font-semibold text-[#10233F]">Email</p>
                    <p>
                      <a
                        href={`mailto:${contactConfig.emails.info}`}
                        className="text-slate-700 hover:text-[#2563EB] hover:underline"
                      >
                        {contactConfig.emails.info}
                      </a>
                    </p>
                    <p className="text-xs text-slate-500">
                      Sales:{" "}
                      <a
                        href={`mailto:${contactConfig.emails.sales}`}
                        className="hover:text-[#2563EB] hover:underline"
                      >
                        {contactConfig.emails.sales}
                      </a>
                      {" · "}
                      Support:{" "}
                      <a
                        href={`mailto:${contactConfig.emails.support}`}
                        className="hover:text-[#2563EB] hover:underline"
                      >
                        {contactConfig.emails.support}
                      </a>
                    </p>
                  </div>
                </div>

                {contactConfig.phoneNumbers.primary && (
                  <div className="flex items-start gap-3 border-t border-slate-100 pt-4">
                    <Phone className="size-5 shrink-0 text-[#2563EB] mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#10233F]">Phone</p>
                      <a
                        href={`tel:${contactConfig.phoneNumbers.primary}`}
                        className="text-slate-700 tabular-nums hover:text-[#2563EB]"
                      >
                        {contactConfig.phoneNumbers.primary}
                      </a>
                    </div>
                  </div>
                )}

                {whatsappUrl && (
                  <div className="flex items-start gap-3 border-t border-slate-100 pt-4">
                    <MessageCircle className="size-5 shrink-0 text-[#10B981] mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#10233F]">WhatsApp</p>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#10B981] hover:underline"
                      >
                        Chat with HYROPS on WhatsApp
                      </a>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3 border-t border-slate-100 pt-4">
                  <MapPin className="size-5 shrink-0 text-[#2563EB] mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#10233F]">Location</p>
                    <p className="text-slate-700">{office.address}</p>
                    <p className="text-slate-700">
                      {office.city}, {office.region} {office.postalCode}, {office.country}
                    </p>
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-xs font-semibold text-[#2563EB] hover:underline"
                    >
                      Open in Google Maps
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-slate-100 pt-4">
                  <Clock className="size-5 shrink-0 text-[#2563EB] mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#10233F]">Consultation Hours</p>
                    <p className="text-slate-600">
                      {contactConfig.businessHours.consultations}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {contactConfig.businessHours.support}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <iframe
                title="HYROPS Location Map"
                src={embeddedMapUrl}
                width="100%"
                height="260"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block w-full border-0"
              />
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <Suspense fallback={<ContactForm />}>
              <ContactFormWithQuery />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
