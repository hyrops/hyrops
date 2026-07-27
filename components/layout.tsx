import type { Metadata } from "next";
import { Inter } from "next/font/google";
import type { ReactNode } from "react";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

import "@/app/globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Hyrops IT Services | Cloud, DevOps & Software Engineering",
    template: "%s | Hyrops IT Services",
  },
  description:
    "Hyrops IT Services helps businesses build secure, scalable, and modern digital solutions through cloud technologies, DevOps automation, and software engineering.",
  keywords: [
    "Hyrops IT Services",
    "Cloud Solutions",
    "Azure DevOps",
    "DevOps Services",
    "Website Development",
    "Application Development",
    "Managed Services",
    "Cloud Migration",
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Hyrops IT Services",
    title: "Hyrops IT Services | Cloud, DevOps & Software Engineering",
    description:
      "Secure, scalable, and modern digital solutions for ambitious businesses.",
  },
};

type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-slate-50 text-[#0F172A] antialiased`}>
        <div className="flex min-h-screen flex-col">
          <Navbar />

          <main className="flex-1">{children}</main>

          <Footer />
        </div>
      </body>
    </html>
  );
}