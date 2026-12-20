"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { blogArticles } from "@/lib/solutionsData";

const categories = [
  "All",
  "E-commerce",
  "Automation",
  "Websites",
  "Pricing Guide",
  "Mobile Apps",
] as const;

export default function BlogFilter() {
  const [selected, setSelected] = useState<(typeof categories)[number]>("All");

  const filtered =
    selected === "All"
      ? blogArticles
      : blogArticles.filter((article) => article.category === selected);

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center gap-2 border-b border-[#E5E7EB] pb-5">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelected(cat)}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
              selected === cat
                ? "bg-[#101426] text-white"
                : "border border-[#E5E7EB] bg-white text-[#64748B] hover:border-[#635BFF]/40 hover:text-[#111827]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((article) => (
          <article
            key={article.id}
            className="flex flex-col rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-xs transition-all hover:border-[#635BFF]/40 hover:shadow-lg"
          >
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#635BFF]">
                {article.category}
              </span>
              <span className="text-[#64748B]">{article.readTime}</span>
            </div>
            <h2 className="mt-3 font-display text-lg font-bold leading-snug text-[#111827]">
              {article.title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#64748B] flex-1">
              {article.summary}
            </p>
            <div className="mt-5 pt-4 border-t border-[#E5E7EB] flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs text-[#64748B]">
                <BookOpen className="size-3.5" aria-hidden="true" />
                {article.date}
              </span>
              <Link
                href={article.relatedServiceHref}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#635BFF] hover:text-[#111827] transition-colors"
              >
                <span>Related Service</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
