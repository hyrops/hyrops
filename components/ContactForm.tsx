"use client";

import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppButton";
import {
  buildWhatsAppUrl,
  contactConfig,
  getWhatsAppPresetMessage,
} from "@/config/contactConfig";
import { trackEvent } from "@/lib/analytics";

export interface FormDataState {
  name: string;
  company: string;
  phone: string;
  email: string;
  location: string;
  service: string;
  budget: string;
  message: string;
  honeypot: string;
}

export interface FormErrorsState {
  name?: string;
  phone?: string;
  email?: string;
  location?: string;
  service?: string;
  message?: string;
}

interface ContactFormProps {
  defaultService?: string;
  defaultBudget?: string;
  defaultMessage?: string;
  compact?: boolean;
  heading?: string;
  subheading?: string;
  submitLabel?: string;
}

export default function ContactForm({
  defaultService = "",
  defaultBudget = "",
  defaultMessage = "",
  compact = false,
  heading = "Start Your Project Enquiry",
  subheading = "Share your business, celebration, or technical requirement and HYROPS will respond with clear options.",
  submitLabel = "Submit Enquiry",
}: ContactFormProps) {
  const [formData, setFormData] = useState<FormDataState>({
    name: "",
    company: "",
    phone: "",
    email: "",
    location: "",
    service: defaultService,
    budget: defaultBudget,
    message: defaultMessage,
    honeypot: "",
  });

  const [errors, setErrors] = useState<FormErrorsState>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const validateField = (name: keyof FormDataState, value: string): string => {
    const trimmed = value.trim();
    switch (name) {
      case "name":
        if (!trimmed) return "Please enter your name.";
        if (trimmed.length < 2) return "Name must be at least 2 characters.";
        return "";
      case "phone": {
        if (!trimmed) return "Please enter your phone or WhatsApp number.";
        const digits = trimmed.replace(/[^\d]/g, "");
        if (digits.length < 8 || digits.length > 15) {
          return "Please enter a valid phone number (8 to 15 digits).";
        }
        return "";
      }
      case "email":
        if (!trimmed) return "Please enter your email address.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
          return "Please enter a valid email address.";
        }
        return "";
      case "location":
        if (!compact && !trimmed) return "Please enter your city or location.";
        return "";
      case "service":
        if (!trimmed) return "Please select the service you are interested in.";
        return "";
      case "message":
        if (!trimmed) return "Please briefly describe your project or event.";
        if (trimmed.length < 10) {
          return "Please enter at least 10 characters about your requirement.";
        }
        return "";
      default:
        return "";
    }
  };

  const validateAll = (): boolean => {
    const newErrors: FormErrorsState = {
      name: validateField("name", formData.name),
      phone: validateField("phone", formData.phone),
      email: validateField("email", formData.email),
      location: validateField("location", formData.location),
      service: validateField("service", formData.service),
      message: validateField("message", formData.message),
    };
    setErrors(newErrors);
    return !Object.values(newErrors).some(Boolean);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (apiError) setApiError(null);
    if (touched[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: validateField(name as keyof FormDataState, value),
      }));
    }
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({
      ...prev,
      [name]: validateField(name as keyof FormDataState, value),
    }));
  };

  const basePreset = getWhatsAppPresetMessage(formData.service);
  const contextualWhatsAppMessage = [
    basePreset,
    formData.name ? `Name: ${formData.name}` : "",
    formData.company ? `Business/Event: ${formData.company}` : "",
    formData.location ? `Location: ${formData.location}` : "",
    formData.budget ? `Budget: ${formData.budget}` : "",
    formData.message ? `Details: ${formData.message}` : "",
  ]
    .filter(Boolean)
    .join(" | ");

  const whatsappUrl = buildWhatsAppUrl(contextualWhatsAppMessage);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting || formData.honeypot.trim().length > 0) return;

    setTouched({
      name: true,
      phone: true,
      email: true,
      location: true,
      service: true,
      message: true,
    });
    if (!validateAll()) return;

    setIsSubmitting(true);
    setApiError(null);

    try {
      const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
      const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
      const autoReplyTemplateId = process.env.NEXT_PUBLIC_EMAILJS_AUTOREPLY_TEMPLATE_ID;

      if (!publicKey || !serviceId || !templateId) {
        throw new Error(
          `Direct email delivery is not configured yet in this environment. Please email ${contactConfig.emails.info} or send your enquiry on WhatsApp below.`
        );
      }

      await emailjs.send(
        serviceId,
        templateId,
        {
          name: formData.name.trim(),
          email: formData.email.trim(),
          company: formData.company.trim() || "Not provided",
          phone: formData.phone.trim(),
          location: formData.location.trim() || "Not provided",
          service: formData.service,
          budget: formData.budget || "Not specified",
          message: formData.message.trim(),
          submission_date: new Date().toUTCString(),
        },
        publicKey
      );

      if (autoReplyTemplateId) {
        await emailjs.send(
          serviceId,
          autoReplyTemplateId,
          {
            name: formData.name.trim(),
            email: formData.email.trim(),
            service: formData.service,
          },
          publicKey
        );
      }

      trackEvent("lead_form_submitted", { service: formData.service });
      setIsSubmitted(true);
    } catch (err: unknown) {
      setApiError(
        err instanceof Error
          ? err.message
          : `Unable to send your enquiry right now. Please email ${contactConfig.emails.info} directly.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      name: "",
      company: "",
      phone: "",
      email: "",
      location: "",
      service: defaultService,
      budget: defaultBudget,
      message: defaultMessage,
      honeypot: "",
    });
    setErrors({});
    setTouched({});
    setIsSubmitted(false);
    setApiError(null);
  };

  const inputBase = (hasError: boolean) =>
    `w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#0F1021] outline-none transition placeholder:text-slate-400 focus-visible:ring-2 ${
      hasError
        ? "border-rose-400 focus-visible:border-rose-500 focus-visible:ring-rose-100"
        : "border-[#E6E3F2] focus-visible:border-[#632BDB] focus-visible:ring-[#632BDB]/15"
    }`;

  return (
    <div className="rounded-3xl border border-[#E6E3F2] bg-white p-6 sm:p-8 shadow-sm">
      {isSubmitted ? (
        <div className="py-8 text-center">
          <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-[#E8DFFF] text-[#632BDB]">
            <CheckCircle2 className="size-8" aria-hidden="true" />
          </div>
          <h3 className="mt-4 font-display text-2xl font-bold text-[#0F1021]">
            Thank you, {formData.name}.
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#5C5F7A]">
            Your enquiry regarding <strong className="text-[#0F1021]">{formData.service}</strong> has been sent to our team. We will reply at{" "}
            <strong className="text-[#0F1021]">{formData.email}</strong>.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="rounded-xl bg-[#09091B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#632BDB] transition-colors"
            >
              Send Another Enquiry
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("whatsapp_click", { service: formData.service || "contact_success" })}
              className="inline-flex items-center gap-2 rounded-xl bg-[#1FAF54] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#189446]"
            >
              <WhatsAppIcon className="size-4 shrink-0" />
              <span>Open in WhatsApp</span>
            </a>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-6 border-b border-[#E6E3F2] pb-4">
            <h3 className="font-display text-xl font-bold text-[#0F1021]">{heading}</h3>
            <p className="mt-1 text-sm text-[#5C5F7A]">{subheading}</p>
          </div>

          <div className="hidden" aria-hidden="true">
            <label htmlFor="website_hp">Leave empty</label>
            <input
              id="website_hp"
              name="honeypot"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={formData.honeypot}
              onChange={handleChange}
            />
          </div>

          {apiError && (
            <div
              role="alert"
              className="mb-5 flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800"
            >
              <AlertCircle className="size-5 shrink-0 text-rose-600 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-semibold">Unable to send form directly</p>
                <p>{apiError}</p>
              </div>
            </div>
          )}

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="block text-sm font-medium text-[#0F1021]">
                Name <span className="text-rose-600">*</span>
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                value={formData.name}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Your full name"
                className={`mt-1.5 ${inputBase(Boolean(errors.name))}`}
              />
              {errors.name && <p className="mt-1 text-xs font-medium text-rose-600">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="contact-company" className="block text-sm font-medium text-[#0F1021]">
                Business / Event Name <span className="text-[#5C5F7A] font-normal">(Optional)</span>
              </label>
              <input
                id="contact-company"
                name="company"
                type="text"
                value={formData.company}
                onChange={handleChange}
                placeholder="Company, shop, or couple/event name"
                className={`mt-1.5 ${inputBase(false)}`}
              />
            </div>

            <div>
              <label htmlFor="contact-phone" className="block text-sm font-medium text-[#0F1021]">
                Phone / WhatsApp <span className="text-rose-600">*</span>
              </label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                value={formData.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="+91 XXXXX XXXXX"
                className={`mt-1.5 font-mono tabular-nums ${inputBase(Boolean(errors.phone))}`}
              />
              {errors.phone && <p className="mt-1 text-xs font-medium text-rose-600">{errors.phone}</p>}
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-sm font-medium text-[#0F1021]">
                Email <span className="text-rose-600">*</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="you@example.com"
                className={`mt-1.5 ${inputBase(Boolean(errors.email))}`}
              />
              {errors.email && <p className="mt-1 text-xs font-medium text-rose-600">{errors.email}</p>}
            </div>

            {!compact && (
              <div>
                <label htmlFor="contact-location" className="block text-sm font-medium text-[#0F1021]">
                  City / Location <span className="text-rose-600">*</span>
                </label>
                <input
                  id="contact-location"
                  name="location"
                  type="text"
                  value={formData.location}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="e.g., Thiruvananthapuram, Kollam, Kochi"
                  className={`mt-1.5 ${inputBase(Boolean(errors.location))}`}
                />
                {errors.location && <p className="mt-1 text-xs font-medium text-rose-600">{errors.location}</p>}
              </div>
            )}

            <div className={compact ? "sm:col-span-2" : ""}>
              <label htmlFor="contact-service" className="block text-sm font-medium text-[#0F1021]">
                Service Category <span className="text-rose-600">*</span>
              </label>
              <select
                id="contact-service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`mt-1.5 ${inputBase(Boolean(errors.service))}`}
              >
                <option value="">Select a service...</option>
                {contactConfig.servicesList.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
              {errors.service && <p className="mt-1 text-xs font-medium text-rose-600">{errors.service}</p>}
            </div>

            {!compact && (
              <div className="sm:col-span-2">
                <label htmlFor="contact-budget" className="block text-sm font-medium text-[#0F1021]">
                  Estimated Budget <span className="text-[#5C5F7A] font-normal">(Optional)</span>
                </label>
                <select
                  id="contact-budget"
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  className={`mt-1.5 ${inputBase(false)}`}
                >
                  <option value="">Select an estimated budget...</option>
                  {contactConfig.budgetRanges.map((budget) => (
                    <option key={budget} value={budget}>
                      {budget}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div className="mt-5">
            <label htmlFor="contact-message" className="block text-sm font-medium text-[#0F1021]">
              Project / Event Details <span className="text-rose-600">*</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={compact ? 3 : 4}
              value={formData.message}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Tell us about your website, online store, mobile app, CRM software, digital marketing, or celebration date..."
              className={`mt-1.5 resize-y ${inputBase(Boolean(errors.message))}`}
            />
            {errors.message && <p className="mt-1 text-xs font-medium text-rose-600">{errors.message}</p>}
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#632BDB] px-6 py-3.5 text-sm font-semibold text-white shadow-sm shadow-[#632BDB]/20 transition-colors hover:bg-[#5220C2] disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <span>{submitLabel}</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </>
              )}
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("whatsapp_click", { service: formData.service || "contact_form" })}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1FAF54] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#189446]"
            >
              <WhatsAppIcon className="size-4 shrink-0" />
              <span>Open in WhatsApp</span>
            </a>
          </div>
        </form>
      )}
    </div>
  );
}
