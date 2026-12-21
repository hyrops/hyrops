"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  CalendarHeart,
  Cloud,
  Heart,
  Layers,
  MapPin,
  ShoppingCart,
  Sparkles,
  Terminal,
} from "lucide-react";

type SceneId = "business" | "events" | "technology";

interface HeroScene {
  id: SceneId;
  label: string;
  eyebrow: string;
  caption: string;
  priceNote: string;
  href: string;
}

const heroScenes: HeroScene[] = [
  {
    id: "business",
    label: "Business",
    eyebrow: "Grow Your Business",
    caption: "Websites, online stores, CRM & WhatsApp automation",
    priceNote: "From ₹6,999",
    href: "/business-solutions",
  },
  {
    id: "events",
    label: "Celebrations",
    eyebrow: "Celebrate Every Moment",
    caption: "Wedding, engagement, baby shower & milestone sites",
    priceNote: "From ₹999",
    href: "/event-websites",
  },
  {
    id: "technology",
    label: "Technology",
    eyebrow: "Build What's Next",
    caption: "Mobile apps, AI systems, cloud & DevOps engineering",
    priceNote: "Custom Quote",
    href: "/technology-solutions",
  },
];

const particles = [
  { left: "12%", top: "24%", size: 4, delay: "0s" },
  { left: "26%", top: "74%", size: 3, delay: "1.2s" },
  { left: "48%", top: "18%", size: 5, delay: "0.7s" },
  { left: "63%", top: "30%", size: 3, delay: "2.1s" },
  { left: "77%", top: "16%", size: 4, delay: "1.6s" },
  { left: "89%", top: "48%", size: 5, delay: "0.4s" },
  { left: "71%", top: "78%", size: 3, delay: "2.6s" },
  { left: "92%", top: "76%", size: 4, delay: "1.9s" },
];

