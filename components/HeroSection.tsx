"use client";

import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import {
  ArrowRight,
  BarChart3,
  Globe,
  Heart,
  Layers,
  Smartphone,
  Sparkles,
} from "lucide-react";
import WhatsAppButton from "@/components/WhatsAppButton";
import { WHATSAPP_MESSAGES } from "@/config/contactConfig";

type SceneId = "websites" | "apps" | "crm" | "marketing" | "events";

interface HeroScene {
  id: SceneId;
  tabLabel: string;
  title: string;
  priceTag: string;
  subtitle: string;
  ctaHref: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
  icon: React.ComponentType<{ className?: string }>;
  accentBg: string;
}

const heroScenes: HeroScene[] = [
  {
    id: "websites",
    tabLabel: "Websites",
    title: "Business & E-commerce Websites",
    priceTag: "From ₹6,999",
    subtitle: "Responsive storefronts, product catalogues, UPI/card checkout & WhatsApp ordering.",
    ctaHref: "/website-development",
    ctaLabel: "Explore Websites",
    image: "/images/demo-supermarket.jpg",
    imageAlt: "Modern supermarket and retail e-commerce website showcase",
    icon: Globe,
    accentBg: "from-[#2D146B] via-[#402080] to-[#632BDB]",
  },
  {
    id: "apps",
    tabLabel: "Apps",
    title: "Android & iOS Mobile Apps",
    priceTag: "From ₹15,000",
    subtitle: "Customer-ready shopping, booking, and service apps built for smooth mobile experiences.",
    ctaHref: "/app-development",
    ctaLabel: "Explore Apps",
    image: "/images/service-mobile-app.jpg",
    imageAlt: "Sleek smartphone showcasing a custom mobile shopping app interface",
    icon: Smartphone,
    accentBg: "from-[#09091B] via-[#1C1647] to-[#438BFF]",
  },
  {
    id: "crm",
    tabLabel: "CRM",
    title: "CRM & Business Software",
    priceTag: "Custom Quote",
    subtitle: "Lead pipelines, school management, inventory, billing & workflow automation.",
    ctaHref: "/crm-software",
    ctaLabel: "Explore Software",
    image: "/images/demo-dashboard.jpg",
    imageAlt: "Modern CRM pipeline and business management dashboard preview",
    icon: Layers,
    accentBg: "from-[#0E132F] via-[#261B66] to-[#632BDB]",
  },
  {
    id: "marketing",
    tabLabel: "Marketing",
    title: "SEO, Ads & Social Media",
    priceTag: "From ₹3,999/mo",
    subtitle: "Targeted Google Ads, Meta Ads, local SEO & content strategy for steady leads.",
    ctaHref: "/digital-marketing",
    ctaLabel: "Explore Marketing",
    image: "/images/service-digital-marketing.jpg",
    imageAlt: "Digital marketing campaign performance charts and growth analytics",
    icon: BarChart3,
    accentBg: "from-[#0D232A] via-[#154238] to-[#1FAF54]",
  },
  {
    id: "events",
    tabLabel: "Events",
    title: "Digital Event Invitations",
    priceTag: "From ₹999",
    subtitle: "Shareable wedding, engagement, baby shower & celebration websites with maps & RSVP.",
    ctaHref: "/event-websites",
    ctaLabel: "Preview Templates",
    image: "/images/event-wedding-hero.jpg",
    imageAlt: "Editorial wedding invitation website concept",
    icon: Heart,
    accentBg: "from-[#4A2059] via-[#6D3382] to-[#9E5BB8]",
  },
];

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReduced = useReducedMotion();
  const wrapperRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end start"],
  });
  const imageParallaxY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 28]);

  useEffect(() => {
    if (prefersReduced || isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroScenes.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [prefersReduced, isPaused]);

  const activeScene = heroScenes[activeIndex];
  const ActiveIcon = activeScene.icon;

  return (
    <section
      ref={wrapperRef}
      className="relative overflow-hidden bg-[#FAF9FF] pt-6 pb-16 sm:pt-8 sm:pb-20 lg:pb-24 px-4 sm:px-6 lg:px-8"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="relative overflow-hidden rounded-[2rem] border border-[#E6E3F2] bg-white shadow-2xl shadow-[#09091B]/[0.06] sm:rounded-[2.5rem]">
          {/* Soft ambient backdrop glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 -left-24 size-[26rem] rounded-full bg-[#E8DFFF]/70 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -right-24 size-[24rem] rounded-full bg-[#438BFF]/15 blur-3xl"
          />

          <div className="relative grid gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-14 xl:p-16">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-[0.16em] text-[#632BDB]">
                <Sparkles className="size-3.5" aria-hidden="true" />
                <span>Your Vision. Our Creativity. Digital Excellence.</span>
              </div>

              <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#0F1021] sm:text-5xl xl:text-[3.5rem] leading-[1.06] text-balance">
                Creative Digital Solutions for{" "}
                <span className="bg-gradient-to-r from-[#632BDB] via-[#438BFF] to-[#632BDB] bg-clip-text text-transparent">
                  Websites, Apps, Software
                </span>{" "}
                &amp; Celebrations.
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-[#5C5F7A] sm:text-lg">
                HYROPS designs and builds modern business websites, e-commerce stores, mobile
                applications, CRM software, digital marketing campaigns, and unforgettable event
                websites tailored to your vision.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#09091B] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#09091B]/15 transition-all hover:bg-[#632BDB]"
                >
                  <span>Start Your Project</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <WhatsAppButton
                  message={WHATSAPP_MESSAGES.general}
                  label="WhatsApp Enquiry"
                  variant="primary"
                  className="px-6 py-3.5"
                />
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E3F2] bg-white px-5 py-3.5 text-sm font-semibold text-[#0F1021] transition-colors hover:border-[#632BDB]/45 hover:text-[#632BDB]"
                >
                  <span>View Demos</span>
                </Link>
              </div>

              {/* 5-scene manual tabs */}
              <div className="pt-4 border-t border-[#E6E3F2]">
                <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5C5F7A]">
                  Interactive Showcase · 5 Divisions
                </p>
                <div
                  className="flex flex-wrap gap-2"
                  role="tablist"
                  aria-label="HYROPS division showcase"
                >
                  {heroScenes.map((scene, idx) => {
                    const SceneIcon = scene.icon;
                    const active = idx === activeIndex;
                    return (
                      <button
                        key={scene.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveIndex(idx)}
                        className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all whitespace-nowrap ${
                          active
                            ? "bg-[#632BDB] text-white shadow-md shadow-[#632BDB]/25"
                            : "border border-[#E6E3F2] bg-[#FAF9FF] text-[#5C5F7A] hover:border-[#632BDB]/40 hover:text-[#0F1021]"
                        }`}
                      >
                        <SceneIcon className="size-3.5" aria-hidden="true" />
                        <span>{scene.tabLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Animated Split Stage */}
            <div className="lg:col-span-6">
              <div
                className={`relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br ${activeScene.accentBg} p-4 sm:p-5 transition-colors duration-700 shadow-xl shadow-[#09091B]/18`}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeScene.id}
                    initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
                    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-4"
                  >
                    {/* Visual Frame */}
                    <div className="relative overflow-hidden rounded-2xl bg-black/20 aspect-[4/3]">
                      <motion.img
                        style={{ y: imageParallaxY }}
                        src={activeScene.image}
                        alt={activeScene.imageAlt}
                        referrerPolicy="no-referrer"
                        className="size-full object-cover scale-105"
                      />
                    </div>

                    {/* Scene Details Bar */}
                    <div className="rounded-2xl bg-white/95 backdrop-blur-md p-4 sm:p-5 shadow-lg">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#E8DFFF] text-[#632BDB]">
                            <ActiveIcon className="size-4" aria-hidden="true" />
                          </span>
                          <div>
                            <h2 className="font-display text-base sm:text-lg font-bold text-[#0F1021]">
                              {activeScene.title}
                            </h2>
                            <p className="mt-1 text-xs sm:text-sm text-[#5C5F7A] leading-snug">
                              {activeScene.subtitle}
                            </p>
                          </div>
                        </div>
                        <span className="shrink-0 font-mono text-xs font-bold text-[#632BDB] tabular-nums">
                          {activeScene.priceTag}
                        </span>
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#E6E3F2] pt-3">
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#5C5F7A] tabular-nums">
                          0{activeIndex + 1} / 0{heroScenes.length}
                        </span>
                        <Link
                          href={activeScene.ctaHref}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#632BDB] hover:text-[#09091B] transition-colors"
                        >
                          <span>{activeScene.ctaLabel}</span>
                          <ArrowRight className="size-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
