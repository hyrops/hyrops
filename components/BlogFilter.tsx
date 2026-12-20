"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { blogArticles } from "@/lib/solutionsData";

const categories = [
  "All",
  "Web & Mobile",
  "Business Solutions",
  "Digital Marketing",
  "Custom Software",
  "Cloud & DevOps",
];

export default function BlogFilter() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = blogArticles.filter((article) => {
    const matchesCategory =
      selectedCategory === "All" || article.category === selectedCategory;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      article.title.toLowerCase().includes(q) ||
      article.summary.toLowerCase().includes(q) ||
      article.tags.some((t) => t.toLowerCase().includes(q));
    return matchesCategory && matchesQuery;
  });

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                  active
                    ? "bg-[#10233F] text-white"
                    : "border border-slate-200 bg-white text-[#172033] hover:border-[#2563EB] hover:text-[#2563EB]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guides..."
            aria-label="Search blog articles"
            className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-[#172033] outline-none focus-visible:border-[#2563EB] focus-visible:ring-2 focus-visible:ring-blue-100"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center">
          <p className="text-base font-semibold text-[#10233F]">
            No articles matched your search.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setQuery("");
            }}
            className="mt-3 text-sm font-semibold text-[#2563EB] hover:underline"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <article
              key={article.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6"
            >
              <div>
                <p className="text-xs text-slate-500">
                  <span className="font-semibold text-[#2563EB]">
                    {article.category}
                  </span>
                  <span aria-hidden="true" className="mx-1.5">
                    ·
                  </span>
                  <span>{article.readTime}</span>
                </p>

                <h2 className="mt-3 text-lg font-bold leading-snug text-[#10233F]">
                  {article.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {article.summary}
                </p>
                <p className="mt-4 text-xs text-slate-500">
                  {article.tags.join(" · ")}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
                <span className="text-slate-500">{article.date}</span>
                <Link
                  href={article.relatedServiceHref}
                  className="inline-flex items-center gap-1 font-semibold text-[#2563EB] hover:text-[#10233F]"
                >
                  <span>Explore Service</span>
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
