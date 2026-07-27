"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  Cloud,
  Cpu,
  ShieldCheck,
  Zap,
  Server,
  Terminal,
  Layers,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Sparkles,
  Lock,
  Globe,
  Database,
  Code2,
  BarChart3,
  Headphones,
  Workflow,
  Boxes,
} from "lucide-react";
import CTA from "@/components/CTA";

// Structured Data for SEO (JSON-LD)
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ITService",
  name: "Hyrops IT Services",
  description:
    "Enterprise Cloud Engineering, Azure DevOps, Kubernetes, Platform Engineering, AI Solutions & Managed Services.",
  url: "https://hyrops.com",
  provider: {
    "@type": "Organization",
    name: "Hyrops IT Services",
    logo: "https://hyrops.com/logo.png",
  },
  areaServed: "Global",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "IT Services Catalog",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Cloud Solutions & Migration",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Azure DevOps & CI/CD Automation",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Kubernetes & Platform Engineering",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "AI Solutions & Modern Application Development",
        },
      },
    ],
  },
};

const stats = [
  { value: "99.99%", label: "Uptime SLA Guaranteed", icon: ShieldCheck },
  { value: "10x", label: "Faster Deployment Cycles", icon: Zap },
  { value: "150+", label: "Cloud Migrations Delivered", icon: Cloud },
  { value: "$2.4M+", label: "Avg Infrastructure Cost Saved", icon: BarChart3 },
];

const techCategories = [
  {
    id: "cloud",
    label: "Cloud & Infra",
    items: [
      { name: "Microsoft Azure", level: "Enterprise Partner", icon: Cloud },
      { name: "AWS", level: "Cloud Native", icon: Server },
      { name: "Kubernetes", level: "Orchestration", icon: Boxes },
      { name: "Terraform", level: "IaC Automation", icon: Terminal },
    ],
  },
  {
    id: "devops",
    label: "DevOps & CI/CD",
    items: [
      { name: "Azure DevOps", level: "Pipelines & Boards", icon: Workflow },
      { name: "Docker", level: "Containerization", icon: Layers },
      { name: "GitHub Actions", level: "Automated Testing", icon: Code2 },
      { name: "Prometheus", level: "Observability", icon: BarChart3 },
    ],
  },
  {
    id: "engineering",
    label: "App & AI Engineering",
    items: [
      { name: "Next.js 15", level: "Full-Stack Web", icon: Globe },
      { name: "Node.js & React", level: "Microservices", icon: Cpu },
      { name: "PostgreSQL", level: "Resilient DB", icon: Database },
      { name: "Gemini & LLMs", level: "AI Solutions", icon: Sparkles },
    ],
  },
];

const serviceHighlights = [
  {
    number: "01",
    title: "Cloud Migration & Architecture",
    description:
      "Seamlessly transition legacy workloads to highly resilient Azure and AWS cloud environments without business downtime.",
    icon: Cloud,
    href: "/services",
    pills: ["Zero-Downtime", "Cost Optimization", "Multi-Cloud Governance"],
  },
  {
    number: "02",
    title: "Azure DevOps & Platform Engineering",
    description:
      "Automate build pipelines, infrastructure provisioning, and continuous testing to accelerate time-to-market safely.",
    icon: Workflow,
    href: "/services",
    pills: ["GitOps & CI/CD", "IaC with Terraform", "Automate Security"],
  },
  {
    number: "03",
    title: "Kubernetes & Container Orchestration",
    description:
      "Build auto-scaling microservices foundations with AKS/EKS, Istio service mesh, and enterprise observability.",
    icon: Boxes,
    href: "/services",
    pills: ["AKS / EKS", "Microservices", "High Availability"],
  },
  {
    number: "04",
    title: "AI Solutions & Application Development",
    description:
      "Engineering modern Next.js web applications, intelligent LLM workflows, and high-performance API integrations.",
    icon: Sparkles,
    href: "/solutions",
    pills: ["Next.js 15", "GenAI Integration", "API Gateways"],
  },
  {
    number: "05",
    title: "Managed Cloud & Cyber Security",
    description:
      "Proactive 24x7 infrastructure monitoring, patch management, threat mitigation, and automated disaster recovery.",
    icon: ShieldCheck,
    href: "/services",
    pills: ["24x7 Operations", "SOC2 Compliance", "Disaster Recovery"],
  },
  {
    number: "06",
    title: "Digital Engineering Transformation",
    description:
      "Modernizing corporate digital touchpoints with lightning-fast web architecture and robust software engineering.",
    icon: Globe,
    href: "/solutions",
    pills: ["Sub-second Speed", "WCAG Accessibility", "Modern Stack"],
  },
];

