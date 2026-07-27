"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  Zap,
  Globe,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  Terminal,
  BookOpen,
  Laptop,
} from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";

// JSON-LD Schema for Careers Page SEO
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CareersPage",
  mainEntity: {
    "@type": "Organization",
    name: "Hyrops IT Services",
    url: "https://hyrops.com",
    description:
      "Careers at Hyrops IT Services. Join our team of senior Cloud Architects, Site Reliability Engineers, DevOps specialists, and Full-Stack Developers.",
    sameAs: "https://hyrops.com",
  },
};

const openRoles = [
  {
    id: "senior-cloud-architect",
    title: "Senior Azure Cloud Architect",
    department: "Cloud Architecture",
    location: "Remote / Global",
    type: "Full-Time",
    experience: "7+ Years",
    summary:
      "Lead enterprise cloud migration initiatives, design declarative Terraform/Bicep IaC modules, and architect multi-region Azure/AWS topologies with zero single points of failure.",
    requirements: [
      "Deep expertise with Azure Cloud, Bicep, Terraform, and Azure DevOps",
      "Proven track record of migrating legacy enterprise workloads to cloud",
      "Experience with Zero-Trust security and SOC2 / ISO27001 controls",
      "Strong client consultation and communication skills",
    ],
  },
  {
    id: "sre-lead",
    title: "Lead Site Reliability Engineer (SRE)",
    department: "Managed Operations",
    location: "Remote / Global",
    type: "Full-Time",
    experience: "5+ Years",
    summary:
      "Manage 24x7 cloud infrastructure reliability, design Prometheus & Grafana observability dashboards, and automate incident response runbooks to maintain 99.99% SLAs.",
    requirements: [
      "Expertise in Kubernetes (AKS/EKS), Helm, Docker, and Linux internals",
      "Hands-on telemetry experience with Datadog, Prometheus, Grafana, and Jaeger",
      "Proficiency in Python, Go, or Bash for operations automation",
      "Strong background in incident management and disaster recovery",
    ],
  },
  {
    id: "devsecops-engineer",
    title: "DevSecOps & Platform Engineer",
    department: "Platform Engineering",
    location: "Remote / Global",
    type: "Full-Time",
    experience: "4+ Years",
    summary:
      "Build automated CI/CD security scanning gates into GitHub Actions and Azure DevOps pipelines using SonarQube, Snyk, HashiCorp Vault, and ArgoCD.",
    requirements: [
      "Experience setting up GitOps deployment workflows with ArgoCD/Flux",
      "Proficiency with secret vaulting (Vault / Azure Key Vault) and SAST/DAST tools",
      "Strong understanding of container security scanning and runtime protection",
      "Commitment to developer experience and self-service platform tooling",
    ],
  },
  {
    id: "fullstack-ai-developer",
    title: "Senior Next.js 15 & AI Full-Stack Developer",
    department: "Application Engineering",
    location: "Remote / Global",
    type: "Full-Time",
    experience: "5+ Years",
    summary:
      "Develop high-performance enterprise web applications with Next.js 15, TypeScript, Tailwind CSS, and integrate LLM / Generative AI APIs into client software workflows.",
    requirements: [
      "Mastery of Next.js 15 App Router, React 19, TypeScript, and Tailwind CSS",
      "Experience integrating Generative AI APIs (Gemini API, OpenAI) into production",
      "Solid knowledge of PostgreSQL, Prisma/Drizzle ORM, and REST/GraphQL APIs",
      "Obsession with performance optimization and accessible design systems",
    ],
  },
];

const culturePillars = [
  {
    icon: Terminal,
    title: "Declarative Code First",
    description: "We eliminate fragile manual operations. Everything we build—from infrastructure to security scans—is defined as code.",
  },
  {
    icon: Globe,
    title: "100% Remote & Distributed",
    description: "Work from anywhere in the world. We evaluate engineers on high-quality technical outcomes, communication clarity, and reliability.",
  },
  {
    icon: BookOpen,
    title: "Continuous Learning Stipend",
    description: "Every engineer receives an annual budget for cloud certifications (Azure, AWS, CKA), technical books, and global conference tickets.",
  },
  {
    icon: Laptop,
    title: "Premium Tech Equipment",
    description: "Get equipped with top-tier hardware, ultra-wide displays, and licenses for developer productivity tools of your choice.",
  },
];

const faqItems = [
  {
    question: "What is the interview process like at Hyrops?",
    answer:
      "Our interview process consists of three focused steps: 1) Initial 30-minute culture & background chat, 2) Practical hands-on technical architecture challenge (no trick algorithmic puzzles), and 3) Final conversation with senior engineering leadership.",
  },
  {
    question: "Does Hyrops support continuous professional certifications?",
    answer:
      "Yes! We cover 100% of the cost for certifications including Azure Solutions Architect, AWS Certified DevOps Engineer, Certified Kubernetes Administrator (CKA), and HashiCorp Terraform Associate.",
  },
  {
    question: "Is remote work fully supported?",
    answer:
      "Yes. Hyrops has been remote-first since inception. We operate asynchronously with clear documentation and structured collaboration in Slack and GitHub.",
  },
];

