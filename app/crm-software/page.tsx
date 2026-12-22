import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  GraduationCap,
  Layers,
  MessageSquare,
  Receipt,
  Settings,
  Users,
} from "lucide-react";
import DivisionHero from "@/components/DivisionHero";
import JsonLd from "@/components/JsonLd";
import PortfolioGrid from "@/components/PortfolioGrid";
import FaqAccordion from "@/components/FaqAccordion";
import ContactForm from "@/components/ContactForm";
import { contactConfig, WHATSAPP_MESSAGES } from "@/config/contactConfig";
import { faqSchema, serviceSchema } from "@/lib/structuredData";

export const metadata: Metadata = {
  title: "CRM & Business Software Development Kerala | HYROPS",
  description:
    "Custom CRM, school management, inventory, billing software and WhatsApp automation for growing businesses in Kerala. Automation setups from ₹4,999.",
  alternates: { canonical: `${contactConfig.websiteUrl}/crm-software` },
  openGraph: {
    type: "website",
    url: `${contactConfig.websiteUrl}/crm-software`,
    title: "CRM & Business Software Development Kerala | HYROPS",
    description:
    "Custom CRM, school management, inventory, billing software and WhatsApp automation for growing businesses in Kerala. Automation setups from ₹4,999.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "HYROPS CRM & Business Software" }],
  },
};

const softwareModules = [
  { icon: Users, title: "CRM Systems", price: "Custom Quote", desc: "Every enquiry from web, WhatsApp and phone in one list, with follow-ups and quotes attached.", href: "/services/crm-development" },
  { icon: GraduationCap, title: "School Management System", price: "Custom Quote", desc: "Admissions, attendance, fees and notices to parents, without the stack of registers.", href: "/services/school-management-system" },
  { icon: Receipt, title: "Inventory & Billing Software", price: "Custom Quote", desc: "Stock, purchases, invoices and daily sales reports that agree with each other.", href: "/services/erp-development" },
  { icon: MessageSquare, title: "WhatsApp & Telegram Automation", price: "From ₹4,999", desc: "Instant welcomes, FAQ replies, lead routing and order alerts while you get on with the day.", href: "/services/whatsapp-automation" },
  { icon: Settings, title: "Workflow Automation", price: "From ₹4,999", desc: "Forms, CRM, spreadsheets and alerts that talk to each other, so nobody types it twice.", href: "/services/business-automation" },
  { icon: Layers, title: "Custom Business Software", price: "Custom Quote", desc: "Internal portals, role-based dashboards and customer apps shaped around your operations.", href: "/services/custom-software-development" },
];

const faqs = [
  {
    question: "How are CRM and business software projects priced?",
    answer:
      "Most CRM, school management, inventory, and billing systems are custom-quoted after a short discovery call so pricing matches your exact modules, user roles, and integrations.",
  },
  {
    question: "Can we automate lead alerts into WhatsApp or Telegram?",
    answer:
      "Yes. WhatsApp automation and Telegram bot alert setups start at ₹4,999. Meta WhatsApp API conversation fees (if used) are billed separately by your provider.",
  },
  {
    question: "Do we get ownership and training after launch?",
    answer:
      "Yes. Every custom build includes walkthrough training for your staff and clear handover documentation.",
  },
];

export default function CrmSoftwarePage() {
  return (
    <div className="bg-background">
      <JsonLd
        data={serviceSchema({
          name: "CRM & Business Software",
          description: "Custom CRM, school management, inventory, billing software and WhatsApp automation for growing businesses in Kerala. Automation setups from ₹4,999.",
          path: "/crm-software",
        })}
      />
      <JsonLd data={faqSchema(faqs)} />
      <DivisionHero
        division="crm"
        breadcrumb={[{ label: "CRM & Business Software" }]}
        title="Business software that ends the spreadsheet hunt."
        description="Custom CRM, school management, inventory, billing and workflow automation. Every lead, fee and follow-up sits in one place your whole team can find."
        price="Custom quote. Automation from ₹4,999."
        actionLabel="Ask for a quote"
        actionHref="#enquiry"
        whatsAppMessage={WHATSAPP_MESSAGES.crmSoftware}
      />

      {/* Modules */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="font-display text-sm font-bold text-brand">Software Solutions</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-foreground sm:text-4xl">
            Focused tools built around how your business actually works.
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {softwareModules.map((mod) => {
              const Icon = mod.icon;
              return (
                <Link
                  key={mod.title}
                  href={mod.href}
                  className="group flex flex-col rounded-3xl border border-border bg-white p-6 transition-all hover:border-brand/45 hover:shadow-lg"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex size-10 items-center justify-center rounded-xl bg-ice text-brand group-hover:bg-brand group-hover:text-white transition-colors">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-bold text-brand tabular-nums">{mod.price}</span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-foreground">{mod.title}</h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed flex-1">{mod.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand">
                    <span>Explore Module</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section className="border-y border-border bg-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-display text-3xl font-extrabold text-foreground mb-8">CRM &amp; Software Concepts</h2>
          <PortfolioGrid showFilters={false} initialCategory="CRM" limit={3} />
        </div>
      </section>

      {/* FAQs & Contact */}
      <section id="enquiry" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl font-extrabold text-foreground mb-6">Software FAQs</h2>
            <FaqAccordion items={faqs} />
          </div>
          <div className="lg:col-span-6">
            <ContactForm
              compact
              defaultService="CRM System"
              heading="Scope Your Custom Software"
              subheading="Tell us about your team workflow and goals for a tailored quote."
            />
          </div>
        </div>
      </section>
    </div>
  );
}
