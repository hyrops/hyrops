"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  Cloud,
  Workflow,
  Boxes,
  Sparkles,
  ShieldCheck,
  Headphones,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Zap,
} from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";

// JSON-LD Schema for Services Page SEO
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "IT Consulting and Managed Services",
  provider: {
    "@type": "Organization",
    name: "Hyrops IT Services",
    url: "https://hyrops.com",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Enterprise IT Capabilities",
    itemListElement: [
      {
        "@type": "OfferCatalog",
        name: "Cloud Modernization & Migration",
      },
      {
        "@type": "OfferCatalog",
        name: "Azure DevOps & Platform Engineering",
      },
      {
        "@type": "OfferCatalog",
        name: "Kubernetes & Container Orchestration",
      },
      {
        "@type": "OfferCatalog",
        name: "Full-Stack Application & AI Engineering",
      },
      {
        "@type": "OfferCatalog",
        name: "DevSecOps & Cyber Security Compliance",
      },
      {
        "@type": "OfferCatalog",
        name: "24x7 SRE & Managed Cloud Operations",
      },
    ],
  },
};

const mainServices = [
  {
    id: "cloud-migration",
    number: "01",
    title: "Cloud Migration & Architecture",
    tagline: "Zero-Downtime Enterprise Cloud Foundations",
    description:
      "Transition legacy workloads to resilient Microsoft Azure and AWS cloud environments. We design multi-cloud topologies that lower infrastructure costs while improving availability.",
    icon: Cloud,
    badge: "Cloud Native",
    deliverables: [
      "Cloud Readiness & TCO Audit",
      "Multi-Region High Availability Topologies",
      "Automated Migration Engine (Zero Downtime)",
      "FinOps Cloud Cost Optimization",
    ],
    techStack: ["Azure", "AWS", "GCP", "Terraform", "Bicep"],
    href: "/contact",
  },
  {
    id: "azure-devops",
    number: "02",
    title: "Azure DevOps & Platform Engineering",
    tagline: "Accelerate Delivery Cycles by up to 10x",
    description:
      "Unify development and operations with automated CI/CD pipelines, Infrastructure as Code (IaC), and self-service developer platforms that eliminate delivery bottlenecks.",
    icon: Workflow,
    badge: "DevOps Acceleration",
    deliverables: [
      "Automated CI/CD Pipeline Implementation",
      "Terraform & Bicep IaC Templates",
      "Automated Testing & Release Gates",
      "Developer Self-Service Portals",
    ],
    techStack: ["Azure DevOps", "GitHub Actions", "Terraform", "Docker", "ArgoCD"],
    href: "/contact",
  },
  {
    id: "kubernetes",
    number: "03",
    title: "Kubernetes & Container Orchestration",
    tagline: "Production-Grade Microservices at Scale",
    description:
      "Build auto-scaling microservices platforms with Azure Kubernetes Service (AKS) and AWS EKS. Included with service mesh, traffic routing, and cluster security hardening.",
    icon: Boxes,
    badge: "Orchestration",
    deliverables: [
      "AKS / EKS Cluster Architecture",
      "Istio & Linkerd Service Mesh Setup",
      "GitOps Deployment Workflows",
      "Prometheus & Grafana Observability",
    ],
    techStack: ["Kubernetes", "AKS", "EKS", "Helm", "Istio", "Prometheus"],
    href: "/contact",
  },
  {
    id: "ai-engineering",
    number: "04",
    title: "Application & AI Engineering",
    tagline: "Intelligent Software Built for Speed",
    description:
      "Build high-performance web applications and integrate generative AI / LLM capabilities into your business workflows with Next.js 15, Node.js, and modern API gateways.",
    icon: Sparkles,
    badge: "AI Native",
    deliverables: [
      "Next.js 15 Full-Stack Web Applications",
      "GenAI & LLM API Integration",
      "High-Throughput Microservice APIs",
      "Headless CMS & Commerce Integrations",
    ],
    techStack: ["Next.js 15", "TypeScript", "Node.js", "Gemini API", "PostgreSQL"],
    href: "/contact",
  },
  {
    id: "cyber-security",
    number: "05",
    title: "DevSecOps & Cyber Security",
    tagline: "Bank-Grade Security Embedded into Code",
    description:
      "Integrate automated security testing into build pipelines. We help enterprises achieve SOC2, HIPAA, and ISO27001 compliance through strict identity and vulnerability management.",
    icon: ShieldCheck,
    badge: "Compliance Ready",
    deliverables: [
      "Automated SAST & DAST Scanning in CI/CD",
      "Zero-Trust IAM & Secret Management",
      "SOC2 / ISO27001 Readiness Audits",
      "Cloud Penetration & Vulnerability Testing",
    ],
    techStack: ["Vault", "SonarQube", "Snyk", "Azure Key Vault", "Prisma Cloud"],
    href: "/contact",
  },
  {
    id: "managed-services",
    number: "06",
    title: "24x7 SRE & Managed Operations",
    tagline: "Proactive Incident Response & SRE Support",
    description:
      "24x7 infrastructure monitoring, patch management, threat mitigation, and guaranteed sub-15 minute incident response SLAs to keep your digital services running smoothly.",
    icon: Headphones,
    badge: "24x7 SRE SLA",
    deliverables: [
      "24x7x365 Proactive Cloud Monitoring",
      "Sub-15 Minute Incident SLA",
      "Continuous Patch & Security Updates",
      "Disaster Recovery & Automated Backups",
    ],
    techStack: ["Datadog", "PagerDuty", "Grafana", "Azure Monitor", "CloudWatch"],
    href: "/contact",
  },
];

