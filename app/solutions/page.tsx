"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  Cloud,
  Workflow,
  Sparkles,
  ShieldCheck,
  Zap,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Check,
  X,
  TrendingUp,
} from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";

// Structured Data for Solutions Page SEO (JSON-LD)
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Enterprise Technology Solutions",
  provider: {
    "@type": "Organization",
    name: "Hyrops IT Services",
    url: "https://hyrops.com",
  },
  serviceType: "Cloud Modernization, DevOps Transformation & AI Solutions",
  areaServed: "Global",
  description:
    "Tailored enterprise technology solutions combining cloud architecture, Azure DevOps automation, Kubernetes platform engineering, and AI application development.",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Hyrops Solution Offerings",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Cloud Modernization & FinOps Optimization",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "DevOps & Platform Engineering Blueprint",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "AI & Modern Full-Stack Web Engineering",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Zero-Trust DevSecOps & Security Hardening",
        },
      },
    ],
  },
};

const solutionCategories = [
  {
    id: "cloud-mod",
    title: "Cloud Modernization & FinOps",
    badge: "Cloud Transformation",
    icon: Cloud,
    tagline: "Reduce Cloud Spend by Up to 40% While Scaling Performance",
    summary:
      "Transform legacy, monolithic server setups into resilient, auto-scaling multi-cloud architectures built on Microsoft Azure and AWS.",
    stats: [
      { value: "40%", label: "Avg Cost Reduction" },
      { value: "99.99%", label: "Uptime SLA Guarantee" },
      { value: "Zero", label: "Migration Downtime" },
    ],
    features: [
      "Legacy to Cloud Migration Strategy & Execution",
      "Multi-Cloud Governance (Azure & AWS)",
      "FinOps Cloud Cost Optimization & Right-Sizing",
      "Automated Infrastructure as Code (Terraform / Bicep)",
    ],
    techStack: ["Azure", "AWS", "Terraform", "FinOps", "Bicep"],
  },
  {
    id: "devops-trans",
    title: "DevOps & Platform Engineering",
    badge: "Delivery Velocity",
    icon: Workflow,
    tagline: "Accelerate Release Cycles From Months to Minutes",
    summary:
      "Empower your engineering teams with self-service platform portals, automated CI/CD pipelines, and GitOps release strategies.",
    stats: [
      { value: "10x", label: "Faster Deployment Speed" },
      { value: "95%", label: "Automated Test Coverage" },
      { value: "15m", label: "Incident Recovery Time" },
    ],
    features: [
      "Automated Azure DevOps & GitHub Pipelines",
      "Developer Self-Service Portal Engineering",
      "GitOps Release Automation with ArgoCD",
      "End-to-End Observability (Prometheus & Grafana)",
    ],
    techStack: ["Azure DevOps", "GitHub Actions", "ArgoCD", "Docker", "Helm"],
  },
  {
    id: "ai-app",
    title: "AI & Application Engineering",
    badge: "Next-Gen Web & AI",
    icon: Sparkles,
    tagline: "Build Intelligent, Ultra-Fast Full-Stack Digital Products",
    summary:
      "Leverage Next.js 15, TypeScript, and Generative AI / LLM workflows to construct sub-second web applications and automated business logic.",
    stats: [
      { value: "< 1s", label: "Page Load Latency" },
      { value: "100%", label: "Type-Safe Architecture" },
      { value: "AI Native", label: "LLM Workflows" },
    ],
    features: [
      "Enterprise Next.js 15 & React Web Portals",
      "Generative AI & Gemini API Integrations",
      "High-Throughput Microservices & GraphQL",
      "Headless E-Commerce & Content Systems",
    ],
    techStack: ["Next.js 15", "TypeScript", "Node.js", "Gemini API", "PostgreSQL"],
  },
  {
    id: "cyber-security",
    title: "DevSecOps & Cyber Resilience",
    badge: "Security & Compliance",
    icon: ShieldCheck,
    tagline: "Bank-Grade Security Embedded Directly Into Your Codebase",
    summary:
      "Shift security left with automated SAST/DAST code analysis, identity governance, secret vaulting, and SOC2/HIPAA compliance tooling.",
    stats: [
      { value: "100%", label: "Automated Code Scans" },
      { value: "Zero-Trust", label: "IAM Enforcement" },
      { value: "SOC2", label: "Compliance Readiness" },
    ],
    features: [
      "Automated SAST & DAST Pipeline Vulnerability Scans",
      "HashiCorp Vault & Azure Key Vault Secrets Management",
      "SOC2, HIPAA, and ISO27001 Automated Compliance",
      "Zero-Trust Cloud Identity Architecture",
    ],
    techStack: ["Vault", "SonarQube", "Prisma Cloud", "Snyk", "Azure IAM"],
  },
];

