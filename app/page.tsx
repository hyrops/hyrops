import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, BarChart3, Globe, Heart, Layers, Smartphone } from "lucide-react";
import HeroSection from "@/components/HeroSection";
import PortfolioGrid from "@/components/PortfolioGrid";
import FaqAccordion from "@/components/FaqAccordion";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import { AnimatedTimeline, ScrollReveal, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";
import AppScene from "@/components/scenes/AppScene";
import CrmScene from "@/components/scenes/CrmScene";
import EventScene from "@/components/scenes/EventScene";
import MarketingScene from "@/components/scenes/MarketingScene";
import WebsiteScene from "@/components/scenes/WebsiteScene";
import { contactConfig } from "@/config/contactConfig";
import { homeFaqItems, workflowSteps } from "@/lib/solutionsData";
import { localLandingPages } from "@/lib/localPagesData";
import { faqSchema } from "@/lib/structuredData";

export const metadata: Metadata = {
  title: "Website, App & Digital Marketing Company in Kerala | HYROPS",
  description:
    "Business websites from ₹6,999, online stores from ₹14,999, mobile apps, CRM software, digital marketing and wedding websites from ₹999. Based in Thiruvananthapuram, Kerala.",
  alternates: { canonical: contactConfig.websiteUrl },
};

const services = [
  { icon: Globe, title: "Websites", price: "From ₹6,999", href: "/website-development", tone: "bg-white text-navy" },
  { icon: Smartphone, title: "Mobile apps", price: "From ₹15,000", href: "/app-development", tone: "bg-navy text-white" },
  { icon: Layers, title: "CRM & software", price: "Custom quote", href: "/crm-software", tone: "bg-sky text-navy" },
  { icon: BarChart3, title: "Digital marketing", price: "From ₹3,999/mo", href: "/digital-marketing", tone: "bg-marigold text-navy" },
  { icon: Heart, title: "Event websites", price: "From ₹999", href: "/event-websites", tone: "bg-coral text-navy" },
];

const moreServices = [
  {
    title: "Mobile app development",
    description:
      "Put your shop, bookings or service one tap away. We design Android, iOS and cross-platform apps that are easy to use from the first open.",
    href: "/app-development",
    link: "See app development",
    tone: "bg-navy text-white",
    Scene: AppScene,
  },
  {
    title: "CRM and business software",
    description:
      "Leads, school fees, stock, billing and WhatsApp alerts, all in one place. Software shaped around how your team already works.",
    href: "/crm-software",
    link: "See CRM and software",
    tone: "bg-sky text-navy",
    Scene: CrmScene,
  },
  {
    title: "Digital marketing and SEO",
    description:
      "SEO, Google Ads, Meta Ads and social media that bring calls and WhatsApp messages, with a monthly report you can actually read.",
    href: "/digital-marketing",
    link: "See digital marketing",
    tone: "bg-marigold text-navy",
    Scene: MarketingScene,
  },
];

const prices = [
  { label: "Starter website", price: "₹6,999", note: "First-year domain and hosting included", href: "/website-development#pricing" },
  { label: "Business website", price: "₹7,999", note: "A bigger showcase with 5–7 pages", href: "/website-development#pricing" },
  { label: "Online store", price: "₹14,999+", note: "Cart, checkout, UPI and cards", href: "/website-development#pricing" },
  { label: "Starter mobile app", price: "₹15,000+", note: "One platform, ready for business", href: "/app-development" },
  { label: "Digital marketing", price: "₹3,999/mo+", note: "SEO and social media support", href: "/digital-marketing#pricing" },
  { label: "Event website", price: "₹999+", note: "Basic ₹999, Luxury ₹2,999", href: "/event-websites#packages" },
];

const reasons = [
  { title: "You see the price first", description: "Starting prices, hosting periods and third-party fees are on the page, before you call us." },
  { title: "Made for the phone in your hand", description: "We design for small screens first, because that is where your customers and guests will open it." },
  { title: "Demos are called demos", description: "Every concept in our portfolio is labelled as a demo project. No borrowed logos, no invented clients." },
  { title: "Talk to the people building it", description: "Message our Thiruvananthapuram team on WhatsApp and get answers from the people doing the work." },
];

const textLink = "inline-flex min-h-11 items-center gap-2 text-base font-bold underline decoration-2 underline-offset-4 hover:decoration-4";

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema(homeFaqItems)} />
      <HeroSection />

      <nav aria-label="Our services">
        <ul className="grid sm:grid-cols-2 lg:grid-cols-5">
          {services.map(({ icon: Icon, title, price, href, tone }) => (
            <li key={href} className="sm:last:col-span-2 lg:last:col-span-1">
              <Link href={href} className={`group flex h-full items-center gap-4 px-6 py-6 lg:flex-col lg:items-start lg:py-8 ${tone}`}>
                <Icon className="wiggle-on-hover size-8 shrink-0" aria-hidden="true" />
                <span>
                  <span className="block font-display text-xl font-extrabold">{title}</span>
                  <span className="block text-base font-medium tabular-nums">{price}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <section className="overflow-hidden bg-background px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
          <ScrollReveal className="lg:col-span-5">
            <h2 className="text-balance text-4xl font-extrabold leading-[1.04] tracking-tight sm:text-5xl">
              Watch your business website build itself.
            </h2>
            <p className="mt-5 text-pretty text-lg leading-relaxed text-muted">
              Pick a business and see it come together: your name, your photos, your products, and
              then the best part, an order landing on WhatsApp. We build business websites from
              ₹6,999 and full online stores with UPI and card checkout from ₹14,999.
            </p>
            <Link href="/website-development" className={`mt-6 text-brand ${textLink}`}>
              See website development
              <ArrowRight className="size-5" aria-hidden="true" />
            </Link>
          </ScrollReveal>
          <div className="lg:col-span-7">
            <WebsiteScene showPicker />
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-navy px-4 py-20 text-white sm:px-6 sm:py-28 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
          <div className="lg:order-2 lg:col-span-6 lg:col-start-7">
            <EventScene showPicker />
          </div>
          <ScrollReveal className="lg:col-span-5">
            <h2 className="text-balance text-4xl font-extrabold leading-[1.04] tracking-tight sm:text-5xl">
              A wedding invitation that arrives with petals.
            </h2>
            <p className="mt-5 text-pretty text-lg leading-relaxed">
              Send one link instead of a PDF nobody zooms into. Guests get the photos, the muhurtham
              time, a map to the hall and a way to reply. We make event websites for weddings,
              engagements, birthdays, baby showers, anniversaries, baptisms, naming ceremonies and
              housewarmings, from ₹999.
            </p>
            <Link href="/event-websites#templates" className={`mt-6 text-marigold ${textLink}`}>
              Try it with your own names
              <ArrowRight className="size-5" aria-hidden="true" />
            </Link>
          </ScrollReveal>
        </div>
      </section>

      <section aria-label="Apps, software and marketing" className="grid lg:grid-cols-3">
        {moreServices.map(({ title, description, href, link, tone, Scene }, index) => (
          <article
            key={href}
            className={`flex flex-col gap-10 overflow-hidden px-4 py-16 sm:px-10 lg:px-8 xl:px-12 ${tone} ${
              index === 0 ? "border-t border-white/15" : ""
            }`}
          >
            <div className="mx-auto w-full max-w-lg">
              <Scene />
            </div>
            <div className="mx-auto w-full max-w-lg">
              <h2 className="text-balance text-3xl font-extrabold leading-tight tracking-tight">{title}</h2>
              <p className="mt-4 text-pretty text-base leading-relaxed">{description}</p>
              <Link href={href} className={`mt-4 ${textLink}`}>
                {link}
                <ArrowRight className="size-5" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </section>

      <section className="bg-white px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
          <ScrollReveal className="lg:col-span-4">
            <h2 className="text-balance text-4xl font-extrabold leading-[1.04] tracking-tight sm:text-5xl">
              Prices you can read without calling us.
            </h2>
            <Link href="/pricing" className={`mt-6 text-brand ${textLink}`}>
              Compare every package
              <ArrowRight className="size-5" aria-hidden="true" />
            </Link>
          </ScrollReveal>
          <StaggerGrid className="lg:col-span-8">
            {prices.map((item) => (
              <StaggerItem key={item.label}>
                <Link
                  href={item.href}
                  className="flex items-center justify-between gap-4 rounded-2xl px-4 py-5 transition-colors hover:bg-marigold sm:px-6"
                >
                  <span>
                    <span className="block font-display text-xl font-extrabold">{item.label}</span>
                    <span className="block text-sm">{item.note}</span>
                  </span>
                  <span className="shrink-0 font-display text-2xl font-extrabold tabular-nums sm:text-3xl">
                    {item.price}
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section className="bg-ice px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <h2 className="max-w-2xl text-balance text-4xl font-extrabold leading-[1.04] tracking-tight sm:text-5xl">
              Poke around our demo projects.
            </h2>
            <Link href="/portfolio" className={`text-brand ${textLink}`}>
              Open the full portfolio
              <ArrowRight className="size-5" aria-hidden="true" />
            </Link>
          </ScrollReveal>
          <PortfolioGrid showFilters limit={6} />
        </div>
      </section>

      <section className="bg-white px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-12 max-w-2xl text-balance text-4xl font-extrabold leading-[1.04] tracking-tight sm:text-5xl">
            From first message to going live.
          </h2>
          <AnimatedTimeline steps={workflowSteps} />
        </div>
      </section>

      <section className="bg-brand px-4 py-20 text-white sm:px-6 sm:py-28 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="max-w-3xl text-balance text-4xl font-extrabold leading-[1.04] tracking-tight sm:text-5xl">
            Why shops, schools and families pick HYROPS.
          </h2>
          <dl className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {reasons.map((reason) => (
              <ScrollReveal key={reason.title}>
                <dt className="font-display text-2xl font-extrabold text-marigold">{reason.title}</dt>
                <dd className="mt-2 max-w-lg text-pretty text-base leading-relaxed">{reason.description}</dd>
              </ScrollReveal>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-white px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-balance text-4xl font-extrabold leading-[1.04] tracking-tight">
              Good questions, straight answers.
            </h2>
            <h3 className="mt-10 text-xl font-extrabold">Working across Kerala</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {localLandingPages.map((location) => (
                <li key={location.slug}>
                  <Link
                    href={`/locations/${location.slug}`}
                    className="inline-flex min-h-11 items-center rounded-full bg-ice px-4 text-sm font-bold transition-colors hover:bg-sky"
                  >
                    {location.city}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion items={homeFaqItems} />
          </div>
        </div>
      </section>

      <CTA
        title="Got an idea? Let's make it move."
        description="Tell us about the shop, the app or the wedding. We will reply with a clear scope and a price in rupees."
      />
    </>
  );
}
