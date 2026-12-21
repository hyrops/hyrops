import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import { contactConfig } from "@/config/contactConfig";
import { blogPosts } from "@/lib/blogData";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found | HYROPS" };
  return {
    title: `${post.title} | HYROPS`,
    description: post.summary,
    alternates: { canonical: `${contactConfig.websiteUrl}/blog/${post.slug}` },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <article className="bg-[#FAF9FF] py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <Breadcrumb items={[{ label: "Blog", href: "/blog" }, { label: post.title }]} />
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#632BDB]">
          {post.category} · {post.date} · {post.readTime}
        </p>
        <h1 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-[#0F1021]">{post.title}</h1>
        <p className="mt-4 text-lg text-[#5C5F7A]">{post.summary}</p>
        <div className="mt-8 space-y-5 rounded-3xl border border-[#E6E3F2] bg-white p-7 text-base leading-relaxed text-[#0F1021]/90">
          {post.content.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
          <div className="pt-4 border-t border-[#E6E3F2]">
            <Link href={post.relatedHref} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#632BDB] hover:underline">
              <span>{post.relatedLabel}</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
