"use client";

import React from "react";
import { Check, Heart, Search, ShoppingBag, Users } from "lucide-react";
import FestiveParticles from "./FestiveParticles";
import SceneFrame from "./SceneFrame";
import { useSceneTicker } from "./useSceneTicker";

const websitePhotos = [
  "/images/demo-supermarket.jpg",
  "/images/demo-restaurant.jpg",
  "/images/product-bakery-cakes.jpg",
];

function arrive(x: string, y: string, rotate: string, delay: number) {
  return {
    "--from-x": x,
    "--from-y": y,
    "--from-r": rotate,
    animationDelay: `${delay}s`,
  } as React.CSSProperties;
}

function floating(delay: number) {
  return { animationDelay: `${delay}s` };
}

export default function HeroCollage() {
  const ticker = useSceneTicker(3, 2200);
  const { step } = ticker;

  return (
    <SceneFrame
      ticker={ticker}
      canvasClassName="aspect-[40/37]"
      label="Animated collage of what HYROPS makes: a shop website, a wedding invitation, a shopping app, a CRM and search marketing."
    >
      <div className="animate-arrive absolute left-0 top-[1.5em]" style={arrive("-20em", "8em", "-14deg", 0)}>
        <div className="scene-loop animate-float" style={floating(-1)}>
          <div className="w-[27em] -rotate-3 overflow-hidden rounded-[1.4em] bg-white text-navy shadow-2xl shadow-navy/40">
            <div className="flex h-[2.4em] items-center gap-[0.5em] px-[1em]">
              <span className="size-[0.7em] rounded-full bg-coral" />
              <span className="size-[0.7em] rounded-full bg-marigold" />
              <span className="size-[0.7em] rounded-full bg-sky" />
            </div>
            <div className="relative h-[12.5em]">
              {websitePhotos.map((photo, index) => (
                <img
                  key={photo}
                  src={photo}
                  alt=""
                  className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ${
                    index === step ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center justify-between px-[1.2em] py-[1em]">
              <span className="font-display text-[1.35em] font-extrabold">Your shop, open 24 hours</span>
              <span className="rounded-full bg-marigold px-[1em] py-[0.5em] text-[0.95em] font-bold">Shop</span>
            </div>
          </div>
        </div>
      </div>

      <div className="animate-arrive absolute right-[0.5em] top-0 z-10" style={arrive("18em", "-10em", "22deg", 0.12)}>
        <div className="scene-loop animate-float" style={floating(-3)}>
          <div className="relative h-[27em] w-[15em] rotate-6 overflow-hidden rounded-[2em] border-[0.5em] border-navy bg-coral text-navy shadow-2xl shadow-navy/40">
            <div className="h-[16em] overflow-hidden">
              <img
                src="/images/event-wedding-hero.jpg"
                alt=""
                className="scene-loop animate-zoom size-full object-cover"
                style={{ objectPosition: "50% 65%" }}
              />
            </div>
            <div className="px-[1em] pt-[1em] text-center">
              <span className="block font-display text-[1.75em] font-extrabold leading-[1.05]">Meera &amp; Arjun</span>
              <span className="mt-[0.3em] block text-[1em] font-semibold">14 February</span>
              <span className="mt-[0.8em] inline-flex items-center gap-[0.4em] rounded-full bg-navy px-[1.1em] py-[0.6em] text-[0.95em] font-bold text-white">
                <Heart className="size-[1em] fill-current" />
                We&apos;ll be there
              </span>
            </div>
            <FestiveParticles kind="petals" />
          </div>
        </div>
      </div>

      <div className="animate-arrive absolute -bottom-[0.5em] left-[13.5em] z-20" style={arrive("0em", "20em", "-20deg", 0.24)}>
        <div className="scene-loop animate-float" style={floating(-2)}>
          <div className="h-[16em] w-[9.5em] -rotate-6 overflow-hidden rounded-[1.6em] border-[0.45em] border-navy bg-white text-navy shadow-2xl shadow-navy/40">
            <img src="/images/product-natural-cosmetics.jpg" alt="" className="h-[8em] w-full object-cover" />
            <div className="p-[0.8em]">
              <span className="block text-[0.95em] font-bold">Botanical serum</span>
              <span className="block text-[1.1em] font-bold text-brand">₹890</span>
              <span className="mt-[0.5em] flex items-center justify-center gap-[0.4em] rounded-full bg-brand py-[0.5em] text-[0.85em] font-bold text-white">
                {step === 2 ? <Check className="size-[1.1em]" /> : <ShoppingBag className="size-[1.1em]" />}
                {step === 2 ? "In your cart" : "Add to cart"}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="animate-arrive absolute bottom-[4.5em] left-0 z-10" style={arrive("-18em", "10em", "10deg", 0.34)}>
        <div className="scene-loop animate-float" style={floating(-4)}>
          <div className="w-[13em] rotate-3 rounded-[1.2em] bg-sky p-[1.1em] text-navy shadow-xl shadow-navy/30">
            <Users className="size-[1.7em]" />
            <span className="mt-[0.5em] block font-display text-[1.3em] font-extrabold leading-[1.1]">New lead from your website</span>
            <span className="mt-[0.4em] block text-[0.95em] font-semibold">Call back at 4 PM</span>
          </div>
        </div>
      </div>

      <div className="animate-arrive absolute -bottom-[0.5em] right-0 z-20" style={arrive("18em", "12em", "-8deg", 0.44)}>
        <div className="scene-loop animate-float" style={floating(-5)}>
          <div className="w-[16em] -rotate-2 rounded-[1.2em] bg-marigold p-[1.1em] text-navy shadow-xl shadow-navy/30">
            <span className="flex items-center gap-[0.5em] rounded-full bg-white px-[0.9em] py-[0.5em] text-[0.95em] font-semibold">
              <Search className="size-[1.1em]" />
              bakery near me
            </span>
            <span className="mt-[0.7em] flex h-[4.5em] items-end gap-[0.5em]">
              {[1.2, 1.9, 1.6, 2.6, 3.2, 4.4].map((height, index) => (
                <span
                  key={index}
                  className="flex-1 rounded-t-[0.3em] bg-navy transition-[height] duration-700"
                  style={{ height: `${step === 0 ? height * 0.6 : height}em` }}
                />
              ))}
            </span>
          </div>
        </div>
      </div>
    </SceneFrame>
  );
}
