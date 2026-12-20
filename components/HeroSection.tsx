"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import {
  ArrowRight,
  CheckCircle2,
  CreditCard,
  MessageCircle,
  Plus,
  ShoppingBag,
  Sparkles,
  Store,
} from "lucide-react";
import { buildWhatsAppUrl, getWhatsAppPresetMessage } from "@/config/contactConfig";
import { demoStoreProducts } from "@/lib/solutionsData";

const heroMiniProducts = demoStoreProducts.slice(0, 3);

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  const desktopRotateY = useTransform(smoothX, [-0.5, 0.5], [-4, 4]);
  const desktopRotateX = useTransform(smoothY, [-0.5, 0.5], [3, -3]);
  const phoneShiftX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const phoneShiftY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);
  const cardShiftX = useTransform(smoothX, [-0.5, 0.5], [12, -12]);

  const [cartCount, setCartCount] = useState(2);
  const [recentItem, setRecentItem] = useState<string>("Wayanad Green Cardamom");
  const [orderFlash, setOrderFlash] = useState(false);

  const whatsappUrl = buildWhatsAppUrl(getWhatsAppPresetMessage("E-commerce Website"));

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleQuickAdd = (name: string) => {
    setCartCount((prev) => prev + 1);
    setRecentItem(name);
    setOrderFlash(true);
    window.setTimeout(() => setOrderFlash(false), 1800);
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden bg-[#F8F9FC] pt-14 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28 border-b border-[#E5E7EB]"
    >
      {/* Animated gradient mesh background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="hero-mesh-a absolute -top-32 -left-24 h-[520px] w-[520px] rounded-full opacity-25 blur-[100px]"
          style={{ background: "radial-gradient(circle, #635BFF 0%, #3B82F6 55%, transparent 75%)" }}
        />
        <div
          className="hero-mesh-b absolute top-10 -right-20 h-[480px] w-[480px] rounded-full opacity-20 blur-[100px]"
          style={{ background: "radial-gradient(circle, #00C2A8 0%, #3B82F6 55%, transparent 75%)" }}
        />
        <div
          className="absolute inset-0 opacity-[0.45]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(99,91,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(99,91,255,0.06) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse 80% 70% at 50% 35%, black 40%, transparent 100%)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column — Narrative & CTAs */}
          <div className="lg:col-span-6">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#635BFF]"
            >
              Websites · E-commerce · Mobile Apps · Automation
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-[#111827] sm:text-5xl lg:text-[3.65rem] text-balance"
            >
              Turn Your Business Into a{" "}
              <span className="bg-gradient-to-r from-[#635BFF] via-[#3B82F6] to-[#00C2A8] bg-clip-text text-transparent">
                Digital Experience.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#64748B] sm:text-lg"
            >
              Modern business websites, online shopping platforms, mobile apps, and WhatsApp or
              Telegram automation designed to help shops, brands, and growing companies across
              Kerala and India sell online with confidence.
            </motion.p>

            {/* Starter Price Callout (clean unboxed hairline accent) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-[#E5E7EB] pb-5 max-w-xl"
            >
              <span className="text-sm font-medium text-[#64748B]">Starter Business Websites from</span>
              <span className="font-mono text-2xl font-bold text-[#111827] tabular-nums">₹6,999</span>
              <span className="text-xs text-[#64748B]">
                First-year domain &amp; hosting included · renewal applies after year 1
              </span>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <Link
                href="/contact?service=Business+Website"
                className="inline-flex items-center gap-2 rounded-xl bg-[#635BFF] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#635BFF]/20 transition-all hover:bg-[#4F46E5] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF] focus-visible:ring-offset-2"
              >
                <span>Build My Website</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>

              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-5 py-3.5 text-sm font-semibold text-[#111827] shadow-xs transition-all hover:border-[#635BFF]/40 hover:bg-[#F8F9FC]"
              >
                <span>View Our Work</span>
              </Link>

              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-3 text-sm font-semibold text-[#009B86] transition-colors hover:text-[#111827]"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  <span>Chat With Us</span>
                </a>
              ) : (
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-3 py-3 text-sm font-semibold text-[#009B86] transition-colors hover:text-[#111827]"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  <span>Chat With Us</span>
                </Link>
              )}
            </motion.div>

            {/* Honest Key Capabilities Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.36 }}
              className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#64748B]"
            >
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-[#00C2A8]" aria-hidden="true" />
                Mobile-First Design
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-[#00C2A8]" aria-hidden="true" />
                UPI &amp; Payment Ready
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-[#00C2A8]" aria-hidden="true" />
                WhatsApp &amp; Telegram Alerts
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-[#00C2A8]" aria-hidden="true" />
                Transparent INR Quotes
              </span>
            </motion.div>
          </div>

          {/* Right Column — Interactive Digital Ecosystem */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6 [perspective:1200px]"
          >
            {/* Desktop Storefront Frame */}
            <motion.div
              style={{ rotateY: desktopRotateY, rotateX: desktopRotateX }}
              className="relative rounded-2xl border border-[#E5E7EB] bg-white shadow-2xl shadow-[#101426]/10 overflow-hidden will-change-transform"
            >
              {/* Browser Top Bar */}
              <div className="flex items-center justify-between border-b border-[#E5E7EB] bg-[#F8F9FC] px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-rose-300" aria-hidden="true" />
                  <span className="size-2.5 rounded-full bg-amber-300" aria-hidden="true" />
                  <span className="size-2.5 rounded-full bg-emerald-300" aria-hidden="true" />
                </div>
                <div className="flex items-center gap-1.5 rounded-md border border-[#E5E7EB] bg-white px-3 py-1 text-[11px] font-mono text-[#64748B]">
                  <Store className="size-3 text-[#635BFF]" aria-hidden="true" />
                  <span>yourstore.hyrops.demo</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#111827] tabular-nums">
                  <ShoppingBag className="size-3.5 text-[#635BFF]" aria-hidden="true" />
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 1.3, color: "#635BFF" }}
                    animate={{ scale: 1, color: "#111827" }}
                    transition={{ duration: 0.3 }}
                  >
                    {cartCount}
                  </motion.span>
                </div>
              </div>

              {/* Storefront Content Preview */}
              <div className="p-4 sm:p-5">
                <div className="flex items-center justify-between mb-3.5">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-[#635BFF]">
                      Interactive Demo Storefront
                    </p>
                    <h2 className="font-display text-base font-bold text-[#111827]">
                      Featured Products
                    </h2>
                  </div>
                  <Link
                    href="#live-demo"
                    className="text-xs font-semibold text-[#635BFF] hover:text-[#4F46E5] transition-colors"
                  >
                    Try Full Demo →
                  </Link>
                </div>

                <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                  {heroMiniProducts.map((product) => (
                    <div
                      key={product.id}
                      className="group flex flex-col overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#F8F9FC]/60 transition-colors hover:border-[#635BFF]/40"
                    >
                      <div className="relative aspect-square overflow-hidden bg-white">
                        <img
                          src={product.image}
                          alt={product.imageAlt}
                          referrerPolicy="no-referrer"
                          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="flex flex-1 flex-col p-2">
                        <p className="line-clamp-1 text-[11px] font-semibold text-[#111827]">
                          {product.name}
                        </p>
                        <div className="mt-1.5 flex items-center justify-between gap-1">
                          <span className="font-mono text-[11px] font-bold text-[#111827] tabular-nums">
                            ₹{product.price}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleQuickAdd(product.name)}
                            aria-label={`Add ${product.name} to demo cart`}
                            className="inline-flex size-6 items-center justify-center rounded-md bg-[#635BFF] text-white transition-transform hover:bg-[#4F46E5] active:scale-95"
                          >
                            <Plus className="size-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Live Store Telemetry Bar (interactive demo feedback) */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#101426] px-3.5 py-2.5 text-white">
                  <div className="flex items-center gap-2 text-xs">
                    <CreditCard className="size-4 text-[#00C2A8]" aria-hidden="true" />
                    <span className="text-slate-300">UPI / Card Checkout Ready</span>
                  </div>
                  <span className="font-mono text-[11px] font-medium text-[#00C2A8]">
                    {orderFlash ? `Added: ${recentItem}` : "Tap + to test cart"}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Floating Mobile App Preview (hidden on very small phones to keep layout clean) */}
            <motion.div
              style={{ x: phoneShiftX, y: phoneShiftY }}
              className="hidden sm:block absolute -bottom-7 -left-6 w-44 rounded-[22px] border-[3px] border-[#101426] bg-white p-2 shadow-2xl shadow-[#101426]/20 will-change-transform"
            >
              <div className="mx-auto mb-2 h-1 w-10 rounded-full bg-slate-200" aria-hidden="true" />
              <div className="overflow-hidden rounded-xl border border-[#E5E7EB]">
                <img
                  src="/images/product-natural-cosmetics.jpg"
                  alt="Mobile shopping application interface preview"
                  referrerPolicy="no-referrer"
                  className="h-24 w-full object-cover"
                />
                <div className="p-2">
                  <p className="font-mono text-[9px] uppercase tracking-wider text-[#635BFF]">
                    Mobile App
                  </p>
                  <p className="mt-0.5 text-[11px] font-bold text-[#111827] leading-tight">
                    Botanical Skincare Duo
                  </p>
                  <div className="mt-1.5 flex items-center justify-between">
                    <span className="font-mono text-[11px] font-bold text-[#111827] tabular-nums">
                      ₹890
                    </span>
                    <button
                      type="button"
                      onClick={() => handleQuickAdd("Botanical Skincare Duo")}
                      className="rounded-md bg-[#101426] px-2 py-0.5 text-[9px] font-semibold text-white hover:bg-[#635BFF] transition-colors"
                    >
                      Add
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Floating Order Notification Card */}
            <motion.div
              style={{ x: cardShiftX }}
              className="hidden sm:flex absolute -top-5 -right-4 items-center gap-2.5 rounded-xl border border-[#E5E7EB] bg-white/95 backdrop-blur-md px-3.5 py-2.5 shadow-xl shadow-[#101426]/10 will-change-transform"
            >
              <div className="flex size-8 items-center justify-center rounded-lg bg-[#00C2A8]/15 text-[#009B86]">
                <Sparkles className="size-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-[11px] font-bold text-[#111827] leading-tight">
                  Order Alert Sent
                </p>
                <p className="text-[10px] text-[#64748B]">WhatsApp &amp; Telegram ready</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