export default function CareersPage() {
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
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
          <Breadcrumb items={[{ label: "Careers" }]} />

          <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-950/40 px-4 py-1.5 text-xs font-semibold tracking-wider text-cyan-300 uppercase shadow-lg"
              >
                <Zap className="size-3.5 text-cyan-400" />
                Join Hyrops Engineering
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl"
              >
                Build High-Impact Technology With{" "}
                <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                  Senior Engineers.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl"
              >
                We are looking for passionate Cloud Architects, SREs, DevSecOps specialists, and Full-Stack AI developers who take pride in writing elegant code and building reliable systems.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mt-10 flex flex-wrap gap-4"
              >
                <a
                  href="#open-positions"
                  className="inline-flex items-center justify-center rounded-full bg-cyan-400 px-7 py-4 text-sm font-semibold text-slate-950 transition duration-300 hover:bg-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                >
                  View Open Positions
                  <ArrowRight className="ml-2 size-4" />
                </a>
              </motion.div>
            </div>

            {/* Right Side Culture Summary Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-5 rounded-3xl border border-white/10 bg-slate-900/80 p-8 backdrop-blur-xl shadow-2xl"
            >
              <h3 className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
                Why Work At Hyrops?
              </h3>

              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="size-5 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block text-sm">Practitioner Culture</strong>
                    <span className="text-xs text-slate-300">Direct engineering impact without corporate bureaucracy.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="size-5 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block text-sm">100% Cloud & Code Focus</strong>
                    <span className="text-xs text-slate-300">Modern tech stacks: Azure, Kubernetes, Terraform, Next.js 15.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="size-5 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block text-sm">Flexible & Remote</strong>
                    <span className="text-xs text-slate-300">Asynchronous workflows with focus on quality deliverables.</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CULTURE & PERKS */}
      <section className="bg-white py-24 px-6 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-xs font-bold tracking-widest text-[#2563EB] uppercase">
              Engineering Principles
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
              An Environment Designed for Technical Craft
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              We empower engineers with high autonomy, cutting-edge tools, and continuous growth stipends.
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {culturePillars.map((pillar, idx) => {
              const IconComp = pillar.icon;
              return (
                <div
                  key={idx}
                  className="rounded-3xl border border-slate-200 bg-slate-50/70 p-8 transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:bg-white hover:shadow-xl"
                >
                  <div className="flex size-12 items-center justify-center rounded-2xl bg-blue-100 text-[#2563EB]">
                    <IconComp className="size-6" />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-[#0F172A]">
                    {pillar.title}
                  </h3>

                  <p className="mt-3 text-xs leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* OPEN POSITIONS LISTING */}
      <section id="open-positions" className="bg-slate-900 py-24 px-6 text-white sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-800 pb-8">
            <div>
              <span className="text-xs font-bold tracking-widest text-cyan-400 uppercase">
                Career Opportunities
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl">
                Current Open Roles
              </h2>
            </div>
            <p className="text-sm text-slate-400 max-w-md">
              Don’t see your exact role listed? Send your resume to{" "}
              <a href="mailto:careers@hyrops.com" className="text-cyan-400 underline font-semibold">
                careers@hyrops.com
              </a>
            </p>
          </div>

          <div className="mt-12 space-y-6">
            {openRoles.map((role) => {
              const isExpanded = selectedRole === role.id;
              return (
                <div
                  key={role.id}
                  className="rounded-3xl border border-slate-800 bg-slate-950/70 p-8 transition backdrop-blur-md hover:border-slate-700"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className="rounded-full bg-cyan-950 px-3 py-1 text-xs font-bold text-cyan-300 border border-cyan-800/50">
                          {role.department}
                        </span>
                        <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-medium text-slate-300">
                          {role.location}
                        </span>
                        <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-medium text-slate-300">
                          {role.type}
                        </span>
                      </div>

                      <h3 className="text-2xl font-bold text-white">
                        {role.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-slate-300 max-w-3xl">
                        {role.summary}
                      </p>
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      <button
                        onClick={() => setSelectedRole(isExpanded ? null : role.id)}
                        className="inline-flex items-center justify-center rounded-xl border border-slate-700 bg-slate-800 px-5 py-3 text-xs font-semibold text-white transition hover:bg-slate-700"
                      >
                        {isExpanded ? "Hide Requirements" : "View Requirements"}
                        <ChevronDown className={`ml-2 size-4 transition-transform ${isExpanded ? "rotate-180" : ""}`} />
                      </button>

                      <Link
                        href="/contact"
                        className="inline-flex items-center justify-center rounded-xl bg-cyan-400 px-6 py-3 text-xs font-semibold text-slate-950 transition hover:bg-cyan-300"
                      >
                        Apply Now
                      </Link>
                    </div>
                  </div>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="mt-8 border-t border-slate-800 pt-6"
                      >
                        <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider">
                          Key Role Requirements:
                        </h4>
                        <ul className="mt-4 grid gap-3 sm:grid-cols-2 text-xs text-slate-300">
                          {role.requirements.map((req, i) => (
                            <li key={i} className="flex items-start gap-2.5">
                              <CheckCircle2 className="size-4 text-cyan-400 shrink-0 mt-0.5" />
                              <span>{req}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS */}
      <section className="bg-slate-50 py-24 px-6 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <span className="text-xs font-bold tracking-widest text-[#2563EB] uppercase">
              Careers FAQ
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              Questions About Joining Hyrops?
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
            eyebrow="Join Our Engineering Team"
            title="Ready to make an impact in cloud and software engineering?"
            description="Send us your profile and let's explore how your experience fits into our technical capabilities."
            primaryLabel="Send Your Application"
            primaryHref="/contact"
            secondaryLabel="Explore Our Services"
            secondaryHref="/services"
          />
        </div>
      </section>
    </>
  );
}
