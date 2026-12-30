import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Clock } from "lucide-react";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { SectionPill } from "@/components/SectionPill";
import { ServiceShowcaseModules } from "@/components/ServiceShowcaseModules";
import { siteConfig } from "@/config/site";
import { ACTIVE_SERVICES, getServiceBySlug } from "@/data/services";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildServiceJsonLd,
} from "@/lib/seo";
import { SERVICE_SEO_MAP } from "@/lib/seo-pages";

export function generateStaticParams() {
  return ACTIVE_SERVICES.filter(
    (service) => service.slug !== "shopify-store-development"
  ).map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };
  const seo = SERVICE_SEO_MAP[slug];

  return buildPageMetadata({
    title: seo?.title || service.title,
    description: seo?.description || `${service.tagline} Delivered by ${siteConfig.name}.`,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const seo = SERVICE_SEO_MAP[service.slug];
  const otherServices = ACTIVE_SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.title, path: `/services/${service.slug}` },
  ]);
  const serviceJsonLd = buildServiceJsonLd(service);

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
      <section className="editorial-grid-lines border-b border-white/10 bg-[#130c08] py-16 text-[#f7f5f0] lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-mono text-xs text-[#a69f96] uppercase transition-colors hover:text-[#ff633e]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to All Services</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <SectionPill label={`Service ${service.index}`} tone="dark" />
              <h1 className="mt-5 text-4xl leading-[0.98] font-semibold tracking-[-0.04em] sm:text-5xl lg:text-[4.25rem]">
                {service.title}
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#a69f96]">
                {service.tagline}
              </p>
            </div>

            <div className="flex flex-col gap-3 rounded-2xl border border-white/12 bg-[#1a110c] p-6 lg:col-span-4">
              <span className="flex items-center gap-2 font-mono text-xs text-[#ff633e]">
                <Clock className="h-4 w-4" aria-hidden="true" />
                Typical Timeline: {service.timeline}
              </span>
              <p className="text-xs leading-relaxed text-[#a69f96]">
                Workflow: {service.processFocus}
              </p>
              <p className="font-mono text-[11px] text-[#f7f5f0]/75">
                Delivered remotely for growing brands across India &amp; globally.
              </p>
              <div className="flex flex-col gap-0 pt-1">
                {service.slug === "business-website-development" ||
                service.slug === "ecommerce-website-development" ? (
                  <Link
                    href="/services/shopify-store-development"
                    className="inline-flex min-h-[44px] items-center py-1.5 font-mono text-xs text-[#b7e268] underline decoration-[#95BF47]/60 underline-offset-4 hover:text-[#f7f5f0] sm:min-h-0"
                  >
                    Shopify Basic Store Launch Package (₹30,000)
                  </Link>
                ) : null}
                {seo?.relatedPricingSlug && seo?.relatedPricingLabel ? (
                  <Link
                    href={`/pricing/${seo.relatedPricingSlug}`}
                    className="inline-flex min-h-[44px] items-center py-1.5 font-mono text-xs text-[#f7f5f0]/85 underline decoration-[#ff633e]/70 underline-offset-4 hover:text-[#ff633e] sm:min-h-0"
                  >
                    {seo.relatedPricingLabel}
                  </Link>
                ) : null}
                {seo?.relatedWorkSlug && seo?.relatedWorkLabel ? (
                  <Link
                    href={`/work/${seo.relatedWorkSlug}`}
                    className="inline-flex min-h-[44px] items-center py-1.5 font-mono text-xs text-[#32AFFF] underline decoration-[#32AFFF]/60 underline-offset-4 hover:text-[#65C8FF] sm:min-h-0"
                  >
                    {seo.relatedWorkLabel}
                  </Link>
                ) : null}
              </div>
              <Link
                href={`/contact?service=${encodeURIComponent(service.title)}`}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#f24e1e] px-5 py-3 text-sm font-semibold text-[#f7f5f0] transition-colors hover:bg-[#ff633e]"
              >
                <span>Request Scope &amp; Quote</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f5f0] py-16 text-[#171717] lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Overview &amp; Approach
              </h2>
              <p className="mt-4 text-base font-medium leading-relaxed text-[#171717]">
                {service.shortDescription}
              </p>
              <p className="mt-3 text-base leading-relaxed text-[#59544e]">
                {service.overview}
              </p>

              <div className="mt-8 rounded-2xl border border-[#171717]/12 bg-[#e8e6e1]/75 p-6">
                <h3 className="font-mono text-xs font-semibold tracking-[0.14em] text-[#f24e1e] uppercase">
                  Who This Is Built For
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {service.idealFor.map((audience) => (
                    <li
                      key={audience}
                      className="flex items-start gap-2.5 text-sm text-[#171717]/85"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#f24e1e]" />
                      <span>{audience}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-[#171717]/12 bg-white p-8">
                <span className="font-mono text-xs tracking-[0.14em] text-[#f24e1e] uppercase">
                  Included Deliverables
                </span>
                <ul className="mt-6 divide-y divide-[#171717]/10">
                  {service.deliverables.map((item, idx) => (
                    <li key={item} className="flex items-baseline gap-4 py-4">
                      <span className="font-mono text-xs text-[#f24e1e]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="text-base font-medium text-[#171717]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <ServiceShowcaseModules service={service} />

          {/* Related Services */}
          <div className="mt-16 border-t border-[#171717]/12 pt-12">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold tracking-tight">Other Services</h2>
              <Link
                href="/services"
                className="text-sm font-semibold text-[#f24e1e] hover:underline"
              >
                View All
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {otherServices.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  className="group rounded-2xl border border-[#171717]/12 bg-white p-6 transition-colors hover:border-[#f24e1e]"
                >
                  <span className="font-mono text-xs text-[#f24e1e]">{rel.index}</span>
                  <h3 className="mt-2 text-lg font-semibold text-[#171717] group-hover:text-[#f24e1e]">
                    {rel.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#59544e]">{rel.shortDescription}</p>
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