export default function HeroSection() {
  const prefersReduced = useReducedMotion();
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  useEffect(() => {
    if (prefersReduced || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveSceneIndex((prev) => (prev + 1) % heroScenes.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [prefersReduced, isPaused]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x * 16);
    mouseY.set(y * 12);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsPaused(false);
  };

  const activeScene = heroScenes[activeSceneIndex];

  return (
    <section className="px-3 pt-3 pb-10 sm:px-5 sm:pt-4 lg:px-8">
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={handleMouseLeave}
        className="hero-split-canvas relative mx-auto max-w-[1400px] min-h-[78vh] lg:min-h-[84vh] overflow-hidden rounded-[2rem] border border-[#E6E3F2]/80 shadow-2xl shadow-[#09091B]/12 flex flex-col justify-between"
      >
        {/* Ambient drifting mesh lights */}
        <div
          className="hero-mesh-a pointer-events-none absolute -top-32 right-[8%] h-[420px] w-[420px] rounded-full opacity-45 blur-3xl"
          style={{
            background: "radial-gradient(circle, #632BDB 0%, transparent 70%)",
          }}
          aria-hidden="true"
        />
        <div
          className="hero-mesh-b pointer-events-none absolute -bottom-32 right-[22%] h-[360px] w-[360px] rounded-full opacity-35 blur-3xl"
          style={{
            background: "radial-gradient(circle, #438BFF 0%, transparent 72%)",
          }}
          aria-hidden="true"
        />
        <div
          className="hero-mesh-b pointer-events-none absolute top-[18%] -left-24 h-[300px] w-[300px] rounded-full opacity-60 blur-3xl"
          style={{
            background: "radial-gradient(circle, #F4D9F3 0%, transparent 70%)",
          }}
          aria-hidden="true"
        />

        {/* Subtle particle field */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {particles.map((p, idx) => (
            <span
              key={idx}
              className="hero-particle absolute rounded-full bg-white/75"
              style={{
                left: p.left,
                top: p.top,
                width: `${p.size}px`,
                height: `${p.size}px`,
                animationDelay: p.delay,
              }}
            />
          ))}
        </div>

        {/* Main Split Composition */}
        <div className="relative z-10 grid flex-1 items-center gap-10 px-6 pt-12 pb-8 sm:px-10 sm:pt-16 lg:grid-cols-12 lg:gap-8 lg:px-14 lg:py-12">
          {/* Left Light Editorial Column */}
          <div className="lg:col-span-6 text-[#09091B]">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#632BDB]">
              Next-Generation Digital Experiences
            </p>

            <h1 className="mt-5 font-display text-[clamp(2.6rem,5.2vw,4.6rem)] font-extrabold leading-[1.03] tracking-[-0.035em] text-[#09091B]">
              Build Your
              <span className="block bg-gradient-to-r from-[#632BDB] via-[#402080] to-[#438BFF] bg-clip-text text-transparent">
                Digital Future.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-[#3E3A54] sm:text-lg">
              From growing businesses to unforgettable celebrations, we turn your ideas into
              beautiful digital experiences.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#solutions"
                className="inline-flex items-center gap-2 rounded-xl bg-[#09091B] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#09091B]/20 transition-all hover:bg-[#632BDB] hover:-translate-y-0.5"
              >
                <span>Explore Our Solutions</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[#09091B]/15 bg-white/80 px-6 py-3.5 text-sm font-semibold text-[#09091B] backdrop-blur-md transition-all hover:bg-white hover:border-[#632BDB]/40"
              >
                <span>Start Your Project</span>
              </Link>
            </div>

            <p className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#4A4663] sm:text-sm">
              <span>
                Websites from <strong className="font-mono text-[#09091B] tabular-nums">₹6,999</strong>
              </span>
              <span className="text-[#632BDB]/50" aria-hidden="true">
                |
              </span>
              <span>
                Event Websites from <strong className="font-mono text-[#09091B] tabular-nums">₹999</strong>
              </span>
            </p>
          </div>

          {/* Right Deep Navy / Purple 3D Interactive Scene Showcase */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-end">
            <div className="w-full max-w-[540px]">
              {/* Scene selector segmented controls */}
              <div
                role="tablist"
                aria-label="Digital solution scenes"
                className="mb-5 flex items-center justify-center lg:justify-end gap-1.5"
              >
                {heroScenes.map((scene, idx) => {
                  const selected = idx === activeSceneIndex;
                  return (
                    <button
                      key={scene.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveSceneIndex(idx)}
                      className={`relative rounded-xl px-3.5 py-2 text-xs font-semibold transition-all whitespace-nowrap ${
                        selected
                          ? "bg-white text-[#09091B] shadow-md"
                          : "bg-white/12 text-white/85 hover:bg-white/22 backdrop-blur-md"
                      }`}
                    >
                      {scene.label}
                    </button>
                  );
                })}
              </div>

              {/* Focal 3D Stage */}
              <motion.div
                style={prefersReduced ? undefined : { x: smoothX, y: smoothY }}
                className="relative h-[340px] sm:h-[390px] w-full [perspective:1200px]"
              >
                <AnimatePresence mode="wait">
                  {activeScene.id === "business" && (
                    <motion.div
                      key="scene-business"
                      initial={{ opacity: 0, y: 20, rotateY: -6, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, rotateY: -3, scale: 1 }}
                      exit={{ opacity: 0, y: -16, rotateY: 5, scale: 0.96 }}
                      transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
                      className="relative flex h-full w-full items-center justify-center"
                    >
                      {/* Main Floating Laptop Frame */}
                      <div className="hero-float relative w-[92%] max-w-[440px] overflow-hidden rounded-2xl border border-white/25 bg-[#12122E] shadow-2xl shadow-black/45">
                        <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-3.5 py-2">
                          <div className="flex items-center gap-1.5">
                            <span className="size-2 rounded-full bg-rose-400/80" />
                            <span className="size-2 rounded-full bg-amber-300/80" />
                            <span className="size-2 rounded-full bg-emerald-400/80" />
                          </div>
                          <span className="font-mono text-[10px] text-slate-300/80">
                            yourstore.com
                          </span>
                          <span className="w-8" />
                        </div>
                        <div className="aspect-[16/10] w-full overflow-hidden">
                          <img
                            src="/images/demo-supermarket.jpg"
                            alt="Business e-commerce supermarket storefront concept"
                            className="size-full object-cover"
                          />
                        </div>
                      </div>

                      {/* Floating Secondary Order Card */}
                      <div className="hero-float-delayed glass-light absolute -bottom-1 left-2 sm:left-4 w-52 rounded-2xl p-3.5 shadow-xl shadow-black/25">
                        <div className="flex items-center gap-2.5">
                          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#632BDB] text-white">
                            <ShoppingCart className="size-4" aria-hidden="true" />
                          </span>
                          <div className="min-w-0">
                            <p className="text-[11px] font-bold text-[#09091B] truncate">
                              Online Store Ready
                            </p>
                            <p className="text-[10px] text-[#5C5F7A] truncate">
                              UPI · Cards · WhatsApp Alerts
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Floating Price Highlight */}
                      <div className="glass-dark absolute top-3 right-2 sm:right-4 rounded-xl px-3.5 py-2 text-right text-white shadow-lg">
                        <p className="font-mono text-[9px] uppercase tracking-wider text-[#E8DFFF]/80">
                          Websites
                        </p>
                        <p className="font-mono text-sm font-bold tabular-nums">₹6,999+</p>
                      </div>
                    </motion.div>
                  )}

                  {activeScene.id === "events" && (
                    <motion.div
                      key="scene-events"
                      initial={{ opacity: 0, y: 20, rotateY: 6, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, rotateY: 3, scale: 1 }}
                      exit={{ opacity: 0, y: -16, rotateY: -5, scale: 0.96 }}
                      transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
                      className="relative flex h-full w-full items-center justify-center"
                    >
                      {/* Secondary soft floral card behind */}
                      <div className="hidden sm:block absolute left-8 top-10 w-36 overflow-hidden rounded-2xl border border-white/25 bg-white shadow-xl -rotate-6 opacity-95">
                        <div className="aspect-[4/3] overflow-hidden">
                          <img
                            src="/images/event-engagement.jpg"
                            alt="Engagement invitation card preview"
                            className="size-full object-cover"
                          />
                        </div>
                        <div className="p-2 text-center">
                          <p className="text-[9px] font-bold text-[#632BDB]">Engagement</p>
                        </div>
                      </div>

                      {/* Primary Floating Smartphone Invitation */}
                      <div className="hero-float relative z-10 w-[215px] sm:w-[235px] overflow-hidden rounded-[2rem] border-[6px] border-[#09091B] bg-[#FAF7FC] shadow-2xl shadow-black/50">
                        <div className="h-44 w-full overflow-hidden">
                          <img
                            src="/images/event-wedding-hero.jpg"
                            alt="Wedding invitation website mobile mockup"
                            className="size-full object-cover"
                          />
                        </div>
                        <div className="p-4 text-center">
                          <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#632BDB]">
                            Wedding Invitation
                          </p>
                          <p className="mt-1 font-display text-lg font-extrabold text-[#09091B]">
                            Meera &amp; Arjun
                          </p>
                          <p className="mt-0.5 text-[10px] text-[#5C5F7A]">
                            14 Feb 2027 · Kovalam
                          </p>
                          <div className="mt-3 inline-flex w-full items-center justify-center gap-1 rounded-lg bg-[#632BDB] py-1.5 text-[10px] font-semibold text-white">
                            <Heart className="size-3" aria-hidden="true" />
                            <span>View Story &amp; RSVP</span>
                          </div>
                        </div>
                      </div>

                      {/* Floating Event Detail Card */}
                      <div className="hero-float-delayed glass-light absolute bottom-4 right-2 sm:right-6 z-20 rounded-2xl p-3 shadow-xl">
                        <div className="flex items-center gap-2.5">
                          <span className="flex size-8 items-center justify-center rounded-xl bg-[#F4D9F3] text-[#632BDB]">
                            <CalendarHeart className="size-4" aria-hidden="true" />
                          </span>
                          <div>
                            <p className="text-[11px] font-bold text-[#09091B]">Event Websites</p>
                            <p className="font-mono text-[10px] font-semibold text-[#632BDB] tabular-nums">
                              Starting at ₹999
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Floating Maps pin */}
                      <div className="hidden sm:flex glass-dark absolute top-8 right-6 z-20 items-center gap-2 rounded-xl px-3 py-2 text-white">
                        <MapPin className="size-3.5 text-[#F4D9F3]" aria-hidden="true" />
                        <span className="text-[10px] font-medium">Live Maps &amp; Countdown</span>
                      </div>
                    </motion.div>
                  )}

                  {activeScene.id === "technology" && (
                    <motion.div
                      key="scene-technology"
                      initial={{ opacity: 0, y: 20, rotateY: -6, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, rotateY: -2, scale: 1 }}
                      exit={{ opacity: 0, y: -16, rotateY: 5, scale: 0.96 }}
                      transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
                      className="relative flex h-full w-full items-center justify-center"
                    >
                      {/* Main Dark Engineering Dashboard Frame */}
                      <div className="hero-float relative w-[92%] max-w-[440px] overflow-hidden rounded-2xl border border-[#438BFF]/35 bg-[#09091B] shadow-2xl shadow-black/55">
                        <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-2.5">
                          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#438BFF]">
                            <Terminal className="size-3.5" aria-hidden="true" />
                            <span>HYROPS Engineering</span>
                          </span>
                          <span className="font-mono text-[10px] text-slate-400">
                            Cloud · AI · Apps
                          </span>
                        </div>
                        <div className="aspect-[16/10] w-full overflow-hidden">
                          <img
                            src="/images/demo-dashboard.jpg"
                            alt="Custom software and cloud architecture dashboard interface"
                            className="size-full object-cover"
                          />
                        </div>
                      </div>

                      {/* Floating Cloud / DevOps chip card */}
                      <div className="hero-float-delayed glass-dark absolute bottom-2 left-2 sm:left-4 rounded-2xl p-3.5 text-white shadow-xl">
                        <div className="flex items-center gap-2.5">
                          <span className="flex size-9 items-center justify-center rounded-xl bg-[#438BFF]/25 text-[#438BFF]">
                            <Cloud className="size-4" aria-hidden="true" />
                          </span>
                          <div>
                            <p className="text-[11px] font-bold">Azure · AWS · K8s</p>
                            <p className="text-[10px] text-slate-300">Terraform &amp; CI/CD Pipelines</p>
                          </div>
                        </div>
                      </div>

                      {/* Floating AI badge card */}
                      <div className="glass-light absolute top-3 right-2 sm:right-4 rounded-xl px-3.5 py-2 shadow-lg">
                        <div className="flex items-center gap-1.5 text-[#09091B]">
                          <Sparkles className="size-3.5 text-[#632BDB]" aria-hidden="true" />
                          <span className="text-[11px] font-bold">AI &amp; Mobile Apps</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Scene Caption Bar */}
              <div className="mt-4 flex items-center justify-between gap-4 rounded-2xl border border-white/15 bg-[#09091B]/45 px-4 py-3 text-white backdrop-blur-md">
                <div className="min-w-0">
                  <p className="font-display text-sm font-bold truncate">
                    {activeScene.eyebrow}
                  </p>
                  <p className="text-xs text-[#E8DFFF]/80 truncate">
                    {activeScene.caption}
                  </p>
                </div>
                <Link
                  href={activeScene.href}
                  className="shrink-0 inline-flex items-center gap-1 rounded-xl bg-white/15 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white hover:text-[#09091B] transition-colors whitespace-nowrap"
                >
                  <span>{activeScene.priceNote}</span>
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Indicator */}
        <div className="relative z-10 flex items-center justify-between px-6 pb-5 sm:px-10 lg:px-14">
          <div className="hidden sm:flex items-center gap-2 text-xs text-[#4A4663]">
            <Layers className="size-3.5 text-[#632BDB]" aria-hidden="true" />
            <span>Business Solutions · Event Websites · Technology</span>
          </div>
          <a
            href="#solutions"
            className="mx-auto sm:mx-0 inline-flex items-center gap-1.5 text-xs font-medium text-white/80 hover:text-white transition-colors"
          >
            <span>Scroll to Explore</span>
            <ArrowDown className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
