import type { MetadataRoute } from "next";
import { contactConfig } from "@/config/contactConfig";
import { serviceSubpages } from "@/lib/servicesData";
import { solutionSubpages } from "@/lib/solutionsData";
import { blogPosts } from "@/lib/blogData";
import { localLandingPages } from "@/lib/localPagesData";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = contactConfig.websiteUrl;
  const now = new Date();

  const staticRoutes = [
    "",
    "/website-development",
    "/app-development",
    "/crm-software",
    "/digital-marketing",
    "/event-websites",
    "/business-solutions",
    "/services",
    "/solutions",
    "/locations",
    "/pricing",
    "/portfolio",
    "/industries",
    "/about",
    "/careers",
    "/blog",
    "/contact",
    "/privacy-policy",
    "/terms",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
    priority:
      route === ""
        ? 1
        : [
            "/website-development",
            "/app-development",
            "/crm-software",
            "/digital-marketing",
            "/event-websites",
            "/pricing",
          ].includes(route)
        ? 0.9
        : 0.8,
  }));

  const serviceRoutes = serviceSubpages.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: service.division === "Primary" ? 0.85 : 0.75,
  }));

  const solutionRoutes = solutionSubpages.map((solution) => ({
    url: `${baseUrl}/solutions/${solution.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const blogRoutes = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.isoDate),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const localRoutes = localLandingPages.map((loc) => ({
    url: `${baseUrl}/locations/${loc.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...serviceRoutes, ...solutionRoutes, ...blogRoutes, ...localRoutes];
}
