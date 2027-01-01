import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DivisionIcon } from "@/components/divisions/DivisionIcon";
import { DivisionHeroVisual } from "@/components/divisions/DivisionVisuals";
import { SectionPill } from "@/components/SectionPill";
import { ACTIVE_DIVISIONS } from "@/config/divisions";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Our Divisions — Web, AI Automation & Creative",
  description:
    "Explore Nirman Studio's three specialised divisions: Nirman Web (orange), Nirman AI (green), and Nirman Creative (pink) — one connected agency built for growth.",
  path: "/divisions",
});

export default function DivisionsIndexPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Divisions", path: "/divisions" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="editorial-grid-lines border-b border-white/10 bg-[#130c08] py-16 text-[#f7f5f0] lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <SectionPill label="Our Divisions" tone="dark" />
          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <h1 className="text-4xl leading-[0.98] font-semibold tracking-[-0.04em] sm:text-5xl lg:col-span-7 lg:text-[4rem]">
              Three areas of expertise.{" "}
              <span className="text-[#ff633e]">One connected team.</span>
            </h1>
            <p className="text-base leading-relaxed text-[#a69f96] lg:col-span-5">
              Each division has its own dedicated landing page, visual theme, and focus
              area—while sharing Nirman Studio&apos;s engineering standards and direct
              communication.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#0e0b09] py-16 text-[#f7f5f0] lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {ACTIVE_DIVISIONS.map((division) => (
              <article
                key={division.id}
                className="group flex flex-col justify-between rounded-[28px] border p-6 transition-transform duration-300 hover:-translate-y-1.5 sm:p-7"
                style={{
                  backgroundColor: division.theme.darkBg,
                  borderColor: division.theme.darkBorderRgba,
                  boxShadow: `0 24px 60px -24px ${division.theme.glowRgba}`,
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.14em] uppercase"
                      style={{
                        borderColor: division.theme.darkBorderRgba,
                        color: division.theme.secondary,
                        backgroundColor: division.theme.darkSurface,
                      }}
                    >
                      <DivisionIcon name={division.icon} className="h-3.5 w-3.5" />
                      {division.number} / {division.pillarLabel}
                    </span>
                  </div>

                  <h2 className="mt-5 text-2xl font-semibold tracking-tight sm:text-3xl">
                    {division.name}
                  </h2>
                  <p
                    className="mt-1 font-mono text-xs"
                    style={{ color: division.theme.secondary }}
                  >
                    {division.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#f7f5f0]/75">
                    {division.description}
                  </p>

                  <div className="mt-5">
                    <DivisionHeroVisual
                      kind={division.heroVisual}
                      theme={division.theme}
                      compact
                    />
                  </div>

                  <ul className="mt-5 space-y-1.5 text-xs text-[#f7f5f0]/82">
                    {division.services.slice(0, 4).map((svc) => (
                      <li key={svc.id} className="flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: division.theme.primary }}
                        />
                        <span>{svc.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/divisions/${division.slug}`}
                  className="mt-7 inline-flex items-center justify-between rounded-full px-5 py-3 text-sm font-semibold transition-transform hover:scale-[1.01]"
                  style={{
                    backgroundColor: division.theme.primary,
                    color: division.theme.onPrimary,
                  }}
                >
                  <span>Explore {division.shortName}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
