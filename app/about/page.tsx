"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  Zap,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ShieldCheck,
  Award,
  Target,
  Terminal,
  Heart,
} from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";
import PartnerLogoGrid from "@/components/PartnerLogoGrid";

// JSON-LD Schema for About Page SEO
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  mainEntity: {
    "@type": "Organization",
    name: "Hyrops IT Services",
    url: "https://hyrops.com",
    logo: "https://hyrops.com/icon.png",
    description:
      "Hyrops IT Services is an enterprise technology consulting and cloud engineering firm specializing in Azure DevOps, Kubernetes platform engineering, DevSecOps, and full-stack AI web development.",
    knowsAbout: [
      "Microsoft Azure",
      "AWS",
      "Kubernetes",
      "Terraform",
      "Azure DevOps",
      "Next.js 15",
      "DevSecOps",
      "Site Reliability Engineering (SRE)",
    ],
  },
};

const companyStats = [
  { value: "99.99%", label: "Client Platform Uptime SLA" },
  { value: "10x", label: "Average CI/CD Deployment Speedup" },
  { value: "40%", label: "Average Cloud Infrastructure Cost Reduction" },
  { value: "< 15m", label: "P1 Incident Response SLA" },
];

const coreValues = [
  {
    number: "01",
    title: "Declarative Engineering Craft",
    icon: Terminal,
    description:
      "Everything we build is expressed as code—from Terraform IaC scripts and GitOps pipelines to automated test suites. We eliminate manual click-ops and fragile configurations.",
  },
  {
    number: "02",
    title: "Production-First Reliability",
    icon: ShieldCheck,
    description:
      "We design system architectures under the assumption that hardware and networks will fail. Our multi-region, zero-downtime blueprints ensure your operations never skip a beat.",
  },
  {
    number: "03",
    title: "Radical Transparency & Knowledge Transfer",
    icon: Heart,
    description:
      "We reject black-box consulting. Every pipeline, cluster setup, and architectural decision is fully documented, co-engineered, and handed over to your internal teams.",
  },
  {
    number: "04",
    title: "Embedded FinOps Responsibility",
    icon: Target,
    description:
      "Performance without financial stewardship is incomplete engineering. We embed real-time cost telemetry and auto-scaling policies to ensure every dollar spent returns maximum value.",
  },
];

const companyMilestones = [
  {
    year: "2021",
    title: "Foundation & Cloud-Native Focus",
    description:
      "Hyrops was founded with a clear mandate: help growing organizations eliminate delivery friction through cloud-native architecture and automated Azure DevOps pipelines.",
  },
  {
    year: "2022",
    title: "Kubernetes & Platform Engineering Expansion",
    description:
      "Expanded specialized practices into container orchestration, building production-grade AKS and EKS clusters with automated GitOps workflows.",
  },
  {
    year: "2023",
    title: "Launch of 24x7 SRE Managed Cloud Operations",
    description:
      "Introduced continuous 24x7 SRE operations with guaranteed sub-15 minute response times, integrated DevSecOps compliance scanning, and FinOps audits.",
  },
  {
    year: "2024",
    title: "Full-Stack AI & Enterprise Web Capabilities",
    description:
      "Integrated Next.js 15 and Generative AI / LLM engineering capabilities to build sub-second, intelligent digital applications for global clients.",
  },
  {
    year: "Present",
    title: "Global Multi-Cloud Transformation",
    description:
      "Partnering with enterprises across Fintech, Healthcare, E-Commerce, and SaaS to deliver resilient multi-cloud engineering and high-availability operations.",
  },
];

const engineeringCertifications = [
  "Microsoft Certified: Azure Solutions Architect Expert",
  "AWS Certified DevOps Engineer – Professional",
  "Certified Kubernetes Administrator (CKA)",
  "HashiCorp Certified: Terraform Associate",
  "Certified Information Systems Security Professional (CISSP)",
];

const faqItems = [
  {
    question: "Where are Hyrops engineering teams based?",
    answer:
      "Hyrops operates with a distributed global team of senior Cloud Architects, Site Reliability Engineers, and Full-Stack Developers, allowing us to provide 24x7x365 continuous SRE coverage across all major time zones.",
  },
  {
    question: "How do Hyrops engineers integrate with our existing team?",
    answer:
      "We work either as a co-engineering pod embedded directly in your Slack/Teams and git repositories or as an autonomous task force delivering end-to-end cloud migrations and platform initiatives.",
  },
  {
    question: "What is your approach to code ownership and intellectual property?",
    answer:
      "You retain 100% ownership of all written code, Terraform scripts, CI/CD pipelines, and documentation. We deliver everything directly to your private code repositories with zero vendor lock-in.",
  },
  {
    question: "How quickly can Hyrops mobilize a senior engineering team?",
    answer:
      "Following an initial technical discovery session, we can usually assemble and onboard a dedicated pod of senior Cloud and DevOps architects within 5 to 10 business days.",
  },
];

