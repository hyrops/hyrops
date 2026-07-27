"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  Rocket,
  Building2,
  HeartPulse,
  ShoppingBag,
  Cpu,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  Zap,
  Lock,
  Globe,
  Award,
} from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";

// Structured JSON-LD Schema for Industry Solutions SEO
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Industry Specific Cloud & DevOps Solutions",
  provider: {
    "@type": "Organization",
    name: "Hyrops IT Services",
    url: "https://hyrops.com",
  },
  serviceType: "Vertical IT Consulting and Cloud Engineering",
  description:
    "Tailored cloud architecture, Azure DevOps pipelines, Kubernetes engineering, and compliance frameworks for Fintech, Healthcare, E-Commerce, SaaS, and Enterprise organizations.",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Industry Technology Solutions",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Startups & Scaleups Acceleration",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Enterprise & Financial Services Modernization",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Healthcare & HIPAA Compliant Cloud Systems",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "E-Commerce & High-Scale Retail Infrastructure",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "SaaS & B2B Digital Platform Engineering",
        },
      },
    ],
  },
};

const industrySectors = [
  {
    id: "startups",
    number: "01",
    title: "Startups & High-Growth Scaleups",
    icon: Rocket,
    badge: "Rapid Scale",
    tagline: "Move Fast Without Accumulating Technical Debt",
    description:
      "For venture-backed startups needing high-velocity CI/CD, auto-scaling Kubernetes, and modular Next.js application frameworks designed to handle 10x user growth seamlessly.",
    compliance: ["SOC2 Type II Ready", "Clean Architecture", "FinOps Safeguards"],
    keyOutcomes: [
      "Sub-2-Week MVP & Production Pipeline Setup",
      "99.9% Auto-Scaling Infrastructure Reliability",
      "Automated Terraform & Bicep IaC Templates",
      "Pay-As-You-Grow Cloud Cost Optimization",
    ],
    architecture: "Serverless Container Topologies & Global CDN Edge",
    techStack: ["Azure DevOps", "Next.js 15", "Kubernetes", "Terraform", "GitHub Actions"],
  },
  {
    id: "enterprise-fintech",
    number: "02",
    title: "Enterprise & Financial Services",
    icon: Building2,
    badge: "Bank-Grade Security",
    tagline: "Zero-Trust Security & ISO27001 Compliant Architectures",
    description:
      "Modernize legacy banking, insurance, and payment processing backends into resilient Azure/AWS cloud environments with automated security scanning and strict data governance.",
    compliance: ["SOC2 Type II", "PCI-DSS", "ISO27001", "GDPR"],
    keyOutcomes: [
      "Zero-Downtime Live Migration Execution",
      "Sub-10ms Financial API Transaction Latency",
      "Immutable Audit Trails & Secret Key Vaults",
      "Disaster Recovery SLA with Sub-15m Recovery Point",
    ],
    architecture: "Multi-Region Azure Kubernetes (AKS) & Confidential Compute",
    techStack: ["Azure Cloud", "AKS", "HashiCorp Vault", "SonarQube", "PostgreSQL"],
  },
  {
    id: "healthcare",
    number: "03",
    title: "Healthcare & Life Sciences",
    icon: HeartPulse,
    badge: "HIPAA Compliant",
    tagline: "HIPAA & HITRUST Compliant Data & Cloud Platforms",
    description:
      "Secure patient data pipelines, electronic health record (EHR) integrations, and telemetry web portals engineered with end-to-end encryption and automated compliance tracking.",
    compliance: ["HIPAA", "HITRUST", "FDA Part 11", "SOC2"],
    keyOutcomes: [
      "Automated PHI Encryption at Rest & In Transit",
      "Secure Microservice APIs for Telehealth",
      "Continuous DevSecOps Compliance Auditing",
      "High-Throughput Analytics & GenAI Workflows",
    ],
    architecture: "Zero-Trust Private Endpoints & Encrypted Container Registry",
    techStack: ["AWS HealthLake", "Azure Health Data", "Docker", "Snyk", "Gemini API"],
  },
  {
    id: "ecommerce",
    number: "04",
    title: "E-Commerce & Digital Retail",
    icon: ShoppingBag,
    badge: "Peak Load Ready",
    tagline: "Sub-Second Response Times During Black Friday Traffic Spikes",
    description:
      "Power headless e-commerce portals and microservices backends capable of processing tens of thousands of concurrent checkout operations during flash sales.",
    compliance: ["PCI-DSS Level 1", "WCAG 2.1 AA", "GDPR"],
    keyOutcomes: [
      "< 800ms Global Page Load Speed",
      "99.99% Availability During Peak Traffic Events",
      "Headless CMS & Dynamic Catalog Synchronization",
      "Automated CDN Caching & Edge Optimization",
    ],
    architecture: "Edge Cached Headless Frontends & Auto-Scaling EKS / AKS",
    techStack: ["Next.js 15", "Redis Cache", "GraphQL", "Azure Front Door", "Node.js"],
  },
  {
    id: "saas",
    number: "05",
    title: "SaaS & Digital Products",
    icon: Cpu,
    badge: "Multi-Tenant",
    tagline: "Multi-Tenant Microservices Built for Global Reach",
    description:
      "Engineered multi-tenant SaaS platforms featuring isolated tenant databases, automated release rings, and generative AI features built directly into web portals.",
    compliance: ["SOC2", "ISO27001", "EU Cloud Code of Conduct"],
    keyOutcomes: [
      "10x Faster Deployment Speed via GitOps Pipelines",
      "Automated Tenant Provisioning & Isolation",
      "Real-Time Telemetry & Distributed Tracing",
      "AI / LLM API Workflows for Feature Enrichment",
    ],
    architecture: "Multi-Tenant Microservices & ArgoCD GitOps Automation",
    techStack: ["ArgoCD", "Kubernetes", "TypeScript", "Prometheus", "Grafana"],
  },
];

