import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import {
  contactConfig,
  WHATSAPP_DISPLAY_NUMBER,
  WHATSAPP_MESSAGES,
} from "@/config/contactConfig";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Footer() {
  const office = contactConfig.offices[0];
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#101426] text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block">
              <img
                src="/logo-white.png"
                alt="HYROPS"
                width={132}
                height={32}
                decoding="async"
                className="h-8 w-auto object-contain"
              />
            </Link>
            <p className="font-display text-sm font-semibold text-white">
              {contactConfig.tagline}
            </p>
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              Websites, e-commerce online stores, mobile shopping applications, and WhatsApp or
              Telegram business automation built in Kerala for India and international clients.
            </p>
            <div className="space-y-2 pt-2 text-xs text-slate-300">
              <a
                href={`mailto:${contactConfig.emails.info}`}
                className="flex items-center gap-2 hover:text-[#00C2A8] transition-colors"
              >
                <Mail className="size-3.5 text-[#00C2A8]" aria-hidden="true" />
                <span>{contactConfig.emails.info}</span>
              </a>
              <WhatsAppButton
                message={WHATSAPP_MESSAGES.general}
                label={`WhatsApp: ${contactConfig.phoneNumbers.whatsappDisplay}`}
                variant="link"
                className="text-xs font-medium text-slate-300 hover:text-[#25D366] tabular-nums"
                iconClassName="size-3.5 text-[#25D366] shrink-0"
              />
              {contactConfig.phoneNumbers.primary && (
                <a
                  href={`tel:${contactConfig.phoneNumbers.primary.replace(/\s+/g, "")}`}
                  className="flex items-center gap-2 hover:text-[#00C2A8] transition-colors tabular-nums"
                >
                  <Phone className="size-3.5 text-[#00C2A8]" aria-hidden="true" />
                  <span>{contactConfig.phoneNumbers.primary}</span>
                </a>
              )}
              {office && (
                <p className="flex items-start gap-2 text-slate-400">
                  <MapPin className="size-3.5 text-[#00C2A8] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    {office.address}, {office.city}, {office.region} {office.postalCode}, {office.country}
                  </span>
                </p>
              )}
            </div>
          </div>

          {/* Development */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-white">
              Development
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li><Link href="/services/website-development" className="hover:text-white transition-colors">Website Development</Link></li>
              <li><Link href="/services/ecommerce-development" className="hover:text-white transition-colors">E-commerce Stores</Link></li>
              <li><Link href="/services/mobile-app-development" className="hover:text-white transition-colors">Mobile Apps</Link></li>
              <li><Link href="/services/custom-software-development" className="hover:text-white transition-colors">Custom Software</Link></li>
              <li><Link href="/pricing" className="hover:text-white transition-colors">Pricing Packages</Link></li>
            </ul>
          </div>

          {/* Automation & CRM */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-white">
              CRM &amp; Automation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li><Link href="/services/crm-development" className="hover:text-white transition-colors">CRM Development</Link></li>
              <li><Link href="/services/business-automation" className="hover:text-white transition-colors">Business Automation</Link></li>
              <li><Link href="/services/whatsapp-automation" className="hover:text-white transition-colors">WhatsApp Automation</Link></li>
              <li><Link href="/services/telegram-bot-development" className="hover:text-white transition-colors">Telegram Bots</Link></li>
              <li><Link href="/services/erp-development" className="hover:text-white transition-colors">ERP Software</Link></li>
            </ul>
          </div>

          {/* Marketing & Cloud */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-white">
              Growth &amp; Cloud
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li><Link href="/services/digital-marketing" className="hover:text-white transition-colors">Digital Marketing</Link></li>
              <li><Link href="/services/seo-services" className="hover:text-white transition-colors">SEO Services</Link></li>
              <li><Link href="/services/local-seo" className="hover:text-white transition-colors">Local SEO</Link></li>
              <li><Link href="/services/cloud-solutions" className="hover:text-white transition-colors">Cloud Solutions</Link></li>
              <li><Link href="/services/devops-services" className="hover:text-white transition-colors">DevOps Services</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-white">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li><Link href="/about" className="hover:text-white transition-colors">About HYROPS</Link></li>
              <li><Link href="/locations" className="hover:text-white transition-colors">Kerala Service Areas</Link></li>
              <li><Link href="/portfolio" className="hover:text-white transition-colors">Demo Portfolio</Link></li>
              <li><Link href="/industries" className="hover:text-white transition-colors">Industries</Link></li>
              <li><Link href="/blog" className="hover:text-white transition-colors">Guides &amp; Blog</Link></li>
              <li><Link href="/careers" className="hover:text-white transition-colors">Careers</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between text-xs text-slate-400">
          <p>© {currentYear} {contactConfig.brandName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <WhatsAppButton
              message={WHATSAPP_MESSAGES.general}
              variant="icon"
              ariaLabel={`Chat with HYROPS on WhatsApp (${WHATSAPP_DISPLAY_NUMBER})`}
              iconClassName="size-4"
            />
            {contactConfig.socialLinks.map((social) => (
              <a
                key={social.platform}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                {social.platform}
              </a>
            ))}
            <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
