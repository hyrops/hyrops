"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Zap,
  Mail,
  CheckCircle2,
  ChevronDown,
  Globe,
  Headphones,
  MapPin,
  Clock,
  ShieldAlert,
  Building2,
  Lock,
  Compass,
  Briefcase,
  Share2,
  ExternalLink,
  PhoneCall,
  Sparkles,
  Navigation,
  Copy,
  Check,
  Send,
} from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";
import ContactForm from "@/components/ContactForm";
import { contactConfig } from "@/config/contactConfig";

// Structured JSON-LD Schema for Contact Page SEO
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact Hyrops IT Services - Corporate Headquarters",
  description:
    "Hyrops IT Services is headquartered in Technopark, Thiruvananthapuram, Kerala, delivering Cloud Engineering, DevOps, Platform Engineering, AI Solutions and Managed Services for clients across India, the Middle East and global markets.",
  url: `${contactConfig.websiteUrl}/contact`,
  mainEntity: {
    "@type": "Organization",
    name: contactConfig.companyName,
    url: contactConfig.websiteUrl,
    email: contactConfig.emails.info,
    telephone: contactConfig.phoneNumbers.primary,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Janvi Building, Technopark Road, Kazhakkoottam",
      addressLocality: "Thiruvananthapuram",
      addressRegion: "Kerala",
      postalCode: "695582",
      addressCountry: "India",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "General Technical Inquiries",
        email: contactConfig.emails.info,
        telephone: contactConfig.phoneNumbers.primary,
        availableLanguage: ["English"],
      },
      {
        "@type": "ContactPoint",
        contactType: "Enterprise Sales & Solutions",
        email: contactConfig.emails.sales,
        telephone: contactConfig.phoneNumbers.directSales,
        availableLanguage: ["English"],
      },
      {
        "@type": "ContactPoint",
        contactType: "24x7 SRE Managed Escalations",
        email: contactConfig.emails.support,
        telephone: contactConfig.phoneNumbers.sreEmergency,
        availableLanguage: ["English"],
      },
      {
        "@type": "ContactPoint",
        contactType: "Careers & Talent",
        email: contactConfig.emails.careers,
        availableLanguage: ["English"],
      },
    ],
  },
};

const commonTopics = [
  {
    title: "Cloud Migration & Architecture",
    description: "Multi-cloud topologies, AWS/Azure zero-downtime migration, FinOps audits.",
  },
  {
    title: "Azure DevOps & Platform Engineering",
    description: "CI/CD pipelines, GitOps with ArgoCD, developer self-service portals.",
  },
  {
    title: "Kubernetes & Microservices",
    description: "AKS / EKS cluster provisioning, service mesh, container security.",
  },
  {
    title: "Full-Stack Web & AI Engineering",
    description: "Next.js 15 enterprise web applications, GenAI / LLM API integration.",
  },
  {
    title: "DevSecOps & Compliance Hardening",
    description: "Automated SAST/DAST scanning, Zero-Trust IAM, SOC2/HIPAA readiness.",
  },
  {
    title: "24x7 SRE Managed Operations",
    description: "Continuous cloud monitoring, incident response SLAs, disaster recovery.",
  },
];

const whyContactUsPillars = [
  {
    icon: Building2,
    title: "Direct Senior Architect Access",
    description: "You speak directly with senior cloud architects and lead SRE engineers—never junior reps.",
  },
  {
    icon: Lock,
    title: "Mutual NDA Ready",
    description: "We execute mutual non-disclosure agreements prior to reviewing proprietary codebases or topologies.",
  },
  {
    icon: Compass,
    title: "Vendor-Neutral Blueprinting",
    description: "We design multi-cloud solutions (Azure, AWS, Kubernetes) to prevent single-vendor lock-in.",
  },
  {
    icon: Briefcase,
    title: "Clear Engagement SLA",
    description: "Guaranteed initial technical response in under 4 business hours with formal scope proposal in 48 hours.",
  },
];