const bentoFeatures = [
  {
    title: "Zero-Downtime Migration Engine",
    description:
      "Our battle-tested blue/green deployment strategy ensures seamless workload migration with zero client disruption.",
    icon: Zap,
    color: "from-blue-500/20 to-cyan-500/20",
    border: "border-blue-500/30",
  },
  {
    title: "Bank-Grade Cyber Security",
    description:
      "Embedded DevSecOps practices with automated vulnerability scanning, IAM enforcement, and SOC2/ISO readiness.",
    icon: Lock,
    color: "from-[#2563EB]/20 to-indigo-500/20",
    border: "border-[#2563EB]/30",
  },
  {
    title: "Infrastructure as Code (IaC)",
    description:
      "100% declarative Terraform & Bicep scripts allowing environment replication in minutes rather than weeks.",
    icon: Terminal,
    color: "from-cyan-500/20 to-teal-500/20",
    border: "border-cyan-500/30",
  },
  {
    title: "24x7 Proactive Managed Support",
    description:
      "Dedicated SRE team monitoring system metrics continuously with guaranteed sub-15 minute incident response SLAs.",
    icon: Headphones,
    color: "from-purple-500/20 to-blue-500/20",
    border: "border-purple-500/30",
  },
];

const processSteps = [
  {
    step: "01",
    title: "Strategic Discovery & Audit",
    desc: "In-depth review of existing infrastructure, application dependencies, cost bottlenecks, and security posture.",
  },
  {
    step: "02",
    title: "Cloud & DevOps Architecture",
    desc: "Designing resilient cloud topologies, TerraformIaC templates, and automated CI/CD pipeline blueprints.",
  },
  {
    step: "03",
    title: "Automated Build & Migration",
    desc: "Executing staged migrations, establishing container orchestration, and automating security controls.",
  },
  {
    step: "04",
    title: "Continuous Ops & AI Optimization",
    desc: "Continuous monitoring, proactive cost tuning, performance benchmarking, and 24x7 managed care.",
  },
];

const faqItems = [
  {
    q: "How does Hyrops ensure zero downtime during cloud migration?",
    a: "We utilize staged migration strategies including database replication, traffic mirroring, and blue-green deployment pipelines. Before cutting over live DNS, every service undergoes strict performance and regression testing.",
  },
  {
    q: "Can Hyrops integrate with our existing engineering and DevOps team?",
    a: "Absolutely. We operate both as a fully managed technology partner and as an embedded platform engineering taskforce, augmenting your existing developers with cloud, Kubernetes, and DevOps expertise.",
  },
  {
    q: "Which cloud platforms and DevOps tools do you support?",
    a: "We specialize in Microsoft Azure, AWS, Google Cloud Platform, Azure DevOps, Kubernetes (AKS/EKS), Terraform, Docker, GitHub Actions, Next.js, and enterprise Linux environments.",
  },
  {
    q: "How do you handle cloud security and compliance requirements?",
    a: "Security is baked into our engineering from line one. We enforce least-privilege IAM, automated secret management, encryption at rest/in transit, and DevSecOps static/dynamic code analysis matching SOC2, HIPAA, and ISO27001 standards.",
  },
  {
    q: "What is your typical engagement timeline and model?",
    a: "Engagements range from 2-4 week technical discovery audits to multi-month cloud transformation programs or long-term 24x7 managed platform partnerships with tailored SLAs.",
  },
];

