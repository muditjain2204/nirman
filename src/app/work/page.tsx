import { FinalCtaSection } from "@/components/FinalCtaSection";
import { PortfolioSection } from "@/components/PortfolioSection";
import { SectionPill } from "@/components/SectionPill";
import { buildBreadcrumbJsonLd, buildPageMetadata, getCanonicalUrl } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Website & Landing Page Portfolio",
  description:
    "Browse live websites, payment-ready e-commerce stores, bespoke landing pages, and software builds crafted by Nirman Studio for growing brands.",
  path: "/work",
});

export default function WorkPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Our Work", path: "/work" },
  ]);
  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Website & Landing Page Portfolio | Nirman Studio",
    url: getCanonicalUrl("/work"),
    description:
      "Shipped websites, payment-ready storefronts, bespoke landing pages, and AI web applications by Nirman Studio.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <section className="editorial-grid-lines border-b border-white/10 bg-[#130c08] pt-16 pb-10 text-[#f7f5f0] lg:pt-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <SectionPill label="Portfolio & Live Launches" tone="dark" />
          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <h1 className="text-4xl leading-[0.98] font-semibold tracking-[-0.04em] sm:text-5xl lg:col-span-7 lg:text-[4rem]">
              Shipped websites, landing pages &amp;{" "}
              <span className="text-[#ff633e]">live digital products.</span>
            </h1>
            <p className="text-base leading-relaxed text-[#a69f96] lg:col-span-5">
              From payment-integrated e-commerce stores and luxury landing pages to
              real-time software and AI voice applications—browse our shipped work
              and launch any live site directly.
            </p>
          </div>
        </div>
      </section>

      <PortfolioSection />

      <FinalCtaSection />
    </>
  );
}
