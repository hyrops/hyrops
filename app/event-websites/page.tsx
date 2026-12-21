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
import CTA from "@/components/CTA";
import WhatsAppButton from "@/components/WhatsAppButton";
import { ScrollReveal } from "@/components/MotionPrimitives";
import {
  buildWhatsAppUrl,
  contactConfig,
  WHATSAPP_MESSAGES,
} from "@/config/contactConfig";
import { eventHighlights, eventPackages } from "@/lib/eventTemplatesData";

export const metadata: Metadata = {
  title: "Event Websites & Digital Invitations | Weddings from ₹999 | HYROPS",
  description:
    "Create elegant, mobile-first invitation websites for weddings, engagements, baby showers, birthdays, anniversaries, baptisms, and housewarmings. Basic ₹999, Premium ₹1,999, Luxury ₹2,999.",
  alternates: { canonical: `${contactConfig.websiteUrl}/event-websites` },
  openGraph: {
    type: "website",
    url: `${contactConfig.websiteUrl}/event-websites`,
    title: "Event Websites & Digital Invitations | Starting at ₹999 | HYROPS",
    description:
      "Beautiful shareable invitation websites for weddings, engagements, baby showers, birthdays, and celebrations across Kerala and India.",
    images: [{ url: "/images/event-wedding-hero.jpg", width: 1200, height: 1600, alt: "HYROPS Wedding and Event Websites" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Event Websites & Digital Invitations | HYROPS",
    description: "Wedding, engagement, baby shower & celebration websites starting at ₹999.",
    images: ["/images/event-wedding-hero.jpg"],
  },
};

const journeySteps = [
  { step: "01", title: "Choose Event & Template", description: "Browse our curated wedding, engagement, baby shower, birthday, and ceremony layouts." },
  { step: "02", title: "Preview With Your Details", description: "Try your names, date, venue, message, and sample photo right inside the live mobile mockup." },
  { step: "03", title: "Pick a Package", description: "Compare Basic (₹999), Premium (₹1,999), and Luxury (₹2,999) with clear hosting durations." },
  { step: "04", title: "Send Enquiry & Go Live", description: "Share your details via WhatsApp or form. We craft, review with you, and publish after confirmation." },
];

const eventFaqs = [
  {
    question: "How long does my event website stay online?",
    answer:
      "Basic (₹999) includes 3 months of live hosting, Premium (₹1,999) includes 6 months, and Luxury (₹2,999) includes 12 months on a HYROPS subdomain. You can request an extension anytime if you wish to keep it longer as a keepsake.",
  },
  {
    question: "Does the preview studio publish my website or charge payment automatically?",
    answer:
      "No. The interactive preview runs strictly inside your browser so you can test layouts, text, and photos privately. Once you choose a design and send an enquiry, our team confirms your details, completes the design, and publishes it live after approval.",
  },
  {
    question: "Can we use our own custom domain like meeraandarjun.com?",
    answer:
      "Yes! A custom .com or .in domain is available as an optional add-on at actual registrar cost on any event website package.",
  },
  {
    question: "What events do you design digital invitation websites for?",
    answer:
      "Weddings, Engagements, Baby Showers, Birthdays, Anniversaries, Baptisms, Housewarming ceremonies, Naming Ceremonies, Graduation Celebrations, and custom family or private events.",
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

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: eventFaqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <div className="bg-gradient-to-b from-[#FAF6FF] via-[#FAF9FF] to-[#FCF4FA]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#E8DFFF] pt-10 pb-16 sm:pt-14 sm:pb-24">
        <div
          className="pointer-events-none absolute -top-24 right-[-6%] h-96 w-96 rounded-full opacity-55 blur-3xl"
          style={{ background: "radial-gradient(circle, #F4D9F3 0%, transparent 70%)" }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 left-[-8%] h-80 w-80 rounded-full opacity-60 blur-3xl"
          style={{ background: "radial-gradient(circle, #E8DFFF 0%, transparent 70%)" }}
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Event Websites" }]} />

          <div className="mt-4 grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#632BDB]">
                <CalendarHeart className="size-3.5" aria-hidden="true" />
                <span>Event Websites · Starting at ₹999</span>
              </p>
              <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-[#0F1021] sm:text-5xl lg:text-6xl text-balance leading-[1.06]">
                Every Special Moment Deserves a Beautiful Beginning.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5C5F7A] sm:text-lg">
                Replace static PDF invites with a warm, shareable digital invitation website
                crafted for weddings, engagements, baby showers, birthdays, anniversaries, baptisms,
                and home ceremonies.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#templates"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#632BDB] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#632BDB]/25 transition-all hover:bg-[#5220C2]"
                >
                  <Sparkles className="size-4" aria-hidden="true" />
                  <span>Browse &amp; Preview Templates</span>
                </a>
                <WhatsAppButton
                  message={WHATSAPP_MESSAGES.event}
                  label="Chat on WhatsApp"
                  variant="primary"
                  className="px-6 py-3.5"
                />
              </div>

              <p className="mt-7 text-xs font-medium text-[#5C5F7A] leading-relaxed">
                {eventHighlights.join(" · ")}
              </p>
            </div>

            {/* Layered Editorial Invitation Imagery */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              <div className="relative w-full max-w-[380px]">
                <div className="overflow-hidden rounded-[2rem] border-[6px] border-white bg-white shadow-2xl shadow-[#632BDB]/18 rotate-1">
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

      {/* Interactive Template Studio */}
      <section id="templates" className="scroll-mt-20 py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal className="max-w-2xl mb-10">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#632BDB]">
              Interactive Preview Studio
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0F1021] sm:text-4xl">
              Select a style, enter your details, and preview it live on mobile.
            </h2>
            <p className="mt-2 text-sm text-[#5C5F7A]">
              Preview changes happen instantly in your browser—no account required and no automatic charges.
            </p>
          </ScrollReveal>

          <EventTemplatesStudio />
        </div>
      </section>

      {/* Transparent Event Packages */}
      <section id="packages" className="scroll-mt-20 bg-white py-20 sm:py-24 border-y border-[#E8DFFF] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-14">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#632BDB]">
              Event Website Packages
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0F1021] sm:text-4xl">
              Simple, transparent pricing with hosting included.
            </h2>
          </ScrollReveal>

          <div className="grid gap-6 lg:grid-cols-3">
            {eventPackages.map((pkg) => (
              <div
                key={pkg.id}
                className={`flex flex-col rounded-[2rem] border p-7 transition-all ${
                  pkg.recommended
                    ? "border-[#632BDB] bg-gradient-to-b from-[#FAF6FF] to-white shadow-2xl shadow-[#632BDB]/12 ring-1 ring-[#632BDB]/20"
                    : "border-[#E6E3F2] bg-white"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-2xl font-extrabold text-[#0F1021]">
                    {pkg.name}
                  </h3>
                  {pkg.recommended && (
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#632BDB]">
                      Most Chosen
                    </span>
                  )}
                </div>

                <p className="mt-4 font-mono text-4xl font-bold text-[#0F1021] tabular-nums">
                  {pkg.price}
                </p>
                <p className="mt-1 text-xs font-semibold text-[#632BDB]">
                  {pkg.hostingDuration}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#5C5F7A]">
                  {pkg.summary}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-[#E6E3F2] pt-6 text-xs text-[#0F1021]/90 flex-1">
                  {pkg.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5">
                      <Check className="size-4 text-[#632BDB] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 text-[11px] leading-relaxed text-[#5C5F7A]">
                  {pkg.notes}
                </p>

                <div className="mt-6 space-y-2.5">
                  <Link
                    href={`/contact?service=Custom+Event+Website&package=${encodeURIComponent(
                      `${pkg.name} (${pkg.price})`
                    )}`}
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold transition-colors ${
                      pkg.recommended
                        ? "bg-[#632BDB] text-white hover:bg-[#5220C2]"
                        : "bg-[#09091B] text-white hover:bg-[#632BDB]"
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
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#1FAF54]/30 bg-[#1FAF54]/[0.08] px-4 py-2.5 text-xs font-semibold text-[#15803D] hover:bg-[#1FAF54] hover:text-white transition-colors"
                  >
                    <span>Ask on WhatsApp</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal className="max-w-2xl mb-12">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#632BDB]">
              Simple Ordering Journey
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0F1021] sm:text-4xl">
              From previewing your style to sharing the link with loved ones.
            </h2>
          </ScrollReveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {journeySteps.map((s) => (
              <div key={s.step} className="rounded-3xl border border-[#E6E3F2] bg-white p-6">
                <span className="font-mono text-xs font-bold text-[#632BDB] tabular-nums">
                  {s.step}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-[#0F1021]">
                  {s.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#5C5F7A]">
                  {s.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-white py-20 border-t border-[#E8DFFF] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center font-display text-3xl font-extrabold text-[#0F1021] mb-10">
            Event Website FAQs
          </h2>
          <FaqAccordion items={eventFaqs} />
        </div>
      </section>

      <CTA
        title="Ready to design your celebration website?"
        description="Tell us your event date, preferred style, and package—our team will help you bring every detail together beautifully."
        primaryLabel="Start Event Enquiry"
        primaryHref="/contact?service=Wedding+Invitation+Website"
        whatsAppService="Event Website"
        secondaryLabel="Back to Home"
        secondaryHref="/"
      />
    </div>
  );
}