const deliveryApproach = [
  {
    step: "01",
    phase: "Discover & Audit",
    duration: "Week 1 - 2",
    title: "Architecture & Risk Assessment",
    description:
      "Deep-dive review of existing cloud topology, build pipelines, security posture, and cost bottlenecks.",
    deliverable: "Detailed Audit Report & Technical Blueprint",
  },
  {
    step: "02",
    phase: "Design & Blueprint",
    duration: "Week 2 - 3",
    title: "IaC & Pipeline Architecture",
    description:
      "Designing declarative Terraform scripts, high-availability cluster topology, and automated security controls.",
    deliverable: "Terraform Modules & CI/CD Pipeline Schema",
  },
  {
    step: "03",
    phase: "Automated Build",
    duration: "Week 3 - 6",
    title: "Migration & Implementation",
    description:
      "Executing staged zero-downtime migration, establishing container orchestration, and automating release gates.",
    deliverable: "Live Staging & Production Cutover",
  },
  {
    step: "04",
    phase: "Evolve & Manage",
    duration: "Continuous",
    title: "24x7 SRE & Optimization",
    description:
      "Continuous performance monitoring, cost optimization, vulnerability scanning, and guaranteed SLA support.",
    deliverable: "Monthly FinOps Report & 24x7 SLA Coverage",
  },
];

const faqItems = [
  {
    question: "What makes Hyrops different from traditional IT consulting agencies?",
    answer:
      "We don't just deliver advice—we write production IaC code, build automated CI/CD pipelines, and manage cloud platforms directly. Our teams are senior Site Reliability Engineers and Cloud Architects with hands-on Azure, AWS, and Kubernetes experience.",
  },
  {
    question: "Can we start with a small cloud discovery or security audit first?",
    answer:
      "Yes. Most client partnerships begin with a 2-week Technical Discovery & Cloud Assessment where we audit your existing infrastructure, identify security gaps, and deliver actionable cost optimization blueprints before committing to full migrations.",
  },
  {
    question: "How do you handle cloud security and compliance standards?",
    answer:
      "Security is integrated at every level through DevSecOps. We enforce Zero-Trust access, least-privilege IAM, secret encryption, SAST/DAST automated scans in CI/CD pipelines, and maintain compliance standards like SOC2, ISO27001, and HIPAA.",
  },
  {
    question: "What SLA guarantees do you offer for Managed Services?",
    answer:
      "Our 24x7 SRE Managed Cloud Operations include guaranteed sub-15 minute response times for Critical (P1) incidents, 99.99% platform availability SLAs, and automated disaster recovery capabilities.",
  },
];

