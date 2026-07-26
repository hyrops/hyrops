import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),

  title: {
    default: "Hyrops IT Services",
    template: "%s | Hyrops IT Services",
  },

  description:
    "Hyrops IT Services provides Cloud Consulting, Azure DevOps, Kubernetes, Platform Engineering, AI Solutions, Website Development, Application Development, and Digital Engineering services.",

  keywords: [
    "Hyrops",
    "Hyrops IT Services",
    "Cloud Consulting",
    "Azure",
    "Azure DevOps",
    "Microsoft Azure",
    "Kubernetes",
    "Docker",
    "Terraform",
    "Platform Engineering",
    "Cloud Engineering",
    "Application Development",
    "Website Development",
    "Digital Transformation",
    "DevOps",
    "CI/CD",
    "Next.js",
    "React",
    "Software Development",
    "Managed Services",
    "IT Consulting",
  ],

  authors: [
    {
      name: "Hyrops IT Services",
      url: "http://localhost:3000",
    },
  ],

  creator: "Hyrops IT Services",

  publisher: "Hyrops IT Services",

  applicationName: "Hyrops IT Services",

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
      {
        url: "/favicon.ico",
      },
      {
        url: "/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
      {
        url: "/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
    ],

    shortcut: "/favicon.ico",

    apple: "/apple-touch-icon.png",
  },

  openGraph: {
    title: "Hyrops IT Services",

    description:
      "Cloud Engineering • Azure DevOps • Kubernetes • Platform Engineering • AI Solutions",

    url: "http://localhost:3000",

    siteName: "Hyrops IT Services",

    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Hyrops IT Services",
      },
    ],

    locale: "en_US",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title: "Hyrops IT Services",

    description:
      "Cloud Engineering • Azure DevOps • Kubernetes • Platform Engineering • AI Solutions",

    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col bg-white antialiased">
        <Navbar />

        <main className="flex-1">{children}</main>

        <Footer />
      </body>
    </html>
  );
}