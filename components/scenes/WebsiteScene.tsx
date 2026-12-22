"use client";

import React from "react";
import { AnimatePresence, motion } from "motion/react";
import { Lock, MousePointer2, ShoppingCart } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppButton";
import SceneFrame from "./SceneFrame";
import { useSceneTicker } from "./useSceneTicker";

interface Business {
  tab: string;
  name: string;
  url: string;
  headline: string;
  action: string;
  image: string;
  accent: string;
  accentText: string;
  products: { name: string; price: string; position: string; zoom: number }[];
}

const businesses: Business[] = [
  {
    tab: "Bakery",
    name: "Your Bakery",
    url: "yourbakery.in",
    headline: "Fresh from the oven by 7 AM",
    action: "Order a cake",
    image: "/images/product-bakery-cakes.jpg",
    accent: "bg-coral",
    accentText: "text-navy",
    products: [
      { name: "Croissants", price: "₹120", position: "26% 78%", zoom: 2.3 },
      { name: "Berry cake", price: "₹950", position: "48% 36%", zoom: 2.6 },
      { name: "Sourdough", price: "₹220", position: "96% 66%", zoom: 2.2 },
    ],
  },
  {
    tab: "Supermarket",
    name: "Your Mart",
    url: "yourmart.in",
    headline: "Groceries at your gate today",
    action: "Start shopping",
    image: "/images/demo-supermarket.jpg",
    accent: "bg-sky",
    accentText: "text-navy",
    products: [
      { name: "Vegetables", price: "₹180", position: "20% 60%", zoom: 2 },
      { name: "Farm milk", price: "₹68", position: "46% 56%", zoom: 2.6 },
      { name: "Olive oil", price: "₹640", position: "86% 56%", zoom: 2.6 },
    ],
  },
  {
    tab: "Restaurant",
    name: "Your Restaurant",
    url: "yourrestaurant.in",
    headline: "Tonight's table is waiting",
    action: "Book a table",
    image: "/images/demo-restaurant.jpg",
    accent: "bg-marigold",
    accentText: "text-navy",
    products: [
      { name: "Veg curry", price: "₹190", position: "51% 44%", zoom: 3 },
      { name: "Masala dosa", price: "₹110", position: "84% 58%", zoom: 2.8 },
      { name: "Lemon rice", price: "₹130", position: "52% 88%", zoom: 2.8 },
    ],
  },
  {
    tab: "Boutique",
    name: "Your Boutique",
    url: "yourboutique.in",
    headline: "Handloom, made to be worn",
    action: "See the collection",
    image: "/images/product-fashion-kurta.jpg",
    accent: "bg-brand",
    accentText: "text-white",
    products: [
      { name: "Cotton tunic", price: "₹1,290", position: "62% 22%", zoom: 2.4 },
      { name: "Indigo weave", price: "₹1,450", position: "66% 48%", zoom: 2.6 },
      { name: "Stripe set", price: "₹990", position: "58% 62%", zoom: 2.4 },
    ],
  },
];

const cursorPath = [
  { left: "30em", top: "24em" },
  { left: "22em", top: "6em" },
  { left: "28em", top: "13em" },
  { left: "9em", top: "11em" },
  { left: "14em", top: "24em" },
  { left: "8em", top: "15.2em" },
  { left: "8em", top: "15.2em" },
  { left: "8em", top: "15.2em" },
];

const pop = { type: "spring", stiffness: 320, damping: 22 } as const;

