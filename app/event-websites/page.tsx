import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  Check,
} from "lucide-react";
import DivisionHero from "@/components/DivisionHero";
import JsonLd from "@/components/JsonLd";
import EventTemplatesStudio from "@/components/EventTemplatesStudio";
import FaqAccordion from "@/components/FaqAccordion";
import ContactForm from "@/components/ContactForm";
import { ScrollReveal } from "@/components/MotionPrimitives";
import {
  buildWhatsAppUrl,
  contactConfig,
  WHATSAPP_MESSAGES,
} from "@/config/contactConfig";
import { eventPackages } from "@/lib/eventTemplatesData";
import { faqSchema, serviceSchema } from "@/lib/structuredData";

export const metadata: Metadata = {
  title: "Wedding & Event Invitation Websites Kerala | HYROPS",
  description:
    "Digital wedding invitations and event websites from ₹999. Photos, countdown, maps and WhatsApp sharing for weddings, engagements, birthdays and baby showers.",
  keywords: [
    "Wedding website",
    "Digital wedding invitation",
    "Wedding website Kerala",
    "Baby shower invitation website",
    "Engagement website",
  ],
  alternates: { canonical: `${contactConfig.websiteUrl}/event-websites` },
  openGraph: {
    type: "website",
    url: `${contactConfig.websiteUrl}/event-websites`,
    title: "Wedding & Event Invitation Websites Kerala | HYROPS",
    description:
    "Digital wedding invitations and event websites from ₹999. Photos, countdown, maps and WhatsApp sharing for weddings, engagements, birthdays and baby showers.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "HYROPS Wedding and Event Websites" }],
  },
};

const journeySteps = [
  { step: "01", title: "Select Event", description: "Choose wedding, engagement, baby shower, birthday, anniversary, baptism, housewarming, or naming ceremony." },
  { step: "02", title: "Select Template", description: "Pick an editorial layout styled to match your celebration palette." },
  { step: "03", title: "Enter Details & Photos", description: "Test your names, venue, schedule, and local photo preview right in your browser." },
  { step: "04", title: "Preview & Choose Package", description: "Compare Basic (₹999), Premium (₹1,999), and Luxury (₹2,999) hosting tiers." },
  { step: "05", title: "Enquire & Publish", description: "Send details via WhatsApp or form. HYROPS crafts, reviews with you, and publishes live after confirmation." },
];

const eventFaqs = [
  {
    question: "How long does my event website stay online?",
    answer:
      "Basic (₹999) includes 3 months of live hosting, Premium (₹1,999) includes 6 months, and Luxury (₹2,999) includes 12 months on a HYROPS subdomain. You can request an extension anytime if you wish to keep it longer as a keepsake.",
  },
  {
    question: "Does the preview studio publish my website or collect payment automatically?",
    answer:
      "No. The interactive preview runs strictly inside your browser so you can test layouts, text, and photos privately. Once you send an enquiry, our team confirms details and publishes your site live after your approval.",
  },
  {
    question: "Can we use our own custom domain like meeraandarjun.com?",
    answer:
      "Yes. A custom .com or .in domain is available as an optional add-on at actual registrar cost on any package.",
  },
  {
    question: "What events do you design digital invitation websites for?",
    answer:
      "Weddings, Engagements, Baby Showers, Birthdays, Anniversaries, Baptisms, Housewarming ceremonies, Naming Ceremonies, and custom private celebrations.",
  },
];

