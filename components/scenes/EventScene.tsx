"use client";

import React from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Heart, MapPin } from "lucide-react";
import FestiveParticles, { type ParticleKind } from "./FestiveParticles";
import Garland from "./Garland";
import SceneFrame from "./SceneFrame";
import { useSceneTicker } from "./useSceneTicker";

interface Celebration {
  tab: string;
  names: string;
  line: string;
  date: string;
  venue: string;
  image: string;
  position: string;
  stage: string;
  particles: ParticleKind;
  schedule: { time: string; title: string }[];
  replies: [string, string];
}

const celebrations: Celebration[] = [
  {
    tab: "Wedding",
    names: "Meera & Arjun",
    line: "are getting married",
    date: "Sunday, 14 February",
    venue: "Lakeside Convention Hall",
    image: "/images/event-wedding-hero.jpg",
    position: "50% 62%",
    stage: "bg-coral",
    particles: "petals",
    schedule: [
      { time: "10:30", title: "Muhurtham" },
      { time: "12:30", title: "Sadya" },
      { time: "18:00", title: "Reception" },
    ],
    replies: ["We're coming, all five!", "Saved the date!"],
  },
  {
    tab: "Engagement",
    names: "Anna & Joel",
    line: "said yes",
    date: "Saturday, 9 January",
    venue: "Rose Garden Hall",
    image: "/images/event-engagement.jpg",
    position: "45% 50%",
    stage: "bg-sky",
    particles: "petals",
    schedule: [
      { time: "16:00", title: "Welcome" },
      { time: "17:00", title: "Ring exchange" },
      { time: "19:00", title: "Dinner" },
    ],
    replies: ["Finally! So happy", "Count me in"],
  },
  {
    tab: "Birthday",
    names: "Diya turns 5",
    line: "and there will be cake",
    date: "Friday, 22 January",
    venue: "Our terrace",
    image: "/images/event-birthday-party.jpg",
    position: "50% 50%",
    stage: "bg-marigold",
    particles: "balloons",
    schedule: [
      { time: "16:00", title: "Games" },
      { time: "17:30", title: "Cake cutting" },
      { time: "18:30", title: "Dance party" },
    ],
    replies: ["Is there extra cake?", "Coming with gifts!"],
  },
  {
    tab: "Baby shower",
    names: "Baby Nair",
    line: "is on the way",
    date: "Sunday, 7 March",
    venue: "Nair family home",
    image: "/images/event-baby-shower.jpg",
    position: "40% 60%",
    stage: "bg-sky",
    particles: "balloons",
    schedule: [
      { time: "11:00", title: "Blessings" },
      { time: "12:00", title: "Guess the name" },
      { time: "13:00", title: "Lunch" },
    ],
    replies: ["Tiny socks are packed!", "See you Sunday"],
  },
  {
    tab: "Anniversary",
    names: "Leela & Thomas",
    line: "25 years together",
    date: "Saturday, 20 March",
    venue: "Riverside Terrace",
    image: "/images/event-anniversary.jpg",
    position: "38% 40%",
    stage: "bg-brand",
    particles: "confetti",
    schedule: [
      { time: "18:00", title: "Old photos" },
      { time: "19:00", title: "The toast" },
      { time: "20:00", title: "Dinner" },
    ],
    replies: ["Still the cutest couple", "Bringing old photos!"],
  },
  {
    tab: "Housewarming",
    names: "The Menon home",
    line: "opens its doors",
    date: "Monday, 5 April",
    venue: "Our new address",
    image: "/images/event-housewarming-ceremony.jpg",
    position: "55% 55%",
    stage: "bg-marigold",
    particles: "petals",
    schedule: [
      { time: "07:15", title: "Lamp lighting" },
      { time: "08:30", title: "Breakfast" },
      { time: "11:00", title: "House tour" },
    ],
    replies: ["Can't wait for the tour", "See you at 7!"],
  },
];

const pop = { type: "spring", stiffness: 260, damping: 22 } as const;

