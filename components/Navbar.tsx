"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";

interface NavDropdownItem {
  label: string;
  description: string;
  href: string;
}

interface NavItem {
  label: string;
  href: string;
  children?: NavDropdownItem[];
}

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Website Development",
    href: "/website-development",
    children: [
      { label: "Business Websites", description: "Starter ₹6,999 · Business ₹7,999", href: "/website-development#pricing" },
      { label: "E-commerce Websites", description: "Online stores from ₹14,999", href: "/website-development#ecommerce-demo" },
      { label: "Portfolio & Landing Pages", description: "Fast mobile-first conversion sites", href: "/services/website-development" },
    ],
  },
  {
    label: "App Development",
    href: "/app-development",
    children: [
      { label: "Android & iOS Apps", description: "Starter mobile apps from ₹15,000", href: "/app-development" },
      { label: "Shopping & Booking Apps", description: "Cart, checkout & live updates", href: "/services/mobile-app-development" },
    ],
  },
  {
    label: "CRM & Software",
    href: "/crm-software",
    children: [
      { label: "CRM Systems", description: "Leads, follow-ups & pipelines", href: "/services/crm-development" },
      { label: "School Management", description: "Admissions, attendance & fees", href: "/services/school-management-system" },
      { label: "Inventory & Billing", description: "Stock, invoices & reporting", href: "/services/erp-development" },
      { label: "WhatsApp Automation", description: "Auto greetings & alerts from ₹4,999", href: "/services/whatsapp-automation" },
      { label: "Custom Software", description: "Tailored internal web portals", href: "/services/custom-software-development" },
    ],
  },
  {
    label: "Digital Marketing",
    href: "/digital-marketing",
    children: [
      { label: "Marketing Plans", description: "Starting from ₹3,999/month", href: "/digital-marketing#pricing" },
      { label: "SEO Services", description: "Technical & local search growth", href: "/services/seo-services" },
      { label: "Local SEO", description: "Maps & Kerala search visibility", href: "/services/local-seo" },
      { label: "Google & Meta Ads", description: "Lead-focused ad campaigns", href: "/services/digital-marketing" },
    ],
  },
  {
    label: "Event Websites",
    href: "/event-websites",
    children: [
      { label: "Wedding Invitations", description: "Basic ₹999 · Luxury ₹2,999", href: "/event-websites#templates" },
      { label: "Engagement & Baby Shower", description: "Shareable mobile links & maps", href: "/event-websites#templates" },
      { label: "Birthday & Celebrations", description: "8 event categories available", href: "/event-websites" },
    ],
  },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const isDarkPage = pathname === "/app-development";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setOpenDropdown(null);
      }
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
            ? "border-b border-white/10 bg-[#09091B]/90 backdrop-blur-xl shadow-lg shadow-black/20"
            : "border-b border-white/8 bg-[#09091B]/78 backdrop-blur-md"
          : scrolled
          ? "border-b border-[#E6E3F2] bg-[#FAF9FF]/92 backdrop-blur-xl shadow-sm shadow-[#09091B]/[0.04]"
          : "border-b border-transparent bg-[#FAF9FF]/84 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-[1480px] items-center justify-between gap-3 px-4 sm:px-6 xl:px-8">
        {/* Brand mark */}
        <Link
          href="/"
          className="flex items-center shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#632BDB]"
          onClick={() => {
            setMobileOpen(false);
            setOpenDropdown(null);
          }}
        >
          <img
            src={isDarkPage ? "/logo-white.svg" : "/logo.svg"}
            alt="HYROPS"
            width={132}
            height={30}
            decoding="async"
            className="h-7 w-auto object-contain"
          />
        </Link>

        {/* Desktop 9-item navigation (xl+) */}
        <nav
          className="hidden xl:flex items-center gap-0.5"
          aria-label="Main navigation"
          onMouseLeave={() => setOpenDropdown(null)}
        >
          {navItems.map((item) => {
            const active = isActive(item.href);
            const hasChildren = Boolean(item.children && item.children.length > 0);
            const isOpen = openDropdown === item.label;

            return (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => hasChildren && setOpenDropdown(item.label)}
              >
                <div className="flex items-center">
                  <Link
                    href={item.href}
                    onClick={() => setOpenDropdown(null)}
                    className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-2 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isDarkPage
                        ? active
                          ? "text-white bg-white/12"
                          : "text-slate-300 hover:text-white hover:bg-white/[0.06]"
                        : active
                        ? "text-[#632BDB] bg-[#632BDB]/[0.08] font-semibold"
                        : "text-[#0F1021]/80 hover:text-[#0F1021] hover:bg-[#E8DFFF]/45"
                    }`}
                  >
                    <span>{item.label}</span>
                    {hasChildren && (
                      <ChevronDown
                        className={`size-3.5 transition-transform ${isOpen ? "rotate-180" : ""}`}
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                </div>

                <AnimatePresence>
                  {hasChildren && isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.16 }}
                      className={`absolute left-0 top-full pt-2 w-64 z-50`}
                    >
                      <div
                        className={`rounded-2xl border p-2 shadow-xl ${
                          isDarkPage
                            ? "border-white/10 bg-[#12122A] shadow-black/40"
                            : "border-[#E6E3F2] bg-white shadow-[#09091B]/10"
                        }`}
                      >
                        {item.children!.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            onClick={() => setOpenDropdown(null)}
                            className={`block rounded-xl px-3.5 py-2.5 transition-colors ${
                              isDarkPage
                                ? "hover:bg-white/[0.07]"
                                : "hover:bg-[#FAF9FF]"
                            }`}
                          >
                            <span
                              className={`block text-xs font-semibold ${
                                isDarkPage ? "text-white" : "text-[#0F1021]"
                              }`}
                            >
                              {child.label}
                            </span>
                            <span
                              className={`block text-[11px] mt-0.5 ${
                                isDarkPage ? "text-slate-400" : "text-[#5C5F7A]"
                              }`}
                            >
                              {child.description}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Desktop primary CTA */}
        <div className="hidden xl:flex items-center shrink-0">
          <Link
            href="/contact"
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-[13px] font-semibold transition-all whitespace-nowrap shrink-0 ${
              isDarkPage
                ? "bg-[#632BDB] text-white shadow-lg shadow-[#632BDB]/30 hover:bg-[#7A45E8]"
                : "bg-[#09091B] text-white shadow-sm shadow-[#09091B]/15 hover:bg-[#632BDB]"
            }`}
          >
            <span>Start Project</span>
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile/tablet menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className={`xl:hidden inline-flex size-11 items-center justify-center rounded-xl border transition-colors ${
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
            className={`xl:hidden overflow-y-auto max-h-[calc(100vh-74px)] border-t ${
              isDarkPage
                ? "border-white/10 bg-[#09091B]"
                : "border-[#E6E3F2] bg-[#FAF9FF]"
            }`}
          >
            <div className="px-4 py-4 space-y-1">
              {navItems.map((item) => {
                const active = isActive(item.href);
                const hasChildren = Boolean(item.children && item.children.length > 0);
                const expanded = mobileExpanded === item.label;

                return (
                  <div key={item.href}>
                    <div className="flex items-center gap-1">
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`flex-1 flex min-h-[44px] items-center rounded-xl px-4 text-sm font-semibold transition-colors ${
                          isDarkPage
                            ? active
                              ? "bg-white/12 text-white"
                              : "text-slate-300 hover:bg-white/[0.06] hover:text-white"
                            : active
                            ? "bg-[#632BDB]/10 text-[#632BDB]"
                            : "text-[#0F1021] hover:bg-[#E8DFFF]/45"
                        }`}
                      >
                        {item.label}
                      </Link>
                      {hasChildren && (
                        <button
                          type="button"
                          onClick={() =>
                            setMobileExpanded(expanded ? null : item.label)
                          }
                          aria-label={`Toggle ${item.label} submenu`}
                          aria-expanded={expanded}
                          className={`inline-flex size-11 items-center justify-center rounded-xl transition-colors ${
                            isDarkPage
                              ? "text-slate-300 hover:bg-white/[0.06]"
                              : "text-[#5C5F7A] hover:bg-[#E8DFFF]/45"
                          }`}
                        >
                          <ChevronDown
                            className={`size-4 transition-transform ${expanded ? "rotate-180" : ""}`}
                            aria-hidden="true"
                          />
                        </button>
                      )}
                    </div>
                    {hasChildren && expanded && (
                      <div className="ml-4 mt-1 mb-2 space-y-1 border-l border-[#E6E3F2]/70 pl-3">
                        {item.children!.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            onClick={() => setMobileOpen(false)}
                            className={`block rounded-xl px-3 py-2 text-xs transition-colors ${
                              isDarkPage
                                ? "text-slate-300 hover:bg-white/[0.06] hover:text-white"
                                : "text-[#5C5F7A] hover:bg-white hover:text-[#0F1021]"
                            }`}
                          >
                            <span className="font-semibold block">{child.label}</span>
                            <span className="text-[11px] opacity-80">{child.description}</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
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