export default function EventWebsitesPage() {
  return (
    <div className="bg-background">
      <JsonLd
        data={serviceSchema({
          name: "Event Websites",
          description: "Digital wedding invitations and event websites from ₹999. Photos, countdown, maps and WhatsApp sharing for weddings, engagements, birthdays and baby showers.",
          path: "/event-websites",
          lowPrice: "999",
        })}
      />
      <JsonLd data={faqSchema(eventFaqs)} />
      <DivisionHero
        division="events"
        breadcrumb={[{ label: "Event Websites" }]}
        title="Wedding and event websites your guests will replay."
        description="One link with your photos, programme, countdown and map. Made for weddings, engagements, birthdays, baby showers, anniversaries, baptisms, naming ceremonies and housewarmings."
        price="From ₹999, hosting included."
        actionLabel="Try it with your names"
        actionHref="#templates"
        whatsAppMessage={WHATSAPP_MESSAGES.event}
      />

      {/* Template Gallery */}
      <section id="templates" className="scroll-mt-20 py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-wide text-brand">
              Interactive Preview Studio
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Type your names in. See your invitation.
            </h2>
            <p className="mt-2 text-sm text-muted">
              Everything stays private in your browser. No account, no payment, and nothing is published.
            </p>
          </ScrollReveal>
          <EventTemplatesStudio />
        </div>
      </section>

      {/* Packages */}
      <section id="packages" className="scroll-mt-20 bg-white py-20 border-y border-ice px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-semibold tracking-wide text-brand">
              Event Website Packages
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-foreground sm:text-4xl">
              Three packages. Hosting included in all of them.
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {eventPackages.map((pkg) => (
              <div
                key={pkg.id}
                className={`flex flex-col rounded-[2rem] border p-7 ${
                  pkg.recommended
                    ? "border-brand bg-ice shadow-2xl ring-1 ring-brand/20"
                    : "border-border bg-white"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-2xl font-extrabold text-foreground">{pkg.name}</h3>
                  {pkg.recommended && <span className="text-xs font-bold text-brand">Most Chosen</span>}
                </div>
                <p className="mt-4 font-mono text-4xl font-bold text-foreground tabular-nums">{pkg.price}</p>
                <p className="mt-1 text-xs font-semibold text-brand">{pkg.hostingDuration}</p>
                <p className="mt-4 text-sm text-muted">{pkg.summary}</p>
                <ul className="mt-6 space-y-2.5 border-t border-border pt-6 text-xs text-foreground/90 flex-1">
                  {pkg.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5">
                      <Check className="size-4 text-brand shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-xs text-muted">{pkg.notes}</p>
                <div className="mt-6 space-y-2.5">
                  <Link
                    href={`/contact?service=Custom+Event+Website&package=${encodeURIComponent(`${pkg.name} (${pkg.price})`)}`}
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white transition-colors ${
                      pkg.recommended ? "bg-brand hover:bg-brand-hover" : "bg-navy hover:bg-brand"
                    }`}
                  >
                    <span>Choose {pkg.name}</span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={buildWhatsAppUrl(
                      `Hi HYROPS, I am interested in the ${pkg.name} Event Website package (${pkg.price} – ${pkg.hostingDuration}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center rounded-xl border border-whatsapp/30 bg-whatsapp/[0.08] px-4 py-2.5 text-xs font-semibold text-whatsapp hover:bg-whatsapp hover:text-white transition-colors"
                  >
                    Ask on WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Journey */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-ice">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-display text-3xl font-extrabold text-foreground sm:text-4xl mb-10">
            From your names to a link everyone shares
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {journeySteps.map((s) => (
              <div key={s.step} className="rounded-3xl border border-border bg-white p-5">
                <span className="font-mono text-xs font-bold text-brand tabular-nums">{s.step}</span>
                <h3 className="mt-2 font-display text-base font-bold text-foreground">{s.title}</h3>
                <p className="mt-1.5 text-xs text-muted leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs & Embedded Enquiry */}
      <section id="enquiry" className="scroll-mt-20 py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-extrabold text-foreground mb-6">
              Before you send the invites
            </h2>
            <FaqAccordion items={eventFaqs} />
          </div>
          <div className="lg:col-span-7">
            <ContactForm
              defaultService="Wedding Invitation Website"
              heading="Book Your Event Website"
              subheading="Share your event type, date, preferred template, and package."
              compact
            />
          </div>
        </div>
      </section>
    </div>
  );
}
