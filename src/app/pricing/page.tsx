import Link from "next/link";
import { ArrowUpRight, Check, CreditCard } from "lucide-react";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { SectionPill } from "@/components/SectionPill";
import { PACK_COMPARISON_ROWS, PRICING_PACKAGES } from "@/data/agency";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Website & Social Media Pricing Packages (INR)",
  description:
    "Explore transparent Nirman Studio website, Shopify, WooCommerce & social media packages in INR—from the ₹10,000 Starter Pack and ₹30,000+ Business Website to custom builds and 3-month offers.",
  path: "/pricing",
});

export default function PricingIndexPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Pricing", path: "/pricing" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="editorial-grid-lines border-b border-white/10 bg-[#130c08] py-16 text-[#f7f5f0] lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <SectionPill label="Pricing & Packages" tone="dark" />
          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <h1 className="text-4xl leading-[0.98] font-semibold tracking-[-0.04em] sm:text-5xl lg:col-span-7 lg:text-[4rem]">
              Transparent INR packages built for{" "}
              <span className="text-[#ff633e]">growing brands.</span>
            </h1>
            <p className="text-base leading-relaxed text-[#a69f96] lg:col-span-5">
              Compare every website and social creative tier upfront—from our ₹10,000
              Starter Pack and ₹30,000+ Business Website (and basic Shopify / WordPress
              stores) to tailored custom architectures
              and 3-month growth extensions.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f5f0] py-16 text-[#171717] lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {PRICING_PACKAGES.map((pkg) => {
              const highlighted = Boolean(pkg.highlighted);
              return (
                <article
                  key={pkg.id}
                  className={`flex flex-col justify-between rounded-[24px] border p-8 transition-colors ${
                    highlighted
                      ? "border-[#f24e1e] bg-[#130c08] text-[#f7f5f0]"
                      : "border-[#171717]/12 bg-white/85 text-[#171717] hover:border-[#f24e1e]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.12em] uppercase ${
                          highlighted
                            ? "bg-[#f24e1e] text-[#f7f5f0]"
                            : "bg-[#f24e1e]/10 text-[#f24e1e]"
                        }`}
                      >
                        {pkg.badge}
                      </span>
                      <span
                        className={`font-mono text-xs ${
                          highlighted ? "text-[#a69f96]" : "text-[#59544e]"
                        }`}
                      >
                        {pkg.timeline}
                      </span>
                    </div>

                    <div className="mt-5 flex flex-wrap items-baseline justify-between gap-3">
                      <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                        {pkg.name}
                      </h2>
                      <span
                        className={`font-mono text-2xl font-bold sm:text-3xl ${
                          highlighted ? "text-[#ff633e]" : "text-[#f24e1e]"
                        }`}
                      >
                        {pkg.shortAmount}
                      </span>
                    </div>

                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        highlighted ? "text-[#f7f5f0]/80" : "text-[#59544e]"
                      }`}
                    >
                      {pkg.description}
                    </p>

                    <div
                      className={`mt-6 border-t pt-5 ${
                        highlighted ? "border-white/10" : "border-[#171717]/10"
                      }`}
                    >
                      <p
                        className={`font-mono text-[11px] tracking-[0.14em] uppercase ${
                          highlighted ? "text-[#a69f96]" : "text-[#171717]/60"
                        }`}
                      >
                        Included Highlights
                      </p>
                      <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {pkg.deliverables.slice(0, 4).map((item) => (
                          <li
                            key={item}
                            className={`flex items-start gap-2 text-xs ${
                              highlighted ? "text-[#f7f5f0]/85" : "text-[#171717]/80"
                            }`}
                          >
                            <Check
                              className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                                highlighted ? "text-[#ff633e]" : "text-[#f24e1e]"
                              }`}
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <Link
                      href={`/pricing/${pkg.slug}`}
                      className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-colors ${
                        highlighted
                          ? "bg-[#f24e1e] text-[#f7f5f0] hover:bg-[#ff633e]"
                          : "bg-[#171717] text-[#f7f5f0] hover:bg-[#f24e1e]"
                      }`}
                    >
                      <span>Explore Features &amp; Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <Link
                      href={`/checkout?package=${encodeURIComponent(pkg.slug)}`}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2.5 text-xs font-semibold transition-colors ${
                        highlighted
                          ? "border-white/20 text-[#f7f5f0] hover:border-[#32AFFF]"
                          : "border-[#171717]/20 text-[#171717] hover:border-[#f24e1e] hover:text-[#f24e1e]"
                      }`}
                    >
                      <CreditCard className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Book Slot</span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-14 overflow-hidden rounded-[24px] border border-[#171717]/12 bg-[#130c08] text-[#f7f5f0]">
            <div className="flex flex-col justify-between gap-2 border-b border-white/10 px-6 py-5 sm:flex-row sm:items-center">
              <div>
                <span className="font-mono text-[11px] tracking-[0.14em] text-[#ff633e] uppercase">
                  Plan Breakdown Comparison
                </span>
                <h2 className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl">
                  Compare All 4 Packages
                </h2>
              </div>
              <p className="text-xs text-[#a69f96]">
                ₹10,000 Starter · ₹30,000+ Business · Custom · 3-Month Offer
              </p>
            </div>

            <div className="divide-y divide-white/10">
              <div className="hidden grid-cols-12 bg-white/[0.03] px-6 py-3 font-mono text-[11px] font-semibold tracking-wider text-[#a69f96] uppercase lg:grid">
                <div className="col-span-4">Feature</div>
                <div className="col-span-2">₹10,000</div>
                <div className="col-span-2 text-[#ff633e]">₹30,000+</div>
                <div className="col-span-2">Custom</div>
                <div className="col-span-2 text-[#ff633e]">3-Month Offer</div>
              </div>

              {PACK_COMPARISON_ROWS.map((row) => (
                <div
                  key={row.feature}
                  className="grid grid-cols-1 gap-3 px-6 py-4 text-xs lg:grid-cols-12 lg:items-center"
                >
                  <div className="text-sm font-semibold text-[#f7f5f0] lg:col-span-4">
                    {row.feature}
                  </div>
                  <div className="text-[#a69f96] lg:col-span-2">
                    <span className="mr-1 font-mono font-semibold text-[#f7f5f0] lg:hidden">
                      ₹10,000:
                    </span>
                    {row.starter}
                  </div>
                  <div className="text-[#f7f5f0]/90 lg:col-span-2">
                    <span className="mr-1 font-mono font-semibold text-[#ff633e] lg:hidden">
                      ₹30,000+:
                    </span>
                    {row.business}
                  </div>
                  <div className="text-[#a69f96] lg:col-span-2">
                    <span className="mr-1 font-mono font-semibold text-[#f7f5f0] lg:hidden">
                      Custom:
                    </span>
                    {row.custom}
                  </div>
                  <div className="font-medium text-[#f7f5f0] lg:col-span-2">
                    <span className="mr-1 font-mono font-semibold text-[#ff633e] lg:hidden">
                      3-Month Offer:
                    </span>
                    {row.extension}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-5 rounded-[24px] border border-[#f24e1e]/35 bg-white p-7 sm:flex-row sm:items-center">
            <div>
              <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#f24e1e] uppercase">
                Interactive Estimator
              </span>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#171717]">
                Need a custom Website, Mobile App, or Combined quote?
              </h2>
              <p className="mt-1 max-w-2xl text-sm text-[#59544e]">
                Select exact features across 99 website and 66 mobile app modules, inspect
                UI previews, check the ₹50,000 Android Starter preset, and download a
                branded quotation PDF.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-2.5">
              <Link
                href="/services/shopify-store-development"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#008060]/30 bg-[#008060]/10 px-5 py-3 text-sm font-semibold text-[#00664d] transition-colors hover:bg-[#008060] hover:text-white"
              >
                <span>Shopify Basic (₹30,000)</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/custom-build"
                className="btn-orange-electric inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
              >
                <span>Open Custom Build Calculator</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
