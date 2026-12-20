import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { contactConfig } from "@/config/contactConfig";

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
    default: "HYROPS – Web, Software, Digital Marketing & Cloud Solutions",
    template: "%s | HYROPS",
  },
  description:
    "Your Complete Digital Growth Partner. HYROPS builds affordable business websites starting at ₹6,999, mobile apps, custom software, digital marketing, and Cloud & DevOps solutions in Kerala, India, and worldwide.",
  keywords: [
    "HYROPS",
    "Website Development Company in Kerala",
    "Affordable Website Development Kerala",
    "Website Development for Supermarkets",
    "Website Development for Small Businesses",
    "Mobile App Development Kerala",
    "E-commerce Website Development Kerala",
    "Digital Marketing Company Kerala",
    "SEO Services Kerala",
    "Custom Software Development Kerala",
    "Azure DevOps Services India",
    "Cloud Consulting Services India",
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
    title: "HYROPS – Your Complete Digital Growth Partner",
    description:
      "Web & Mobile Development, Custom Software, Digital Marketing & SEO, and Cloud & DevOps Services from Kerala, India for local businesses and global teams.",
    url: contactConfig.websiteUrl,
    siteName: "HYROPS",
    images: [
      {
        url: "/images/hero-ecosystem.jpg",
        width: 1200,
        height: 675,
        alt: "HYROPS digital solutions across web, mobile, analytics, and cloud platforms",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "HYROPS – Your Complete Digital Growth Partner",
    description:
      "Affordable business websites starting at ₹6,999, mobile apps, custom software, digital marketing, and Cloud & DevOps solutions.",
    images: ["/images/hero-ecosystem.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#10233F",
  colorScheme: "light",
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "HYROPS",
  url: contactConfig.websiteUrl,
  logo: `${contactConfig.websiteUrl}/logo.png`,
  description:
    "HYROPS provides Web & Mobile Development, Custom Software Development, Digital Marketing Services, and Cloud & DevOps Engineering for small businesses, startups, and enterprises.",
  areaServed: ["Kerala", "India", "Worldwide"],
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
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#172033] antialiased overflow-x-hidden">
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