const painPointComparison = [
  {
    challenge: "Manual, Error-Prone Deployments",
    legacyEffect: "Frustrated developers, frequent downtime during updates, delayed releases.",
    hyropsSolution: "100% Automated CI/CD pipelines with automated rollback & testing gates.",
  },
  {
    challenge: "Uncontrolled Cloud Costs",
    legacyEffect: "Over-provisioned idle cloud servers resulting in bloated monthly invoices.",
    hyropsSolution: "FinOps auto-scaling, spot instance policies, and resource right-sizing.",
  },
  {
    challenge: "Siloed Security Teams",
    legacyEffect: "Security checks performed at the end of cycles causing delayed launches.",
    hyropsSolution: "DevSecOps static and dynamic scanning integrated directly into git commits.",
  },
  {
    challenge: "Monolithic Application Latency",
    legacyEffect: "Sluggish, brittle applications that crash under sudden traffic spikes.",
    hyropsSolution: "Containerized microservices on auto-scaling Kubernetes (AKS/EKS).",
  },
];

const faqItems = [
  {
    question: "How do Hyrops solutions differ from standard software development?",
    answer:
      "We focus on end-to-end digital engineering—combining cloud infrastructure, DevOps pipelines, container platforms, and AI application development into a unified, outcome-driven blueprint.",
  },
  {
    question: "Can Hyrops solutions be customized for our existing cloud environment?",
    answer:
      "Yes. Whether your enterprise operates on Microsoft Azure, AWS, Google Cloud, or a hybrid setup, our solutions are engineered with cloud-agnostic Terraform and modular code architectures.",
  },
  {
    question: "How quickly can we expect measurable ROI from a Hyrops solution?",
    answer:
      "Most clients see immediate deployment speed improvements within 2 to 4 weeks, along with cloud infrastructure cost reductions averaging 30-40% within the first quarter.",
  },
  {
    question: "What security standards are supported in your solution blueprints?",
    answer:
      "Our solutions adhere strictly to Zero-Trust architecture, ISO27001, SOC2 Type II, HIPAA, and GDPR standards with built-in automated audit logging and vulnerability scanning.",
  },
];