const faqItems = [
  {
    question: "What happens after I submit a contact enquiry?",
    answer:
      "A senior Hyrops Cloud Architect reviews your details and schedules an initial 30-minute discovery call within 4 business hours to understand your technical objectives and constraints.",
  },
  {
    question: "Do you sign non-disclosure agreements (NDAs) prior to technical discovery?",
    answer:
      "Yes. We prioritize security and confidentiality. We can execute a standard mutual NDA before reviewing your codebase, infrastructure, or project specifications.",
  },
  {
    question: "Where is Hyrops IT Services headquartered?",
    answer:
      "Hyrops IT Services is headquartered in Technopark, Thiruvananthapuram, Kerala, India (Janvi Building, Technopark Road, Kazhakkoottam, 695582).",
  },
  {
    question: "How do I reach emergency 24x7 SRE support for active infrastructure?",
    answer:
      "Active enterprise clients with SRE Managed Service contracts should email support@hyrops.com or call our dedicated emergency hotline for sub-15 minute triage.",
  },
  {
    question: "What email addresses should I use for specific departments?",
    answer:
      "For general inquiries use info@hyrops.com; for sales & custom proposals use sales@hyrops.com; for career opportunities use careers@hyrops.com; for active client support use support@hyrops.com.",
  },
];

const departmentEmails = [
  {
    key: "info",
    label: "General Inquiries",
    email: contactConfig.emails.info,
    icon: Mail,
    badgeColor: "border-cyan-500/30 bg-cyan-950/40 text-cyan-300",
    iconColor: "text-cyan-400",
    description: "Technical discovery, general consultations & media inquiries",
  },
  {
    key: "sales",
    label: "Sales & Enterprise Proposals",
    email: contactConfig.emails.sales,
    icon: Briefcase,
    badgeColor: "border-blue-500/30 bg-blue-950/40 text-blue-300",
    iconColor: "text-blue-400",
    description: "Custom project scoping, cloud audits & enterprise licensing",
  },
  {
    key: "support",
    label: "24x7 SRE Client Support",
    email: contactConfig.emails.support,
    icon: Headphones,
    badgeColor: "border-amber-500/30 bg-amber-950/40 text-amber-300",
    iconColor: "text-amber-400",
    description: "P1 incident escalations & 24x7 managed client operations",
  },
  {
    key: "careers",
    label: "Careers & Talent",
    email: contactConfig.emails.careers,
    icon: Globe,
    badgeColor: "border-indigo-500/30 bg-indigo-950/40 text-indigo-300",
    iconColor: "text-indigo-400",
    description: "Cloud engineering careers, internship & consulting roles",
  },
];

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  const hqOffice = contactConfig.offices[0];

  const handleCopyEmail = (emailStr: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(emailStr);
    setCopiedEmail(emailStr);
    setTimeout(() => setCopiedEmail(null), 2500);
  };

  const googleMapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${hqOffice.officeName}, Janvi Building, Technopark Road, Kazhakkoottam, Thiruvananthapuram, Kerala 695582, India`
  )}`;

  const embeddedMapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    "Janvi Building Technopark Road Kazhakkoottam Thiruvananthapuram Kerala 695582 India"
  )}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <>
      {/* Schema Script for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* TOP NOTIFICATION BANNER - PREFERRED OPTION A: Dark Slate #0F172A, Text #FFFFFF, Accent #06B6D4 */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative z-30 bg-[#0F172A] border-b border-cyan-500/30 text-white py-3 px-4 sm:px-6 shadow-md"
      >
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm font-medium">
          <div className="flex items-center gap-3">
            <span className="relative flex size-2.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#06B6D4] opacity-75" />
              <span className="relative inline-flex rounded-full size-2.5 bg-[#06B6D4]" />
            </span>

            <div className="flex items-center gap-2">
              <ShieldAlert className="size-4 text-[#06B6D4] shrink-0" />
              <span className="text-slate-100">
                <strong className="text-white font-bold">{contactConfig.emergencyNotice.title}</strong>{" "}
                <span className="text-slate-300 hidden md:inline">
                  {contactConfig.emergencyNotice.message}
                </span>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={`mailto:${contactConfig.emails.support}`}
              className="inline-flex items-center gap-1.5 bg-[#06B6D4] hover:bg-cyan-400 text-slate-950 font-bold px-3.5 py-1 rounded-full text-xs transition duration-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-cyan-300"
            >
              <span>Escalate to support@hyrops.com</span>
              <Send className="size-3" />
            </a>
          </div>
        </div>
      </motion.div>

      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden bg-[#0F172A] px-6 pt-16 pb-20 sm:px-10 sm:pt-24 sm:pb-28 lg:px-16 lg:pt-28 lg:pb-32">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_85%_20%,rgba(6,182,212,0.35),transparent_35%),radial-gradient(circle_at_20%_80%,rgba(37,99,235,0.25),transparent_35%)]"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-25"
        />

        <div className="mx-auto max-w-7xl">
          <Breadcrumb items={[{ label: "Contact" }]} />

          <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-950/50 px-4 py-1.5 text-xs font-semibold tracking-wider text-cyan-300 uppercase shadow-lg backdrop-blur-md"
              >
                <Zap className="size-3.5 text-cyan-400" />
                Enterprise Contact Hub
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl"
              >
                Let’s Discuss Your Next{" "}
                <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                  Technology Milestone.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl"
              >
                Whether you need a full cloud migration blueprint, Azure DevOps pipeline automation, Kubernetes platform engineering, or full-stack AI web development—our senior team is ready.
              </motion.p>
            </div>

            {/* Right Summary Card: Configured Departments */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-5 rounded-3xl border border-white/10 bg-slate-900/80 p-6 sm:p-8 backdrop-blur-xl shadow-2xl"
            >
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <h3 className="text-xs font-mono text-cyan-400 uppercase tracking-wider flex items-center gap-2">
                  <Sparkles className="size-4 text-cyan-400" />
                  <span>Direct Department Contacts</span>
                </h3>
                <span className="text-[10px] font-mono text-slate-400 bg-slate-800 px-2.5 py-0.5 rounded-full">
                  Clickable Mailto
                </span>
              </div>

              <div className="mt-5 space-y-3">
                {departmentEmails.map((dept) => {
                  const IconComponent = dept.icon;
                  const isCopied = copiedEmail === dept.email;

                  return (
                    <div
                      key={dept.key}
                      className="group relative flex items-center justify-between gap-3 rounded-2xl border border-white/5 bg-slate-950/70 p-3.5 transition duration-200 hover:border-cyan-500/40 hover:bg-slate-950/90"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className={`flex size-9 shrink-0 items-center justify-center rounded-xl border ${dept.badgeColor}`}>
                          <IconComponent className="size-4" />
                        </div>
                        <div className="min-w-0">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block truncate">
                            {dept.label}
                          </span>
                          <a
                            href={`mailto:${dept.email}`}
                            className="text-xs font-bold font-mono text-white hover:text-cyan-300 transition block truncate"
                          >
                            {dept.email}
                          </a>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={(e) => handleCopyEmail(dept.email, e)}
                          title="Copy email address"
                          className="p-1.5 text-slate-400 hover:text-cyan-300 hover:bg-slate-800 rounded-lg transition"
                          aria-label={`Copy ${dept.email}`}
                        >
                          {isCopied ? (
                            <Check className="size-3.5 text-emerald-400" />
                          ) : (
                            <Copy className="size-3.5" />
                          )}
                        </button>
                        <a
                          href={`mailto:${dept.email}`}
                          title="Send Email"
                          className="p-1.5 text-cyan-400 hover:text-white hover:bg-cyan-950/80 rounded-lg transition"
                          aria-label={`Email ${dept.email}`}
                        >
                          <ExternalLink className="size-3.5" />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* MAIN FORM & WHY CONTACT US SECTION */}
      <section className="bg-white py-24 px-6 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Context & Why Contact Us */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold tracking-widest text-[#2563EB] uppercase">
                Technical Discovery
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
                Start a Purposeful Technical Conversation
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                Skip generic sales calls. You will speak directly with senior cloud architects and software engineers who understand infrastructure, pipelines, and code quality.
              </p>

              {/* Quick Response Promise Banner */}
              <div className="mt-6 rounded-2xl border border-cyan-200 bg-cyan-50/60 p-5 flex items-start gap-3">
                <Clock className="size-5 text-cyan-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider">
                    Quick Response Promise
                  </h4>
                  <p className="text-xs text-slate-700 mt-1">
                    Guaranteed response in <strong className="text-[#2563EB]">{contactConfig.quickResponsePromise.slaTime}</strong>. {contactConfig.quickResponsePromise.description}
                  </p>
                </div>
              </div>

              {/* Why Contact Us Pillars */}
              <div className="mt-8 border-t border-slate-200 pt-6">
                <h3 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider">
                  Why Work With Hyrops?
                </h3>
                <div className="mt-4 space-y-4">
                  {whyContactUsPillars.map((pillar) => {
                    const Icon = pillar.icon;
                    return (
                      <div key={pillar.title} className="flex items-start gap-3">
                        <div className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB]">
                          <Icon className="size-4" />
                        </div>
                        <div>
                          <strong className="text-xs font-bold text-[#0F172A] block">{pillar.title}</strong>
                          <span className="text-xs text-slate-500">{pillar.description}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Typical Topics */}
              <div className="mt-8 border-t border-slate-200 pt-6">
                <h3 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider">
                  Typical Discovery Topics:
                </h3>
                <div className="mt-4 space-y-3">
                  {commonTopics.map((top) => (
                    <div key={top.title} className="flex items-start gap-3">
                      <CheckCircle2 className="size-4 text-cyan-500 shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-xs font-bold text-[#0F172A] block">{top.title}</strong>
                        <span className="text-xs text-slate-500">{top.description}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Interactive Form Component */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* CORPORATE HEADQUARTERS & TRIVANDRUM MAP SECTION */}
      <section className="bg-slate-900 py-24 px-6 text-white sm:px-10 lg:px-16 relative overflow-hidden border-t border-slate-800">
        <div className="mx-auto max-w-7xl">
          {/* SECTION HEADER */}
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest inline-flex items-center gap-1.5 bg-cyan-950/60 px-3.5 py-1 rounded-full border border-cyan-800/50">
              <Building2 className="size-3.5 text-cyan-400" />
              Corporate Headquarters
            </span>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl text-white">
              Visit Our Corporate Headquarters
            </h2>

            {/* EXACT REQUIRED DESCRIPTION PARAGRAPH */}
            <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base max-w-3xl mx-auto font-normal">
              Hyrops IT Services is headquartered in Technopark, Thiruvananthapuram, Kerala, delivering Cloud Engineering, DevOps, Platform Engineering, AI Solutions and Managed Services for clients across India, the Middle East and global markets.
            </p>
          </div>

          {/* SINGLE HEADQUARTERS CARD & EMBEDDED MAP GRID */}
          <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:items-stretch">
            {/* Left Card: Corporate Headquarters Details */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl border border-cyan-500/30 bg-slate-950/80 p-8 backdrop-blur-xl shadow-2xl relative overflow-hidden">
              <div aria-hidden="true" className="absolute -right-12 -top-12 size-48 rounded-full bg-cyan-500/10 blur-3xl" />

              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-cyan-950 px-3.5 py-1 text-xs font-bold text-cyan-300 border border-cyan-700/50 font-mono flex items-center gap-1.5">
                    <Building2 className="size-3.5 text-cyan-400" />
                    Corporate Headquarters
                  </span>
                  <span className="flex items-center gap-1 text-[11px] font-mono text-emerald-400 bg-emerald-950/80 border border-emerald-800/60 px-2.5 py-0.5 rounded-full">
                    <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Active Hub
                  </span>
                </div>

                <h3 className="mt-6 text-3xl font-extrabold text-white tracking-tight">
                  {hqOffice.officeName}
                </h3>

                {/* Structured Address Display with Icons */}
                <div className="mt-6 space-y-4 text-slate-300 text-sm border-t border-slate-800/80 pt-6">
                  <div className="flex items-start gap-3">
                    <MapPin className="size-5 text-cyan-400 shrink-0 mt-0.5" />
                    <div className="space-y-0.5">
                      <strong className="text-white font-bold block text-base">
                        Janvi Building
                      </strong>
                      <p className="text-slate-300">Technopark Road, Kazhakkoottam</p>
                      <p className="text-slate-300">
                        Thiruvananthapuram, Kerala <span className="font-mono text-cyan-300 font-semibold">695582</span>
                      </p>
                      <p className="text-slate-400 text-xs font-semibold pt-1">India</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 border-t border-slate-800/60 pt-4">
                    <PhoneCall className="size-5 text-cyan-400 shrink-0" />
                    <div>
                      <span className="text-[10px] font-mono uppercase text-slate-400 block">Board Line</span>
                      <a
                        href={`tel:${contactConfig.phoneNumbers.primary}`}
                        className="font-mono text-sm font-bold text-cyan-300 hover:text-white transition"
                      >
                        {contactConfig.phoneNumbers.primary}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 border-t border-slate-800/60 pt-4">
                    <Mail className="size-5 text-cyan-400 shrink-0" />
                    <div>
                      <span className="text-[10px] font-mono uppercase text-slate-400 block">Official Inquiries</span>
                      <a
                        href={`mailto:${contactConfig.emails.info}`}
                        className="font-mono text-sm font-bold text-cyan-300 hover:text-white transition"
                      >
                        {contactConfig.emails.info}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 border-t border-slate-800/60 pt-4">
                    <Navigation className="size-5 text-cyan-400 shrink-0" />
                    <div>
                      <span className="text-[10px] font-mono uppercase text-slate-400 block">Geo Coordinates</span>
                      <span className="font-mono text-xs text-slate-300">
                        Lat: {hqOffice.mapCoordinates.lat}° N, Lng: {hqOffice.mapCoordinates.lng}° E
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center gap-3">
                <a
                  href={googleMapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-xs font-bold text-slate-950 hover:bg-white transition duration-200 shadow-lg shadow-cyan-500/20"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="size-4" />
                </a>
              </div>
            </div>

            {/* Right Card: Embedded Google Maps Container */}
            <div className="lg:col-span-7 rounded-3xl border border-slate-800 bg-slate-950 p-4 sm:p-6 shadow-2xl flex flex-col justify-between">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4 pb-4 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <Compass className="size-5 text-cyan-400" />
                  <div>
                    <h4 className="text-sm font-bold text-white">
                      Trivandrum Office Map
                    </h4>
                    <span className="text-xs text-slate-400 font-mono">
                      Technopark Campus, Thiruvananthapuram, Kerala
                    </span>
                  </div>
                </div>

                <a
                  href={googleMapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 border border-slate-700 px-3.5 py-1.5 text-xs font-semibold text-cyan-300 hover:text-white hover:border-cyan-400 transition"
                >
                  <span>Get Directions</span>
                  <Navigation className="size-3.5 text-cyan-400" />
                </a>
              </div>

              {/* Embedded Google Maps iFrame */}
              <div className="relative w-full h-[360px] sm:h-[420px] rounded-2xl overflow-hidden border border-slate-800 shadow-inner bg-slate-900">
                <iframe
                  title="Trivandrum Office Map - Hyrops IT Services Corporate Headquarters"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: "brightness(0.92) contrast(1.05)" }}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  src={embeddedMapUrl}
                  className="w-full h-full rounded-2xl"
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 font-mono pt-2">
                <span className="flex items-center gap-1.5 text-slate-300">
                  <MapPin className="size-3.5 text-cyan-400" /> Kazhakkoottam, Trivandrum - 695582
                </span>
                <span className="text-slate-500">Technopark Phase 1 &amp; Campus Access</span>
              </div>
            </div>
          </div>

          {/* Business Hours & Social Media Bar */}
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-6">
              <h4 className="text-xs font-mono text-cyan-400 uppercase tracking-wider flex items-center gap-2">
                <Clock className="size-4" /> Operations & Business Hours
              </h4>
              <div className="mt-4 space-y-3 text-xs text-slate-300">
                <div className="flex justify-between border-b border-slate-800 pb-2">
                  <span className="text-slate-400">Technical Consultations:</span>
                  <span className="font-semibold text-white">{contactConfig.businessHours.consultations}</span>
                </div>
                <div className="flex justify-between border-b border-slate-800 pb-2">
                  <span className="text-slate-400">24x7 SRE Incident Hotline:</span>
                  <span className="font-bold text-cyan-400">{contactConfig.businessHours.sreSupport}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Timezone Coverage:</span>
                  <span className="font-semibold text-white">{contactConfig.businessHours.timezones}</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-6">
              <h4 className="text-xs font-mono text-cyan-400 uppercase tracking-wider flex items-center gap-2">
                <Share2 className="size-4" /> Social & Technical Channels
              </h4>
              <p className="text-xs text-slate-400 mt-2">
                Follow our official engineering blogs, open-source repositories, and platform releases:
              </p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {contactConfig.socialLinks.map((soc) => (
                  <a
                    key={soc.platform}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/90 px-3.5 py-2.5 text-xs text-slate-300 hover:border-cyan-400 hover:text-white transition"
                  >
                    <span className="font-bold">{soc.platform}</span>
                    <span className="font-mono text-[10px] text-cyan-400">{soc.handle}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="bg-slate-50 py-24 px-6 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <span className="text-xs font-bold tracking-widest text-[#2563EB] uppercase">
              Contact FAQ
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              Questions About Getting Started?
            </h2>
          </div>

          <div className="mt-12 space-y-4">
            {faqItems.map((item, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="rounded-2xl border border-slate-200 bg-white overflow-hidden transition shadow-xs"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="flex w-full items-center justify-between p-6 text-left font-bold text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                    aria-expanded={isOpen}
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`size-5 text-slate-500 transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-[#2563EB]" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="border-t border-slate-200 p-6 pt-3 text-sm leading-relaxed text-slate-600">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-white py-16 px-6 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <CTA
            eyebrow="Ready to Elevate Your Platform?"
            title="Accelerate your technology outcomes today."
            description="Explore our complete catalog of cloud, Azure DevOps, microservices, and AI capabilities."
            primaryLabel="View Capabilities Catalog"
            primaryHref="/services"
            secondaryLabel="Explore Enterprise Solutions"
            secondaryHref="/solutions"
          />
        </div>
      </section>
    </>
  );
}
