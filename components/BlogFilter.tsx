"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { blogCategories, blogPosts, type BlogCategory } from "@/lib/blogData";

export default function BlogFilter() {
  const [selected, setSelected] = useState<"All" | BlogCategory>("All");

  const filtered =
    selected === "All"
      ? blogPosts
      : blogPosts.filter((article) => article.category === selected);

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center gap-2 border-b border-[#E6E3F2] pb-5">
        {blogCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelected(cat)}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
              selected === cat
                ? "bg-[#09091B] text-white"
                : "border border-[#E6E3F2] bg-white text-[#5C5F7A] hover:border-[#632BDB]/40 hover:text-[#0F1021]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((article) => (
          <article
            key={article.slug}
            className="group flex flex-col overflow-hidden rounded-3xl border border-[#E6E3F2] bg-white shadow-xs transition-all hover:border-[#632BDB]/40 hover:shadow-lg"
          >
            <Link href={`/blog/${article.slug}`} className="block aspect-[16/10] overflow-hidden bg-[#F6F3FF]">
              <img
                src={article.image}
                alt={article.imageAlt}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </Link>
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#632BDB]">
                  {article.category}
                </span>
                <span className="text-[#5C5F7A]">{article.readTime}</span>
              </div>
              <h2 className="mt-3 font-display text-lg font-bold leading-snug text-[#0F1021]">
                <Link
                  href={`/blog/${article.slug}`}
                  className="hover:text-[#632BDB] transition-colors"
                >
                  {article.title}
                </Link>
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5C5F7A] flex-1">
                {article.summary}
              </p>
              <div className="mt-5 pt-4 border-t border-[#E6E3F2] flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs text-[#5C5F7A]">
                  <BookOpen className="size-3.5" aria-hidden="true" />
                  {article.date}
                </span>
                <Link
                  href={`/blog/${article.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#632BDB] hover:text-[#0F1021] transition-colors"
                >
                  <span>Read Guide</span>
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