const industryComplianceMatrix = [
  {
    standard: "HIPAA & Health Data Security",
    description: "Strict isolation of Protected Health Information (PHI) with end-to-end KMS encryption.",
    sectors: ["Healthcare", "Life Sciences", "Telehealth"],
  },
  {
    standard: "SOC2 Type II & ISO27001",
    description: "Continuous audit logging, automated vulnerability management, and strict access controls.",
    sectors: ["Enterprise", "Fintech", "SaaS Platforms"],
  },
  {
    standard: "PCI-DSS Compliance",
    description: "Secure payment gateway integrations, tokenization, and network segmentation.",
    sectors: ["E-Commerce", "Retail", "Financial Services"],
  },
  {
    standard: "FinOps & Cloud Governance",
    description: "Real-time cost tracking, automated spot instance policies, and resource tags.",
    sectors: ["Startups", "Scaleups", "Global Enterprises"],
  },
];

const faqItems = [
  {
    question: "Do you offer domain-specific compliance templates for regulated industries?",
    answer:
      "Yes. We maintain battle-tested Infrastructure as Code (Terraform and Bicep) blueprints specifically engineered to comply with HIPAA, SOC2, PCI-DSS, and ISO27001 standards out of the box.",
  },
  {
    question: "How does Hyrops support startups vs. large enterprise teams?",
    answer:
      "For startups, we act as an embedded Cloud/DevOps team to quickly build automated CI/CD and production Kubernetes. For enterprises, we partner on complex platform engineering, legacy cloud migrations, and DevSecOps governance.",
  },
  {
    question: "Can we migrate live, mission-critical databases without downtime?",
    answer:
      "Absolutely. We utilize blue-green rollouts, database replication loops, and canary deployments to migrate live enterprise database and microservices traffic with zero planned service disruption.",
  },
  {
    question: "What SRE support options do you provide post-launch?",
    answer:
      "We offer 24x7x365 SRE Managed Operations backed by guaranteed sub-15 minute response times, continuous vulnerability scanning, and monthly FinOps cost optimization reviews.",
  },
];

