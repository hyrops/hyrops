import type { MetadataRoute } from "next";
import { contactConfig } from "@/config/contactConfig";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${contactConfig.websiteUrl}/sitemap.xml`,
    host: contactConfig.websiteUrl,
  };
}
