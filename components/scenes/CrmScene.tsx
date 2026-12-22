"use client";

import React, { useId } from "react";
import { LayoutGroup, motion } from "motion/react";
import { Globe, PartyPopper, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppButton";
import SceneFrame from "./SceneFrame";
import { useSceneTicker } from "./useSceneTicker";

const leads = [
  { name: "Green Dental", need: "Website", icon: Globe, columns: [0, 0, 1, 1, 2, 2, 2, 2] },
  { name: "St. Mary's School", need: "Fee software", icon: Phone, columns: [0, 0, 0, 1, 1, 1, 2, 2] },
  { name: "Asha Textiles", need: "Billing", icon: WhatsAppIcon, columns: [-1, 0, 0, 0, 0, 1, 1, 2] },
];

const columns = [
  { title: "New lead", tone: "bg-sky" },
  { title: "Follow-up", tone: "bg-marigold" },
  { title: "Won", tone: "bg-coral" },
];

export default function CrmScene() {
  const ticker = useSceneTicker(8, 1200);
  const { step } = ticker;
  const groupId = useId();
  const won = leads.filter((lead) => lead.columns[step] === 2).length;

  return (
    <SceneFrame
      ticker={ticker}
      label="Demo animation: customer leads move across a CRM board from new lead, to follow-up, to won."
    >
      <div className="absolute inset-x-0 top-[1.5em] h-[27em] overflow-hidden rounded-[1.5em] bg-white p-[1.3em] text-navy shadow-2xl shadow-navy/25">
        <div className="flex items-center justify-between">
          <span className="font-display text-[1.5em] font-extrabold">Today&apos;s pipeline</span>
          <span className="rounded-full bg-navy px-[1em] py-[0.4em] text-[0.95em] font-bold text-white tabular-nums">
            {won} of {leads.length} won
          </span>
        </div>
        <LayoutGroup id={groupId}>
          <div className="mt-[1.2em] grid h-[20.5em] grid-cols-3 gap-[0.9em]">
            {columns.map((column, columnIndex) => (
              <div key={column.title} className="rounded-[1em] bg-background p-[0.7em]">
                <span
                  className={`block rounded-[0.6em] px-[0.7em] py-[0.4em] text-[0.95em] font-bold ${column.tone}`}
                >
                  {column.title}
                </span>
                <div className="mt-[0.7em] flex flex-col gap-[0.7em]">
                  {leads
                    .filter((lead) => lead.columns[step] === columnIndex)
                    .map((lead) => {
                      const Icon = lead.icon;
                      return (
                        <motion.div
                          key={lead.name}
                          layoutId={lead.name}
                          transition={{ type: "spring", stiffness: 190, damping: 21 }}
                          className="relative z-10 rounded-[0.8em] bg-white p-[0.8em] shadow-md shadow-navy/15"
                        >
                          <Icon className="size-[1.3em] text-brand" />
                          <span className="mt-[0.4em] block whitespace-nowrap text-[0.95em] font-bold">{lead.name}</span>
                          <span className="block text-[0.85em] text-muted">{lead.need}</span>
                        </motion.div>
                      );
                    })}
                </div>
              </div>
            ))}
          </div>
        </LayoutGroup>
      </div>
      <motion.div
        initial={{ scale: 0, rotate: -12 }}
        animate={step >= 4 ? { scale: 1, rotate: 3 } : { scale: 0, rotate: -12 }}
        transition={{ type: "spring", stiffness: 280, damping: 16 }}
        className="absolute bottom-[0.5em] right-[1em] flex items-center gap-[0.7em] rounded-[1.1em] bg-navy px-[1.2em] py-[0.9em] text-white shadow-xl shadow-navy/30"
      >
        <PartyPopper className="size-[1.6em] text-marigold" />
        <span className="text-[1.1em] font-bold">Green Dental said yes!</span>
      </motion.div>
    </SceneFrame>
  );
}