export default function HomePage() {
  const [activeTab, setActiveTab] = useState("cloud");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* Schema Script for Search Engine Optimization */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden bg-[#0F172A] px-6 pt-24 pb-20 sm:px-10 sm:pt-32 sm:pb-28 lg:px-16 lg:pt-36 lg:pb-32">
        {/* Animated Background Mesh */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_20%,rgba(37,99,235,0.35),transparent_35%),radial-gradient(circle_at_20%_80%,rgba(6,182,212,0.22),transparent_30%),radial-gradient(circle_at_50%_50%,rgba(15,23,42,1),transparent_100%)]"
        />

        {/* Ambient Grid Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-25"
        />

        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-12 lg:items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-7">
            {/* Top Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-cyan-500/30 bg-cyan-950/40 px-4 py-1.5 text-xs font-semibold tracking-wider text-cyan-300 backdrop-blur-md uppercase shadow-lg shadow-cyan-950/50"
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex size-2 rounded-full bg-cyan-400"></span>
              </span>
              Enterprise Cloud & DevOps Engineering
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl"
            >
              Accelerating Digital Velocity with{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                Precision Engineering.
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl"
            >
              Hyrops empowers ambitious enterprises with resilient cloud
              architectures, automated Azure DevOps pipelines, Kubernetes container platforms, and AI-native applications built for sustainable growth.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
            >
              <Link
                href="/contact"
                className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-gradient-to-r from-cyan-400 to-[#2563EB] px-7 py-4 text-sm font-semibold text-white shadow-xl shadow-cyan-500/20 transition duration-300 hover:shadow-cyan-500/40 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Schedule Technical Consultation
                  <ArrowRight className="size-4 transition duration-300 group-hover:translate-x-1" />
                </span>
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-900/60 px-7 py-4 text-sm font-semibold text-slate-200 transition duration-300 hover:border-cyan-400 hover:bg-slate-800 hover:text-white backdrop-blur-md"
              >
                Explore Capability Catalog
              </Link>
            </motion.div>

            {/* Key Trust Signals */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-12 flex flex-wrap items-center gap-6 text-xs font-medium text-slate-400 border-t border-slate-800/80 pt-6"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-cyan-400" />
                <span>Microsoft Azure Gold Expertise</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-cyan-400" />
                <span>Zero-Downtime Guarantee</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-cyan-400" />
                <span>24x7 SRE & Incident SLA</span>
              </div>
            </motion.div>
          </div>

          {/* Right Floating Visual Card Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto w-full max-w-lg rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-2xl backdrop-blur-xl">
              {/* Card Header Bar */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <div className="size-3 rounded-full bg-rose-500/80" />
                  <div className="size-3 rounded-full bg-amber-500/80" />
                  <div className="size-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-xs font-mono text-cyan-400/90">
                  hyrops-platform-status.v2
                </span>
              </div>

              {/* Terminal Code Snippet Graphic */}
              <div className="mt-5 rounded-2xl bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-300">
                <div className="text-slate-500">&#47;&#47; Infrastructure as Code (Terraform)</div>
                <div className="text-cyan-400">module <span className="text-amber-300">&quot;azure_aks_cluster&quot;</span> &#123;</div>
                <div className="pl-4 text-slate-300">source = <span className="text-emerald-400">&quot;hyrops/cloud/azure//modules/aks&quot;</span></div>
                <div className="pl-4 text-slate-300">node_count = <span className="text-indigo-400">12</span></div>
                <div className="pl-4 text-slate-300">security_compliance = <span className="text-emerald-400">&quot;SOC2_ISO27001&quot;</span></div>
                <div className="pl-4 text-slate-300">auto_scaling = <span className="text-cyan-400">true</span></div>
                <div className="text-cyan-400">&#125;</div>
                <div className="mt-3 flex items-center gap-2 text-emerald-400">
                  <span className="inline-block size-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>SUCCESS: 0 Downtime • 100% Terraform Verified</span>
                </div>
              </div>

              {/* Floating Stat Widget 1 */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute -top-6 -right-6 hidden sm:flex items-center gap-3 rounded-2xl border border-cyan-500/30 bg-slate-900/90 p-3.5 shadow-xl backdrop-blur-md"
              >
                <div className="flex size-10 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-400">
                  <Zap className="size-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400">Deployment Speed</div>
                  <div className="text-sm font-bold text-white">10x Acceleration</div>
                </div>
              </motion.div>

              {/* Floating Stat Widget 2 */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-6 -left-6 hidden sm:flex items-center gap-3 rounded-2xl border border-emerald-500/30 bg-slate-900/90 p-3.5 shadow-xl backdrop-blur-md"
              >
                <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400">
                  <ShieldCheck className="size-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400">Security SLA</div>
                  <div className="text-sm font-bold text-white">99.99% Availability</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* METRIC STATS ROW */}
        <div className="mx-auto mt-20 max-w-7xl">
          <div className="grid grid-cols-2 gap-4 rounded-3xl border border-white/10 bg-slate-900/40 p-6 backdrop-blur-lg sm:grid-cols-4 sm:p-8">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div
                  key={idx}
                  className="flex flex-col items-center justify-center p-4 text-center border-r border-white/5 last:border-r-0"
                >
                  <div className="flex size-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400 mb-3">
                    <Icon className="size-5" />
                  </div>
                  <div className="text-3xl font-extrabold text-white tracking-tight sm:text-4xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs font-medium text-slate-400">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TECH STACK SHOWCASE */}
      <section className="bg-slate-950 py-16 border-y border-slate-800/80">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <p className="text-xs font-semibold tracking-widest text-cyan-400 uppercase">
                Enterprise Stack
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Engineered with Tier-1 Cloud & DevOps Tools
              </h2>
            </div>

            {/* Tab Controls */}
            <div className="flex rounded-full bg-slate-900 p-1 border border-slate-800">
              {techCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    activeTab === cat.id
                      ? "bg-[#2563EB] text-white shadow"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Active Category Items */}
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {techCategories
              .find((c) => c.id === activeTab)
              ?.items.map((item) => {
                const ItemIcon = item.icon;
                return (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="group flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-4 transition duration-300 hover:border-cyan-500/50 hover:bg-slate-800/80"
                  >
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-slate-800 text-cyan-400 transition duration-300 group-hover:bg-[#2563EB] group-hover:text-white">
                      <ItemIcon className="size-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">
                        {item.name}
                      </h4>
                      <p className="text-xs text-slate-400">{item.level}</p>
                    </div>
                  </motion.div>
                );
              })}
          </div>
        </div>
      </section>

      {/* CORE SERVICES GRID */}
      <section className="bg-white py-24 px-6 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-xs font-bold tracking-widest text-[#2563EB] uppercase">
              Core Capabilities
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
              End-to-End Technology Excellence
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              From initial cloud strategy to continuous platform engineering, we build the digital backbone for modern organizations.
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {serviceHighlights.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.number}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-slate-50/60 p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-cyan-400/50 hover:bg-white hover:shadow-2xl hover:shadow-cyan-500/10"
                >
                  {/* Top Edge Gradient Glow Accent */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  {/* Top-Right Soft Ambient Radial Hover Glow */}
                  <div
                    aria-hidden="true"
                    className="absolute -top-24 -right-24 size-64 rounded-full bg-gradient-to-br from-cyan-400/20 via-blue-500/15 to-transparent blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none"
                  />

                  {/* Bottom-Left Soft Ambient Radial Glow */}
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-20 -left-20 size-56 rounded-full bg-gradient-to-tr from-blue-600/10 via-cyan-400/10 to-transparent blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none"
                  />

                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex size-12 items-center justify-center rounded-2xl bg-blue-50 text-[#2563EB] transition duration-300 group-hover:bg-[#2563EB] group-hover:text-white group-hover:shadow-lg group-hover:shadow-blue-500/25">
                        <Icon className="size-6" />
                      </div>
                      <span className="text-sm font-bold font-mono text-slate-400 group-hover:text-cyan-600 transition">
                        {service.number}
                      </span>
                    </div>

                    <h3 className="mt-6 text-xl font-bold tracking-tight text-[#0F172A] group-hover:text-[#2563EB] transition duration-300">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {service.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {service.pills.map((pill) => (
                        <span
                          key={pill}
                          className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 transition duration-300 group-hover:bg-blue-50 group-hover:text-[#2563EB]"
                        >
                          {pill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link
                    href={service.href}
                    className="mt-8 inline-flex items-center text-sm font-semibold text-[#2563EB] transition hover:text-cyan-600"
                  >
                    Explore Service Details
                    <ArrowRight className="ml-2 size-4 transition duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY HYROPS BENTO GRID */}
      <section className="bg-slate-900 py-24 px-6 text-white sm:px-10 lg:px-16 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_30%_30%,rgba(37,99,235,0.2),transparent_40%)]"
        />

        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <span className="text-xs font-bold tracking-widest text-cyan-400 uppercase">
              The Hyrops Advantage
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">
              Engineered for Enterprise Dependability
            </h2>
            <p className="mt-4 text-lg text-slate-300">
              Why leading software engineering and cloud teams partner with Hyrops to drive digital initiatives.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {bentoFeatures.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className={`rounded-3xl border ${feat.border} bg-gradient-to-b ${feat.color} p-8 backdrop-blur-md transition duration-300 hover:scale-[1.02]`}
                >
                  <div className="flex size-12 items-center justify-center rounded-2xl bg-white/10 text-cyan-300">
                    <Icon className="size-6" />
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-white">
                    {feat.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {feat.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* DELIVERY PROCESS */}
      <section className="bg-slate-50 py-24 px-6 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold tracking-widest text-[#2563EB] uppercase">
              Our Methodology
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              Proven 4-Step Delivery Framework
            </h2>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((p, idx) => (
              <div
                key={p.step}
                className="relative rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
              >
                <span className="text-3xl font-extrabold text-[#2563EB]">
                  {p.step}
                </span>
                <h3 className="mt-4 text-xl font-bold text-[#0F172A]">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {p.desc}
                </p>

                {idx < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 z-10 text-slate-300">
                    <ArrowRight className="size-6" />
                  </div>
                )}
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
              Clear Answers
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
                  className="rounded-2xl border border-slate-200 bg-slate-50/50 overflow-hidden transition"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="flex w-full items-center justify-between p-6 text-left font-bold text-[#0F172A] focus:outline-none"
                  >
                    <span>{item.q}</span>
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
                        <div className="border-t border-slate-200 p-6 pt-2 text-sm leading-relaxed text-slate-600">
                          {item.a}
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

      {/* FINAL CTA SECTION */}
      <section className="bg-slate-50 py-16 px-6 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <CTA
            eyebrow="Start Your Transformation"
            title="Ready to modernize your cloud & engineering infrastructure?"
            description="Speak with a Hyrops technical architect today. We will assess your cloud setup and outline a zero-risk roadmap tailored to your business goals."
            primaryLabel="Book Free Architecture Review"
            primaryHref="/contact"
            secondaryLabel="Explore Our Solutions"
            secondaryHref="/solutions"
          />
        </div>
      </section>
    </>
  );
}
