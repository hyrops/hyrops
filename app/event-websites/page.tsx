import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  CalendarHeart,
  Check,
  Heart,
  Share2,
  Sparkles,
} from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import EventTemplatesStudio from "@/components/EventTemplatesStudio";
import FaqAccordion from "@/components/FaqAccordion";
import ContactForm from "@/components/ContactForm";
import WhatsAppButton from "@/components/WhatsAppButton";
import { ScrollReveal } from "@/components/MotionPrimitives";
import {
  buildWhatsAppUrl,
  contactConfig,
  WHATSAPP_MESSAGES,
} from "@/config/contactConfig";
import { eventHighlights, eventPackages } from "@/lib/eventTemplatesData";

export const metadata: Metadata = {
  title: "Event Websites & Digital Wedding Invitations Kerala | From ₹999 | HYROPS",
  description:
    "Wedding website, digital wedding invitation, engagement website, baby shower invitation website, birthday, anniversary, baptism, and housewarming sites starting at ₹999.",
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
    title: "Event Websites & Digital Invitations | Starting at ₹999 | HYROPS",
    description:
      "Shareable invitation websites for weddings, engagements, baby showers, birthdays, and celebrations across Kerala and India.",
    images: [{ url: "/images/event-wedding-hero.jpg", width: 1200, height: 1600, alt: "HYROPS Wedding and Event Websites" }],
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
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "HYROPS Event Websites & Digital Invitations",
    provider: { "@id": `${contactConfig.websiteUrl}/#organization` },
    areaServed: [{ "@type": "State", name: "Kerala" }, { "@type": "Country", name: "India" }],
    description:
      "Custom mobile-first digital invitation websites for weddings, engagements, baby showers, birthdays, anniversaries, baptisms, and housewarmings starting at ₹999.",
    offers: {
      "@type": "AggregateOffer",
      lowPrice: "999",
      highPrice: "2999",
      priceCurrency: "INR",
    },
  };

  return (
    <div className="bg-gradient-to-b from-[#FAF6FF] via-[#FAF9FF] to-[#FCF4FA]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#E8DFFF] pt-10 pb-16 sm:pt-14 sm:pb-24">
        <div
          className="pointer-events-none absolute -top-24 right-[-6%] h-96 w-96 rounded-full opacity-55 blur-3xl"
          style={{ background: "radial-gradient(circle, #F4D9F3 0%, transparent 70%)" }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Event Websites" }]} />

          <div className="mt-4 grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#632BDB]">
                <CalendarHeart className="size-3.5" aria-hidden="true" />
                <span>Event Websites · Starting at ₹999</span>
              </p>
              <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-[#0F1021] sm:text-5xl lg:text-6xl text-balance leading-[1.06]">
                Celebrate Every Special Moment.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5C5F7A] sm:text-lg">
                Replace static PDF invites with a warm, shareable digital invitation website
                crafted for weddings, engagements, baby showers, birthdays, anniversaries, baptisms,
                housewarmings, and naming ceremonies.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#templates"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#632BDB] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#632BDB]/25 hover:bg-[#5220C2] transition-colors whitespace-nowrap"
                >
                  <Sparkles className="size-4" aria-hidden="true" />
                  <span>Preview Templates</span>
                </a>
                <WhatsAppButton
                  message={WHATSAPP_MESSAGES.event}
                  service="Event Website"
                  label="Chat on WhatsApp"
                  className="px-6 py-3.5"
                />
              </div>

              <p className="mt-7 text-xs font-medium text-[#5C5F7A] leading-relaxed">
                {eventHighlights.join(" · ")}
              </p>
            </div>

            <div className="lg:col-span-5 relative flex items-center justify-center">
              <div className="relative w-full max-w-[380px]">
                <div className="hero-float overflow-hidden rounded-[2rem] border-[6px] border-white bg-white shadow-2xl shadow-[#632BDB]/18 rotate-1">
                  <div className="aspect-[3/4] overflow-hidden">
                    <img
                      src="/images/event-wedding-hero.jpg"
                      alt="South Indian couple wedding invitation photography"
                      className="size-full object-cover"
                    />
                  </div>
                </div>
                <div className="hidden sm:block absolute -left-8 bottom-8 w-44 rounded-2xl border border-[#E6E3F2] bg-white/95 p-3 shadow-xl backdrop-blur-md -rotate-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex size-8 items-center justify-center rounded-xl bg-[#F4D9F3] text-[#632BDB]">
                      <Heart className="size-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[11px] font-bold text-[#0F1021]">Shareable Link</p>
                      <p className="text-[10px] text-[#5C5F7A]">Maps · Countdown · Gallery</p>
                    </div>
                  </div>
                </div>
                <div className="hidden sm:flex absolute -right-4 top-8 items-center gap-1.5 rounded-xl bg-[#09091B] px-3.5 py-2 text-xs font-semibold text-white shadow-lg">
                  <Share2 className="size-3.5 text-[#F4D9F3]" aria-hidden="true" />
                  <span>WhatsApp Ready</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Template Gallery */}
      <section id="templates" className="scroll-mt-20 py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-wide text-[#632BDB]">
              Interactive Preview Studio
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0F1021] sm:text-4xl">
              Select a style, enter your details, and preview it live on mobile.
            </h2>
            <p className="mt-2 text-sm text-[#5C5F7A]">
              Preview changes run privately inside your browser — no account, payment, or automatic publishing occurs here.
            </p>
          </ScrollReveal>
          <EventTemplatesStudio />
        </div>
      </section>

      {/* Packages */}
      <section id="packages" className="scroll-mt-20 bg-white py-20 border-y border-[#E8DFFF] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-semibold tracking-wide text-[#632BDB]">
              Event Website Packages
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#0F1021] sm:text-4xl">
              Simple, transparent pricing with hosting included.
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {eventPackages.map((pkg) => (
              <div
                key={pkg.id}
                className={`flex flex-col rounded-[2rem] border p-7 ${
                  pkg.recommended
                    ? "border-[#632BDB] bg-gradient-to-b from-[#FAF6FF] to-white shadow-2xl ring-1 ring-[#632BDB]/20"
                    : "border-[#E6E3F2] bg-white"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-2xl font-extrabold text-[#0F1021]">{pkg.name}</h3>
                  {pkg.recommended && <span className="text-xs font-bold text-[#632BDB]">Most Chosen</span>}
                </div>
                <p className="mt-4 font-mono text-4xl font-bold text-[#0F1021] tabular-nums">{pkg.price}</p>
                <p className="mt-1 text-xs font-semibold text-[#632BDB]">{pkg.hostingDuration}</p>
                <p className="mt-4 text-sm text-[#5C5F7A]">{pkg.summary}</p>
                <ul className="mt-6 space-y-2.5 border-t border-[#E6E3F2] pt-6 text-xs text-[#0F1021]/90 flex-1">
                  {pkg.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5">
                      <Check className="size-4 text-[#632BDB] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-[11px] text-[#5C5F7A]">{pkg.notes}</p>
                <div className="mt-6 space-y-2.5">
                  <Link
                    href={`/contact?service=Custom+Event+Website&package=${encodeURIComponent(`${pkg.name} (${pkg.price})`)}`}
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white transition-colors ${
                      pkg.recommended ? "bg-[#632BDB] hover:bg-[#5220C2]" : "bg-[#09091B] hover:bg-[#632BDB]"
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
                    className="inline-flex w-full items-center justify-center rounded-xl border border-[#1FAF54]/30 bg-[#1FAF54]/[0.08] px-4 py-2.5 text-xs font-semibold text-[#15803D] hover:bg-[#1FAF54] hover:text-white transition-colors"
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
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-[#E8DFFF]">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-display text-3xl font-extrabold text-[#0F1021] sm:text-4xl mb-10">
            How Your Event Website Goes Live
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {journeySteps.map((s) => (
              <div key={s.step} className="rounded-3xl border border-[#E6E3F2] bg-white p-5">
                <span className="font-mono text-xs font-bold text-[#632BDB] tabular-nums">{s.step}</span>
                <h3 className="mt-2 font-display text-base font-bold text-[#0F1021]">{s.title}</h3>
                <p className="mt-1.5 text-xs text-[#5C5F7A] leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs & Embedded Enquiry */}
      <section id="enquiry" className="scroll-mt-20 py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-extrabold text-[#0F1021] mb-6">
              Event Website FAQs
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
