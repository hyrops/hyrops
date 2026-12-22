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
    <footer className="bg-navy text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block">
              <img
                src="/logo-white.png"
                alt="HYROPS IT Services"
                width={176}
                height={44}
                loading="lazy"
                className="h-11 w-auto"
              />
            </Link>
            <p className="font-display text-sm font-semibold text-white leading-snug max-w-xs">
              {contactConfig.tagline}
            </p>
            <p className="text-sm leading-relaxed text-slate-300 max-w-sm">
              Websites, online stores, mobile apps, business software, digital marketing and event
              invitations, made in Thiruvananthapuram for people everywhere.
            </p>
            <div className="space-y-2.5 pt-2 text-sm text-slate-300">
              <a
                href={`mailto:${contactConfig.emails.info}`}
                className="flex items-center gap-2 hover:text-ice transition-colors"
              >
                <Mail className="size-3.5 text-sky" aria-hidden="true" />
                <span>{contactConfig.emails.info}</span>
              </a>
              <WhatsAppButton
                message={WHATSAPP_MESSAGES.general}
                label={`WhatsApp: ${contactConfig.phoneNumbers.whatsappDisplay}`}
                variant="link"
                className="text-sm font-medium text-slate-300 hover:text-[#25D366] tabular-nums"
                iconClassName="size-3.5 text-[#25D366] shrink-0"
              />
              {contactConfig.phoneNumbers.primary && (
                <a
                  href={`tel:${contactConfig.phoneNumbers.primary.replace(/\s+/g, "")}`}
                  className="flex items-center gap-2 hover:text-ice transition-colors tabular-nums"
                >
                  <Phone className="size-3.5 text-sky" aria-hidden="true" />
                  <span>{contactConfig.phoneNumbers.primary}</span>
                </a>
              )}
              {office && (
                <p className="flex items-start gap-2 text-slate-300">
                  <MapPin className="size-3.5 text-sky shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    {office.address}, {office.city}, {office.region} {office.postalCode}, {office.country}
                  </span>
                </p>
              )}
            </div>
          </div>

          {/* 5 Divisions */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-base font-bold text-white">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li><Link href="/website-development" className="hover:text-white transition-colors">Website Development</Link></li>
              <li><Link href="/app-development" className="hover:text-white transition-colors">App Development</Link></li>
              <li><Link href="/crm-software" className="hover:text-white transition-colors">CRM &amp; Software</Link></li>
              <li><Link href="/digital-marketing" className="hover:text-white transition-colors">Digital Marketing</Link></li>
              <li><Link href="/event-websites" className="hover:text-white transition-colors">Event Websites</Link></li>
            </ul>
          </div>

          {/* Web & Events */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-base font-bold text-white">
              Web &amp; Events
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li><Link href="/services/website-development" className="hover:text-white transition-colors">Business Websites</Link></li>
              <li><Link href="/services/ecommerce-development" className="hover:text-white transition-colors">E-commerce Stores</Link></li>
              <li><Link href="/event-websites#templates" className="hover:text-white transition-colors">Wedding Websites</Link></li>
              <li><Link href="/services/whatsapp-automation" className="hover:text-white transition-colors">WhatsApp Automation</Link></li>
              <li><Link href="/pricing" className="hover:text-white transition-colors">Pricing &amp; Packages</Link></li>
            </ul>
          </div>

          {/* Software & Growth */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-base font-bold text-white">
              Software &amp; Growth
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li><Link href="/services/mobile-app-development" className="hover:text-white transition-colors">Mobile Apps</Link></li>
              <li><Link href="/services/crm-development" className="hover:text-white transition-colors">CRM Systems</Link></li>
              <li><Link href="/services/school-management-system" className="hover:text-white transition-colors">School Management</Link></li>
              <li><Link href="/services/erp-development" className="hover:text-white transition-colors">Inventory &amp; Billing</Link></li>
              <li><Link href="/services/seo-services" className="hover:text-white transition-colors">SEO Services</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-base font-bold text-white">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li><Link href="/about" className="hover:text-white transition-colors">About HYROPS</Link></li>
              <li><Link href="/portfolio" className="hover:text-white transition-colors">Portfolio</Link></li>
              <li><Link href="/locations" className="hover:text-white transition-colors">Locations</Link></li>
              <li><Link href="/industries" className="hover:text-white transition-colors">Industries</Link></li>
              <li><Link href="/blog" className="hover:text-white transition-colors">Blog &amp; Guides</Link></li>
              <li><Link href="/careers" className="hover:text-white transition-colors">Careers</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between text-sm text-slate-300">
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
