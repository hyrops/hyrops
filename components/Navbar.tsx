"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";

const serviceMenuLinks = [
  { label: "All Services", href: "/services" },
  { label: "Website Development", href: "/services/website-development" },
  { label: "Mobile App Development", href: "/services/mobile-app-development" },
  { label: "E-commerce Development", href: "/services/ecommerce-development" },
  { label: "Custom Software Development", href: "/services/custom-software-development" },
  { label: "Digital Marketing", href: "/services/digital-marketing" },
  { label: "SEO Services", href: "/services/seo-services" },
  { label: "AI & Automation", href: "/services/ai-automation" },
  { label: "Cloud & DevOps", href: "/services/cloud-devops" },
];

const solutionMenuLinks = [
  { label: "All Solutions", href: "/solutions" },
  { label: "Supermarkets", href: "/solutions/supermarkets" },
  { label: "Grocery Stores", href: "/solutions/grocery-stores" },
  { label: "Restaurants", href: "/solutions/restaurants" },
  { label: "Retail & Textiles", href: "/solutions/retail-business" },
  { label: "Clinics & Medical", href: "/solutions/clinics" },
  { label: "CRM Systems", href: "/solutions/crm" },
  { label: "Inventory Management", href: "/solutions/inventory-management" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"services" | "solutions" | null>(null);
  const [mobileSubmenu, setMobileSubmenu] = useState<"services" | "solutions" | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenDropdown(null);
        setIsMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const closeAll = () => {
    setOpenDropdown(null);
    setIsMobileOpen(false);
    setMobileSubmenu(null);
  };

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 border-b border-slate-200/90 bg-white/95 backdrop-blur-md"
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8"
      >
        {/* Zone 1: Existing HYROPS Logo */}
        <Link
          href="/"
          onClick={closeAll}
          className="inline-flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded"
        >
          <Image
            src="/logo.png"
            alt="HYROPS"
            width={150}
            height={40}
            priority
            className="h-8 w-auto sm:h-9"
          />
        </Link>

        {/* Zone 2: Primary Links & Dropdowns */}
        <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#172033]">
          <Link
            href="/"
            className={`whitespace-nowrap shrink-0 py-1.5 transition-colors hover:text-[#2563EB] ${
              isActive("/") ? "text-[#2563EB] underline underline-offset-8 decoration-2" : ""
            }`}
          >
            Home
          </Link>

          {/* Services Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenDropdown((cur) => (cur === "services" ? null : "services"))}
              aria-expanded={openDropdown === "services"}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1.5 transition-colors hover:text-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded ${
                isActive("/services") ? "text-[#2563EB] underline underline-offset-8 decoration-2" : ""
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`size-3.5 transition-transform duration-150 ${
                  openDropdown === "services" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openDropdown === "services" && (
              <div
                role="menu"
                className="absolute left-0 top-full mt-2 w-64 rounded-xl border border-slate-200 bg-white p-2 shadow-lg"
              >
                {serviceMenuLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    role="menuitem"
                    onClick={closeAll}
                    className={`block rounded-lg px-3 py-2 text-sm transition-colors ${
                      pathname === item.href
                        ? "bg-blue-50 font-semibold text-[#2563EB]"
                        : "text-[#172033] hover:bg-slate-50 hover:text-[#2563EB]"
                    } ${item.href === "/services" ? "mb-1 border-b border-slate-100 pb-2.5 font-semibold" : ""}`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Solutions Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenDropdown((cur) => (cur === "solutions" ? null : "solutions"))}
              aria-expanded={openDropdown === "solutions"}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1.5 transition-colors hover:text-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded ${
                isActive("/solutions") ? "text-[#2563EB] underline underline-offset-8 decoration-2" : ""
              }`}
            >
              <span>Solutions</span>
              <ChevronDown
                className={`size-3.5 transition-transform duration-150 ${
                  openDropdown === "solutions" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openDropdown === "solutions" && (
              <div
                role="menu"
                className="absolute left-0 top-full mt-2 w-60 rounded-xl border border-slate-200 bg-white p-2 shadow-lg"
              >
                {solutionMenuLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    role="menuitem"
                    onClick={closeAll}
                    className={`block rounded-lg px-3 py-2 text-sm transition-colors ${
                      pathname === item.href
                        ? "bg-blue-50 font-semibold text-[#2563EB]"
                        : "text-[#172033] hover:bg-slate-50 hover:text-[#2563EB]"
                    } ${item.href === "/solutions" ? "mb-1 border-b border-slate-100 pb-2.5 font-semibold" : ""}`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/pricing"
            className={`whitespace-nowrap shrink-0 py-1.5 transition-colors hover:text-[#2563EB] ${
              isActive("/pricing") ? "text-[#2563EB] underline underline-offset-8 decoration-2" : ""
            }`}
          >
            Pricing
          </Link>

          <Link
            href="/portfolio"
            className={`whitespace-nowrap shrink-0 py-1.5 transition-colors hover:text-[#2563EB] ${
              isActive("/portfolio") ? "text-[#2563EB] underline underline-offset-8 decoration-2" : ""
            }`}
          >
            Portfolio
          </Link>

          <Link
            href="/about"
            className={`whitespace-nowrap shrink-0 py-1.5 transition-colors hover:text-[#2563EB] ${
              isActive("/about") ? "text-[#2563EB] underline underline-offset-8 decoration-2" : ""
            }`}
          >
            About
          </Link>

          <Link
            href="/contact"
            className={`whitespace-nowrap shrink-0 py-1.5 transition-colors hover:text-[#2563EB] ${
              isActive("/contact") ? "text-[#2563EB] underline underline-offset-8 decoration-2" : ""
            }`}
          >
            Contact
          </Link>
        </div>

        {/* Zone 3: Primary Action + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#10233F] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
          >
            <span>Get a Quote</span>
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            aria-label={isMobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMobileOpen((open) => !open)}
            className="inline-flex size-10 items-center justify-center rounded-lg border border-slate-200 text-[#10233F] transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] lg:hidden"
          >
            {isMobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {isMobileOpen && (
        <div
          id="mobile-navigation"
          className="max-h-[calc(100vh-68px)] overflow-y-auto border-t border-slate-200 bg-white px-4 py-4 lg:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            <Link
              href="/"
              onClick={closeAll}
              className={`rounded-lg px-3 py-3 text-base font-medium ${
                isActive("/") ? "bg-blue-50 text-[#2563EB]" : "text-[#172033] hover:bg-slate-50"
              }`}
            >
              Home
            </Link>

            {/* Mobile Services Accordion */}
            <div>
              <button
                type="button"
                aria-expanded={mobileSubmenu === "services"}
                onClick={() =>
                  setMobileSubmenu((cur) => (cur === "services" ? null : "services"))
                }
                className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-base font-medium text-[#172033] hover:bg-slate-50"
              >
                <span>Services</span>
                <ChevronDown
                  className={`size-4 transition-transform ${
                    mobileSubmenu === "services" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileSubmenu === "services" && (
                <div className="ml-3 flex flex-col border-l border-slate-200 pl-3 pb-2">
                  {serviceMenuLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeAll}
                      className="rounded-md px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-50 hover:text-[#2563EB]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Solutions Accordion */}
            <div>
              <button
                type="button"
                aria-expanded={mobileSubmenu === "solutions"}
                onClick={() =>
                  setMobileSubmenu((cur) => (cur === "solutions" ? null : "solutions"))
                }
                className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-base font-medium text-[#172033] hover:bg-slate-50"
              >
                <span>Solutions</span>
                <ChevronDown
                  className={`size-4 transition-transform ${
                    mobileSubmenu === "solutions" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileSubmenu === "solutions" && (
                <div className="ml-3 flex flex-col border-l border-slate-200 pl-3 pb-2">
                  {solutionMenuLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeAll}
                      className="rounded-md px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-50 hover:text-[#2563EB]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/pricing"
              onClick={closeAll}
              className={`rounded-lg px-3 py-3 text-base font-medium ${
                isActive("/pricing") ? "bg-blue-50 text-[#2563EB]" : "text-[#172033] hover:bg-slate-50"
              }`}
            >
              Pricing
            </Link>
            <Link
              href="/portfolio"
              onClick={closeAll}
              className={`rounded-lg px-3 py-3 text-base font-medium ${
                isActive("/portfolio") ? "bg-blue-50 text-[#2563EB]" : "text-[#172033] hover:bg-slate-50"
              }`}
            >
              Portfolio
            </Link>
            <Link
              href="/about"
              onClick={closeAll}
              className={`rounded-lg px-3 py-3 text-base font-medium ${
                isActive("/about") ? "bg-blue-50 text-[#2563EB]" : "text-[#172033] hover:bg-slate-50"
              }`}
            >
              About
            </Link>
            <Link
              href="/contact"
              onClick={closeAll}
              className={`rounded-lg px-3 py-3 text-base font-medium ${
                isActive("/contact") ? "bg-blue-50 text-[#2563EB]" : "text-[#172033] hover:bg-slate-50"
              }`}
            >
              Contact
            </Link>

            <Link
              href="/contact"
              onClick={closeAll}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white hover:bg-[#10233F]"
            >
              <span>Get a Quote</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}