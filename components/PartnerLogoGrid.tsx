"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import {
  ShieldCheck,
  CheckCircle2,
  Award,
} from "lucide-react";

export interface Partner {
  id: string;
  name: string;
  category: "Cloud Providers" | "DevOps & IaC" | "Containers & Observability" | "Web & AI";
  tier: string;
  description: string;
  badgeText: string;
  accentColor: string;
  symbol: string; // Visual icon or mark
}

const partnersData: Partner[] = [
  {
    id: "azure",
    name: "Microsoft Azure",
    category: "Cloud Providers",
    tier: "Solutions Partner & Expert MSP",
    description: "Certified expertise in Enterprise Landing Zones, Azure DevOps pipelines, AKS, and zero-trust cloud security.",
    badgeText: "Gold Cloud Partner",
    accentColor: "from-blue-600 to-cyan-500",
    symbol: "AZ",
  },
  {
    id: "aws",
    name: "Amazon Web Services (AWS)",
    category: "Cloud Providers",
    tier: "Advanced Consulting Partner",
    description: "Multi-region AWS architectures, EKS cluster orchestration, CloudFormation/Terraform IaC, and Serverless optimization.",
    badgeText: "DevOps Competency",
    accentColor: "from-amber-500 to-orange-600",
    symbol: "AWS",
  },
  {
    id: "cncf",
    name: "CNCF & Kubernetes",
    category: "Containers & Observability",
    tier: "Kubernetes Certified Service Provider (KCSP)",
    description: "Production AKS/EKS orchestration, GitOps automation with ArgoCD, and CKA/CKAD certified SRE engineers.",
    badgeText: "KCSP Member",
    accentColor: "from-blue-500 to-indigo-600",
    symbol: "K8S",
  },
  {
    id: "hashicorp",
    name: "HashiCorp Terraform",
    category: "DevOps & IaC",
    tier: "Certified Systems Integration Partner",
    description: "Standardized Infrastructure-as-Code modules, HashiCorp Vault secrets management, and automated policy testing.",
    badgeText: "Terraform Certified",
    accentColor: "from-purple-600 to-indigo-500",
    symbol: "TF",
  },
  {
    id: "docker",
    name: "Docker Enterprise",
    category: "Containers & Observability",
    tier: "Containerization Specialist",
    description: "Hardened OCI container images, multi-stage CI builds, supply chain security, and minimal attack surface runtimes.",
    badgeText: "Container Partner",
    accentColor: "from-cyan-500 to-blue-600",
    symbol: "DKR",
  },
  {
    id: "datadog",
    name: "Datadog Observability",
    category: "Containers & Observability",
    tier: "Strategic SRE Partner",
    description: "Real-time APM, distributed tracing, automated synthetic monitoring, and sub-15 minute SRE P1 alert integration.",
    badgeText: "Observability Partner",
    accentColor: "from-purple-500 to-pink-600",
    symbol: "DD",
  },
  {
    id: "github",
    name: "GitHub Enterprise",
    category: "DevOps & IaC",
    tier: "DevOps & Security Alliance",
    description: "GitHub Actions CI/CD workflows, Advanced Security SAST/DAST automation, and secure code repository governance.",
    badgeText: "Enterprise DevOps",
    accentColor: "from-slate-700 to-slate-900",
    symbol: "GH",
  },
  {
    id: "vercel",
    name: "Vercel & Next.js",
    category: "Web & AI",
    tier: "Enterprise Full-Stack Ecosystem",
    description: "Sub-second Next.js 15 web applications, edge runtime deployments, and server-side AI/LLM model proxy integration.",
    badgeText: "Next.js Enterprise",
    accentColor: "from-slate-900 to-[#2563EB]",
    symbol: "NEXT",
  },
];

const categories = [
  "All Partners",
  "Cloud Providers",
  "DevOps & IaC",
  "Containers & Observability",
  "Web & AI",
] as const;

