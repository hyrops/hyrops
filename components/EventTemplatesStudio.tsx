"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  Calendar,
  Check,
  Eye,
  Heart,
  MapPin,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import {
  eventFilterCategories,
  eventPackages,
  eventTemplates,
  type EventTemplate,
} from "@/lib/eventTemplatesData";
import { buildWhatsAppUrl } from "@/config/contactConfig";
import { WhatsAppIcon } from "@/components/WhatsAppButton";

interface EventTemplatesStudioProps {
  compact?: boolean;
  limit?: number;
}

export default function EventTemplatesStudio({
  compact = false,
  limit,
}: EventTemplatesStudioProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeTemplate, setActiveTemplate] = useState<EventTemplate | null>(null);

  // Interactive preview state (client-side only — never fakes payment or auto-publishing)
  const [customHosts, setCustomHosts] = useState("");
  const [customTitle, setCustomTitle] = useState("");
  const [customDate, setCustomDate] = useState("");
  const [customVenue, setCustomVenue] = useState("");
  const [customMessage, setCustomMessage] = useState("");
  const [selectedPkgId, setSelectedPkgId] = useState<"basic" | "premium" | "luxury">("premium");
  const [uploadedPhotoUrl, setUploadedPhotoUrl] = useState<string | null>(null);
  const [uploadedPhotoName, setUploadedPhotoName] = useState<string>("");

  const filtered =
    selectedCategory === "All"
      ? eventTemplates
      : eventTemplates.filter((t) => t.category === selectedCategory);

  const visible = limit ? filtered.slice(0, limit) : filtered;

  // Clean up object URL on unmount or change
  useEffect(() => {
    return () => {
      if (uploadedPhotoUrl) {
        URL.revokeObjectURL(uploadedPhotoUrl);
      }
    };
  }, [uploadedPhotoUrl]);

  // Escape key closes preview drawer
  useEffect(() => {
    if (!activeTemplate) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveTemplate(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [activeTemplate]);

  const openTemplatePreview = (tpl: EventTemplate) => {
    setActiveTemplate(tpl);
    setCustomHosts(tpl.sampleHosts);
    setCustomTitle(tpl.sampleTitle);
    setCustomDate(tpl.sampleDate);
    setCustomVenue(tpl.sampleVenue);
    setCustomMessage(tpl.sampleMessage);
    setSelectedPkgId(tpl.recommendedPackage.toLowerCase() as "basic" | "premium" | "luxury");
    if (uploadedPhotoUrl) {
      URL.revokeObjectURL(uploadedPhotoUrl);
      setUploadedPhotoUrl(null);
      setUploadedPhotoName("");
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (uploadedPhotoUrl) {
      URL.revokeObjectURL(uploadedPhotoUrl);
    }
    const url = URL.createObjectURL(file);
    setUploadedPhotoUrl(url);
    setUploadedPhotoName(file.name);
  };

  const selectedPkg =
    eventPackages.find((p) => p.id === selectedPkgId) ?? eventPackages[1];

  const getServiceParam = (category: EventTemplate["category"]) => {
    switch (category) {
      case "Weddings":
        return "Wedding Invitation Website";
      case "Engagements":
        return "Engagement Website";
      case "Baby Showers":
        return "Baby Shower Website";
      case "Birthdays":
      case "Anniversaries":
        return "Birthday / Anniversary Website";
      default:
        return "Custom Event Website";
    }
  };

  const whatsappMessage = activeTemplate
    ? [
        `Hi HYROPS, I'd like to create an Event Website using the "${activeTemplate.name}" template (${activeTemplate.category}).`,
        `Package: ${selectedPkg.name} (${selectedPkg.price})`,
        customHosts ? `Title/Names: ${customHosts}` : "",
        customDate ? `Date: ${customDate}` : "",
        customVenue ? `Venue: ${customVenue}` : "",
        uploadedPhotoName ? `Photo ready to share: ${uploadedPhotoName}` : "",
      ]
        .filter(Boolean)
        .join(" | ")
    : "";

  const contactHref = activeTemplate
    ? `/contact?service=${encodeURIComponent(getServiceParam(activeTemplate.category))}&template=${encodeURIComponent(
        activeTemplate.name
      )}&package=${encodeURIComponent(`${selectedPkg.name} (${selectedPkg.price})`)}`
    : "/contact?service=Custom+Event+Website";

  return (
    <div>
      {/* Filter tabs */}
      <div className="mb-8 flex flex-wrap items-center gap-2">
        {(compact
          ? eventFilterCategories.slice(0, 7)
          : eventFilterCategories
        ).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all whitespace-nowrap ${
              selectedCategory === cat
                ? "bg-[#632BDB] text-white shadow-sm shadow-[#632BDB]/25"
                : "border border-[#E6E3F2] bg-white text-[#5C5F7A] hover:border-[#632BDB]/40 hover:text-[#0F1021]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Template Grid */}
      <div className={`grid gap-6 ${compact ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-4"}`}>
        <AnimatePresence mode="popLayout">
          {visible.map((tpl) => (
            <motion.article
              layout
              key={tpl.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#E6E3F2] bg-white shadow-xs transition-all hover:border-[#632BDB]/40 hover:shadow-xl hover:shadow-[#632BDB]/[0.08]"
            >
              {/* Mobile mockup preview header */}
              <button
                type="button"
                onClick={() => openTemplatePreview(tpl)}
                className="relative flex items-center justify-center bg-gradient-to-br from-[#F4EEFF] via-[#FAF9FF] to-[#FBEAF9] px-5 pt-6 pb-5 border-b border-[#E6E3F2] text-left w-full"
              >
                <div
                  className="relative w-[178px] aspect-[9/15] overflow-hidden rounded-[1.5rem] border-[4px] border-[#09091B] shadow-xl shadow-[#09091B]/20 transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:scale-[1.03]"
                  style={{ backgroundColor: tpl.palette.bg }}
                >
                  <div className="h-[58%] w-full overflow-hidden">
                    <img
                      src={tpl.image}
                      alt={tpl.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className={`size-full object-cover ${tpl.imagePosition ?? "object-center"}`}
                    />
                  </div>
                  <div
                    className="flex h-[42%] flex-col items-center justify-center px-3 text-center"
                    style={{ backgroundColor: tpl.palette.bg, color: tpl.palette.text }}
                  >
                    <p
                      className="text-[7px] font-semibold uppercase tracking-[0.18em]"
                      style={{ color: tpl.palette.accent }}
                    >
                      {tpl.category}
                    </p>
                    <p className="mt-1 font-display text-[11px] font-bold leading-tight">
                      {tpl.sampleHosts}
                    </p>
                    <p
                      className="mt-1 text-[7.5px] leading-snug line-clamp-2"
                      style={{ color: tpl.palette.muted }}
                    >
                      {tpl.sampleDate.split(" · ")[0]}
                    </p>
                    <span
                      className="mt-2 inline-block h-0.5 w-8 rounded-full"
                      style={{ backgroundColor: tpl.palette.accent }}
                    />
                  </div>
                </div>
              </button>

              <div className="flex flex-1 flex-col p-5">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#632BDB]">
                  {tpl.category} · {tpl.styleTag}
                </p>
                <h3 className="mt-1.5 font-display text-lg font-bold text-[#0F1021]">
                  {tpl.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5C5F7A] flex-1">
                  {tpl.description}
                </p>

                <div className="mt-4 pt-3.5 border-t border-[#E6E3F2] flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[#0F1021] tabular-nums">
                    From ₹999
                  </span>
                  <button
                    type="button"
                    onClick={() => openTemplatePreview(tpl)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#09091B] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#632BDB]"
                  >
                    <Eye className="size-3.5" aria-hidden="true" />
                    <span>Preview &amp; Try</span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>

      {/* Interactive Preview & Customize Modal */}
      <AnimatePresence>
        {activeTemplate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#09091B]/72 p-3 sm:p-6 backdrop-blur-md"
            onClick={() => setActiveTemplate(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="event-preview-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-[2rem] border border-white/15 bg-white shadow-2xl"
            >
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between border-b border-[#E6E3F2] bg-[#FAF9FF] px-5 py-4 sm:px-7">
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#632BDB]">
                    Interactive Preview · Demo Only (No Auto-Publish)
                  </p>
                  <h3
                    id="event-preview-title"
                    className="font-display text-lg font-bold text-[#0F1021]"
                  >
                    {activeTemplate.name} — {activeTemplate.category}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTemplate(null)}
                  aria-label="Close template preview"
                  className="inline-flex size-10 items-center justify-center rounded-xl border border-[#E6E3F2] bg-white text-[#0F1021] hover:bg-[#E8DFFF]/50 transition-colors"
                >
                  <X className="size-5" />
                </button>
              </div>

              {/* Body */}
              <div className="grid flex-1 overflow-y-auto lg:grid-cols-12">
                {/* Live Mobile Mockup */}
                <div className="lg:col-span-5 flex flex-col items-center justify-center bg-gradient-to-br from-[#F1EBFF] via-[#FAF9FF] to-[#FCEAF8] p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-[#E6E3F2]">
                  <div
                    className="w-full max-w-[290px] overflow-hidden rounded-[2.2rem] border-[7px] border-[#09091B] shadow-2xl shadow-[#09091B]/25"
                    style={{ backgroundColor: activeTemplate.palette.bg }}
                  >
                    {/* Phone notch bar */}
                    <div className="flex items-center justify-center bg-[#09091B] py-1.5">
                      <span className="h-1.5 w-14 rounded-full bg-white/20" />
                    </div>
                    <div className="max-h-[470px] overflow-y-auto">
                      <div className="aspect-[4/3] w-full overflow-hidden">
                        <img
                          src={uploadedPhotoUrl ?? activeTemplate.image}
                          alt={
                            uploadedPhotoUrl
                              ? "Your preview photo"
                              : activeTemplate.imageAlt
                          }
                          className={`size-full object-cover ${
                            uploadedPhotoUrl
                              ? "object-center"
                              : activeTemplate.imagePosition ?? "object-center"
                          }`}
                        />
                      </div>

                      <div
                        className="px-5 py-6 text-center"
                        style={{
                          backgroundColor: activeTemplate.palette.bg,
                          color: activeTemplate.palette.text,
                        }}
                      >
                        <p
                          className="text-[10px] font-semibold uppercase tracking-[0.2em]"
                          style={{ color: activeTemplate.palette.accent }}
                        >
                          {activeTemplate.category}
                        </p>
                        <p
                          className="mt-2 text-xs font-medium"
                          style={{ color: activeTemplate.palette.muted }}
                        >
                          {customTitle || activeTemplate.sampleTitle}
                        </p>
                        <h4 className="mt-1 font-display text-2xl font-extrabold tracking-tight leading-tight">
                          {customHosts || activeTemplate.sampleHosts}
                        </h4>

                        <div
                          className="mx-auto my-4 h-px w-12"
                          style={{ backgroundColor: activeTemplate.palette.accent }}
                        />

                        <p
                          className="text-xs leading-relaxed"
                          style={{ color: activeTemplate.palette.muted }}
                        >
                          {customMessage || activeTemplate.sampleMessage}
                        </p>

                        <div
                          className="mt-5 space-y-2.5 rounded-2xl border p-4 text-left text-xs"
                          style={{
                            backgroundColor: activeTemplate.palette.surface,
                            borderColor: activeTemplate.palette.border,
                          }}
                        >
                          <div className="flex items-start gap-2.5">
                            <Calendar
                              className="size-4 shrink-0 mt-0.5"
                              style={{ color: activeTemplate.palette.accent }}
                              aria-hidden="true"
                            />
                            <div>
                              <span className="block font-semibold">Date &amp; Time</span>
                              <span style={{ color: activeTemplate.palette.muted }}>
                                {customDate || activeTemplate.sampleDate}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-start gap-2.5">
                            <MapPin
                              className="size-4 shrink-0 mt-0.5"
                              style={{ color: activeTemplate.palette.accent }}
                              aria-hidden="true"
                            />
                            <div>
                              <span className="block font-semibold">Venue</span>
                              <span style={{ color: activeTemplate.palette.muted }}>
                                {customVenue || activeTemplate.sampleVenue}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div
                          className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-semibold text-white"
                          style={{ backgroundColor: activeTemplate.palette.accent }}
                        >
                          <Heart className="size-3.5" aria-hidden="true" />
                          <span>Open Directions &amp; RSVP</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="mt-3 text-[11px] text-[#5C5F7A] text-center">
                    Live preview updates instantaneously in your browser. Nothing is uploaded to a server.
                  </p>
                </div>

                {/* Customizer & Package Selector */}
                <div className="lg:col-span-7 p-5 sm:p-7 space-y-5">
                  <div>
                    <h4 className="font-display text-base font-bold text-[#0F1021]">
                      Customize Preview Details
                    </h4>
                    <p className="text-xs text-[#5C5F7A] mt-0.5">
                      Type your event details or test a photo locally before sending your enquiry to our design team.
                    </p>
                  </div>

                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="ev-hosts" className="block text-xs font-semibold text-[#0F1021]">
                        Names / Event Heading
                      </label>
                      <input
                        id="ev-hosts"
                        type="text"
                        value={customHosts}
                        onChange={(e) => setCustomHosts(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-[#E6E3F2] bg-white px-3 py-2 text-sm text-[#0F1021] outline-none focus:border-[#632BDB]"
                      />
                    </div>
                    <div>
                      <label htmlFor="ev-title" className="block text-xs font-semibold text-[#0F1021]">
                        Subtitle / Greeting
                      </label>
                      <input
                        id="ev-title"
                        type="text"
                        value={customTitle}
                        onChange={(e) => setCustomTitle(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-[#E6E3F2] bg-white px-3 py-2 text-sm text-[#0F1021] outline-none focus:border-[#632BDB]"
                      />
                    </div>
                    <div>
                      <label htmlFor="ev-date" className="block text-xs font-semibold text-[#0F1021]">
                        Date &amp; Time
                      </label>
                      <input
                        id="ev-date"
                        type="text"
                        value={customDate}
                        onChange={(e) => setCustomDate(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-[#E6E3F2] bg-white px-3 py-2 text-sm text-[#0F1021] outline-none focus:border-[#632BDB]"
                      />
                    </div>
                    <div>
                      <label htmlFor="ev-venue" className="block text-xs font-semibold text-[#0F1021]">
                        Venue &amp; City
                      </label>
                      <input
                        id="ev-venue"
                        type="text"
                        value={customVenue}
                        onChange={(e) => setCustomVenue(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-[#E6E3F2] bg-white px-3 py-2 text-sm text-[#0F1021] outline-none focus:border-[#632BDB]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="ev-message" className="block text-xs font-semibold text-[#0F1021]">
                      Invitation Message
                    </label>
                    <textarea
                      id="ev-message"
                      rows={2}
                      value={customMessage}
                      onChange={(e) => setCustomMessage(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#E6E3F2] bg-white px-3 py-2 text-sm text-[#0F1021] outline-none focus:border-[#632BDB] resize-none"
                    />
                  </div>

                  {/* Local photo preview */}
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-dashed border-[#CFC4EA] bg-[#FAF9FF] p-3.5">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#0F1021]">
                        Try Your Own Photo (Local Preview)
                      </p>
                      <p className="text-[11px] text-[#5C5F7A] truncate">
                        {uploadedPhotoName
                          ? `Showing: ${uploadedPhotoName}`
                          : "Previewed only on your device; send final photos via WhatsApp/email."}
                      </p>
                    </div>
                    <label className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-[#E6E3F2] bg-white px-3.5 py-2 text-xs font-semibold text-[#632BDB] hover:border-[#632BDB] transition-colors shrink-0">
                      <Upload className="size-3.5" aria-hidden="true" />
                      <span>Choose Photo</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        className="sr-only"
                      />
                    </label>
                  </div>

                  {/* Package selection */}
                  <div>
                    <p className="text-xs font-semibold text-[#0F1021] mb-2">
                      Choose Package
                    </p>
                    <div className="grid gap-2.5 sm:grid-cols-3">
                      {eventPackages.map((pkg) => {
                        const isSelected = pkg.id === selectedPkgId;
                        return (
                          <button
                            key={pkg.id}
                            type="button"
                            onClick={() => setSelectedPkgId(pkg.id)}
                            className={`rounded-2xl border p-3 text-left transition-all ${
                              isSelected
                                ? "border-[#632BDB] bg-[#632BDB]/[0.05] ring-1 ring-[#632BDB]/25"
                                : "border-[#E6E3F2] bg-white hover:border-[#632BDB]/40"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-1">
                              <span className="font-display text-sm font-bold text-[#0F1021]">
                                {pkg.name}
                              </span>
                              {isSelected && (
                                <Check className="size-4 text-[#632BDB]" aria-hidden="true" />
                              )}
                            </div>
                            <p className="mt-0.5 font-mono text-base font-bold text-[#632BDB] tabular-nums">
                              {pkg.price}
                            </p>
                            <p className="mt-0.5 text-[10px] text-[#5C5F7A]">
                              {pkg.hostingDuration}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Enquiry Actions */}
                  <div className="pt-2 border-t border-[#E6E3F2] flex flex-col sm:flex-row gap-3">
                    <a
                      href={buildWhatsAppUrl(whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#1FAF54] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#189446]"
                    >
                      <WhatsAppIcon className="size-4 shrink-0" />
                      <span>Enquire on WhatsApp</span>
                    </a>
                    <Link
                      href={contactHref}
                      onClick={() => setActiveTemplate(null)}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#632BDB] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#5220C2]"
                    >
                      <Sparkles className="size-4" aria-hidden="true" />
                      <span>Request This Design</span>
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>

                  <p className="text-[11px] text-[#5C5F7A]">
                    Final invitation sites are crafted, reviewed with you, and published by HYROPS after confirmation. No online payment is collected inside this preview.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
