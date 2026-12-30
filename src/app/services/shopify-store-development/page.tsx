import { ShopifyLaunchExperience } from "@/components/shopify/ShopifyLaunchExperience";
import { SHOPIFY_FAQS } from "@/config/shopify/faqs";
import { PRIMARY_SHOPIFY_PLAN } from "@/config/shopify/plans";
import { formatShopifyInr } from "@/config/shopify/pricing";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  getCanonicalUrl,
  ORG_SCHEMA_ID,
} from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Shopify Website Development in India",
  description: `Launch your Shopify store with Nirman Studio for ${formatShopifyInr(
    PRIMARY_SHOPIFY_PLAN.basePackagePrice
  )}, including 3 months of Shopify Basic subscription, professional design, payment setup and store management training.`,
  path: "/services/shopify-store-development",
});

export default function ShopifyServicePage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    {
      name: "Shopify Website Development",
      path: "/services/shopify-store-development",
    },
  ]);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Shopify Website Development",
    serviceType: "Shopify Store Development",
    description:
      "Complete Shopify Basic store launch package covering storefront design, payment gateway setup, manual COD, shipping rules, basic SEO, testing, training, 3 months Shopify Basic subscription coverage, and 1 month complimentary maintenance.",
    url: getCanonicalUrl("/services/shopify-store-development"),
    provider: {
      "@id": ORG_SCHEMA_ID,
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    offers: {
      "@type": "Offer",
      price: String(PRIMARY_SHOPIFY_PLAN.basePackagePrice),
      priceCurrency: "INR",
      url: getCanonicalUrl("/services/shopify-store-development"),
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: SHOPIFY_FAQS.slice(0, 12).map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <ShopifyLaunchExperience />
    </>
  );
}