export default function PartnerLogoGrid() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All Partners");
  const [hoveredPartner, setHoveredPartner] = useState<string | null>(null);

  const filteredPartners = partnersData.filter(
    (p) => selectedCategory === "All Partners" || p.category === selectedCategory
  );

  return (
    <section className="bg-slate-950 py-24 px-6 text-white sm:px-10 lg:px-16 relative overflow-hidden border-t border-slate-800">
      {/* Background subtle radial lighting */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,rgba(37,99,235,0.15),transparent_50%),radial-gradient(circle_at_80%_100%,rgba(6,182,212,0.12),transparent_40%)]"
      />

      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-950/40 px-4 py-1.5 text-xs font-semibold tracking-wider text-cyan-300 uppercase shadow-lg"
          >
            <Award className="size-3.5 text-cyan-400" />
            Strategic Alliances & Certifications
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl"
          >
            Backed by the World’s Leading{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
              Cloud & Platform Ecosystems.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            Our senior architects hold premier practitioner certifications across Microsoft Azure, AWS, CNCF Kubernetes, and HashiCorp Terraform to ensure zero-risk enterprise delivery.
          </motion.p>
        </div>

        {/* Dynamic Continuous Marquee Ribbon */}
        <div className="mt-12 overflow-hidden py-4 relative [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex w-max animate-marquee gap-6 hover:[animation-play-state:paused]">
            {[...partnersData, ...partnersData].map((partner, index) => (
              <div
                key={`${partner.id}-${index}`}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/80 px-5 py-3 shadow-md backdrop-blur-md transition duration-300 hover:border-cyan-400/50 hover:bg-slate-900"
              >
                <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br text-xs font-mono font-black text-white shadow-xs" style={{ background: `linear-gradient(135deg, #0284c7, #2563eb)` }}>
                  {partner.symbol}
                </span>
                <div>
                  <span className="block text-xs font-bold text-white">{partner.name}</span>
                  <span className="block text-[10px] text-cyan-300 font-mono">{partner.badgeText}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-5 py-2 text-xs font-bold transition duration-200 focus:outline-none ${
                  isActive
                    ? "bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-500/20"
                    : "border border-slate-800 bg-slate-900/80 text-slate-300 hover:border-slate-700 hover:bg-slate-800 hover:text-white"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Interactive Logo & Alliance Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredPartners.map((partner) => {
            const isHovered = hoveredPartner === partner.id;
            return (
              <motion.div
                key={partner.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                onMouseEnter={() => setHoveredPartner(partner.id)}
                onMouseLeave={() => setHoveredPartner(null)}
                className={`group relative flex flex-col justify-between rounded-3xl border p-6 transition duration-300 backdrop-blur-xl ${
                  isHovered
                    ? "border-cyan-400/60 bg-slate-900/95 shadow-2xl shadow-cyan-500/10 -translate-y-1"
                    : "border-slate-800 bg-slate-900/50 hover:border-slate-700"
                }`}
              >
                <div>
                  {/* Top Badge & Mark */}
                  <div className="flex items-center justify-between">
                    <span className="flex size-12 items-center justify-center rounded-2xl border border-white/10 bg-slate-950 text-sm font-mono font-bold text-cyan-300 shadow-inner">
                      {partner.symbol}
                    </span>

                    <span className="rounded-full bg-cyan-950/80 px-2.5 py-1 text-[10px] font-bold text-cyan-300 border border-cyan-800/40 font-mono">
                      {partner.badgeText}
                    </span>
                  </div>

                  {/* Partner Title & Tier */}
                  <h3 className="mt-5 text-lg font-bold text-white group-hover:text-cyan-300 transition">
                    {partner.name}
                  </h3>
                  <span className="text-xs font-semibold text-slate-400 block mt-1">
                    {partner.tier}
                  </span>

                  {/* Description */}
                  <p className="mt-3 text-xs leading-relaxed text-slate-300">
                    {partner.description}
                  </p>
                </div>

                {/* Footer Validation Checkmark */}
                <div className="mt-6 border-t border-slate-800/80 pt-4 flex items-center justify-between text-[11px] font-medium text-slate-400">
                  <span className="flex items-center gap-1.5 text-cyan-400 font-semibold">
                    <CheckCircle2 className="size-3.5" /> Verified Alliance
                  </span>
                  <span className="text-slate-500 font-mono">{partner.category}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Social Proof Bar */}
        <div className="mt-14 rounded-2xl border border-white/10 bg-slate-900/70 p-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="flex size-10 items-center justify-center rounded-xl bg-cyan-950 text-cyan-400 border border-cyan-800/50 shrink-0">
              <ShieldCheck className="size-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                100% Vendor-Neutral Architecture Assurance
              </h4>
              <p className="text-xs text-slate-300 mt-0.5">
                We design multi-cloud configurations to prevent single-vendor lock-in and ensure portable GitOps deployments.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6 shrink-0">
            <div className="text-center md:text-right">
              <span className="text-xl font-extrabold text-cyan-400 block font-mono">100%</span>
              <span className="text-[10px] uppercase font-bold text-slate-400">Client Code Ownership</span>
            </div>
            <div className="h-8 w-px bg-slate-800 hidden md:block" />
            <div className="text-center md:text-right">
              <span className="text-xl font-extrabold text-white block font-mono">24/7/365</span>
              <span className="text-[10px] uppercase font-bold text-slate-400">Certified SRE Support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