export default function WebsiteScene({ showPicker = false }: { showPicker?: boolean }) {
  const ticker = useSceneTicker(8, 1000);
  const { step } = ticker;
  const activeIndex = ticker.loop % businesses.length;
  const business = businesses[activeIndex];

  return (
    <div>
      {showPicker && (
        <div role="group" aria-label="Choose a business type" className="mb-5 flex flex-wrap gap-2">
          {businesses.map((item, index) => (
            <button
              key={item.tab}
              type="button"
              aria-pressed={index === activeIndex}
              onClick={() => ticker.goToLoop(index)}
              className={`min-h-11 rounded-full px-4 text-sm font-bold transition-colors ${
                index === activeIndex
                  ? "bg-navy text-white"
                  : "bg-ice text-navy hover:bg-sky"
              }`}
            >
              {item.tab}
            </button>
          ))}
        </div>
      )}

      <SceneFrame
        ticker={ticker}
        label={`Demo animation: a ${business.tab.toLowerCase()} website is built piece by piece, then receives its first WhatsApp order.`}
      >
        <div className="absolute left-0 top-[1em] h-[28em] w-[36em] overflow-hidden rounded-[1.3em] bg-white text-navy shadow-2xl shadow-navy/25">
          <div className="flex h-[2.8em] items-center gap-[0.5em] bg-ice px-[1.1em]">
            <span className="size-[0.7em] rounded-full bg-coral" />
            <span className="size-[0.7em] rounded-full bg-marigold" />
            <span className="size-[0.7em] rounded-full bg-sky" />
            <span className="ml-[1em] flex h-[1.7em] w-[18em] items-center gap-[0.5em] rounded-full bg-white px-[0.8em]">
              <Lock className="size-[0.8em] shrink-0 text-whatsapp" />
              <span
                key={business.url}
                className="animate-type overflow-hidden whitespace-nowrap text-[0.85em] font-semibold"
              >
                {business.url}
              </span>
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={business.tab}
              exit={{ opacity: 0, y: "-1em" }}
              transition={{ duration: 0.25 }}
              className="relative h-[25.2em] overflow-hidden"
            >
              <motion.div
                initial={{ y: "-3em" }}
                animate={{ y: step >= 1 ? 0 : "-3em" }}
                transition={pop}
                className="flex h-[2.8em] items-center justify-between px-[1.4em]"
              >
                <span className="font-display text-[1.15em] font-extrabold">{business.name}</span>
                <span className="flex items-center gap-[1.2em] text-[0.8em] font-semibold">
                  <span>Home</span>
                  <span>Shop</span>
                  <span>Visit us</span>
                  <span className="relative">
                    <ShoppingCart className="size-[1.4em]" />
                    <motion.span
                      animate={{ scale: step >= 6 ? 1 : 0 }}
                      className={`absolute -right-[0.7em] -top-[0.7em] flex size-[1.2em] items-center justify-center rounded-full text-[0.8em] font-bold ${business.accent} ${business.accentText}`}
                    >
                      1
                    </motion.span>
                  </span>
                </span>
              </motion.div>

              <motion.div
                initial={{ clipPath: "inset(0 100% 0 0 round 0.9em)" }}
                animate={{
                  clipPath:
                    step >= 2 ? "inset(0 0% 0 0 round 0.9em)" : "inset(0 100% 0 0 round 0.9em)",
                }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="relative mx-[1em] h-[11.4em]"
              >
                <img src={business.image} alt="" className="size-full object-cover" />
                <span className="absolute inset-y-0 left-0 w-[17em] bg-navy/85" />
                <motion.span
                  initial={{ opacity: 0, x: "-1.5em" }}
                  animate={step >= 3 ? { opacity: 1, x: 0 } : { opacity: 0, x: "-1.5em" }}
                  transition={pop}
                  className="absolute left-[1.3em] top-[1.6em] w-[14em] text-white"
                >
                  <span className="block font-display text-[1.7em] font-extrabold leading-[1.08]">
                    {business.headline}
                  </span>
                </motion.span>
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: step < 3 ? 0 : step === 5 ? 0.88 : 1 }}
                  transition={pop}
                  className={`absolute bottom-[1.2em] left-[1.3em] rounded-full px-[1.1em] py-[0.5em] text-[0.95em] font-bold ${business.accent} ${business.accentText}`}
                >
                  {business.action}
                </motion.span>
              </motion.div>

              <div className="mt-[1em] flex gap-[1em] px-[1em]">
                {business.products.map((product, index) => (
                  <motion.div
                    key={product.name}
                    initial={{ y: "12em", rotate: 8 }}
                    animate={step >= 4 ? { y: 0, rotate: 0 } : { y: "12em", rotate: 8 }}
                    transition={{ ...pop, delay: index * 0.1 }}
                    className="h-[9em] flex-1 overflow-hidden rounded-[0.8em] bg-background"
                  >
                    <div className="h-[5.8em] overflow-hidden">
                      <img
                        src={business.image}
                        alt=""
                        className="size-full object-cover"
                        style={{
                          objectPosition: product.position,
                          transformOrigin: product.position,
                          transform: `scale(${product.zoom})`,
                        }}
                      />
                    </div>
                    <div className="relative flex items-center justify-between bg-background px-[0.8em] py-[0.7em]">
                      <span className="text-[0.85em] font-semibold">{product.name}</span>
                      <span className="text-[0.85em] font-bold text-brand">{product.price}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <motion.div
          initial={{ y: "4em", rotate: 14, opacity: 0 }}
          animate={
            step >= 4 ? { y: 0, rotate: 4, opacity: 1 } : { y: "4em", rotate: 14, opacity: 0 }
          }
          transition={{ ...pop, delay: 0.25 }}
          className="absolute bottom-0 right-0 h-[18em] w-[9.4em] overflow-hidden rounded-[1.5em] border-[0.45em] border-navy bg-white shadow-2xl shadow-navy/30"
        >
          <img src={business.image} alt="" className="h-[7.5em] w-full object-cover" />
          <span className="block px-[0.8em] pt-[0.8em] font-display text-[1em] font-extrabold leading-[1.1] text-navy">
            {business.headline}
          </span>
          <span
            className={`mx-[0.8em] mt-[0.8em] block rounded-full py-[0.5em] text-center text-[0.8em] font-bold ${business.accent} ${business.accentText}`}
          >
            {business.action}
          </span>
        </motion.div>

        <motion.div
          initial={{ y: "-6em", opacity: 0 }}
          animate={step >= 6 ? { y: 0, opacity: 1 } : { y: "-6em", opacity: 0 }}
          transition={pop}
          className="absolute right-0 top-[3em] flex items-center gap-[0.8em] rounded-[1em] bg-whatsapp px-[1.1em] py-[0.8em] text-white shadow-xl shadow-navy/25"
        >
          <WhatsAppIcon className="size-[1.9em]" />
          <span>
            <span className="block text-[1em] font-bold">New order!</span>
            <span className="block text-[0.85em]">
              {business.products[1].name}, {business.products[1].price}
            </span>
          </span>
        </motion.div>

        <motion.div
          initial={cursorPath[0]}
          animate={{ ...cursorPath[step], scale: step === 5 ? 0.75 : 1 }}
          transition={{ duration: 0.55, ease: "easeInOut" }}
          className="absolute"
        >
          <MousePointer2 className="size-[2.2em] fill-navy text-white" />
        </motion.div>
      </SceneFrame>
    </div>
  );
}
