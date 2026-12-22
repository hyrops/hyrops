"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, CheckCircle2, Monitor, Smartphone } from "lucide-react";
import {
  portfolioCategories,
  portfolioProjects,
  type PortfolioProject,
} from "@/lib/solutionsData";

interface PortfolioGridProps {
  limit?: number;
  showFilters?: boolean;
  initialCategory?: string;
}

export default function PortfolioGrid({
  limit,
  showFilters = true,
  initialCategory = "All",
}: PortfolioGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [previewMode, setPreviewMode] = useState<"desktop" | "mobile">("desktop");

  const filtered =
    selectedCategory === "All"
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.category === selectedCategory);

  const displayed: PortfolioProject[] = limit ? filtered.slice(0, limit) : filtered;

  const getServiceLink = (category: PortfolioProject["category"]) => {
    switch (category) {
      case "E-commerce":
        return "/contact?service=E-commerce+Website";
      case "Event Websites":
        return "/event-websites#templates";
      case "Mobile Applications":
        return "/contact?service=Mobile+Application";
      case "CRM":
        return "/contact?service=CRM+System";
      case "Business Software":
        return "/contact?service=Custom+Business+Software";
      case "Digital Marketing":
        return "/contact?service=Digital+Marketing+%2F+SEO";
      default:
        return "/contact?service=Business+Website";
    }
  };

  return (
    <div>
      {showFilters && (
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
          <div className="flex flex-wrap items-center gap-2">
            {portfolioCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all whitespace-nowrap ${
                  selectedCategory === cat
                    ? "bg-navy text-white shadow-sm"
                    : "border border-border bg-white text-muted hover:border-brand/40 hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center rounded-xl border border-border bg-white p-1">
            <button
              type="button"
              onClick={() => setPreviewMode("desktop")}
              aria-label="Desktop preview frame"
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                previewMode === "desktop"
                  ? "bg-brand text-white"
                  : "text-muted hover:text-foreground"
              }`}
            >
              <Monitor className="size-3.5" aria-hidden="true" />
              <span>Desktop</span>
            </button>
            <button
              type="button"
              onClick={() => setPreviewMode("mobile")}
              aria-label="Mobile preview frame"
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                previewMode === "mobile"
                  ? "bg-brand text-white"
                  : "text-muted hover:text-foreground"
              }`}
            >
              <Smartphone className="size-3.5" aria-hidden="true" />
              <span>Mobile</span>
            </button>
          </div>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {displayed.map((project) => (
            <motion.article
              layout
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-white shadow-xs transition-all hover:border-brand/40 hover:shadow-xl hover:shadow-navy/[0.07]"
            >
              <div className="relative bg-gradient-to-br from-ice/60 via-background to-ice/60 p-4 flex items-center justify-center border-b border-border">
                <div
                  className={`overflow-hidden border border-border bg-white shadow-sm transition-all duration-300 ${
                    previewMode === "mobile"
                      ? "w-44 aspect-[9/14] rounded-2xl border-[3px] border-navy"
                      : "w-full aspect-[16/10] rounded-2xl"
                  }`}
                >
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                  {project.demoLabel} · {project.category}
                </p>
                <h3 className="mt-2 font-display text-lg font-bold text-foreground">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>

                <ul className="mt-4 space-y-1.5 text-xs text-foreground/85">
                  {project.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2">
                      <CheckCircle2 className="size-3.5 text-brand shrink-0" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-4 pt-3 border-t border-border text-xs font-mono text-muted">
                  {project.technologies.join(" · ")}
                </p>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <Link
                    href={getServiceLink(project.category)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-navy transition-colors"
                  >
                    <span>
                      {project.category === "Event Websites" ? "Preview Templates" : "Build Similar"}
                    </span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                  <span className="text-xs text-muted">Concept showcase</span>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
