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
import Breadcrumb from "@/components/Breadcrumb";
import PortfolioGrid from "@/components/PortfolioGrid";
import FaqAccordion from "@/components/FaqAccordion";
import ContactForm from "@/components/ContactForm";
import WhatsAppButton from "@/components/WhatsAppButton";
import { contactConfig, WHATSAPP_MESSAGES } from "@/config/contactConfig";

export const metadata: Metadata = {
  title: "CRM & Business Software Development Kerala | School, Inventory & Billing | HYROPS",
  description:
    "Custom CRM systems, school management software, inventory & billing tools, customer management portals, and workflow automation built for growing businesses in Kerala.",
  alternates: { canonical: `${contactConfig.websiteUrl}/crm-software` },
  openGraph: {
    type: "website",
    url: `${contactConfig.websiteUrl}/crm-software`,
    title: "CRM & Business Software | HYROPS Kerala",
    description: "Custom CRM, school management, inventory, billing, and automation software.",
    images: [{ url: "/images/demo-dashboard.jpg", width: 1200, height: 900, alt: "HYROPS CRM & Business Software" }],
  },
};

const softwareModules = [
  { icon: Users, title: "CRM Systems", price: "Custom Quote", desc: "Capture leads from web, WhatsApp & phone, track follow-ups, quotes, and sales pipelines.", href: "/services/crm-development" },
  { icon: GraduationCap, title: "School Management System", price: "Custom Quote", desc: "Manage student records, admissions, attendance, fee summaries, and parent notices.", href: "/services/school-management-system" },
  { icon: Receipt, title: "Inventory & Billing Software", price: "Custom Quote", desc: "Track stock levels, purchase entries, invoices, and daily sales reports in one place.", href: "/services/erp-development" },
  { icon: MessageSquare, title: "WhatsApp & Telegram Automation", price: "From ₹4,999", desc: "Automate welcome flows, instant lead routing, FAQ replies, and order notifications.", href: "/services/whatsapp-automation" },
  { icon: Settings, title: "Workflow Automation", price: "From ₹4,999", desc: "Connect forms, CRMs, spreadsheets, and notifications to cut manual data entry.", href: "/services/business-automation" },
  { icon: Layers, title: "Custom Business Software", price: "Custom Quote", desc: "Tailored internal web portals, role-based dashboards, and customer management apps.", href: "/services/custom-software-development" },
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
    <div className="bg-[#FAF9FF]">
      {/* Hero */}
      <section className="border-b border-[#E6E3F2] bg-gradient-to-br from-white via-[#F6F3FF] to-[#E8DFFF]/70 pt-10 pb-16 sm:pt-14 sm:pb-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Breadcrumb items={[{ label: "CRM & Business Software" }]} />
          <div className="mt-4 grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#632BDB]">
                CRM &amp; Business Software · Custom Pricing
              </p>
              <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#0F1021] sm:text-5xl lg:text-6xl leading-[1.06] text-balance">
                Streamline Leads, Operations &amp; Teams With Custom Software.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5C5F7A] sm:text-lg">
                Replace scattered spreadsheets with clean CRM pipelines, school management portals,
                inventory &amp; billing software, and reliable workflow automation built around your team.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="#enquiry"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#09091B] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#632BDB] transition-colors"
                >
                  <span>Request Custom Quote</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <WhatsAppButton
                  message={WHATSAPP_MESSAGES.crmSoftware}
                  label="WhatsApp Enquiry"
                  variant="primary"
                  className="px-6 py-3.5"
                />
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[2rem] border border-[#E6E3F2] bg-white p-2.5 shadow-2xl shadow-[#09091B]/12">
                <div className="aspect-[4/3] overflow-hidden rounded-[1.5rem]">
                  <img
                    src="/images/demo-dashboard.jpg"
                    alt="CRM and business operations dashboard preview"
                    referrerPolicy="no-referrer"
                    className="size-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modules */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#632BDB]">Software Solutions</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-[#0F1021] sm:text-4xl">
            Focused tools built around how your business actually works.
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {softwareModules.map((mod) => {
              const Icon = mod.icon;
              return (
                <Link
                  key={mod.title}
                  href={mod.href}
                  className="group flex flex-col rounded-3xl border border-[#E6E3F2] bg-white p-6 transition-all hover:border-[#632BDB]/45 hover:shadow-lg"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex size-10 items-center justify-center rounded-xl bg-[#E8DFFF] text-[#632BDB] group-hover:bg-[#632BDB] group-hover:text-white transition-colors">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] font-bold text-[#632BDB] tabular-nums">{mod.price}</span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#0F1021]">{mod.title}</h3>
                  <p className="mt-2 text-sm text-[#5C5F7A] leading-relaxed flex-1">{mod.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#632BDB]">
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
      <section className="border-y border-[#E6E3F2] bg-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-display text-3xl font-extrabold text-[#0F1021] mb-8">CRM &amp; Software Concepts</h2>
          <PortfolioGrid showFilters={false} initialCategory="CRM" limit={3} />
        </div>
      </section>

      {/* FAQs & Contact */}
      <section id="enquiry" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl font-extrabold text-[#0F1021] mb-6">Software FAQs</h2>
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
