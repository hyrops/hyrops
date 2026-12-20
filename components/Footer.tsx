import Image from "next/image";
import Link from "next/link";
import { contactConfig } from "@/config/contactConfig";

const developmentLinks = [
  { label: "Website Development", href: "/services/website-development" },
  { label: "Mobile App Development", href: "/services/mobile-app-development" },
  { label: "E-commerce", href: "/services/ecommerce-development" },
  { label: "Custom Software", href: "/services/custom-software-development" },
];

const marketingLinks = [
  { label: "SEO", href: "/services/seo-services" },
  { label: "Social Media Marketing", href: "/services/digital-marketing" },
  { label: "Google Ads", href: "/services/digital-marketing" },
  { label: "Local SEO", href: "/services/seo-services" },
];

const technologyLinks = [
  { label: "Cloud Solutions", href: "/services/cloud-devops" },
  { label: "Azure DevOps", href: "/services/cloud-devops" },
  { label: "Kubernetes", href: "/services/cloud-devops" },
  { label: "Managed Support", href: "/services/cloud-devops" },
];

const companyLinks = [
  { label: "About", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
  { label: "Pricing", href: "/pricing" },
];

export default function Footer() {
  return (
    <footer className="bg-[#10233F] text-white">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-white/15 pb-12 sm:grid-cols-2 lg:grid-cols-5">
          {/* Column 1: Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              href="/"
              className="inline-flex items-center rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Image
                src="/logo-white.png"
                alt="HYROPS"
                width={155}
                height={42}
                className="h-9 w-auto"
              />
            </Link>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {contactConfig.tagline}
            </p>

            <div className="mt-5 space-y-1.5 text-sm text-slate-300">
              <p>
                <a
                  href={`mailto:${contactConfig.emails.info}`}
                  className="hover:text-white transition-colors underline-offset-4 hover:underline"
                >
                  {contactConfig.emails.info}
                </a>
              </p>
              {contactConfig.phoneNumbers.primary && (
                <p>
                  <a
                    href={`tel:${contactConfig.phoneNumbers.primary}`}
                    className="hover:text-white transition-colors tabular-nums"
                  >
                    {contactConfig.phoneNumbers.primary}
                  </a>
                </p>
              )}
              <p className="text-slate-400 text-xs pt-1">
                Thiruvananthapuram, Kerala, India
              </p>
            </div>

            <div className="mt-5 flex items-center gap-4 text-sm">
              {contactConfig.socialLinks.map((social) => (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 hover:text-[#10B981] transition-colors"
                >
                  {social.platform}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Development */}
          <div>
            <h2 className="text-sm font-semibold text-white">Development</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              {developmentLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Digital Marketing */}
          <div>
            <h2 className="text-sm font-semibold text-white">Digital Marketing</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              {marketingLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Technology */}
          <div>
            <h2 className="text-sm font-semibold text-white">Technology</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              {technologyLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Company */}
          <div>
            <h2 className="text-sm font-semibold text-white">Company</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-6 text-sm text-slate-300 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 HYROPS. All Rights Reserved.</p>

          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
