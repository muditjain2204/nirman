import Link from "next/link";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { EcommerceSolutionsSection } from "@/components/EcommerceSolutionsSection";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { SectionPill } from "@/components/SectionPill";
import { CORE_SERVICES } from "@/data/services";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Website, Ecommerce & Social Media Services",
  description:
    "Explore Nirman Studio services: business websites, Shopify & WooCommerce ecommerce stores, showroom landing pages, website redesigns, Instagram reels & Facebook management.",
  path: "/services",
});

export default function ServicesPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <section className="editorial-grid-lines border-b border-white/10 bg-[#130c08] py-16 text-[#f7f5f0] lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <SectionPill label="Capabilities" tone="dark" />
          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <h1 className="text-4xl leading-[0.98] font-semibold tracking-[-0.04em] sm:text-5xl lg:col-span-7 lg:text-[4rem]">
              Website development &amp; social services{" "}
              <span className="text-[#ff633e]">built to convert.</span>
            </h1>
            <p className="text-base leading-relaxed text-[#a69f96] lg:col-span-5">
              Nine focused disciplines across web engineering, social brand growth, and
              complete ecommerce solutions—including Shopify and WordPress + WooCommerce
              store development.{" "}
              <Link
                href="/pricing"
                className="font-medium text-[#f7f5f0] underline decoration-[#ff633e]/70 underline-offset-4 hover:text-[#ff633e]"
              >
                Explore INR pricing tiers
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f5f0] py-16 text-[#171717] lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="mb-8 flex items-end justify-between gap-4 border-b border-[#171717]/10 pb-5">
            <div>
              <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#f24e1e] uppercase">
                Core Capabilities · 01 – 06
              </span>
              <h2 className="mt-1.5 text-2xl font-semibold tracking-tight sm:text-3xl">
                Websites &amp; Social Media Management
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {CORE_SERVICES.map((service) => (
              <article
                key={service.slug}
                className="flex flex-col justify-between rounded-[24px] border border-[#171717]/12 bg-white/80 p-8 transition-colors hover:border-[#f24e1e]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs tracking-[0.14em] text-[#f24e1e] uppercase">
                      {service.index} ·{" "}
                      {service.category === "web" ? "Web Engineering" : "Social Brand"}
                    </span>
                    <span className="rounded-full bg-[#e8e6e1] px-3 py-1 font-mono text-[11px] text-[#59544e]">
                      {service.timeline}
                    </span>
                  </div>

                  <h2 className="mt-5 text-2xl font-semibold tracking-tight sm:text-3xl">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#59544e] sm:text-base">
                    {service.overview}
                  </p>

                  {service.premiumOfferNote ? (
                    <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#f24e1e]/30 bg-[#f24e1e]/10 px-3 py-1 text-xs font-semibold text-[#f24e1e]">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{service.premiumOfferNote.headline}</span>
                    </div>
                  ) : null}

                  <div className="mt-6 border-t border-[#171717]/10 pt-5">
                    <p className="font-mono text-[11px] tracking-[0.14em] text-[#171717]/60 uppercase">
                      Key Deliverables
                    </p>
                    <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs text-[#171717]/85"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#f24e1e]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#171717]/10 pt-5">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#171717] hover:text-[#f24e1e]"
                  >
                    <span>View Service Details</span>
                    <ArrowUpRight className="h-4 w-4 text-[#f24e1e]" />
                  </Link>

                  <Link
                    href={`/contact?service=${encodeURIComponent(service.title)}`}
                    className="rounded-full bg-[#f24e1e] px-4 py-2 text-xs font-semibold text-[#f7f5f0] transition-colors hover:bg-[#ff633e]"
                  >
                    Enquire Now
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <EcommerceSolutionsSection tone="dark" />

      <FinalCtaSection />
    </>
  );
}
