"use client";

import React from "react";
import { AnimatePresence, motion } from "motion/react";
import { Bell, Check, ChevronLeft, Home, Search, ShoppingBag, User } from "lucide-react";
import SceneFrame from "./SceneFrame";
import { useSceneTicker } from "./useSceneTicker";

const products = [
  { name: "Botanical serum", price: "₹890", image: "/images/product-natural-cosmetics.jpg" },
  { name: "Kerala spices", price: "₹340", image: "/images/product-kerala-spices.jpg" },
  { name: "Cotton tunic", price: "₹1,290", image: "/images/product-fashion-kurta.jpg" },
  { name: "Fresh basket", price: "₹499", image: "/images/product-fresh-grocery.jpg" },
];

const taps: Record<number, { left: string; top: string }> = {
  1: { left: "17em", top: "13em" },
  3: { left: "20em", top: "26.5em" },
  5: { left: "20em", top: "26.5em" },
};

const slide = { type: "spring", stiffness: 300, damping: 30 } as const;

export default function AppScene() {
  const ticker = useSceneTicker(8, 1200);
  const { step } = ticker;
  const picked = products[ticker.loop % products.length];
  const screen = step < 2 ? "list" : step < 4 ? "detail" : step < 6 ? "pay" : "done";

  return (
    <SceneFrame
      ticker={ticker}
      label="Demo animation: a shopper opens a mobile app, picks a product, pays by UPI and gets an order notification."
    >
      <div className="absolute left-[12em] top-[0.5em] h-[31em] w-[16em] overflow-hidden rounded-[2.4em] border-[0.55em] border-navy bg-white text-navy shadow-2xl shadow-navy/35 ring-[0.12em] ring-white/30">
        <span className="absolute left-1/2 top-[0.5em] z-10 -ml-[2.2em] h-[1em] w-[4.4em] rounded-full bg-navy" />
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            key={screen}
            initial={{ x: "16em" }}
            animate={{ x: 0 }}
            exit={{ x: "-16em" }}
            transition={slide}
            className="absolute inset-0 bg-white pt-[2.2em]"
          >
            {screen === "list" && (
              <div className="px-[0.9em]">
                <p className="text-[1.4em] font-extrabold font-display">Good morning!</p>
                <div className="mt-[0.6em] flex items-center gap-[0.5em] rounded-full bg-ice px-[0.9em] py-[0.5em]">
                  <Search className="size-[1em]" />
                  <span className="text-[0.85em] font-medium">Search the shop</span>
                </div>
                <div className="mt-[0.8em] grid grid-cols-2 gap-[0.7em]">
                  {products.map((product) => (
                    <div
                      key={product.name}
                      className={`overflow-hidden rounded-[0.9em] bg-background transition-transform duration-200 ${
                        step === 1 && product === picked ? "scale-95 ring-[0.2em] ring-brand" : ""
                      }`}
                    >
                      <img src={product.image} alt="" className="h-[5.4em] w-full object-cover" />
                      <span className="block px-[0.6em] pt-[0.4em] text-[0.75em] font-semibold">{product.name}</span>
                      <span className="block px-[0.6em] pb-[0.5em] text-[0.8em] font-bold text-brand">{product.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {screen === "detail" && (
              <div>
                <img src={picked.image} alt="" className="h-[14em] w-full object-cover" />
                <span className="absolute left-[0.9em] top-[2.4em] flex size-[2em] items-center justify-center rounded-full bg-white">
                  <ChevronLeft className="size-[1.2em]" />
                </span>
                <div className="px-[1.1em] pt-[1em]">
                  <p className="font-display text-[1.5em] font-extrabold leading-none">{picked.name}</p>
                  <p className="mt-[0.4em] text-[1.3em] font-bold text-brand">{picked.price}</p>
                </div>
                <motion.span
                  animate={{ scale: step === 3 ? [1, 0.9, 1] : 1 }}
                  className="absolute bottom-[3.8em] left-[1.1em] right-[1.1em] rounded-full bg-brand py-[0.8em] text-center text-[1em] font-bold text-white"
                >
                  {step === 3 ? "Added!" : "Add to cart"}
                </motion.span>
              </div>
            )}

            {screen === "pay" && (
              <div className="px-[1.1em]">
                <p className="font-display text-[1.5em] font-extrabold">Checkout</p>
                <div className="mt-[1em] flex items-center gap-[0.8em] rounded-[1em] bg-background p-[0.7em]">
                  <img src={picked.image} alt="" className="size-[3.6em] rounded-[0.7em] object-cover" />
                  <span>
                    <span className="block text-[0.9em] font-semibold">{picked.name}</span>
                    <span className="block text-[1em] font-bold text-brand">{picked.price}</span>
                  </span>
                </div>
                {["UPI", "Card", "Cash on delivery"].map((method, index) => (
                  <div
                    key={method}
                    className={`mt-[0.7em] flex items-center justify-between rounded-[0.8em] px-[0.9em] py-[0.7em] ${
                      index === 0 ? "bg-marigold" : "bg-ice"
                    }`}
                  >
                    <span className="text-[0.95em] font-bold">{method}</span>
                    {index === 0 && <Check className="size-[1.1em]" />}
                  </div>
                ))}
                <span className="absolute bottom-[3.8em] left-[1.1em] right-[1.1em] rounded-full bg-navy py-[0.8em] text-center text-[1em] font-bold text-white">
                  {step === 5 ? "Paying…" : `Pay ${picked.price}`}
                </span>
              </div>
            )}

            {screen === "done" && (
              <div className="flex h-full flex-col items-center justify-center gap-[1em] bg-sky pb-[4em] text-center">
                <motion.span
                  initial={{ scale: 0, rotate: -90 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.2 }}
                  className="flex size-[6em] items-center justify-center rounded-full bg-white text-brand"
                >
                  <Check className="size-[3.4em] stroke-[3]" />
                </motion.span>
                <p className="px-[0.5em] font-display text-[1.6em] font-extrabold leading-[1.1]">Order placed. That was easy!</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-x-0 bottom-0 z-10 flex h-[3em] items-center justify-around bg-white">
          <Home className="size-[1.3em] text-brand" />
          <Search className="size-[1.3em]" />
          <span className="relative">
            <ShoppingBag className="size-[1.3em]" />
            <motion.span
              animate={{ scale: step >= 3 && step < 6 ? 1 : 0 }}
              className="absolute -right-[0.4em] -top-[0.4em] size-[0.8em] rounded-full bg-coral"
            />
          </span>
          <User className="size-[1.3em]" />
        </div>
      </div>

      <AnimatePresence>
        {taps[step] && (
          <motion.span
            key={step}
            initial={{ scale: 0, opacity: 0.8 }}
            animate={{ scale: 1.6, opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute -ml-[1.5em] -mt-[1.5em] size-[3em] rounded-full bg-brand"
            style={taps[step]}
          />
        )}
      </AnimatePresence>

      <motion.div
        initial={{ x: "4em", scale: 0 }}
        animate={step >= 6 ? { x: 0, scale: 1 } : { x: "4em", scale: 0 }}
        transition={slide}
        className="absolute right-0 top-[5em] flex items-center gap-[0.7em] rounded-[1.1em] bg-white px-[1em] py-[0.8em] text-navy shadow-xl shadow-navy/25"
      >
        <Bell className="size-[1.6em] text-brand" />
        <span>
          <span className="block text-[1em] font-bold">Order packed</span>
          <span className="block text-[0.85em]">Arriving by 6 PM</span>
        </span>
      </motion.div>
      <motion.div
        animate={{ y: step % 2 ? "-0.6em" : 0 }}
        transition={{ duration: 1.1, ease: "easeInOut" }}
        className="absolute left-0 top-[19em] rounded-[1.1em] bg-marigold px-[1.1em] py-[0.8em] text-navy"
      >
        <span className="block font-display text-[1.2em] font-extrabold">Android</span>
        <span className="block font-display text-[1.2em] font-extrabold">+ iOS</span>
      </motion.div>
    </SceneFrame>
  );
}