export default function EventScene({ showPicker = false }: { showPicker?: boolean }) {
  const ticker = useSceneTicker(10, 1050);
  const { step } = ticker;
  const activeIndex = ticker.loop % celebrations.length;
  const event = celebrations[activeIndex];
  const cardOut = step >= 1;
  const activeSchedule = Math.min(step - 5, 2);

  return (
    <div>
      {showPicker && (
        <div role="group" aria-label="Choose a celebration" className="mb-5 flex flex-wrap gap-2">
          {celebrations.map((item, index) => (
            <button
              key={item.tab}
              type="button"
              aria-pressed={index === activeIndex}
              onClick={() => ticker.goToLoop(index)}
              className={`min-h-11 rounded-full px-4 text-sm font-bold transition-colors ${
                index === activeIndex
                  ? "bg-marigold text-navy"
                  : "bg-navy-surface text-white hover:bg-brand"
              }`}
            >
              {item.tab}
            </button>
          ))}
        </div>
      )}

      <SceneFrame
        ticker={ticker}
        canvasClassName="aspect-square"
        label={`Demo animation: a ${event.tab.toLowerCase()} invitation opens from its envelope, shows the day's programme, and collects replies from guests.`}
      >
        <div
          className={`absolute inset-0 overflow-hidden rounded-[2em] transition-colors duration-700 ${event.stage}`}
        >
          <Garland />
          <FestiveParticles kind={event.particles} />

          <AnimatePresence mode="wait">
            <motion.div
              key={event.tab}
              exit={{ y: "44em", rotate: 8 }}
              transition={{ duration: 0.4, ease: "easeIn" }}
              className="absolute inset-0"
            >
              <motion.div
                initial={{ y: "4em", scale: 0.8 }}
                animate={step >= 2 ? { y: "24em", scale: 0.9 } : { y: 0, scale: 1 }}
                transition={pop}
                className="absolute left-[6em] top-[13em] h-[18em] w-[28em]"
              >
                <div className="absolute inset-0 rounded-[1em] bg-ice" />
                <motion.div
                  initial={{ rotateX: 0 }}
                  animate={{ rotateX: cardOut ? 180 : 0 }}
                  transition={{ duration: 0.5 }}
                  style={{
                    transformOrigin: "top",
                    clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                    zIndex: cardOut ? 0 : 3,
                  }}
                  className="absolute inset-x-0 top-0 h-[11em] bg-white"
                />
                <div
                  className="absolute inset-0 z-[2] rounded-[1em] bg-background"
                  style={{ clipPath: "polygon(0 0, 50% 58%, 100% 0, 100% 100%, 0 100%)" }}
                />
                <motion.span
                  animate={{ scale: cardOut ? 0 : 1 }}
                  className="absolute left-1/2 top-[8.4em] z-[4] -ml-[2em] flex size-[4em] items-center justify-center rounded-full bg-brand text-white"
                >
                  <Heart className="size-[1.9em] fill-current" />
                </motion.span>
              </motion.div>

              <motion.div
                initial={{ y: "30em", scale: 0.7, opacity: 0 }}
                animate={
                  step >= 2
                    ? { y: 0, scale: 1, opacity: 1 }
                    : { y: "14em", scale: 0.7, opacity: 0 }
                }
                transition={pop}
                className="absolute left-[11em] top-[4em] z-[5] h-[34em] w-[18em] overflow-hidden rounded-[2em] border-[0.5em] border-navy bg-white text-navy shadow-2xl shadow-navy/40"
              >
                <div className="h-[15em] overflow-hidden">
                  <img
                    src={event.image}
                    alt=""
                    className="scene-loop animate-zoom size-full object-cover"
                    style={{ objectPosition: event.position }}
                  />
                </div>
                <div className="px-[1.2em] pt-[1em] text-center">
                  <motion.p
                    initial={{ opacity: 0, y: "1em" }}
                    animate={step >= 3 ? { opacity: 1, y: 0 } : { opacity: 0, y: "1em" }}
                    transition={pop}
                  >
                    <span className="block font-display text-[1.75em] font-extrabold leading-[1.05]">
                      {event.names}
                    </span>
                    <span className="mt-[0.2em] block text-[1em] font-semibold text-brand">
                      {event.line}
                    </span>
                  </motion.p>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: step >= 4 ? 1 : 0 }}
                    className="mt-[0.6em] text-[0.85em] font-semibold"
                  >
                    {event.date}
                    <span className="mt-[0.2em] flex items-center justify-center gap-[0.3em] text-muted">
                      <MapPin className="size-[1em]" />
                      {event.venue}
                    </span>
                  </motion.p>
                </div>
                <div className="mt-[0.8em] flex flex-col gap-[0.4em] px-[1em]">
                  {event.schedule.map((item, index) => {
                    const happening = activeSchedule === index;
                    const done = activeSchedule > index;
                    return (
                      <motion.div
                        key={item.title}
                        initial={{ x: "20em" }}
                        animate={{ x: step >= 4 ? 0 : "20em" }}
                        transition={{ ...pop, delay: index * 0.1 }}
                        className={`flex h-[2.3em] items-center justify-between rounded-[0.7em] px-[0.8em] transition-colors duration-300 ${
                          happening ? "bg-marigold" : "bg-ice"
                        }`}
                      >
                        <span className="text-[0.9em] font-bold">{item.title}</span>
                        <span className="flex items-center text-[0.8em] font-semibold">
                          {done ? <Check className="size-[1.3em]" /> : happening ? "Now" : item.time}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>

              {event.replies.map((reply, index) => (
                <motion.div
                  key={reply}
                  initial={{ scale: 0 }}
                  animate={{ scale: step >= 6 + index * 2 ? 1 : 0 }}
                  transition={pop}
                  className={`absolute z-[6] w-[10.5em] rounded-[1.2em] bg-white px-[1em] py-[0.8em] text-navy shadow-xl shadow-navy/25 ${
                    index === 0
                      ? "left-[1.5em] top-[17em] origin-bottom-right rounded-br-none"
                      : "right-[1.5em] top-[24em] origin-bottom-left rounded-bl-none"
                  }`}
                >
                  <span className="block text-[1em] font-bold leading-[1.2]">{reply}</span>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </SceneFrame>
    </div>
  );
}