export default function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const filteredServices =
    selectedCategory === "all"
      ? mainServices
      : mainServices.filter((s) => s.id === selectedCategory);

  return (
    <>
      {/* Schema Script for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* SERVICES HERO */}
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
          <Breadcrumb items={[{ label: "Services" }]} />

          <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-950/40 px-4 py-1.5 text-xs font-semibold tracking-wider text-cyan-300 uppercase shadow-lg"
              >
                <Zap className="size-3.5 text-cyan-400" />
                Enterprise IT Capabilities
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl"
              >
                Technology Services Built for{" "}
                <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                  High-Growth Momentum.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl"
              >
                From enterprise cloud migration and automated Azure DevOps pipelines to production Kubernetes clusters and AI application engineering—Hyrops delivers resilient digital engineering.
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
                  Request Technical Consultation
                  <ArrowRight className="ml-2 size-4" />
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
              <h3 className="text-sm font-semibold tracking-wider text-cyan-400 uppercase">
                Why Hyrops Services?
              </h3>

              <div className="mt-6 space-y-5 text-sm text-slate-300">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="size-5 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block">100% Declarative IaC</strong>
                    Infrastructure defined via Terraform and Bicep scripts.
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="size-5 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block">Zero-Downtime Guarantee</strong>
                    Staged blue-green rollouts for live enterprise applications.
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="size-5 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block">24x7 SRE Availability</strong>
                    Sub-15 minute response times backed by rigorous SLAs.
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FILTER BAR & SERVICES GRID */}
      <section className="bg-white py-24 px-6 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-8">
            <div>
              <span className="text-xs font-bold tracking-widest text-[#2563EB] uppercase">
                Service Offerings
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
                Comprehensive Digital & Cloud Capabilities
              </h2>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedCategory("all")}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  selectedCategory === "all"
                    ? "bg-[#2563EB] text-white shadow"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                All Services
              </button>
              {mainServices.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setSelectedCategory(s.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    selectedCategory === s.id
                      ? "bg-[#2563EB] text-white shadow"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {s.title.split(" ")[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Service Cards */}
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredServices.map((service) => {
                const Icon = service.icon;
                return (
                  <motion.article
                    key={service.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="group flex flex-col justify-between rounded-3xl border border-slate-200 bg-slate-50/60 p-8 transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:bg-white hover:shadow-2xl hover:shadow-blue-950/10"
                  >
                    <div>
                      <div className="flex items-start justify-between">
                        <div className="flex size-14 items-center justify-center rounded-2xl bg-blue-50 text-[#2563EB] transition duration-300 group-hover:bg-[#2563EB] group-hover:text-white">
                          <Icon className="size-7" />
                        </div>
                        <span className="rounded-full bg-blue-100/70 px-3 py-1 text-xs font-bold text-[#2563EB]">
                          {service.badge}
                        </span>
                      </div>

                      <div className="mt-6">
                        <span className="text-xs font-mono font-semibold text-slate-400">
                          HYROPS // {service.number}
                        </span>
                        <h3 className="mt-1 text-2xl font-bold tracking-tight text-[#0F172A]">
                          {service.title}
                        </h3>
                        <p className="mt-2 text-xs font-semibold text-cyan-600">
                          {service.tagline}
                        </p>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-slate-600">
                        {service.description}
                      </p>

                      <div className="mt-6 border-t border-slate-200 pt-5">
                        <h4 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider">
                          Key Deliverables:
                        </h4>
                        <ul className="mt-3 space-y-2 text-xs text-slate-600">
                          {service.deliverables.map((item) => (
                            <li key={item} className="flex items-center gap-2">
                              <CheckCircle2 className="size-3.5 text-cyan-500 shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-8 pt-5 border-t border-slate-200/80">
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {service.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <Link
                        href={service.href}
                        className="inline-flex w-full items-center justify-center rounded-xl bg-[#0F172A] px-5 py-3 text-xs font-semibold text-white transition duration-300 group-hover:bg-[#2563EB]"
                      >
                        Schedule Service Review
                        <ArrowRight className="ml-2 size-4" />
                      </Link>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* DELIVERY METHODOLOGY */}
      <section className="bg-slate-900 py-24 px-6 text-white sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-xs font-bold tracking-widest text-cyan-400 uppercase">
              How We Engage
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">
              Engineered Delivery Model
            </h2>
            <p className="mt-4 text-lg text-slate-300">
              A disciplined, outcome-focused methodology ensuring complete transparency, rapid time-to-value, and zero operational disruption.
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {deliveryApproach.map((step) => (
              <div
                key={step.step}
                className="relative rounded-3xl border border-slate-800 bg-slate-950/60 p-8 backdrop-blur-md"
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-extrabold text-cyan-400">
                    {step.step}
                  </span>
                  <span className="rounded-full bg-slate-800 px-3 py-1 text-[11px] font-mono text-slate-300">
                    {step.duration}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs font-semibold text-cyan-400">
                  {step.phase}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {step.description}
                </p>

                <div className="mt-6 border-t border-slate-800 pt-4 text-xs">
                  <span className="text-slate-500 block">Output Deliverable:</span>
                  <span className="font-semibold text-slate-200">
                    {step.deliverable}
                  </span>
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
              Services FAQ
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              Got Questions About Our Services?
            </h2>
          </div>

          <div className="mt-12 space-y-4">
            {faqItems.map((item, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="rounded-2xl border border-slate-200 bg-white overflow-hidden transition shadow-sm"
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
            eyebrow="Accelerate Your Delivery"
            title="Ready to elevate your technology capabilities?"
            description="Discuss your cloud, DevOps, or digital engineering initiatives with our senior architects."
            primaryLabel="Schedule a Call"
            primaryHref="/contact"
            secondaryLabel="View Solutions"
            secondaryHref="/solutions"
          />
        </div>
      </section>
    </>
  );
}
