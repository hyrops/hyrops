"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  CheckCircle2,
  ArrowRight,
  Loader2,
  Sparkles,
  X,
  AlertCircle,
  Building2,
  Mail,
  Phone,
  User,
  HelpCircle,
  DollarSign,
  Send,
} from "lucide-react";
import { contactConfig } from "@/config/contactConfig";

export interface FormDataState {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  message: string;
}

export interface FormErrorsState {
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  service?: string;
  budget?: string;
  message?: string;
}

export default function ContactForm() {
  const [formData, setFormData] = useState<FormDataState>({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: "",
    budget: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrorsState>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [showToast, setShowToast] = useState(false);
  const [submissionLocked, setSubmissionLocked] = useState(false);

  // Field validation helper
  const validateField = (name: keyof FormDataState, value: string): string => {
    switch (name) {
      case "name":
        if (!value.trim()) return "Full name is required.";
        if (value.trim().length < 2) return "Name must be at least 2 characters.";
        return "";
      case "company":
        if (!value.trim()) return "Company name is required for enterprise inquiries.";
        return "";
      case "email":
        if (!value.trim()) return "Work email is required.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()))
          return "Please enter a valid email address (e.g., name@company.com).";
        return "";
      case "phone":
        if (!value.trim()) return "Phone number is required.";
        if (value.trim().length < 7) return "Please enter a valid phone number.";
        return "";
      case "service":
        if (!value.trim()) return "Please select a service interested in.";
        return "";
      case "message":
        if (!value.trim()) return "Please enter your message or project requirements.";
        if (value.trim().length < 10)
          return "Message must be at least 10 characters long.";
        return "";
      default:
        return "";
    }
  };

  const validateAll = (): boolean => {
    const newErrors: FormErrorsState = {
      name: validateField("name", formData.name),
      company: validateField("company", formData.company),
      email: validateField("email", formData.email),
      phone: validateField("phone", formData.phone),
      service: validateField("service", formData.service),
      message: validateField("message", formData.message),
    };

    setErrors(newErrors);
    return !Object.values(newErrors).some((err) => Boolean(err));
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (apiError) setApiError(null);

    // Validate if touched
    if (touched[name]) {
      const fieldError = validateField(name as keyof FormDataState, value);
      setErrors((prev) => ({
        ...prev,
        [name]: fieldError,
      }));
    }
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const fieldError = validateField(name as keyof FormDataState, value);
    setErrors((prev) => ({
      ...prev,
      [name]: fieldError,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Prevent duplicate submissions
    if (submissionLocked || isSubmitting) return;

    // Mark all fields touched
    setTouched({
      name: true,
      company: true,
      email: true,
      phone: true,
      service: true,
      message: true,
    });

    if (!validateAll()) {
      return;
    }

    setIsSubmitting(true);
    setApiError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const contentType = response.headers.get("content-type") || "";
      let data: { success?: boolean; error?: string; message?: string } = {};

      if (contentType.includes("application/json")) {
        data = await response.json();
      } else {
        const text = await response.text();
        console.error("Non-JSON API response from /api/contact:", response.status, text);
        throw new Error(
          `Unable to complete request (HTTP ${response.status}). Please email info@hyrops.com directly.`
        );
      }

      if (!response.ok || !data.success) {
        throw new Error(
          data.error || "Failed to send message. Please try again or contact info@hyrops.com."
        );
      }

      setIsSubmitting(false);
      setIsSubmitted(true);
      setSubmissionLocked(true);
      setShowToast(true);

      // Auto hide toast after 8 seconds
      setTimeout(() => {
        setShowToast(false);
      }, 8000);
    } catch (err: unknown) {
      setIsSubmitting(false);
      const msg = err instanceof Error ? err.message : "An unexpected error occurred.";
      setApiError(msg);
    }
  };

  const handleReset = () => {
    setFormData({
      name: "",
      company: "",
      email: "",
      phone: "",
      service: "",
      budget: "",
      message: "",
    });
    setErrors({});
    setTouched({});
    setIsSubmitted(false);
    setSubmissionLocked(false);
    setShowToast(false);
    setApiError(null);
  };

  return (
    <div className="relative">
      {/* Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            role="alert"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed bottom-6 right-6 z-50 flex max-w-md items-center gap-4 rounded-2xl border border-emerald-500/30 bg-slate-900 p-4 text-white shadow-2xl shadow-emerald-950/40 backdrop-blur-xl"
          >
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400">
              <CheckCircle2 className="size-6" />
            </div>
            <div className="flex-1 pr-2">
              <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                Inquiry Transmitted <Sparkles className="size-3.5 text-emerald-400" />
              </h4>
              <p className="text-xs text-slate-300 mt-0.5">
                Confirmation sent to <strong className="text-emerald-300">{formData.email}</strong>. Response expected in &lt; 4 hours.
              </p>
            </div>
            <button
              onClick={() => setShowToast(false)}
              className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white focus:outline-none focus:ring-2 focus:ring-emerald-400"
              aria-label="Close notification"
            >
              <X className="size-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Form Box */}
      <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-6 sm:p-8 lg:p-10 shadow-lg shadow-slate-200/50 backdrop-blur-sm transition-all duration-300">
        <AnimatePresence mode="wait">
          {isSubmitted ? (
            <motion.div
              key="success-state"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="py-8 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 20,
                  delay: 0.1,
                }}
                className="mx-auto flex size-20 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 shadow-inner border border-emerald-200"
              >
                <CheckCircle2 className="size-10" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-1.5 text-xs font-bold text-emerald-800 border border-emerald-200 shadow-xs">
                  <Sparkles className="size-3.5 text-emerald-600" />
                  Inquiry Dispatched to {contactConfig.emails.info}
                </div>

                <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
                  Thank you, {formData.name}!
                </h3>

                <p className="mx-auto mt-3 max-w-lg text-sm text-slate-600 leading-relaxed">
                  We have received your technical discovery inquiry for{" "}
                  <strong className="text-[#2563EB] font-semibold">{formData.service}</strong>.
                  An automated confirmation email has been dispatched to{" "}
                  <strong className="text-slate-900">{formData.email}</strong>.
                </p>

                {/* Submission Receipt Summary Card */}
                <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 text-left text-xs shadow-xs space-y-2">
                  <div className="flex justify-between border-b border-slate-100 pb-2">
                    <span className="text-slate-500 font-medium">Company:</span>
                    <span className="font-bold text-slate-800">{formData.company}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-2">
                    <span className="text-slate-500 font-medium">Phone:</span>
                    <span className="font-bold text-slate-800">{formData.phone}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-2">
                    <span className="text-slate-500 font-medium">Selected Budget:</span>
                    <span className="font-bold text-slate-800">{formData.budget || "Flexible"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Expected Response:</span>
                    <span className="font-bold text-emerald-700">&lt; 4 Business Hours</span>
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
                  <button
                    onClick={handleReset}
                    className="inline-flex items-center justify-center rounded-full bg-[#2563EB] px-6 py-3.5 text-xs font-bold text-white transition duration-300 hover:bg-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:ring-offset-2 shadow-md"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              </motion.div>
            </motion.div>
          ) : (
            <form key="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="mb-6 pb-4 border-b border-slate-200/80 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-[#0F172A]">
                    Enterprise Inquiry Form
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    All fields marked with <span className="text-rose-500 font-bold">*</span> are required for technical discovery.
                  </p>
                </div>
                <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-[11px] font-bold text-[#2563EB] border border-blue-100">
                  <Send className="size-3" /> Direct Architect Access
                </span>
              </div>

              {/* API Global Error Callout */}
              {apiError && (
                <div
                  role="alert"
                  className="mb-6 flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-xs text-rose-800"
                >
                  <AlertCircle className="size-5 text-rose-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-bold block">Submission Failed</strong>
                    <span>{apiError}</span>
                  </div>
                </div>
              )}

              {/* Row 1: Name & Company */}
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-700"
                  >
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative mt-2">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                      <User className="size-4" />
                    </div>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      autoComplete="name"
                      required
                      aria-required="true"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      placeholder="e.g. Sarah Jenkins"
                      className={`w-full rounded-xl border bg-white pl-10 pr-4 py-3 text-sm text-[#0F172A] outline-none transition placeholder:text-slate-400 focus:ring-2 ${
                        errors.name
                          ? "border-rose-300 focus:border-rose-500 focus:ring-rose-100"
                          : "border-slate-300 focus:border-[#2563EB] focus:ring-blue-100"
                      }`}
                    />
                  </div>
                  {errors.name && (
                    <p id="name-error" role="alert" className="mt-1.5 text-xs text-rose-600 font-medium flex items-center gap-1">
                      <AlertCircle className="size-3 shrink-0" /> {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="company"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-700"
                  >
                    Company Name <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative mt-2">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                      <Building2 className="size-4" />
                    </div>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      value={formData.company}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      autoComplete="organization"
                      required
                      aria-required="true"
                      aria-invalid={Boolean(errors.company)}
                      aria-describedby={errors.company ? "company-error" : undefined}
                      placeholder="e.g. Enterprise Global Systems"
                      className={`w-full rounded-xl border bg-white pl-10 pr-4 py-3 text-sm text-[#0F172A] outline-none transition placeholder:text-slate-400 focus:ring-2 ${
                        errors.company
                          ? "border-rose-300 focus:border-rose-500 focus:ring-rose-100"
                          : "border-slate-300 focus:border-[#2563EB] focus:ring-blue-100"
                      }`}
                    />
                  </div>
                  {errors.company && (
                    <p id="company-error" role="alert" className="mt-1.5 text-xs text-rose-600 font-medium flex items-center gap-1">
                      <AlertCircle className="size-3 shrink-0" /> {errors.company}
                    </p>
                  )}
                </div>
              </div>

              {/* Row 2: Email & Phone */}
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-700"
                  >
                    Work Email Address <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative mt-2">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                      <Mail className="size-4" />
                    </div>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      autoComplete="email"
                      required
                      aria-required="true"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      placeholder="e.g. s.jenkins@company.com"
                      className={`w-full rounded-xl border bg-white pl-10 pr-4 py-3 text-sm text-[#0F172A] outline-none transition placeholder:text-slate-400 focus:ring-2 ${
                        errors.email
                          ? "border-rose-300 focus:border-rose-500 focus:ring-rose-100"
                          : "border-slate-300 focus:border-[#2563EB] focus:ring-blue-100"
                      }`}
                    />
                  </div>
                  {errors.email && (
                    <p id="email-error" role="alert" className="mt-1.5 text-xs text-rose-600 font-medium flex items-center gap-1">
                      <AlertCircle className="size-3 shrink-0" /> {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-700"
                  >
                    Phone Number <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative mt-2">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                      <Phone className="size-4" />
                    </div>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      autoComplete="tel"
                      required
                      aria-required="true"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? "phone-error" : undefined}
                      placeholder="e.g. +1 (408) 555-0199"
                      className={`w-full rounded-xl border bg-white pl-10 pr-4 py-3 text-sm text-[#0F172A] outline-none transition placeholder:text-slate-400 focus:ring-2 ${
                        errors.phone
                          ? "border-rose-300 focus:border-rose-500 focus:ring-rose-100"
                          : "border-slate-300 focus:border-[#2563EB] focus:ring-blue-100"
                      }`}
                    />
                  </div>
                  {errors.phone && (
                    <p id="phone-error" role="alert" className="mt-1.5 text-xs text-rose-600 font-medium flex items-center gap-1">
                      <AlertCircle className="size-3 shrink-0" /> {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              {/* Row 3: Service Dropdown & Budget Dropdown */}
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="service"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-700"
                  >
                    Service Interested In <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative mt-2">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                      <HelpCircle className="size-4" />
                    </div>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      required
                      aria-required="true"
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? "service-error" : undefined}
                      className={`w-full rounded-xl border bg-white pl-10 pr-4 py-3 text-sm text-[#0F172A] outline-none transition focus:ring-2 ${
                        errors.service
                          ? "border-rose-300 focus:border-rose-500 focus:ring-rose-100"
                          : "border-slate-300 focus:border-[#2563EB] focus:ring-blue-100"
                      }`}
                    >
                      <option value="">Select a service category...</option>
                      {contactConfig.servicesList.map((svc) => (
                        <option key={svc} value={svc}>
                          {svc}
                        </option>
                      ))}
                    </select>
                  </div>
                  {errors.service && (
                    <p id="service-error" role="alert" className="mt-1.5 text-xs text-rose-600 font-medium flex items-center gap-1">
                      <AlertCircle className="size-3 shrink-0" /> {errors.service}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="budget"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-700"
                  >
                    Estimated Budget <span className="text-slate-400 font-normal">(Optional)</span>
                  </label>
                  <div className="relative mt-2">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                      <DollarSign className="size-4" />
                    </div>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className="w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 py-3 text-sm text-[#0F172A] outline-none transition focus:border-[#2563EB] focus:ring-2 focus:ring-blue-100"
                    >
                      <option value="">Select budget range...</option>
                      {contactConfig.budgetRanges.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Message */}
              <div className="mt-6">
                <label
                  htmlFor="message"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-700"
                >
                  Project Scope & Technical Details <span className="text-rose-500">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  rows={5}
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  placeholder="Describe your current cloud infrastructure, pain points (e.g. build times, migration goals), or key project deliverables..."
                  className={`mt-2 w-full resize-y rounded-xl border bg-white p-4 text-sm text-[#0F172A] outline-none transition placeholder:text-slate-400 focus:ring-2 ${
                    errors.message
                      ? "border-rose-300 focus:border-rose-500 focus:ring-rose-100"
                      : "border-slate-300 focus:border-[#2563EB] focus:ring-blue-100"
                  }`}
                />
                {errors.message && (
                  <p id="message-error" role="alert" className="mt-1.5 text-xs text-rose-600 font-medium flex items-center gap-1">
                    <AlertCircle className="size-3 shrink-0" /> {errors.message}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting || submissionLocked}
                className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-[#2563EB] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition duration-300 hover:bg-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="size-5 animate-spin" />
                    Transmitting Inquiry...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    Submit Enterprise Inquiry
                    <ArrowRight className="size-5" />
                  </span>
                )}
              </button>

              <p className="mt-4 text-center text-[11px] leading-relaxed text-slate-500">
                By submitting this form, you agree to receive technical communication from Hyrops IT Services regarding your inquiry. Confidentiality is guaranteed under standard mutual NDA.
              </p>
            </form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
