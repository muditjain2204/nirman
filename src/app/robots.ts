import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, "");
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Keep /checkout, /sign-in, and /sign-up crawlable so search engines
      // read and process their meta `noindex` directives rather than keeping
      // URL-only results indexed.
      disallow: ["/api/", "/portal/"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