export default function IndustriesPage() {
  const [selectedSector, setSelectedSector] = useState("startups");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const activeSector =
    industrySectors.find((s) => s.id === selectedSector) || industrySectors[0];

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
          <Breadcrumb items={[{ label: "Industries" }]} />

          <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-950/40 px-4 py-1.5 text-xs font-semibold tracking-wider text-cyan-300 uppercase shadow-lg"
              >
                <Zap className="size-3.5 text-cyan-400" />
                Industry Specific Engineering
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl"
              >
                Technology Built Around Your{" "}
                <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                  Industry Imperatives.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl"
              >
                From HIPAA-compliant healthcare data systems to bank-grade financial platforms and high-velocity SaaS infrastructure—Hyrops tailors cloud architecture, DevOps, and web engineering to your operational demands.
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
                  Discuss Your Industry Domain
                  <ArrowRight className="ml-2 size-4" />
                </Link>
              </motion.div>
            </div>

            {/* Right Side Sector Summary Badge Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-5 rounded-3xl border border-white/10 bg-slate-900/80 p-8 backdrop-blur-xl shadow-2xl"
            >
              <h3 className="text-xs font-mono tracking-wider text-cyan-400 uppercase">
                Supported Compliance Standards
              </h3>

              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between rounded-2xl border border-white/5 bg-slate-950 p-4">
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="size-5 text-cyan-400" />
                    <div>
                      <span className="text-sm font-bold text-white block">SOC2 Type II & ISO27001</span>
                      <span className="text-xs text-slate-400">Enterprise Audit Ready</span>
                    </div>
                  </div>
                  <span className="rounded-md bg-emerald-500/20 px-2 py-1 text-[10px] font-bold text-emerald-400">Verified</span>
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-white/5 bg-slate-950 p-4">
                  <div className="flex items-center gap-3">
                    <Lock className="size-5 text-blue-400" />
                    <div>
                      <span className="text-sm font-bold text-white block">HIPAA & HITRUST</span>
                      <span className="text-xs text-slate-400">Healthcare Encrypted Storage</span>
                    </div>
                  </div>
                  <span className="rounded-md bg-emerald-500/20 px-2 py-1 text-[10px] font-bold text-emerald-400">Verified</span>
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-white/5 bg-slate-950 p-4">
                  <div className="flex items-center gap-3">
                    <Globe className="size-5 text-indigo-400" />
                    <div>
                      <span className="text-sm font-bold text-white block">PCI-DSS Level 1</span>
                      <span className="text-xs text-slate-400">Payment & Retail Tokens</span>
                    </div>
                  </div>
                  <span className="rounded-md bg-emerald-500/20 px-2 py-1 text-[10px] font-bold text-emerald-400">Verified</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTOR SELECTOR & DEEP DIVE */}
      <section className="bg-white py-24 px-6 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-xs font-bold tracking-widest text-[#2563EB] uppercase">
              Target Verticals
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
              Solutions Designed for Your Sector
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Select an industry domain below to explore our custom blueprints, compliance safeguards, and technical outcomes.
            </p>
          </div>

          {/* Industry Tab Navigation */}
          <div className="mt-12 flex flex-wrap justify-center gap-3 border-b border-slate-200 pb-6">
            {industrySectors.map((sector) => {
              const IconComponent = sector.icon;
              const isActive = selectedSector === sector.id;
              return (
                <button
                  key={sector.id}
                  onClick={() => setSelectedSector(sector.id)}
                  className={`flex items-center gap-2 rounded-full px-5 py-3 text-xs font-bold transition duration-300 ${
                    isActive
                      ? "bg-[#2563EB] text-white shadow-lg shadow-blue-500/20"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  <IconComponent className="size-4" />
                  <span>{sector.title}</span>
                </button>
              );
            })}
          </div>

          {/* Detailed Sector Card */}
          <div className="mt-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSector.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="rounded-3xl border border-slate-200 bg-slate-50/70 p-8 sm:p-12 lg:p-16 shadow-lg"
              >
                <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-7">
                    <div className="flex items-center gap-3">
                      <div className="flex size-12 items-center justify-center rounded-2xl bg-blue-100 text-[#2563EB]">
                        {React.createElement(activeSector.icon, { className: "size-6" })}
                      </div>
                      <span className="rounded-full bg-cyan-100 px-3.5 py-1 text-xs font-bold text-cyan-800">
                        {activeSector.badge}
                      </span>
                    </div>

                    <h3 className="mt-6 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
                      {activeSector.title}
                    </h3>

                    <p className="mt-2 text-base font-semibold text-cyan-600">
                      {activeSector.tagline}
                    </p>

                    <p className="mt-4 text-base leading-relaxed text-slate-600">
                      {activeSector.description}
                    </p>

                    <div className="mt-8 border-t border-slate-200/80 pt-6">
                      <h4 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider">
                        Key Technical Deliverables & Outcomes:
                      </h4>
                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        {activeSector.keyOutcomes.map((outcome) => (
                          <div key={outcome} className="flex items-start gap-2.5">
                            <CheckCircle2 className="size-4 text-cyan-500 shrink-0 mt-0.5" />
                            <span className="text-xs font-medium text-slate-700">
                              {outcome}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold text-slate-400 mr-2">
                        Core Tech Stack:
                      </span>
                      {activeSector.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-white border border-slate-200 px-3 py-1 text-xs font-medium text-slate-700 shadow-xs"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right Side Architecture & Compliance Panel */}
                  <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
                    <div>
                      <h4 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider">
                        Recommended Architecture Pattern
                      </h4>
                      <p className="mt-2 text-sm font-semibold text-[#2563EB]">
                        {activeSector.architecture}
                      </p>

                      <div className="mt-8 border-t border-slate-100 pt-6">
                        <h4 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider">
                          Built-in Regulatory Safeguards
                        </h4>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {activeSector.compliance.map((comp) => (
                            <span
                              key={comp}
                              className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700"
                            >
                              <Award className="size-3.5 text-cyan-600" />
                              {comp}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <Link
                      href="/contact"
                      className="mt-8 inline-flex items-center justify-center rounded-xl bg-[#0F172A] px-6 py-4 text-xs font-semibold text-white transition duration-300 hover:bg-[#2563EB]"
                    >
                      Request Sector Architecture Review
                      <ArrowRight className="ml-2 size-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* COMPLIANCE & GOVERNANCE MATRIX */}
      <section className="bg-slate-900 py-24 px-6 text-white sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-xs font-bold tracking-widest text-cyan-400 uppercase">
              Regulatory Standards
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">
              Compliance Built Into Every Line of IaC
            </h2>
            <p className="mt-4 text-lg text-slate-300">
              We embed security and regulatory frameworks directly into pipeline scripts, identity policies, and cloud infrastructure.
            </p>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {industryComplianceMatrix.map((item, idx) => (
              <div
                key={idx}
                className="rounded-3xl border border-slate-800 bg-slate-950/70 p-8 backdrop-blur-md flex flex-col justify-between"
              >
                <div>
                  <div className="flex size-10 items-center justify-center rounded-xl bg-cyan-950 text-cyan-400">
                    <ShieldCheck className="size-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-white">
                    {item.standard}
                  </h3>
                  <p className="mt-3 text-xs leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-800 pt-4">
                  <span className="text-[11px] font-semibold text-slate-500 uppercase block">
                    Applicable Sectors:
                  </span>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {item.sectors.map((sec) => (
                      <span
                        key={sec}
                        className="rounded-md bg-slate-800 px-2 py-0.5 text-[10px] font-medium text-slate-300"
                      >
                        {sec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS */}
      <section className="bg-slate-50 py-24 px-6 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <span className="text-xs font-bold tracking-widest text-[#2563EB] uppercase">
              Industry FAQ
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
            eyebrow="Tailored Industry Engineering"
            title="Ready to transform your sector-specific technology capabilities?"
            description="Speak with senior cloud architects who understand your industry compliance, performance, and security requirements."
            primaryLabel="Schedule Industry Review"
            primaryHref="/contact"
            secondaryLabel="View Capability Catalog"
            secondaryHref="/services"
          />
        </div>
      </section>
    </>
  );
}
