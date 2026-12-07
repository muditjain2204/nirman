import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import type { ServiceItem } from "@/data/services";

export const DEFAULT_OG_IMAGE = "/images/work-website-showcase.jpg";
export const ORG_SCHEMA_ID = `${siteConfig.siteUrl.replace(/\/$/, "")}/#organization`;
export const WEBSITE_SCHEMA_ID = `${siteConfig.siteUrl.replace(/\/$/, "")}/#website`;

const BASE_URL = siteConfig.siteUrl.replace(/\/$/, "");

export function getCanonicalUrl(path: string): string {
  if (path === "/" || path === "") return BASE_URL;
  return `${BASE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export interface PageMetadataInput {
  /** Page title segment (layout template appends ` | NIRMAN STUDIO` unless `absoluteTitle` is true) */
  title: string;
  /** Set true on homepage or pages with a complete custom title */
  absoluteTitle?: boolean;
  description: string;
  /** Path relative to site root, e.g. "/" or "/services/business-website-development" */
  path: string;
  /** Full title to display in Open Graph & Twitter cards */
  socialTitle?: string;
  /** Custom OG/Twitter image path or URL */
  image?: string;
  imageAlt?: string;
  /** Mark private or transactional routes as noindex, nofollow */
  noIndex?: boolean;
}

/**
 * Generates consistent Next.js App Router Metadata with self-referencing canonical,
 * route-specific Open Graph (`en_IN`) + Twitter cards, and explicit indexability.
 */
export function buildPageMetadata({
  title,
  absoluteTitle = false,
  description,
  path,
  socialTitle,
  image = DEFAULT_OG_IMAGE,
  imageAlt = "Nirman Studio Digital Creative Agency",
  noIndex = false,
}: PageMetadataInput): Metadata {
  const canonicalUrl = getCanonicalUrl(path);
  const fullSocialTitle =
    socialTitle || (absoluteTitle ? title : `${title} | ${siteConfig.name}`);

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: canonicalUrl,
      siteName: siteConfig.name,
      title: fullSocialTitle,
      description,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullSocialTitle,
      description,
      images: [image],
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {
          robots: {
            index: true,
            follow: true,
          },
        }),
  };
}

export interface BreadcrumbNode {
  name: string;
  path: string;
}

export function buildBreadcrumbJsonLd(items: BreadcrumbNode[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: getCanonicalUrl(item.path),
    })),
  };
}

export function buildServiceJsonLd(service: ServiceItem) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.shortDescription,
    url: getCanonicalUrl(`/services/${service.slug}`),
    provider: {
      "@id": ORG_SCHEMA_ID,
    },
    areaServed: [
      { "@type": "City", name: "Kota" },
      { "@type": "State", name: "Rajasthan" },
      { "@type": "Country", name: "India" },
    ],
  };
}

export function buildRootJsonLdGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_SCHEMA_ID,
        name: siteConfig.name,
        url: BASE_URL,
        image: `${BASE_URL}${DEFAULT_OG_IMAGE}`,
        logo: {
          "@type": "ImageObject",
          url: `${BASE_URL}/images/nirman-logo.png`,
          width: 256,
          height: 256,
        },
        description: siteConfig.description,
        slogan: siteConfig.tagline,
        email: siteConfig.contact.email,
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer service",
          telephone: "+91-94611-68417",
          email: siteConfig.contact.email,
          url: `${BASE_URL}/contact`,
          availableLanguage: ["English", "Hindi"],
        },
        areaServed: [
          { "@type": "City", name: "Kota" },
          { "@type": "State", name: "Rajasthan" },
          { "@type": "Country", name: "India" },
        ],
        sameAs: [
          siteConfig.socials.instagram,
          siteConfig.socials.facebook,
          siteConfig.socials.linkedin,
        ],
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_SCHEMA_ID,
        url: BASE_URL,
        name: siteConfig.name,
        description: siteConfig.description,
        publisher: {
          "@id": ORG_SCHEMA_ID,
        },
        inLanguage: "en-IN",
      },
    ],
  };
}
