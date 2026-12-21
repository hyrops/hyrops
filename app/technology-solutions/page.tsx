import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  Blocks,
  Bot,
  Cloud,
  Code2,
  Cpu,
  GitBranch,
  Layers,
  Lock,
  Shield,
  Smartphone,
  Sparkles,
  Terminal,
  Workflow,
} from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import FaqAccordion from "@/components/FaqAccordion";
import CTA from "@/components/CTA";
import WhatsAppButton from "@/components/WhatsAppButton";
import {
  ScrollReveal,
  StaggerGrid,
  StaggerItem,
} from "@/components/MotionPrimitives";
import { contactConfig, WHATSAPP_MESSAGES } from "@/config/contactConfig";

export const metadata: Metadata = {
  title: "Technology Solutions | AI, Apps, Cloud, Kubernetes & DevOps | HYROPS",
  description:
    "Custom engineering services for startups and enterprises: mobile app development, AI application integration, Microsoft Azure, AWS, Kubernetes, Terraform, DevOps, DevSecOps, and CI/CD automation.",
  alternates: { canonical: `${contactConfig.websiteUrl}/technology-solutions` },
  openGraph: {
    type: "website",
    url: `${contactConfig.websiteUrl}/technology-solutions`,
    title: "Technology Solutions | Engineering the Digital Future | HYROPS",
    description:
      "AI solutions, mobile apps, custom software, Azure, AWS, Kubernetes, Terraform, and DevOps delivery by HYROPS.",
    images: [{ url: "/images/demo-dashboard.jpg", width: 1200, height: 900, alt: "HYROPS Technology Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Technology Solutions | HYROPS",
    description: "AI, Mobile Apps, Custom Software, Azure, AWS, Kubernetes, Terraform & DevOps.",
    images: ["/images/demo-dashboard.jpg"],
  },
};

const techStacks = [
  {
    icon: Sparkles,
    title: "AI Application Development",
    description:
      "Integrate practical LLM workflows, document extraction, internal copilots, and intelligent enquiry automation directly into your existing apps and databases.",
    items: ["Workflow automation", "API & agent integrations", "Search & knowledge bases"],
    href: "/services/custom-software-development",
  },
  {
    icon: Smartphone,
    title: "Mobile Applications",
    description:
      "Cross-platform and native-feel Android and iOS applications engineered for commerce, service bookings, delivery, and customer engagement.",
    items: ["Starter apps from ₹15,000", "Custom dual-platform builds", "API & notification sync"],
    href: "/services/mobile-app-development",
  },
  {
    icon: Code2,
    title: "Custom Software & Portals",
    description:
      "Full-stack web platforms, CRMs, inventory modules, admin consoles, and API backends built cleanly with TypeScript, React, Next.js, and Node.js.",
    items: ["Role-based dashboards", "REST & webhook APIs", "Database architecture"],
    href: "/services/custom-software-development",
  },
  {
    icon: Cloud,
    title: "Cloud Architecture (Azure & AWS)",
    description:
      "Design maintainable cloud environments on Microsoft Azure and AWS with networking hygiene, backups, observability, and cost-aware sizing.",
    items: ["Azure & AWS setup", "Environment planning", "Cloud migration roadmaps"],
    href: "/services/cloud-solutions",
  },
  {
    icon: Blocks,
    title: "Kubernetes & Terraform",
    description:
      "Containerized workload deployments with Docker, Kubernetes orchestration, and reproducible infrastructure-as-code managed via Terraform.",
    items: ["Docker containerization", "Kubernetes manifests & Helm", "Terraform IaC modules"],
    href: "/services/devops-services",
  },
  {
    icon: GitBranch,
    title: "DevOps, DevSecOps & CI/CD",
    description:
      "Automate testing, security checks, and repeatable releases using Git-based CI/CD pipelines so engineering teams ship confidently.",
    items: ["CI/CD pipeline setup", "Automated secret & SAST checks", "Infrastructure monitoring"],
    href: "/services/devops-services",
  },
];

const architectureFlow = [
  { step: "01", title: "Discovery & Design", icon: Layers, note: "Requirements, data flow, cloud sizing & threat checklist" },
  { step: "02", title: "Code & Containerize", icon: Terminal, note: "TypeScript/API builds, Docker images & automated tests" },
  { step: "03", title: "CI/CD & IaC Deploy", icon: Workflow, note: "Terraform modules, Git pipelines & security scanning" },
  { step: "04", title: "Operate & Optimize", icon: Shield, note: "Logging, backups, cost reviews & agreed handover" },
];

const techFaqs = [
  {
    question: "How are Technology Solutions projects priced?",
    answer:
      "Every engineering project is scoped individually based on requirements, integrations, cloud footprint, and delivery timeline. Basic starter single-platform mobile catalogue apps begin at ₹15,000, while custom software, AI, and cloud/DevOps engagements are quoted after discovery.",
  },
  {
    question: "Are third-party cloud provider bills (Azure / AWS) included?",
    answer:
      "No. Cloud compute, storage, database, AI API token usage, and software license charges are billed directly to your organization by the respective providers.",
  },
  {
    question: "Can HYROPS work alongside our existing internal developers?",
    answer:
      "Yes. We collaborate via Git repositories, structured pull requests, documented Terraform modules, and shared CI/CD pipelines with clear handover notes.",
  },
  {
    question: "Do you claim partner certifications or 24×7 SRE guarantees?",
    answer:
      "No. We focus on transparent, hands-on engineering delivery using proven tools and agree on realistic support and maintenance schedules per project contract.",
  },
];

export default function TechnologySolutionsPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "HYROPS Technology Solutions",
    provider: { "@id": `${contactConfig.websiteUrl}/#organization` },
    areaServed: [
      { "@type": "State", name: "Kerala" },
      { "@type": "Country", name: "India" },
    ],
    description:
      "Custom software, AI application development, mobile apps, Microsoft Azure, AWS, Kubernetes, Terraform, DevOps, DevSecOps, and CI/CD automation.",
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: techFaqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <div className="bg-[#09091B] text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10 pt-10 pb-20 sm:pt-14 sm:pb-28">
        <div className="tech-grid-pattern pointer-events-none absolute inset-0 opacity-65" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -top-24 right-[8%] h-[420px] w-[420px] rounded-full opacity-35 blur-3xl"
          style={{ background: "radial-gradient(circle, #632BDB 0%, transparent 70%)" }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-[-10%] left-[5%] h-[360px] w-[360px] rounded-full opacity-25 blur-3xl"
          style={{ background: "radial-gradient(circle, #438BFF 0%, transparent 70%)" }}
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[{ label: "Technology Solutions" }]}
            dark
          />

          <div className="mt-4 grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#438BFF]">
                <Cpu className="size-3.5" aria-hidden="true" />
                <span>Technology Solutions · Custom Engineering</span>
              </p>
              <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl text-balance leading-[1.05]">
                Engineering the Digital Future.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                From mobile applications and AI workflows to Kubernetes clusters, Terraform modules,
                and CI/CD automation on Azure and AWS—built cleanly with maintainable code and zero
                vendor lock-in.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact?service=Cloud+%26+DevOps"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#632BDB] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#632BDB]/30 transition-all hover:bg-[#7A45E8]"
                >
                  <span>Schedule Technical Call</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <WhatsAppButton
                  message={WHATSAPP_MESSAGES.technology}
                  label="Discuss on WhatsApp"
                  variant="primary"
                  className="px-6 py-3.5"
                />
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-slate-400">
                <span>Azure</span>
                <span>AWS</span>
                <span>Kubernetes</span>
                <span>Terraform</span>
                <span>CI/CD</span>
                <span>AI APIs</span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[2rem] border border-[#438BFF]/30 bg-[#12122E] p-3 shadow-2xl shadow-black/50">
                <div className="flex items-center justify-between px-3 pb-2.5 text-[11px] font-mono text-slate-400">
                  <span className="inline-flex items-center gap-1.5 text-[#438BFF]">
                    <Terminal className="size-3.5" aria-hidden="true" />
                    <span>infrastructure-stack</span>
                  </span>
                  <span>IaC · Pipelines · Apps</span>
                </div>
                <div className="aspect-[16/11] overflow-hidden rounded-[1.4rem] border border-white/10">
                  <img
                    src="/images/demo-dashboard.jpg"
                    alt="Modern software and cloud operations console demo"
                    className="size-full object-cover"
                  />
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2 text-center font-mono text-[10px]">
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] py-2 text-slate-300">
                    Containers
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] py-2 text-[#438BFF]">
                    Terraform IaC
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] py-2 text-[#E8DFFF]">
                    DevSecOps
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#438BFF]">
              Engineering Capabilities
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Practical software and cloud execution across the modern stack.
            </h2>
          </ScrollReveal>

          <StaggerGrid className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {techStacks.map((stack) => {
              const Icon = stack.icon;
              return (
                <StaggerItem key={stack.title}>
                  <Link
                    href={stack.href}
                    className="group flex h-full flex-col rounded-3xl border border-white/12 bg-white/[0.03] p-6 transition-all hover:border-[#438BFF]/50 hover:bg-white/[0.06]"
                  >
                    <span className="inline-flex size-11 items-center justify-center rounded-2xl border border-[#632BDB]/40 bg-[#632BDB]/20 text-[#E8DFFF]">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-display text-xl font-bold text-white">
                      {stack.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300 flex-1">
                      {stack.description}
                    </p>
                    <ul className="mt-5 pt-4 border-t border-white/10 space-y-1.5 text-xs font-mono text-slate-400">
                      {stack.items.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <span className="size-1 rounded-full bg-[#438BFF]" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Architecture Delivery Workflow */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-white/10 bg-[#0D0D25]">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal className="max-w-2xl mb-12">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#438BFF]">
              Delivery Workflow
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              From technical blueprint to repeatable production releases.
            </h2>
          </ScrollReveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {architectureFlow.map((node) => {
              const Icon = node.icon;
              return (
                <div
                  key={node.step}
                  className="rounded-3xl border border-white/12 bg-white/[0.03] p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#438BFF] tabular-nums">
                      {node.step}
                    </span>
                    <Icon className="size-5 text-[#E8DFFF]/80" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-white">
                    {node.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {node.note}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 rounded-3xl border border-white/12 bg-white/[0.03] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Lock className="size-5 text-[#438BFF] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="font-display text-base font-bold text-white">
                  Transparent Engineering Engagement
                </h3>
                <p className="text-xs text-slate-300 mt-1">
                  Full repository handover, documented infrastructure code, and clear separation between HYROPS engineering fees and third-party cloud consumption.
                </p>
              </div>
            </div>
            <Link
              href="/contact?service=AI+Application+Development"
              className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-white px-5 py-2.5 text-xs font-bold text-[#09091B] hover:bg-[#E8DFFF] transition-colors whitespace-nowrap"
            >
              <Bot className="size-3.5" aria-hidden="true" />
              <span>Scope a Build</span>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center font-display text-3xl font-extrabold text-white mb-10">
            Technology Solutions FAQs
          </h2>
          <div className="rounded-3xl bg-white p-6 sm:p-8 text-[#0F1021]">
            <FaqAccordion items={techFaqs} />
          </div>
        </div>
      </section>

      <CTA
        title="Planning a software, AI, or cloud project?"
        description="Share your goals, stack, or migration challenge and let's map out a clear, realistic engineering roadmap."
        primaryLabel="Book Technical Consultation"
        primaryHref="/contact?service=Cloud+%26+DevOps"
        whatsAppService="Technology Solutions"
        secondaryLabel="View Services Index"
        secondaryHref="/services"
      />
    </div>
  );
}
