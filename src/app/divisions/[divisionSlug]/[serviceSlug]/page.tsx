import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, ArrowUpRight, MessageCircle } from "lucide-react";
import { DivisionIcon } from "@/components/divisions/DivisionIcon";
import { getWhatsAppUrl } from "@/config/site";
import { ACTIVE_DIVISIONS, getDivisionServiceBySlug } from "@/config/divisions";
import { buildPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  const params: Array<{ divisionSlug: string; serviceSlug: string }> = [];
  for (const division of ACTIVE_DIVISIONS) {
    for (const service of division.services) {
      if (!service.existingUrl) {
        params.push({ divisionSlug: division.slug, serviceSlug: service.slug });
      }
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ divisionSlug: string; serviceSlug: string }>;
}): Promise<Metadata> {
  const { divisionSlug, serviceSlug } = await params;
  const match = getDivisionServiceBySlug(divisionSlug, serviceSlug);
  if (!match) return { title: "Service Preview Not Found" };

  return buildPageMetadata({
    title: `${match.service.name} — ${match.division.name} (Preview)`,
    description: match.service.shortDescription,
    path: `/divisions/${match.division.slug}/${match.service.slug}`,
    noIndex: match.service.status !== "published",
  });
}

export default async function DivisionServicePreviewPage({
  params,
}: {
  params: Promise<{ divisionSlug: string; serviceSlug: string }>;
}) {
  const { divisionSlug, serviceSlug } = await params;
  const match = getDivisionServiceBySlug(divisionSlug, serviceSlug);
  if (!match) notFound();

  const { division, service } = match;
  if (service.existingUrl) {
    redirect(service.existingUrl);
  }

  const { theme } = division;
  const enquiryUrl = `/contact?service=${encodeURIComponent(
    division.enquiryDefaults.serviceFallback
  )}&package=${encodeURIComponent(`${division.name} — ${service.name}`)}`;

  return (
    <section
      className="min-h-[75vh] py-16 text-[#f7f5f0] lg:py-24"
      style={{ backgroundColor: theme.darkBg }}
    >
      <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-10">
        <Link
          href={`/divisions/${division.slug}`}
          className="inline-flex items-center gap-2 font-mono text-xs text-[#f7f5f0]/75 uppercase hover:text-[#f7f5f0]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to {division.name}</span>
        </Link>

        <div
          className="mt-8 rounded-[28px] border p-8 sm:p-12"
          style={{
            backgroundColor: theme.darkSurface,
            borderColor: theme.darkBorderRgba,
          }}
        >
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]"
              style={{ color: theme.secondary }}
            >
              <DivisionIcon name={service.icon} className="h-5 w-5" />
            </span>
            <span
              className="rounded-full border px-3 py-1 font-mono text-[10px] font-semibold tracking-wider uppercase"
              style={{
                borderColor: theme.darkBorderRgba,
                color: theme.secondary,
              }}
            >
              {division.name} · {service.status}
            </span>
          </div>

          <h1 className="mt-6 text-3xl font-semibold tracking-tight sm:text-5xl">
            {service.name}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#f7f5f0]/78 sm:text-lg">
            {service.shortDescription}
          </p>

          <p className="mt-6 rounded-2xl border border-white/10 bg-black/25 p-4 text-sm text-[#f7f5f0]/75">
            This offering is currently listed as a <strong>Phase 1 preview</strong>. Full
            deliverables, package options, and fixed pricing are not published yet—reach
            out for early discovery and a custom quote.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={enquiryUrl}
              className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-transform hover:-translate-y-0.5"
              style={{ backgroundColor: theme.primary, color: theme.onPrimary }}
            >
              <span>Request a Quote</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={getWhatsAppUrl(
                `Hi Nirman Studio, I'd like to enquire about ${service.name} (${division.name}).`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3.5 text-sm font-semibold text-[#f7f5f0] hover:bg-white/[0.08]"
            >
              <MessageCircle className="h-4 w-4" style={{ color: theme.secondary }} />
              <span>Discuss on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
