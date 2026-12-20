import type { Metadata, Viewport } from "next";
import { Manrope, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { contactConfig } from "@/config/contactConfig";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(contactConfig.websiteUrl),
  title: {
    default: "HYROPS – Websites, E-Commerce, Mobile Apps & Automation",
    template: "%s | HYROPS",
  },
  description:
    "Your Business. Your Website. Your Digital Growth. HYROPS builds business websites from ₹6,999, e-commerce stores from ₹14,999, mobile apps from ₹15,000, and WhatsApp & Telegram automation in Kerala and India.",
  keywords: [
    "HYROPS",
    "Website Development Company Kerala",
    "Website Design Kerala",
    "Affordable Website Development Kerala",
    "E-commerce Website Development Kerala",
    "Website Development Kollam",
    "Website Development Trivandrum",
    "Mobile App Development Kerala",
    "Shopping Website Development India",
    "Online Store Development Kerala",
    "WhatsApp Automation India",
    "Telegram Bot Development India",
  ],
  authors: [{ name: "HYROPS", url: contactConfig.websiteUrl }],
  creator: "HYROPS",
  publisher: "HYROPS",
  applicationName: "HYROPS",
  category: "technology",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "HYROPS – Turn Your Business Into a Digital Experience",
    description:
      "Professional websites, e-commerce platforms, custom mobile applications, and WhatsApp & Telegram automation for businesses across Kerala, India, and worldwide.",
    url: contactConfig.websiteUrl,
    siteName: "HYROPS",
    images: [
      {
        url: "/images/product-kerala-spices.jpg",
        width: 1200,
        height: 900,
        alt: "HYROPS digital commerce solutions for modern businesses",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "HYROPS – Turn Your Business Into a Digital Experience",
    description:
      "Websites from ₹6,999, e-commerce from ₹14,999, mobile apps from ₹15,000, and WhatsApp & Telegram automation from ₹4,999.",
    images: ["/images/product-kerala-spices.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#101426",
  colorScheme: "light",
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "HYROPS",
  url: contactConfig.websiteUrl,
  logo: `${contactConfig.websiteUrl}/logo.png`,
  description:
    "HYROPS builds business websites, e-commerce platforms, custom mobile applications, and WhatsApp & Telegram business automation for startups, retailers, and product brands in Kerala, India, and worldwide.",
  areaServed: ["Kerala", "Kollam", "Thiruvananthapuram", "India", "Worldwide"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Janvi Building, Technopark Road, Kazhakkoottam",
    addressLocality: "Thiruvananthapuram",
    addressRegion: "Kerala",
    postalCode: "695582",
    addressCountry: "IN",
  },
  contactPoint: {
    "@type": "ContactPoint",
    email: contactConfig.emails.info,
    contactType: "sales",
    availableLanguage: ["English"],
  },
  sameAs: contactConfig.socialLinks.map((link) => link.url),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col bg-[#F8F9FC] text-[#111827] antialiased overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}