export default function SolutionsPage() {
  const [activeTab, setActiveTab] = useState("cloud-mod");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const activeSolution =
    solutionCategories.find((s) => s.id === activeTab) || solutionCategories[0];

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
          <Breadcrumb items={[{ label: "Solutions" }]} />

          <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-950/40 px-4 py-1.5 text-xs font-semibold tracking-wider text-cyan-300 uppercase shadow-lg"
              >
                <Zap className="size-3.5 text-cyan-400" />
                Enterprise Digital Solutions
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl"
              >
                Turn Complex Technology Into{" "}
                <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                  Predictable Business Growth.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl"
              >
                Hyrops solves your critical technology challenges with battle-tested cloud architectures, automated DevOps pipelines, and AI-powered web applications engineered for speed and scale.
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
                  Schedule Solution Discovery
                  <ArrowRight className="ml-2 size-4" />
                </Link>
              </motion.div>
            </div>

            {/* Right Interactive Visual Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-5 rounded-3xl border border-white/10 bg-slate-900/80 p-8 backdrop-blur-xl shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-xs font-mono text-cyan-400 uppercase">
                  Solution Outcome Matrix
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-400">
                  <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Verified Impact
                </span>
              </div>

              <div className="mt-6 space-y-4">
                <div className="rounded-2xl border border-white/5 bg-slate-950 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-400">Cloud Efficiency</span>
                    <span className="text-xs font-bold text-emerald-400">-40% Spend</span>
                  </div>
                  <div className="mt-2 h-2 w-full rounded-full bg-slate-800">
                    <div className="h-2 rounded-full bg-cyan-400 w-[85%]" />
                  </div>
                </div>

                <div className="rounded-2xl border border-white/5 bg-slate-950 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-400">Release Frequency</span>
                    <span className="text-xs font-bold text-cyan-400">10x Acceleration</span>
                  </div>
                  <div className="mt-2 h-2 w-full rounded-full bg-slate-800">
                    <div className="h-2 rounded-full bg-blue-500 w-[95%]" />
                  </div>
                </div>

                <div className="rounded-2xl border border-white/5 bg-slate-950 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-400">System Availability</span>
                    <span className="text-xs font-bold text-indigo-400">99.99% SLA</span>
                  </div>
                  <div className="mt-2 h-2 w-full rounded-full bg-slate-800">
                    <div className="h-2 rounded-full bg-indigo-400 w-[99.9%]" />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE SOLUTION SHOWCASE */}
      <section className="bg-white py-24 px-6 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-xs font-bold tracking-widest text-[#2563EB] uppercase">
              Solution Architecture
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
              Engineered Blueprints for Digital Success
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Select a solution domain to examine our capabilities, deliverables, and quantifiable enterprise outcomes.
            </p>
          </div>

          {/* Tab Navigation */}
          <div className="mt-12 flex flex-wrap justify-center gap-3 border-b border-slate-200 pb-6">
            {solutionCategories.map((sol) => {
              const TabIcon = sol.icon;
              const isActive = activeTab === sol.id;
              return (
                <button
                  key={sol.id}
                  onClick={() => setActiveTab(sol.id)}
                  className={`flex items-center gap-2 rounded-full px-5 py-3 text-xs font-bold transition duration-300 ${
                    isActive
                      ? "bg-[#2563EB] text-white shadow-lg shadow-blue-500/20"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  <TabIcon className="size-4" />
                  <span>{sol.title}</span>
                </button>
              );
            })}
          </div>

          {/* Active Solution Feature Box */}
          <div className="mt-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSolution.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="rounded-3xl border border-slate-200 bg-slate-50/70 p-8 sm:p-12 lg:p-16 shadow-lg"
              >
                <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-7">
                    <span className="rounded-full bg-blue-100 px-3.5 py-1.5 text-xs font-bold text-[#2563EB]">
                      {activeSolution.badge}
                    </span>

                    <h3 className="mt-6 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
                      {activeSolution.title}
                    </h3>

                    <p className="mt-2 text-base font-semibold text-cyan-600">
                      {activeSolution.tagline}
                    </p>

                    <p className="mt-4 text-base leading-relaxed text-slate-600">
                      {activeSolution.summary}
                    </p>

                    <div className="mt-8 border-t border-slate-200/80 pt-6">
                      <h4 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider">
                        Core Capabilities Included:
                      </h4>
                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        {activeSolution.features.map((feat) => (
                          <div key={feat} className="flex items-start gap-2.5">
                            <CheckCircle2 className="size-4 text-cyan-500 shrink-0 mt-0.5" />
                            <span className="text-xs font-medium text-slate-700">
                              {feat}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold text-slate-400 mr-2">
                        Technologies:
                      </span>
                      {activeSolution.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-white border border-slate-200 px-3 py-1 text-xs font-medium text-slate-700 shadow-xs"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right Side Stats & CTA */}
                  <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
                    <div>
                      <h4 className="text-sm font-bold text-[#0F172A] uppercase tracking-wider">
                        Target Enterprise Outcomes
                      </h4>

                      <div className="mt-6 space-y-6">
                        {activeSolution.stats.map((st) => (
                          <div
                            key={st.label}
                            className="flex items-center justify-between border-b border-slate-100 pb-4 last:border-b-0"
                          >
                            <span className="text-xs text-slate-500">
                              {st.label}
                            </span>
                            <span className="text-2xl font-extrabold text-[#2563EB]">
                              {st.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Link
                      href="/contact"
                      className="mt-8 inline-flex items-center justify-center rounded-xl bg-[#0F172A] px-6 py-4 text-xs font-semibold text-white transition duration-300 hover:bg-[#2563EB]"
                    >
                      Request Solution Proposal
                      <ArrowRight className="ml-2 size-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* PAIN POINTS VS HYROPS SOLUTION MATRIX */}
      <section className="bg-slate-900 py-24 px-6 text-white sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-xs font-bold tracking-widest text-cyan-400 uppercase">
              The Difference
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">
              Legacy Bottlenecks vs. The Hyrops Blueprint
            </h2>
            <p className="mt-4 text-lg text-slate-300">
              How our engineered solutions eliminate the friction points holding back modern technology organizations.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {painPointComparison.map((item, idx) => (
              <div
                key={idx}
                className="rounded-3xl border border-slate-800 bg-slate-950/70 p-8 backdrop-blur-md"
              >
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <TrendingUp className="size-5 text-cyan-400" />
                  {item.challenge}
                </h3>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-rose-500/20 bg-rose-950/20 p-4">
                    <div className="flex items-center gap-2 text-xs font-bold text-rose-400 uppercase">
                      <X className="size-4" />
                      Legacy Approach
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">
                      {item.legacyEffect}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-emerald-500/20 bg-emerald-950/20 p-4">
                    <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase">
                      <Check className="size-4" />
                      Hyrops Blueprint
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">
                      {item.hyropsSolution}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS */}
      <section className="bg-white py-24 px-6 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <span className="text-xs font-bold tracking-widest text-[#2563EB] uppercase">
              Solutions FAQ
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
                  className="rounded-2xl border border-slate-200 bg-slate-50/50 overflow-hidden transition shadow-xs"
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
      <section className="bg-slate-50 py-16 px-6 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <CTA
            eyebrow="Transform Your Technology"
            title="Let’s design a solution around your business priorities."
            description="Whether you are modernizing a legacy platform or scaling delivery, Hyrops turns complex challenges into clear business growth."
            primaryLabel="Schedule Technical Consultation"
            primaryHref="/contact"
            secondaryLabel="Explore Capability Catalog"
            secondaryHref="/services"
          />
        </div>
      </section>
    </>
  );
}
