import Image from "next/image";
import Link from "next/link";

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Industries", href: "/industries" },
  { label: "Careers", href: "/careers" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const serviceLinks = [
  "Cloud Solutions",
  "Azure DevOps",
  "Website Development",
  "Application Development",
  "Managed Services",
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black px-6 pt-16 text-white sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 border-b border-white/10 pb-14 sm:grid-cols-2 lg:grid-cols-4">

          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              href="/"
              className="inline-flex items-center rounded-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
            >
              <Image
                src="/logo-white.png"
                alt="Hyrops IT Services"
                width={210}
                height={55}
                priority
                className="h-12 w-auto"
              />
            </Link>

            <p className="mt-6 max-w-sm text-[15px] leading-7 text-slate-400">
              Hyrops IT Services empowers organizations with modern Cloud Engineering,
              Azure DevOps, Kubernetes, Platform Engineering, AI, and Digital
              Transformation solutions. We help businesses innovate faster,
              operate securely, and scale confidently.
            </p>

            <div className="mt-7 flex items-center gap-3">
              <a
                href="https://www.linkedin.com/company/hyrops"
                target="_blank"
                rel="noreferrer"
                className="flex size-10 items-center justify-center rounded-full border border-white/15 text-slate-300 transition hover:border-cyan-400 hover:bg-cyan-400 hover:text-slate-950"
              >
                LinkedIn
              </a>

              <a
                href="https://github.com/hyrops"
                target="_blank"
                rel="noreferrer"
                className="flex size-10 items-center justify-center rounded-full border border-white/15 text-slate-300 transition hover:border-cyan-400 hover:bg-cyan-400 hover:text-slate-950"
              >
                GitHub
              </a>
            </div>
          </div>

          <div>
            <h2 className="text-sm font-semibold tracking-[0.16em] uppercase">
              Company
            </h2>

            <ul className="mt-6 space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-slate-400 hover:text-cyan-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold tracking-[0.16em] uppercase">
              Services
            </h2>

            <ul className="mt-6 space-y-3">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <Link href="/services" className="text-sm text-slate-400 hover:text-cyan-300">
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold tracking-[0.16em] uppercase">
              Start a Project
            </h2>

            <p className="mt-6 text-sm leading-7 text-slate-400">
              Let&apos;s turn your technology roadmap into business success.
            </p>

            <Link
              href="/contact"
              className="mt-7 inline-flex items-center rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-cyan-300"
            >
              Book Consultation →
            </Link>
          </div>

        </div>

        <div className="flex flex-col gap-4 py-7 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} Hyrops IT Services. All Rights Reserved.</p>

          <div className="flex flex-wrap gap-5">
            <Link href="/privacy-policy" className="hover:text-cyan-300">
              Privacy Policy
            </Link>

            <Link href="/terms" className="hover:text-cyan-300">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
