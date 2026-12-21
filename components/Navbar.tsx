"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Bot,
  ChevronDown,
  Cloud,
  Globe,
  Layers,
  Megaphone,
  Menu,
  MessageSquare,
  Search,
  ShoppingCart,
  Smartphone,
  Workflow,
  X,
} from "lucide-react";

const primaryServiceLinks = [
  { label: "Website Development", href: "/services/website-development", desc: "Business sites from ₹6,999", icon: Globe },
  { label: "E-commerce Websites", href: "/services/ecommerce-development", desc: "Online stores from ₹14,999", icon: ShoppingCart },
  { label: "Mobile Applications", href: "/services/mobile-app-development", desc: "Starter apps from ₹15,000", icon: Smartphone },
  { label: "Digital Marketing", href: "/services/digital-marketing", desc: "Google Ads, Social & Leads", icon: Megaphone },
  { label: "CRM Development", href: "/services/crm-development", desc: "Custom lead & sales pipelines", icon: Layers },
  { label: "Business Automation", href: "/services/business-automation", desc: "WhatsApp & Telegram from ₹4,999", icon: MessageSquare },
];

const secondaryServiceLinks = [
  { label: "Local SEO", href: "/services/local-seo", icon: Search },
  { label: "SEO Services", href: "/services/seo-services", icon: Search },
  { label: "Telegram Bots", href: "/services/telegram-bot-development", icon: Bot },
  { label: "Custom Software", href: "/services/custom-software-development", icon: Layers },
  { label: "Cloud Solutions", href: "/services/cloud-solutions", icon: Cloud },
  { label: "DevOps Services", href: "/services/devops-services", icon: Workflow },
];

const navLinks = [
  { label: "Solutions", href: "/solutions" },
  { label: "Pricing", href: "/pricing" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const isServicesActive = pathname?.startsWith("/services");

  return (
    <header className="sticky top-0 z-50 border-b border-[#E5E7EB]/90 bg-white/90 backdrop-blur-lg">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-2.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF] rounded-md"
          onClick={() => setMobileOpen(false)}
        >
          <img
            src="/logo.png"
            alt="HYROPS"
            width={132}
            height={32}
            decoding="async"
            className="h-8 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          <Link
            href="/"
            className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
              pathname === "/"
                ? "text-[#635BFF] bg-[#635BFF]/[0.07]"
                : "text-[#111827]/80 hover:text-[#111827] hover:bg-[#F8F9FC]"
            }`}
          >
            Home
          </Link>

          {/* Services Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setDropdownOpen((o) => !o)}
              aria-expanded={dropdownOpen}
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
                isServicesActive || dropdownOpen
                  ? "text-[#635BFF] bg-[#635BFF]/[0.07]"
                  : "text-[#111827]/80 hover:text-[#111827] hover:bg-[#F8F9FC]"
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`size-4 transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-[620px] rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-2xl shadow-[#101426]/12"
                >
                  <div className="grid grid-cols-12 gap-5">
                    <div className="col-span-8">
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#635BFF] px-2.5 mb-2">
                        Core Divisions
                      </p>
                      <div className="grid grid-cols-1 gap-0.5">
                        {primaryServiceLinks.map((item) => {
                          const Icon = item.icon;
                          return (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={() => setDropdownOpen(false)}
                              className="flex items-start gap-3 rounded-xl px-2.5 py-2 transition-colors hover:bg-[#F8F9FC]"
                            >
                              <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#635BFF]/10 text-[#635BFF]">
                                <Icon className="size-4" aria-hidden="true" />
                              </span>
                              <span>
                                <span className="block text-sm font-semibold text-[#111827]">
                                  {item.label}
                                </span>
                                <span className="block text-xs text-[#64748B]">{item.desc}</span>
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>

                    <div className="col-span-4 border-l border-[#E5E7EB] pl-4 flex flex-col">
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#64748B] px-2 mb-2">
                        More Services
                      </p>
                      <div className="space-y-0.5">
                        {secondaryServiceLinks.map((item) => {
                          const Icon = item.icon;
                          return (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={() => setDropdownOpen(false)}
                              className="flex items-center gap-2.5 rounded-lg px-2 py-2 text-xs font-medium text-[#111827]/85 transition-colors hover:bg-[#F8F9FC] hover:text-[#635BFF]"
                            >
                              <Icon className="size-3.5 text-[#64748B]" aria-hidden="true" />
                              <span>{item.label}</span>
                            </Link>
                          );
                        })}
                      </div>
                      <Link
                        href="/services"
                        onClick={() => setDropdownOpen(false)}
                        className="mt-auto pt-3 border-t border-[#E5E7EB] inline-flex items-center gap-1.5 px-2 text-xs font-semibold text-[#635BFF] hover:text-[#4F46E5]"
                      >
                        <span>View All Services</span>
                        <ArrowRight className="size-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {navLinks.map((link) => {
            const active = pathname === link.href || pathname?.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
                  active
                    ? "text-[#635BFF] bg-[#635BFF]/[0.07]"
                    : "text-[#111827]/80 hover:text-[#111827] hover:bg-[#F8F9FC]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-[#635BFF] px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-[#635BFF]/20 transition-all hover:bg-[#4F46E5] whitespace-nowrap"
          >
            <span>Start Your Project</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="lg:hidden inline-flex size-10 items-center justify-center rounded-xl border border-[#E5E7EB] text-[#111827] hover:bg-[#F8F9FC]"
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden overflow-hidden border-t border-[#E5E7EB] bg-white"
          >
            <div className="max-h-[calc(100vh-72px)] overflow-y-auto px-4 py-4 space-y-1">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-[#111827] hover:bg-[#F8F9FC]"
              >
                Home
              </Link>

              <div>
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((o) => !o)}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-[#111827] hover:bg-[#F8F9FC]"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`size-4 transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </button>
                {mobileServicesOpen && (
                  <div className="ml-3 mt-1 space-y-1 border-l border-[#E5E7EB] pl-3">
                    {primaryServiceLinks.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="block rounded-lg px-2 py-2 text-sm text-[#111827]/90 hover:bg-[#F8F9FC]"
                      >
                        <span className="font-medium block">{item.label}</span>
                        <span className="text-xs text-[#64748B]">{item.desc}</span>
                      </Link>
                    ))}
                    <p className="pt-2 pb-1 px-2 font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                      More Services
                    </p>
                    {secondaryServiceLinks.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="block rounded-lg px-2 py-1.5 text-sm text-[#64748B] hover:text-[#111827]"
                      >
                        {item.label}
                      </Link>
                    ))}
                    <Link
                      href="/services"
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-lg px-2 py-2 text-sm font-semibold text-[#635BFF]"
                    >
                      All Services →
                    </Link>
                  </div>
                )}
              </div>

              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-[#111827] hover:bg-[#F8F9FC]"
                >
                  {link.label}
                </Link>
              ))}

              <div className="pt-3 border-t border-[#E5E7EB]">
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#635BFF] px-5 py-3 text-sm font-semibold text-white hover:bg-[#4F46E5]"
                >
                  <span>Start Your Project</span>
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