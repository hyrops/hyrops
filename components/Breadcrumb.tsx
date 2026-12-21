import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { contactConfig } from "@/config/contactConfig";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  dark?: boolean;
}

export default function Breadcrumb({ items, dark = false }: BreadcrumbProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: contactConfig.websiteUrl,
      },
      ...items.map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 2,
        name: item.label,
        ...(item.href ? { item: `${contactConfig.websiteUrl}${item.href}` } : {}),
      })),
    ],
  };

  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-xs font-medium ${
          dark ? "text-slate-400" : "text-[#5C5F7A]"
        }`}
      >
        <li>
          <Link
            href="/"
            className={dark ? "hover:text-white transition-colors" : "hover:text-[#632BDB] transition-colors"}
          >
            Home
          </Link>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.label} className="inline-flex items-center gap-1.5">
              <ChevronRight className="size-3.5 opacity-60" aria-hidden="true" />
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={dark ? "hover:text-white transition-colors" : "hover:text-[#632BDB] transition-colors"}
                >
                  {item.label}
                </Link>
              ) : (
                <span className={dark ? "text-slate-200 font-semibold" : "text-[#0F1021] font-semibold"}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
