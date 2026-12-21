"use client";

import React from "react";
import { motion } from "motion/react";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  y = 20,
}: ScrollRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGridProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}

export function StaggerGrid({
  children,
  className = "",
  stagger = 0.06,
}: StaggerGridProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
}

export function StaggerItem({ children, className = "" }: StaggerItemProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 18 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export interface TimelineStep {
  step: string;
  title: string;
  description: string;
}

export function AnimatedTimeline({
  steps,
  dark = false,
}: {
  steps: TimelineStep[];
  dark?: boolean;
}) {
  return (
    <div className="relative">
      <div
        className={`hidden md:block absolute top-6 left-8 right-8 h-px ${
          dark ? "bg-white/15" : "bg-[#E6E3F2]"
        }`}
        aria-hidden="true"
      />
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "left" }}
        className="hidden md:block absolute top-6 left-8 right-8 h-px bg-gradient-to-r from-[#632BDB] via-[#438BFF] to-[#F4D9F3]"
        aria-hidden="true"
      />
      <div
        className={`grid gap-6 ${
          steps.length === 4 ? "md:grid-cols-4" : "md:grid-cols-5"
        }`}
      >
        {steps.map((item, idx) => (
          <motion.div
            key={item.step}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{
              duration: 0.48,
              delay: idx * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative"
          >
            <div
              className={`relative z-10 inline-flex size-12 items-center justify-center rounded-xl border font-mono text-sm font-semibold tabular-nums transition-colors ${
                dark
                  ? "border-white/20 bg-[#09091B] text-[#E8DFFF]"
                  : "border-[#E6E3F2] bg-white text-[#632BDB] shadow-xs"
              }`}
            >
              {item.step}
            </div>
            <h3
              className={`mt-4 font-display text-lg font-bold tracking-tight ${
                dark ? "text-white" : "text-[#0F1021]"
              }`}
            >
              {item.title}
            </h3>
            <p
              className={`mt-1.5 text-sm leading-relaxed ${
                dark ? "text-slate-300" : "text-[#5C5F7A]"
              }`}
            >
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
