"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import MediaFrame from "@/components/MediaFrame";
import {
  portfolioProjects,
  portfolioCategories,
  type PortfolioProject,
} from "@/lib/solutionsData";

interface PortfolioGridProps {
  showAllFilters?: boolean;
  limit?: number;
}

export default function PortfolioGrid({
  showAllFilters = true,
  limit,
}: PortfolioGridProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filtered =
    activeCategory === "All"
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.category === activeCategory);

  const displayed = typeof limit === "number" ? filtered.slice(0, limit) : filtered;

  return (
    <div>
      {showAllFilters && (
        <div
          role="tablist"
          aria-label="Filter portfolio projects by category"
          className="mb-8 flex flex-wrap gap-2"
        >
          {portfolioCategories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                  isActive
                    ? "bg-[#10233F] text-white"
                    : "border border-slate-200 bg-white text-[#172033] hover:border-[#2563EB] hover:text-[#2563EB]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}

      {displayed.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center">
          <p className="text-base font-semibold text-[#10233F]">
            No demonstration projects published in {activeCategory} yet.
          </p>
          <p className="mt-2 text-sm text-slate-600">
            Contact HYROPS to request relevant architecture samples or a tailored walkthrough for your requirement.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setActiveCategory("All")}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#10233F] hover:border-[#2563EB] hover:text-[#2563EB]"
            >
              View All Demo Projects
            </button>
            <Link
              href="/contact"
              className="rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white hover:bg-[#10233F]"
            >
              Request a Walkthrough
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {displayed.map((project: PortfolioProject) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-shadow duration-200 hover:shadow-md"
            >
              <MediaFrame
                src={project.image}
                alt={project.imageAlt}
                title={project.title}
                aspectClass="aspect-[4/3]"
              />

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-[#2563EB]">{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-amber-700">{project.demoLabel}</span>
                </div>

                <h3 className="mt-2 text-lg font-bold text-[#10233F]">{project.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {project.description}
                </p>

                <p className="mt-4 text-xs text-slate-500">
                  {project.technologies.join(" · ")}
                </p>

                <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-4 mt-5">
                  {project.liveDemoUrl ? (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="size-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="text-xs text-slate-500">Concept showcase</span>
                  )}

                  <Link
                    href={`/contact?service=${encodeURIComponent(
                      project.category === "Mobile Applications"
                        ? "Mobile Application"
                        : project.category === "E-commerce Websites"
                        ? "E-commerce Website"
                        : project.category === "Custom Software"
                        ? "Custom Software"
                        : "Business Website"
                    )}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#10233F] hover:text-[#2563EB]"
                  >
                    <span>Build Similar</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
