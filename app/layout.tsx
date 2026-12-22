import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import AnalyticsScripts from "@/components/AnalyticsScripts";
import JsonLd from "@/components/JsonLd";
import MotionProvider from "@/components/MotionProvider";
import { contactConfig } from "@/config/contactConfig";
import { siteSchema } from "@/lib/structuredData";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  display: "swap",
});

const defaultTitle =
  "Website, App & Digital Marketing Company in Kerala | HYROPS";
const defaultDescription =
  "HYROPS builds business websites, online stores, mobile apps, CRM software and event websites, and runs digital marketing for businesses in Kerala and across India.";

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
    "E-commerce Website Development Kerala",
    "Mobile App Development Kerala",
    "Android App Development India",
    "CRM Software Development Kerala",
    "School Management System Kerala",
    "Inventory and Billing Software Kerala",
    "Business Automation Kerala",
    "Digital Marketing Company Kerala",
    "SEO Services Kerala",
    "Google Ads Management Kerala",
    "Social Media Marketing Kerala",
    "Event Website Kerala",
    "Wedding Invitation Website India",
    "Engagement Website Kerala",
    "Baby Shower Invitation Website",
    "WhatsApp Automation India",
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
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/logo-icon.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: defaultTitle,
    description: defaultDescription,
    url: contactConfig.websiteUrl,
    siteName: "HYROPS",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "HYROPS Websites, Mobile Apps, CRM Software, Digital Marketing, and Event Websites",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#1857F0",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${bricolage.variable} ${plusJakartaSans.variable} h-full bg-background`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col bg-background text-foreground antialiased overflow-x-hidden">
        <JsonLd data={siteSchema(defaultDescription)} />
        <AnalyticsScripts />
        <MotionProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingWhatsApp />
        </MotionProvider>
      </body>
    </html>
  );
}
