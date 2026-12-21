import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import { contactConfig } from "@/config/contactConfig";
import { blogPosts } from "@/lib/blogData";

export const metadata: Metadata = {
  title: "Blog & Practical Guides | Websites, Event Sites & Automation | HYROPS",
  description: "Helpful guides on building business websites, launching online stores, digital wedding invitations, and WhatsApp automation.",
  alternates: { canonical: `${contactConfig.websiteUrl}/blog` },
};

export default function BlogPage() {
  return (
    <div className="bg-[#FAF9FF]">
      <section className="border-b border-[#E6E3F2] bg-white pt-10 pb-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Blog" }]} />
          <h1 className="mt-3 font-display text-4xl font-extrabold text-[#0F1021]">Guides &amp; Insights</h1>
          <p className="mt-3 max-w-2xl text-base text-[#5C5F7A]">Practical checklists for business owners, couples planning digital invitations, and teams adopting automation.</p>
        </div>
      </section>
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid gap-6 md:grid-cols-3">
          {blogPosts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group flex flex-col rounded-3xl border border-[#E6E3F2] bg-white p-6 hover:border-[#632BDB]/45 hover:shadow-lg transition-all">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#632BDB]">{post.category} · {post.readTime}</p>
              <h2 className="mt-2 font-display text-xl font-bold text-[#0F1021] group-hover:text-[#632BDB]">{post.title}</h2>
              <p className="mt-2 text-sm text-[#5C5F7A] flex-1">{post.summary}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#632BDB]">
                <span>Read Guide</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
