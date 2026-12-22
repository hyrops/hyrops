"use client";

import React from "react";
import { MotionConfig } from "motion/react";
import { Pause, Play } from "lucide-react";
import type { SceneTicker } from "./useSceneTicker";

interface SceneFrameProps {
  ticker: SceneTicker;
  label: string;
  className?: string;
  canvasClassName?: string;
  children: React.ReactNode;
}

export default function SceneFrame({
  ticker,
  label,
  className = "",
  canvasClassName = "aspect-[5/4]",
  children,
}: SceneFrameProps) {
  const { ref, running, paused, reducedMotion, togglePaused } = ticker;

  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={ref}
        data-running={running}
        className={`scene relative w-full ${className}`}
      >
        <div role="img" aria-label={label} className={`scene-canvas ${canvasClassName}`}>
          <div aria-hidden="true" className="absolute inset-0">
            {children}
          </div>
        </div>
        {!reducedMotion && (
          <button
            type="button"
            onClick={togglePaused}
            aria-label={paused ? "Play animation" : "Pause animation"}
            className="absolute bottom-2 left-2 z-20 inline-flex size-9 items-center justify-center rounded-full bg-navy/80 text-white transition-colors hover:bg-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
          >
            {paused ? (
              <Play className="size-4" aria-hidden="true" />
            ) : (
              <Pause className="size-4" aria-hidden="true" />
            )}
          </button>
        )}
      </div>
    </MotionConfig>
  );
}
