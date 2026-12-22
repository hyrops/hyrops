"use client";

import React from "react";
import { motion } from "motion/react";
import { MapPin, Phone, Search } from "lucide-react";
import SceneFrame from "./SceneFrame";
import { useSceneTicker } from "./useSceneTicker";

const resultOrder = [
  ["a", "b", "you"],
  ["a", "b", "you"],
  ["a", "b", "you"],
  ["a", "you", "b"],
  ["a", "you", "b"],
  ["you", "a", "b"],
  ["you", "a", "b"],
  ["you", "a", "b"],
];

const barHeights = [2.2, 3, 2.7, 4, 5.2, 6.4, 8];
const spring = { type: "spring", stiffness: 220, damping: 22 } as const;

export default function MarketingScene() {
  const ticker = useSceneTicker(8, 1100);
  const { step } = ticker;

  return (
    <SceneFrame
      ticker={ticker}
      label="Demo animation: someone searches for a nearby cake shop, your business becomes easier to find, and enquiries grow."
    >
      <div className="absolute left-0 top-[1em] w-[28em] rounded-[1.5em] bg-white p-[1.3em] text-navy shadow-2xl shadow-navy/25">
        <div className="flex h-[3em] items-center gap-[0.7em] rounded-full border-[0.15em] border-navy px-[1.1em]">
          <Search className="size-[1.3em] shrink-0" />
          <span
            key={ticker.loop}
            className="animate-type overflow-hidden whitespace-nowrap text-[1.15em] font-semibold"
          >
            cake shop near me
          </span>
        </div>
        <div className="mt-[1em] flex flex-col gap-[0.7em]">
          {resultOrder[step].map((id) => {
            const isYou = id === "you";
            return (
              <motion.div
                key={id}
                layout
                transition={spring}
                className={`flex h-[5em] items-center gap-[1em] rounded-[1em] px-[1em] ${
                  isYou ? "relative z-10 bg-brand text-white" : "bg-background"
                }`}
              >
                {isYou ? (
                  <img
                    src="/images/product-bakery-cakes.jpg"
                    alt=""
                    className="size-[3.6em] rounded-[0.7em] object-cover"
                  />
                ) : (
                  <span className="size-[3.6em] rounded-[0.7em] bg-ice" />
                )}
                {isYou ? (
                  <span>
                    <span className="block text-[1.2em] font-bold">Your cake shop</span>
                    <span className="block text-[0.9em]">Open now, 800 m away</span>
                  </span>
                ) : (
                  <span className="flex flex-col gap-[0.6em]">
                    <span className="h-[0.8em] w-[11em] rounded-full bg-ice" />
                    <span className="h-[0.6em] w-[7em] rounded-full bg-ice" />
                  </span>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      <motion.span
        initial={{ y: "-12em", opacity: 0 }}
        animate={step >= 2 ? { y: 0, opacity: 1 } : { y: "-12em", opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 12 }}
        className="absolute right-[3em] top-[3em] text-coral"
      >
        <MapPin className="size-[6em] fill-current stroke-navy" />
      </motion.span>

      <div className="absolute bottom-[1em] right-0 w-[19em] rounded-[1.4em] bg-navy p-[1.2em] text-white shadow-2xl shadow-navy/30">
        <span className="text-[1.05em] font-bold">Enquiries this week</span>
        <div className="mt-[0.9em] flex h-[8em] items-end gap-[0.7em]">
          {barHeights.map((height, index) => (
            <motion.span
              key={index}
              initial={{ height: "0.6em" }}
              animate={{ height: step >= index ? `${height}em` : "0.6em" }}
              transition={spring}
              className={`flex-1 rounded-t-[0.4em] ${index === 6 ? "bg-coral" : "bg-sky"}`}
            />
          ))}
        </div>
      </div>

      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: step >= 6 ? 1 : 0 }}
        transition={spring}
        className="absolute bottom-[2.4em] left-[5em] flex items-center gap-[0.7em] rounded-[1.1em] bg-white px-[1.1em] py-[0.8em] text-navy shadow-xl shadow-navy/25"
      >
        <Phone className="size-[1.4em] text-brand" />
        <span className="text-[1.05em] font-bold">Hi, do you do cupcakes?</span>
      </motion.div>
    </SceneFrame>
  );
}
