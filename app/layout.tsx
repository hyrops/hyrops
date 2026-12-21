import type { Metadata, Viewport } from "next";
import { Manrope, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import AnalyticsScripts from "@/components/AnalyticsScripts";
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

const defaultTitle =
  "HYROPS | Websites, Mobile Apps, CRM Software, Digital Marketing & Event Websites";
const defaultDescription =
  "Your Vision. Our Creativity. Digital Excellence. Business websites from ₹6,999, e-commerce from ₹14,999, mobile apps from ₹15,000, CRM & business software, digital marketing from ₹3,999/mo, and event websites from ₹999 in Kerala, India.";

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
    icon: [{ url: "/logo-icon.svg", type: "image/svg+xml" }],
    shortcut: "/logo-icon.svg",
    apple: "/logo-icon.svg",
  },
  openGraph: {
    title: defaultTitle,
    description: defaultDescription,
    url: contactConfig.websiteUrl,
    siteName: "HYROPS",
    images: [
      {
        url: "/images/demo-supermarket.jpg",
        width: 1200,
        height: 900,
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
    images: ["/images/demo-supermarket.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#09091B",
  colorScheme: "light",
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${contactConfig.websiteUrl}/#organization`,
  name: "HYROPS",
  url: contactConfig.websiteUrl,
  logo: `${contactConfig.websiteUrl}/logo.svg`,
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
      <body className="min-h-screen flex flex-col bg-[#FAF9FF] text-[#0F1021] antialiased overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <AnalyticsScripts />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
