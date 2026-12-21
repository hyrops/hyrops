"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Menu, X } from "lucide-react";

const primaryLinks = [
  { label: "Home", href: "/" },
  { label: "Business", href: "/business-solutions" },
  { label: "Events", href: "/event-websites" },
  { label: "Technology", href: "/technology-solutions" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isDarkPage = pathname === "/technology-solutions";

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || Boolean(pathname?.startsWith(`${href}/`));
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isDarkPage
          ? scrolled
            ? "border-b border-white/10 bg-[#09091B]/88 backdrop-blur-xl shadow-lg shadow-black/20"
            : "border-b border-white/8 bg-[#09091B]/72 backdrop-blur-md"
          : scrolled
          ? "border-b border-[#E6E3F2] bg-[#FAF9FF]/90 backdrop-blur-xl shadow-sm shadow-[#09091B]/[0.04]"
          : "border-b border-transparent bg-[#FAF9FF]/80 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        {/* Clean brand mark */}
        <Link
          href="/"
          className="flex items-center shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#632BDB]"
          onClick={() => setMobileOpen(false)}
        >
          <img
            src={isDarkPage ? "/logo-white.svg" : "/logo.svg"}
            alt="HYROPS"
            width={140}
            height={32}
            decoding="async"
            className="h-7 sm:h-8 w-auto object-contain"
          />
        </Link>

        {/* Desktop single-line nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          {primaryLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-xl px-3.5 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isDarkPage
                    ? active
                      ? "text-white bg-white/12"
                      : "text-slate-300 hover:text-white hover:bg-white/[0.06]"
                    : active
                    ? "text-[#632BDB] bg-[#632BDB]/[0.08] font-semibold"
                    : "text-[#0F1021]/80 hover:text-[#0F1021] hover:bg-[#E8DFFF]/45"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop primary CTA */}
        <div className="hidden lg:flex items-center shrink-0">
          <Link
            href="/contact"
            className={`inline-flex items-center gap-2 rounded-xl px-4.5 py-2.5 text-sm font-semibold transition-all whitespace-nowrap shrink-0 ${
              isDarkPage
                ? "bg-[#632BDB] text-white shadow-lg shadow-[#632BDB]/30 hover:bg-[#7A45E8]"
                : "bg-[#09091B] text-white shadow-sm shadow-[#09091B]/15 hover:bg-[#632BDB]"
            }`}
          >
            <span>Start a Project</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className={`lg:hidden inline-flex size-11 items-center justify-center rounded-xl border transition-colors ${
            isDarkPage
              ? "border-white/15 text-white hover:bg-white/10"
              : "border-[#E6E3F2] text-[#0F1021] hover:bg-[#E8DFFF]/40"
          }`}
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className={`lg:hidden overflow-hidden border-t ${
              isDarkPage
                ? "border-white/10 bg-[#09091B]"
                : "border-[#E6E3F2] bg-[#FAF9FF]"
            }`}
          >
            <div className="px-4 py-4 space-y-1">
              {primaryLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[44px] items-center rounded-xl px-4 text-sm font-semibold transition-colors ${
                      isDarkPage
                        ? active
                          ? "bg-white/12 text-white"
                          : "text-slate-300 hover:bg-white/[0.06] hover:text-white"
                        : active
                        ? "bg-[#632BDB]/10 text-[#632BDB]"
                        : "text-[#0F1021] hover:bg-[#E8DFFF]/45"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <div className={`pt-3 mt-2 border-t ${isDarkPage ? "border-white/10" : "border-[#E6E3F2]"}`}>
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#632BDB] px-5 text-sm font-semibold text-white hover:bg-[#5220C2] transition-colors"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
