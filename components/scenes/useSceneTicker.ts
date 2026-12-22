"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useInView } from "motion/react";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false
  );
}

export function useSceneTicker(stepsPerLoop: number, intervalMs: number) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const reducedMotion = usePrefersReducedMotion();
  const [paused, setPaused] = useState(false);
  const [tick, setTick] = useState(0);
  const running = inView && !paused && !reducedMotion;

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setTick((t) => t + 1), intervalMs);
    return () => clearInterval(timer);
  }, [running, intervalMs]);

  return {
    ref,
    step: reducedMotion ? stepsPerLoop - 1 : tick % stepsPerLoop,
    loop: Math.floor(tick / stepsPerLoop),
    running,
    paused,
    reducedMotion,
    togglePaused: () => setPaused((p) => !p),
    goToLoop: (loop: number) => setTick(loop * stepsPerLoop),
  };
}

export type SceneTicker = ReturnType<typeof useSceneTicker>;
