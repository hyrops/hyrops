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
}

export default function PortfolioGrid({
  limit,
  showFilters = true,
}: PortfolioGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [previewMode, setPreviewMode] = useState<"desktop" | "mobile">("desktop");

  const filtered =
    selectedCategory === "All"
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.category === selectedCategory);

  const displayed: PortfolioProject[] = limit ? filtered.slice(0, limit) : filtered;

  const getServiceLink = (category: PortfolioProject["category"]) => {
    switch (category) {
      case "E-commerce Websites":
        return "/contact?service=E-commerce+Website";
      case "Mobile Applications":
        return "/contact?service=Mobile+Application";
      case "Automation":
        return "/contact?service=WhatsApp+Automation";
      case "Custom Software":
        return "/contact?service=Custom+Software";
      default:
        return "/contact?service=Business+Website";
    }
  };

  return (
    <div>
      {showFilters && (
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E7EB] pb-5">
          <div className="flex flex-wrap items-center gap-2">
            {portfolioCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                  selectedCategory === cat
                    ? "bg-[#101426] text-white"
                    : "border border-[#E5E7EB] bg-white text-[#64748B] hover:border-[#635BFF]/40 hover:text-[#111827]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center rounded-xl border border-[#E5E7EB] bg-white p-1">
            <button
              type="button"
              onClick={() => setPreviewMode("desktop")}
              aria-label="Desktop preview frame"
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                previewMode === "desktop"
                  ? "bg-[#635BFF] text-white"
                  : "text-[#64748B] hover:text-[#111827]"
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
                  ? "bg-[#635BFF] text-white"
                  : "text-[#64748B] hover:text-[#111827]"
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
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-xs transition-all hover:border-[#635BFF]/40 hover:shadow-xl hover:shadow-[#101426]/[0.06]"
            >
              <div className="relative bg-[#F8F9FC] p-4 flex items-center justify-center border-b border-[#E5E7EB]">
                <div
                  className={`overflow-hidden border border-[#E5E7EB] bg-white shadow-sm transition-all duration-300 ${
                    previewMode === "mobile"
                      ? "w-44 aspect-[9/14] rounded-2xl border-[3px] border-[#101426]"
                      : "w-full aspect-[16/10] rounded-xl"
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
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#635BFF]">
                  {project.demoLabel} · {project.category}
                </p>
                <h3 className="mt-2 font-display text-lg font-bold text-[#111827]">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                  {project.description}
                </p>

                <ul className="mt-4 space-y-1.5 text-xs text-[#111827]/85">
                  {project.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2">
                      <CheckCircle2 className="size-3.5 text-[#00C2A8] shrink-0" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-4 pt-3 border-t border-[#E5E7EB] text-[11px] font-mono text-[#64748B]">
                  {project.technologies.join(" · ")}
                </p>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <Link
                    href={getServiceLink(project.category)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#635BFF] hover:text-[#111827] transition-colors"
                  >
                    <span>Build Similar</span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                  <span className="text-[11px] text-[#64748B]">Concept showcase</span>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
