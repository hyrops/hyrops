"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  Zap,
  BookOpen,
  ArrowRight,
  Search,
} from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import CTA from "@/components/CTA";

// JSON-LD Schema for Blog Page
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "Hyrops Technical Engineering Insights",
  url: "https://hyrops.com/blog",
  description:
    "Engineering insights, cloud migration guides, Azure DevOps best practices, Kubernetes platform engineering, and Next.js full-stack architectural deep-dives from Hyrops IT Services.",
  publisher: {
    "@type": "Organization",
    name: "Hyrops IT Services",
    logo: "https://hyrops.com/icon.png",
  },
};

const blogCategories = [
  "All Articles",
  "Cloud Architecture",
  "Azure DevOps",
  "Kubernetes & Platform",
  "DevSecOps & Compliance",
  "Full-Stack AI",
];

const articlesList = [
  {
    id: "azure-landing-zones-terraform",
    category: "Cloud Architecture",
    title: "Architecting Enterprise Azure Landing Zones with Modular Terraform",
    summary:
      "A deep dive into building production-ready Azure Landing Zones (ALZ) using HashiCorp Terraform modules, management groups, and policy driven governance.",
    date: "July 2026",
    readTime: "8 min read",
    author: "Azure Cloud Practice Lead",
    tags: ["Azure", "Terraform", "IaC", "Landing Zones"],
    featured: true,
  },
  {
    id: "kubernetes-gitops-argocd",
    category: "Kubernetes & Platform",
    title: "Zero-Downtime Deployments at Scale with ArgoCD and Kubernetes",
    summary:
      "How to implement continuous GitOps deployment pipelines using ArgoCD, Helm charts, and automated rollbacks on AKS and EKS clusters.",
    date: "June 2026",
    readTime: "10 min read",
    author: "Lead SRE Engineer",
    tags: ["Kubernetes", "GitOps", "ArgoCD", "Helm"],
    featured: false,
  },
  {
    id: "devsecops-sast-dast-pipelines",
    category: "DevSecOps & Compliance",
    title: "Embedding SAST and DAST Security Gates into Azure DevOps",
    summary:
      "Eliminating security vulnerabilities before code hits production by automating SonarQube, Snyk, and container vulnerability scanning in CI pipelines.",
    date: "May 2026",
    readTime: "7 min read",
    author: "DevSecOps Principal",
    tags: ["DevSecOps", "Azure DevOps", "Snyk", "Security"],
    featured: false,
  },
  {
    id: "nextjs15-enterprise-performance",
    category: "Full-Stack AI",
    title: "Building Sub-Second Next.js 15 Applications for Enterprise SaaS",
    summary:
      "Best practices for server components, edge API routing, Gemini API proxying, and client-side caching in high-volume enterprise web platforms.",
    date: "April 2026",
    readTime: "6 min read",
    author: "Full-Stack Practice Lead",
    tags: ["Next.js 15", "React 19", "Gemini API", "TypeScript"],
    featured: false,
  },
  {
    id: "cloud-finops-cost-optimization",
    category: "Cloud Architecture",
    title: "Reducing Multi-Cloud Costs by 40% with FinOps Automation",
    summary:
      "Practical strategies for right-sizing VM instances, utilizing spot instances, enforcing tag policies, and leveraging Azure/AWS reserved capacity.",
    date: "March 2026",
    readTime: "9 min read",
    author: "Cloud Operations Lead",
    tags: ["FinOps", "AWS", "Azure", "Cost Management"],
    featured: false,
  },
  {
    id: "sre-observability-prometheus-grafana",
    category: "Kubernetes & Platform",
    title: "Building Actionable Observability with Prometheus & Grafana",
    summary:
      "How to reduce alert fatigue by focusing on the 4 Golden Signals of SRE observability across distributed microservices topologies.",
    date: "February 2026",
    readTime: "11 min read",
    author: "Senior SRE Architect",
    tags: ["Observability", "Prometheus", "Grafana", "SRE"],
    featured: false,
  },
];

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("All Articles");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredArticles = articlesList.filter((art) => {
    const matchesCategory =
      selectedCategory === "All Articles" || art.category === selectedCategory;
    const matchesSearch =
      art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const featuredArticle = articlesList.find((a) => a.featured) || articlesList[0];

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
          <Breadcrumb items={[{ label: "Blog & Insights" }]} />

          <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-950/40 px-4 py-1.5 text-xs font-semibold tracking-wider text-cyan-300 uppercase shadow-lg"
              >
                <Zap className="size-3.5 text-cyan-400" />
                Engineering Knowledge Base
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl"
              >
                Practitioner Insights for{" "}
                <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                  Cloud & Software Leaders.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl"
              >
                Architectural deep-dives, declarative infrastructure guides, GitOps workflows, and enterprise Web/AI practices directly from senior Hyrops engineers.
              </motion.p>
            </div>

            {/* Right Search Bar & Filter Summary */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-5 rounded-3xl border border-white/10 bg-slate-900/80 p-8 backdrop-blur-xl shadow-2xl"
            >
              <h3 className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
                Search Knowledge Base
              </h3>

              <div className="mt-4 relative">
                <Search className="absolute left-4 top-3.5 size-4 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by keyword, tool, or topic..."
                  className="w-full rounded-xl border border-slate-700 bg-slate-950/80 pl-11 pr-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                />
              </div>

              <div className="mt-6 border-t border-white/10 pt-4 text-xs text-slate-400">
                <span>Popular topics: </span>
                <span className="text-cyan-300 font-medium">Terraform, Kubernetes, Azure DevOps, Next.js 15, SRE</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FEATURED POST HERO */}
      <section className="bg-white py-16 px-6 sm:px-10 lg:px-16 border-b border-slate-100">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-3xl bg-slate-900 p-8 sm:p-12 text-white relative overflow-hidden shadow-2xl">
            <div
              aria-hidden="true"
              className="absolute right-0 top-0 size-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"
            />

            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="rounded-full bg-cyan-950 px-3.5 py-1 text-xs font-bold text-cyan-300 border border-cyan-800">
                FEATURED PERSPECTIVE
              </span>
              <span className="text-xs text-slate-400 font-mono">
                {featuredArticle.date} • {featuredArticle.readTime}
              </span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight max-w-3xl leading-tight">
              {featuredArticle.title}
            </h2>

            <p className="mt-4 text-slate-300 max-w-2xl text-base sm:text-lg leading-relaxed">
              {featuredArticle.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-6">
              <span className="text-xs text-slate-400 font-medium">
                Written by <strong className="text-white">{featuredArticle.author}</strong>
              </span>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-xs font-bold text-cyan-400 hover:text-cyan-300 transition"
              >
                Discuss This Architecture With Our Team
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORY FILTER PILLS & ARTICLES GRID */}
      <section className="bg-slate-50 py-24 px-6 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          {/* Category Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {blogCategories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-5 py-2.5 text-xs font-bold transition duration-200 ${
                    active
                      ? "bg-[#0F172A] text-cyan-400 shadow-md"
                      : "bg-white text-slate-600 hover:bg-slate-200 hover:text-slate-900 border border-slate-200"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Articles Grid */}
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-8 transition duration-300 hover:-translate-y-1.5 hover:border-cyan-300 hover:shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 font-mono mb-4">
                    <span className="font-bold text-[#2563EB]">{article.category}</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h3 className="text-xl font-bold leading-snug text-[#0F172A] hover:text-[#2563EB] transition">
                    {article.title}
                  </h3>

                  <p className="mt-3 text-xs leading-relaxed text-slate-600">
                    {article.summary}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-100">
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {article.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
                    <span>{article.date}</span>
                    <Link
                      href="/contact"
                      className="inline-flex items-center text-[#2563EB] font-bold hover:underline"
                    >
                      Read Article <ArrowRight className="ml-1 size-3" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredArticles.length === 0 && (
            <div className="text-center py-16 text-slate-500">
              <BookOpen className="size-12 mx-auto text-slate-300 mb-3" />
              <p className="text-lg font-semibold">No articles found matching your criteria.</p>
              <button
                onClick={() => {
                  setSelectedCategory("All Articles");
                  setSearchQuery("");
                }}
                className="mt-4 text-xs font-bold text-[#2563EB] underline"
              >
                Reset Search Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-white py-16 px-6 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <CTA
            eyebrow="Architectural Guidance"
            title="Need custom technical advice for your infrastructure?"
            description="Schedule a 30-minute discovery session with Hyrops senior architects to evaluate your cloud roadmap."
            primaryLabel="Schedule Technical Call"
            primaryHref="/contact"
            secondaryLabel="View Our Services"
            secondaryHref="/services"
          />
        </div>
      </section>
    </>
  );
}