export default function AboutPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* Schema Script for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden bg-[#0F172A] px-6 pt-24 pb-20 sm:px-10 sm:pt-32 sm:pb-28 lg:px-16 lg:pt-36 lg:pb-32">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_85%_20%,rgba(37,99,235,0.4),transparent_30%),radial-gradient(circle_at_20%_80%,rgba(6,182,212,0.2),transparent_30%)]"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20"
        />

        <div className="mx-auto max-w-7xl">
          <Breadcrumb items={[{ label: "About Us" }]} />

          <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-950/40 px-4 py-1.5 text-xs font-semibold tracking-wider text-cyan-300 uppercase shadow-lg"
              >
                <Zap className="size-3.5 text-cyan-400" />
                Engineering Culture & Vision
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl"
              >
                Architects of Resilient,{" "}
                <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                  High-Availability Cloud Systems.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl"
              >
                Hyrops IT Services was built on a simple premise: modern enterprises need technical partners who combine deep cloud architecture, automated DevOps velocity, and software craftsmanship into a single discipline.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mt-10 flex flex-wrap gap-4"
              >
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-cyan-400 px-7 py-4 text-sm font-semibold text-slate-950 transition duration-300 hover:bg-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                >
                  Partner With Hyrops
                  <ArrowRight className="ml-2 size-4" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-800/80 px-7 py-4 text-sm font-semibold text-white transition duration-300 hover:border-slate-500 hover:bg-slate-800"
                >
                  Explore Our Capabilities
                </Link>
              </motion.div>
            </div>

            {/* Right Summary Visual Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-5 rounded-3xl border border-white/10 bg-slate-900/80 p-8 backdrop-blur-xl shadow-2xl"
            >
              <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                <Award className="size-6 text-cyan-400" />
                <div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                    Senior Certified Expertise
                  </h3>
                  <p className="text-xs text-slate-400">Practitioner-Led Cloud Engineering</p>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {engineeringCertifications.map((cert) => (
                  <div key={cert} className="flex items-start gap-2.5">
                    <CheckCircle2 className="size-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span className="text-xs font-medium text-slate-300">
                      {cert}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Key Metric Counters */}
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 border-t border-slate-800 pt-12">
            {companyStats.map((st, idx) => (
              <div key={idx} className="rounded-2xl border border-slate-800/80 bg-slate-950/50 p-6">
                <p className="text-3xl font-extrabold text-cyan-400">{st.value}</p>
                <p className="mt-2 text-xs font-semibold text-slate-300">{st.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CORE VALUES & PHILOSOPHY */}
      <section className="bg-white py-24 px-6 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-xs font-bold tracking-widest text-[#2563EB] uppercase">
              Our DNA
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
              Principles That Drive Our Engineering
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              We govern every client engagement with rigorous standards, code-first automation, and radical operational transparency.
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {coreValues.map((val) => {
              const ValIcon = val.icon;
              return (
                <div
                  key={val.number}
                  className="group flex flex-col justify-between rounded-3xl border border-slate-200 bg-slate-50/70 p-8 transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:bg-white hover:shadow-xl"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex size-12 items-center justify-center rounded-2xl bg-blue-100 text-[#2563EB] transition duration-300 group-hover:bg-[#2563EB] group-hover:text-white">
                        <ValIcon className="size-6" />
                      </div>
                      <span className="text-xs font-mono font-bold text-slate-400">
                        {val.number}
                      </span>
                    </div>

                    <h3 className="mt-6 text-xl font-bold text-[#0F172A]">
                      {val.title}
                    </h3>

                    <p className="mt-3 text-xs leading-relaxed text-slate-600">
                      {val.description}
                    </p>
                  </div>

                  <div className="mt-8 h-1 w-12 rounded-full bg-cyan-400 transition-all duration-300 group-hover:w-full" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* COMPANY EVOLUTION TIMELINE */}
      <section className="bg-slate-900 py-24 px-6 text-white sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-xs font-bold tracking-widest text-cyan-400 uppercase">
              Our Journey
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">
              The Evolution of Hyrops
            </h2>
            <p className="mt-4 text-lg text-slate-300">
              How continuous engineering refinement shaped our enterprise capabilities.
            </p>
          </div>

          <div className="mt-16 relative border-l border-slate-800 ml-4 md:ml-32 space-y-12">
            {companyMilestones.map((ms, idx) => (
              <div key={idx} className="relative pl-8 md:pl-12 group">
                {/* Timeline Dot */}
                <div className="absolute -left-[9px] top-1.5 size-4 rounded-full border-2 border-cyan-400 bg-slate-950 transition duration-300 group-hover:bg-cyan-400" />

                <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-8">
                  <span className="text-2xl font-mono font-bold text-cyan-400 shrink-0">
                    {ms.year}
                  </span>
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      {ms.title}
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
                      {ms.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STRATEGIC ALLIANCES & PARTNER LOGO GRID */}
      <PartnerLogoGrid />

      {/* FREQUENTLY ASKED QUESTIONS */}
      <section className="bg-slate-50 py-24 px-6 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <span className="text-xs font-bold tracking-widest text-[#2563EB] uppercase">
              About Hyrops FAQ
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              Frequently Asked Questions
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
                    className="flex w-full items-center justify-between p-6 text-left font-bold text-[#0F172A] focus:outline-none"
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
            eyebrow="Build With Confidence"
            title="Ready to partner with a senior engineering team?"
            description="Let's discuss how Hyrops can accelerate your cloud architecture, DevOps pipelines, and digital application initiatives."
            primaryLabel="Start a Conversation"
            primaryHref="/contact"
            secondaryLabel="Explore Our Services"
            secondaryHref="/services"
          />
        </div>
      </section>
    </>
  );
}
