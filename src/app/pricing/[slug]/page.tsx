import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Check,
  Clock,
  CreditCard,
  Layers,
  Shield,
  Sparkles,
} from "lucide-react";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { SectionPill } from "@/components/SectionPill";
import { siteConfig } from "@/config/site";
import {
  getPackageBySlug,
  PACK_COMPARISON_ROWS,
  PREMIUM_THREE_MONTH_PHASES,
  PRICING_PACKAGES,
} from "@/data/agency";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { PRICING_SEO_MAP } from "@/lib/seo-pages";

const PACKAGE_CONTACT_SERVICE_MAP: Record<string, string> = {
  "starter-website": "Landing Page Design & Development",
  "business-website": "Business Website Development",
  "custom-digital-experience": "Business Website Development",
  "growth-3-month-extension": "Multiple Services (Web + Social)",
};

export function generateStaticParams() {
  return PRICING_PACKAGES.map((pkg) => ({ slug: pkg.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);
  if (!pkg) return { title: "Package Not Found" };
  const seo = PRICING_SEO_MAP[slug];

  return buildPageMetadata({
    title: seo?.title || `${pkg.name} (${pkg.shortAmount})`,
    description:
      seo?.description || `${pkg.packTitle} — ${pkg.description} By ${siteConfig.name}.`,
    path: `/pricing/${pkg.slug}`,
  });
}

export default async function PricingDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);
  if (!pkg) notFound();

  const otherPackages = PRICING_PACKAGES.filter((item) => item.slug !== pkg.slug);
  const showTimeline = pkg.slug === "growth-3-month-extension";
  const seo = PRICING_SEO_MAP[pkg.slug];
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: pkg.name, path: `/pricing/${pkg.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <section className="editorial-grid-lines border-b border-white/10 bg-[#130c08] py-16 text-[#f7f5f0] lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <Link
            href="/#pricing"
            className="inline-flex items-center gap-2 font-mono text-xs text-[#a69f96] uppercase transition-colors hover:text-[#ff633e]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Packages</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionPill label={pkg.badge} tone="dark" />
              <div className="mt-5 flex flex-wrap items-baseline gap-4">
                <h1 className="text-4xl leading-[0.98] font-semibold tracking-[-0.04em] sm:text-5xl lg:text-[4rem]">
                  {pkg.name}
                </h1>
                <span className="font-mono text-2xl font-bold text-[#ff633e] sm:text-3xl">
                  {pkg.shortAmount}
                </span>
              </div>
              <p className="mt-2 font-mono text-xs text-[#a69f96]">{pkg.packTitle}</p>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#f7f5f0]/80 sm:text-lg">
                {pkg.description}
              </p>
              {seo?.relatedServiceSlug || seo?.relatedWorkSlug ? (
                <div className="mt-4 flex flex-wrap items-center gap-5">
                  {seo.relatedServiceSlug && seo.relatedServiceLabel ? (
                    <Link
                      href={`/services/${seo.relatedServiceSlug}`}
                      className="inline-flex min-h-[44px] items-center gap-1.5 py-1.5 font-mono text-xs text-[#32AFFF] underline decoration-[#32AFFF]/60 underline-offset-4 hover:text-[#65C8FF] sm:min-h-0"
                    >
                      <span>{seo.relatedServiceLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  ) : null}
                  {seo.relatedWorkSlug && seo.relatedWorkLabel ? (
                    <Link
                      href={`/work/${seo.relatedWorkSlug}`}
                      className="inline-flex min-h-[44px] items-center gap-1.5 py-1.5 font-mono text-xs text-[#ff633e] underline decoration-[#ff633e]/60 underline-offset-4 hover:text-[#f7f5f0] sm:min-h-0"
                    >
                      <span>{seo.relatedWorkLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  ) : null}
                </div>
              ) : null}
            </div>

            <div className="flex flex-col gap-3 rounded-2xl border border-white/12 bg-[#1a110c] p-6 lg:col-span-5">
              <div className="flex items-baseline justify-between gap-2 border-b border-white/10 pb-3">
                <span className="font-mono text-xs text-[#a69f96] uppercase">
                  Pricing Structure
                </span>
                <span className="font-mono text-base font-semibold text-[#ff633e]">
                  {pkg.startingPrice}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-[#a69f96]">{pkg.priceNote}</p>
              <p className="flex items-center gap-2 text-xs text-[#f7f5f0]/85">
                <Clock className="h-3.5 w-3.5 shrink-0 text-[#ff633e]" aria-hidden="true" />
                <span>Scope: {pkg.pagesScope}</span>
              </p>
              <p className="flex items-center gap-2 text-xs text-[#f7f5f0]/85">
                <Calendar className="h-3.5 w-3.5 shrink-0 text-[#ff633e]" aria-hidden="true" />
                <span>Timeline: {pkg.timeline}</span>
              </p>
              <p className="flex items-center gap-2 text-xs text-[#f7f5f0]/85">
                <Shield className="h-3.5 w-3.5 shrink-0 text-[#ff633e]" aria-hidden="true" />
                <span>{pkg.support}</span>
              </p>

              <div className="mt-2 flex flex-col gap-2.5 sm:flex-row">
                <Link
                  href={`/checkout?package=${encodeURIComponent(pkg.slug)}`}
                  className="btn-orange-electric inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold"
                >
                  <CreditCard className="h-4 w-4" aria-hidden="true" />
                  <span>Pay Online (Razorpay)</span>
                </Link>
                <Link
                  href={(() => {
                    const mappedService = PACKAGE_CONTACT_SERVICE_MAP[pkg.slug];
                    return mappedService
                      ? `/contact?package=${encodeURIComponent(pkg.name)}&service=${encodeURIComponent(mappedService)}`
                      : `/contact?package=${encodeURIComponent(pkg.name)}`;
                  })()}
                  className="btn-electric-hover inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-[#130c08] px-5 py-3 text-sm font-semibold text-[#f7f5f0]"
                >
                  <span>{pkg.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              {pkg.slug === "custom-digital-experience" ? (
                <Link
                  href="/custom-build"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#32AFFF]/40 bg-[#32AFFF]/10 px-5 py-2.5 text-xs font-semibold text-[#65C8FF] transition-colors hover:bg-[#32AFFF]/20"
                >
                  <span>Build Scope &amp; Estimate Price in Calculator</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f5f0] py-16 text-[#171717] lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          {pkg.extendsFrom ? (
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#f24e1e]/30 bg-[#f24e1e]/10 px-4 py-2 font-mono text-xs font-semibold text-[#f24e1e] uppercase">
              <Layers className="h-4 w-4" aria-hidden="true" />
              <span>{pkg.extendsFrom}</span>
            </div>
          ) : null}

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Core Deliverables */}
            <div className="rounded-[24px] border border-[#171717]/12 bg-white p-7 sm:p-8 lg:col-span-5">
              <span className="font-mono text-xs tracking-[0.14em] text-[#f24e1e] uppercase">
                Core Deliverables Included
              </span>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                What you receive
              </h2>
              <ul className="mt-6 space-y-3.5">
                {pkg.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#f24e1e]"
                      aria-hidden="true"
                    />
                    <span className="text-[#171717]/85">{item}</span>
                  </li>
                ))}
              </ul>

              {pkg.offerCallout ? (
                <div className="mt-8 rounded-2xl border border-[#f24e1e]/30 bg-[#f24e1e]/8 p-5">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-wider text-[#f24e1e] uppercase">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{pkg.offerCallout.badge}</span>
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-[#171717]/85">
                    {pkg.offerCallout.text}
                  </p>
                </div>
              ) : null}
            </div>

            {/* Grouped Feature Breakdowns */}
            <div className="space-y-5 lg:col-span-7">
              {pkg.featureGroups.map((group) => (
                <div
                  key={group.heading}
                  className="rounded-[24px] border border-[#171717]/12 bg-white p-7 sm:p-8"
                >
                  <h3 className="font-mono text-xs font-semibold tracking-[0.14em] text-[#f24e1e] uppercase">
                    {group.heading}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {group.items.map((entry) => (
                      <li
                        key={entry}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[#171717]/85"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f24e1e]"
                        />
                        <span>{entry}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* 3-Month Campaign Breakdown (Highlighted on 3-Month Offer tier) */}
          {showTimeline ? (
            <div className="mt-12 rounded-[24px] border border-white/10 bg-[#130c08] p-7 text-[#f7f5f0] sm:p-9">
              <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 lg:flex-row lg:items-end">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.14em] text-[#ff633e] uppercase">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>3-Month Campaign &amp; Free Update Timeline</span>
                  </span>
                  <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                    3 Months of Marketing for the Price of 2 Months —{" "}
                    <span className="text-[#ff633e]">~20 Reels + 3 Months Free Updates</span>
                  </h2>
                </div>
                <span className="shrink-0 rounded-full bg-[#f24e1e] px-4 py-1.5 font-mono text-xs font-semibold text-[#f7f5f0]">
                  Instagram · Facebook · Twitter/X
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
                {PREMIUM_THREE_MONTH_PHASES.map((phase) => (
                  <div
                    key={phase.month}
                    className="rounded-2xl border border-white/10 bg-[#1a110c] p-5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-[#ff633e] uppercase">
                        {phase.month}
                      </span>
                      <span className="rounded-full border border-white/15 px-2.5 py-0.5 font-mono text-[10px] text-[#f7f5f0]/80">
                        Free Updates
                      </span>
                    </div>
                    <p className="mt-3 text-base font-semibold text-[#f7f5f0]">
                      {phase.modLimit}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#a69f96]">
                      {phase.marketing}
                    </p>
                    <p className="mt-3 border-t border-white/10 pt-2.5 font-mono text-[11px] text-[#f7f5f0]/75">
                      {phase.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* Full 4-Plan Comparison Table */}
          <div className="mt-12 overflow-hidden rounded-[24px] border border-[#171717]/12 bg-[#130c08] text-[#f7f5f0]">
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
                ₹10,000 Starter · ₹25,000+ Business · Custom · 3-Month Offer
              </p>
            </div>

            <div className="divide-y divide-white/10">
              <div className="hidden grid-cols-12 bg-white/[0.03] px-6 py-3 font-mono text-[11px] font-semibold tracking-wider text-[#a69f96] uppercase lg:grid">
                <div className="col-span-4">Feature</div>
                <div className="col-span-2">₹10,000</div>
                <div className="col-span-2 text-[#ff633e]">₹25,000+</div>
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
                      ₹25,000+:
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

          {/* Other Packages */}
          <div className="mt-14 border-t border-[#171717]/12 pt-10">
            <h2 className="text-xl font-semibold tracking-tight">Other Packages</h2>
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              {otherPackages.map((other) => (
                <Link
                  key={other.slug}
                  href={`/pricing/${other.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-[#171717]/12 bg-white p-6 transition-colors hover:border-[#f24e1e]"
                >
                  <div>
                    <span className="font-mono text-[11px] text-[#f24e1e] uppercase">
                      {other.badge}
                    </span>
                    <h3 className="mt-2 text-lg font-semibold text-[#171717] group-hover:text-[#f24e1e]">
                      {other.name}
                    </h3>
                    <p className="mt-1 font-mono text-xl font-bold text-[#171717]">
                      {other.shortAmount}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#171717] group-hover:text-[#f24e1e]">
                    <span>Explore Features &amp; Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
