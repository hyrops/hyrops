import type { Metadata, Viewport } from "next";
import { Manrope, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { contactConfig, WHATSAPP_NUMBER } from "@/config/contactConfig";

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

const defaultTitle = "HYROPS | Website, App & Digital Marketing Company Kerala";
const defaultDescription =
  "HYROPS provides affordable website development, mobile applications, e-commerce, digital marketing, CRM and business automation services in Kerala, India. Websites starting at ₹6,999.";

export const metadata: Metadata = {
  metadataBase: new URL(contactConfig.websiteUrl),
  title: {
    default: defaultTitle,
    template: "%s",
  },
  description: defaultDescription,
  keywords: [
    "HYROPS",
    "Website Development Company Kerala",
    "Website Development Kollam",
    "Website Development Trivandrum",
    "Mobile App Development Kerala",
    "Digital Marketing Company Kerala",
    "CRM Development Kerala",
    "Software Development Company Kerala",
    "E-commerce Website Development Kerala",
    "WhatsApp Automation India",
    "Telegram Bot Development India",
    "ERP Software Kerala",
  ],
  authors: [{ name: "HYROPS", url: contactConfig.websiteUrl }],
  creator: "HYROPS",
  publisher: "HYROPS",
  applicationName: "HYROPS",
  category: "technology",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: contactConfig.websiteUrl,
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
    title: defaultTitle,
    description: defaultDescription,
    url: contactConfig.websiteUrl,
    siteName: "HYROPS",
    images: [
      {
        url: "/images/product-kerala-spices.jpg",
        width: 1200,
        height: 900,
        alt: "HYROPS website, e-commerce, mobile app, and automation services in Kerala",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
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
  "@id": `${contactConfig.websiteUrl}/#organization`,
  name: "HYROPS",
  url: contactConfig.websiteUrl,
  logo: `${contactConfig.websiteUrl}/logo.png`,
  description: defaultDescription,
  email: contactConfig.emails.info,
  telephone: `+${WHATSAPP_NUMBER}`,
  areaServed: [
    { "@type": "State", name: "Kerala" },
    { "@type": "City", name: "Thiruvananthapuram" },
    { "@type": "City", name: "Kollam" },
    { "@type": "Country", name: "India" },
  ],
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
    telephone: `+${WHATSAPP_NUMBER}`,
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