import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { ACTIVE_DIVISIONS } from "@/config/divisions";
import { PRICING_PACKAGES } from "@/data/agency";
import { PROJECTS } from "@/data/projects";
import { ACTIVE_SERVICES } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, "");
  const coreUpdated = new Date("2026-12-07T00:00:00.000Z");
  const legalUpdated = new Date("2026-11-26T00:00:00.000Z");

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: coreUpdated, changeFrequency: "weekly", priority: 1 },
    {
      url: `${baseUrl}/services`,
      lastModified: coreUpdated,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/work`,
      lastModified: coreUpdated,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/pricing`,
      lastModified: coreUpdated,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/custom-build`,
      lastModified: coreUpdated,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: coreUpdated,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: coreUpdated,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: legalUpdated,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: legalUpdated,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = ACTIVE_SERVICES.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: coreUpdated,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const projectRoutes: MetadataRoute.Sitemap = PROJECTS.filter(
    (project) => !project.isDemoReference
  ).map((project) => ({
    url: `${baseUrl}/work/${project.slug}`,
    lastModified: coreUpdated,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const pricingRoutes: MetadataRoute.Sitemap = PRICING_PACKAGES.map((pkg) => ({
    url: `${baseUrl}/pricing/${pkg.slug}`,
    lastModified: coreUpdated,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const divisionRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/divisions`,
      lastModified: coreUpdated,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...ACTIVE_DIVISIONS.map((division) => ({
      url: `${baseUrl}/divisions/${division.slug}`,
      lastModified: coreUpdated,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
  ];

  return [
    ...staticRoutes,
    ...divisionRoutes,
    ...serviceRoutes,
    ...pricingRoutes,
    ...projectRoutes,
  ];
}
