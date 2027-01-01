import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
} from "lucide-react";
import { getWhatsAppUrl } from "@/config/site";
import { ACTIVE_DIVISIONS } from "@/config/divisions";
import { PROJECTS } from "@/data/projects";
import type { Division } from "@/types/division";
import { DivisionFAQ } from "./DivisionFAQ";
import { DivisionIcon } from "./DivisionIcon";
import { DivisionHeroVisual } from "./DivisionVisuals";

export function DivisionLandingPage({ division }: { division: Division }) {
  const { theme } = division;

  const portfolioProjects = division.portfolioSlugs
    .map((slug) => PROJECTS.find((p) => p.slug === slug && !p.isDemoReference))
    .filter((p): p is (typeof PROJECTS)[number] => Boolean(p));

  const otherDivisions = ACTIVE_DIVISIONS.filter((d) => d.slug !== division.slug);

  const enquiryUrl = `/contact?service=${encodeURIComponent(
    division.enquiryDefaults.serviceFallback
  )}&package=${encodeURIComponent(division.enquiryDefaults.divisionLabel)}`;

  const whatsappUrl = getWhatsAppUrl(
    `Hi Nirman Studio, I'd like to enquire about ${division.name} (${division.subtitle}).`
  );

  return (
    <div>
      {/* SECTION 01 — HERO */}
      <section
        className="relative overflow-hidden border-b border-white/10 py-14 text-[#f7f5f0] lg:py-20"
        style={{
          backgroundColor: theme.darkBg,
          backgroundImage: `linear-gradient(to right, ${theme.gridLineRgba} 1px, transparent 1px)`,
          backgroundSize: "calc(100% / 12) 100%",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full blur-[120px]"
          style={{ backgroundColor: theme.glowRgba }}
        />

        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/divisions"
              className="inline-flex items-center gap-2 font-mono text-xs text-[#f7f5f0]/75 uppercase transition-colors hover:text-[#f7f5f0]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>All Divisions</span>
            </Link>

            <span
              className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase"
              style={{
                borderColor: theme.darkBorderRgba,
                backgroundColor: theme.darkSurface,
                color: theme.secondary,
              }}
            >
              <DivisionIcon name={division.icon} className="h-3.5 w-3.5" />
              <span>
                {division.number} / {division.name} · {division.pillarLabel}
              </span>
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p
                className="font-mono text-xs font-semibold tracking-[0.14em] uppercase"
                style={{ color: theme.secondary }}
              >
                {division.subtitle}
              </p>
              <h1 className="mt-4 text-4xl leading-[0.98] font-semibold tracking-[-0.04em] sm:text-5xl lg:text-[3.75rem]">
                {division.headline}
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#f7f5f0]/75 sm:text-lg">
                {division.tagline} {division.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#division-services"
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-transform hover:-translate-y-0.5"
                  style={{
                    backgroundColor: theme.primary,
                    color: theme.onPrimary,
                    boxShadow: `0 12px 30px -10px ${theme.glowRgba}`,
                  }}
                >
                  <span>Explore Services</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  href={enquiryUrl}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-[#f7f5f0] transition-colors hover:bg-white/[0.1]"
                >
                  <span>Get a Quote</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <DivisionHeroVisual kind={division.heroVisual} theme={theme} />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02 — ABOUT THE DIVISION */}
      <section
        className="py-16 text-[#171717] lg:py-24"
        style={{ backgroundColor: theme.lightBg }}
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span
                className="font-mono text-xs font-semibold tracking-[0.14em] uppercase"
                style={{ color: theme.accentOnLight }}
              >
                About {division.name}
              </span>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Built around real business needs.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#59544e]">
                {division.aboutSummary}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-6">
              <div className="rounded-2xl border border-[#171717]/10 bg-white p-6">
                <h3
                  className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase"
                  style={{ color: theme.accentOnLight }}
                >
                  Problems Solved
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#171717]/85">
                  {division.problemsSolved.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: theme.accentOnLight }}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div
                className="rounded-2xl border border-[#171717]/10 p-6"
                style={{ backgroundColor: theme.lightSoft }}
              >
                <h3
                  className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase"
                  style={{ color: theme.accentOnLight }}
                >
                  Who It Helps
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#171717]/85">
                  {division.idealFor.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: theme.accentOnLight }}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03 — OUR SERVICES */}
      <section
        id="division-services"
        className="scroll-mt-20 border-t border-white/10 py-16 text-[#f7f5f0] lg:py-24"
        style={{ backgroundColor: theme.darkBg }}
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl">
            <span
              className="font-mono text-xs font-semibold tracking-[0.14em] uppercase"
              style={{ color: theme.secondary }}
            >
              Our Services · {division.services.length} Listings
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Explore {division.shortName} Capabilities
            </h2>
            <p className="mt-2 text-sm text-[#f7f5f0]/70 sm:text-base">
              Items marked <strong className="text-[#f7f5f0]">Preview</strong> or{" "}
              <strong className="text-[#f7f5f0]">Draft</strong> are Phase 1 placeholder
              offerings open for early discovery enquiries without fixed package pricing.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {division.services.map((service) => {
              const targetHref =
                service.existingUrl ??
                `/divisions/${division.slug}/${service.slug}`;
              const isPublished = service.status === "published";

              return (
                <article
                  key={service.id}
                  className="flex flex-col justify-between rounded-2xl border p-6 transition-transform duration-200 hover:-translate-y-1"
                  style={{
                    backgroundColor: theme.darkSurface,
                    borderColor: isPublished
                      ? theme.darkBorderRgba
                      : "rgba(255,255,255,0.12)",
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]"
                        style={{ color: theme.secondary }}
                      >
                        <DivisionIcon name={service.icon} className="h-5 w-5" />
                      </span>
                      <span
                        className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase"
                        style={
                          isPublished
                            ? {
                                backgroundColor: theme.glowRgba,
                                color: theme.secondary,
                              }
                            : {
                                backgroundColor: "rgba(255,255,255,0.08)",
                                color: "rgba(247,245,240,0.75)",
                              }
                        }
                      >
                        {service.status}
                      </span>
                    </div>

                    <h3 className="mt-5 text-xl font-semibold">{service.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#f7f5f0]/72">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <Link
                      href={targetHref}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold transition-opacity hover:opacity-80"
                      style={{ color: theme.secondary }}
                    >
                      <span>{isPublished ? "Learn More" : "View Preview"}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>

                    <Link
                      href={
                        service.pricing?.href ??
                        `/contact?service=${encodeURIComponent(
                          division.enquiryDefaults.serviceFallback
                        )}&package=${encodeURIComponent(
                          `${division.name} — ${service.name}`
                        )}`
                      }
                      className="rounded-full border border-white/15 px-3.5 py-1.5 font-mono text-[10px] font-semibold text-[#f7f5f0] hover:border-white/40"
                    >
                      {service.pricing?.label ?? "Request a Quote"}
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 04 — BUSINESS USE CASES */}
      <section
        className="py-16 text-[#171717] lg:py-24"
        style={{ backgroundColor: theme.lightBg }}
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl">
            <span
              className="font-mono text-xs font-semibold tracking-[0.14em] uppercase"
              style={{ color: theme.accentOnLight }}
            >
              Illustrative Use Cases
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              How Businesses Apply {division.shortName}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {division.useCases.map((uc, idx) => (
              <article
                key={uc.id}
                className="flex flex-col justify-between rounded-2xl border border-[#171717]/10 bg-white p-6"
              >
                <div>
                  <span
                    className="font-mono text-[11px] font-bold"
                    style={{ color: theme.accentOnLight }}
                  >
                    Example {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold">{uc.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#59544e]">
                    {uc.scenario}
                  </p>
                </div>
                <p
                  className="mt-4 rounded-xl px-3 py-2 text-xs text-[#171717]/80"
                  style={{ backgroundColor: theme.lightSoft }}
                >
                  {uc.outcomeNote}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 05 — OUR WORK (ONLY VERIFIED EXISTING PROJECTS) */}
      {portfolioProjects.length > 0 ? (
        <section
          className="border-t border-white/10 py-16 text-[#f7f5f0] lg:py-24"
          style={{ backgroundColor: theme.darkBg }}
        >
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span
                  className="font-mono text-xs font-semibold tracking-[0.14em] uppercase"
                  style={{ color: theme.secondary }}
                >
                  Verified Portfolio
                </span>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
                  Related Shipped Work
                </h2>
              </div>
              <Link
                href="/work"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold underline underline-offset-4"
                style={{ color: theme.secondary }}
              >
                <span>View Full Portfolio</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
              {portfolioProjects.map((project) => (
                <article
                  key={project.slug}
                  className="flex flex-col justify-between overflow-hidden rounded-2xl border border-white/12"
                  style={{ backgroundColor: theme.darkSurface }}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                    <Image
                      src={project.heroImage}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="flex flex-col justify-between p-4">
                    <div>
                      <p
                        className="font-mono text-[10px] uppercase"
                        style={{ color: theme.secondary }}
                      >
                        {project.category}
                      </p>
                      <h3 className="mt-1 text-base font-semibold">{project.title}</h3>
                    </div>
                    <div className="mt-4 flex items-center justify-between gap-2 text-xs">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#f7f5f0]/75 hover:text-[#f7f5f0]"
                      >
                        Live Site
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                      <Link
                        href={`/work/${project.slug}`}
                        className="inline-flex items-center gap-1 font-semibold"
                        style={{ color: theme.secondary }}
                      >
                        Case Study
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* SECTION 06 & 07 — HOW WE WORK & FAQS */}
      <section
        className="py-16 text-[#171717] lg:py-24"
        style={{ backgroundColor: theme.lightBg }}
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div>
            <span
              className="font-mono text-xs font-semibold tracking-[0.14em] uppercase"
              style={{ color: theme.accentOnLight }}
            >
              How We Work
            </span>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              Clear Process, Zero Guesswork
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {division.process.map((step) => (
                <div
                  key={step.step}
                  className="rounded-2xl border border-[#171717]/10 bg-white p-6"
                >
                  <span
                    className="font-mono text-xs font-bold"
                    style={{ color: theme.accentOnLight }}
                  >
                    Step {step.step}
                  </span>
                  <h3 className="mt-2 text-base font-semibold">{step.title}</h3>
                  <p className="mt-1.5 text-sm text-[#59544e]">{step.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span
                className="font-mono text-xs font-semibold tracking-[0.14em] uppercase"
                style={{ color: theme.accentOnLight }}
              >
                FAQs
              </span>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight">
                Common Questions
              </h2>
              <p className="mt-2 text-sm text-[#59544e]">
                Straight answers about {division.name} scope, discovery enquiries, and
                how Phase 1 preview services work.
              </p>
            </div>
            <div className="lg:col-span-8">
              <DivisionFAQ faqs={division.faqs} theme={theme} />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 08 — START A PROJECT */}
      <section
        className="border-t border-white/10 py-16 text-[#f7f5f0] lg:py-20"
        style={{ backgroundColor: theme.darkBg }}
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div
            className="flex flex-col justify-between gap-6 rounded-[28px] border p-8 sm:p-12 lg:flex-row lg:items-center"
            style={{
              backgroundColor: theme.darkSurface,
              borderColor: theme.darkBorderRgba,
            }}
          >
            <div className="max-w-2xl">
              <span
                className="font-mono text-xs font-semibold tracking-[0.14em] uppercase"
                style={{ color: theme.secondary }}
              >
                Start a Project · {division.name}
              </span>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Ready to discuss your {division.shortName} goal?
              </h2>
              <p className="mt-2 text-sm text-[#f7f5f0]/75 sm:text-base">
                Share your requirements and our team will prepare a tailored scope
                recommendation.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <Link
                href={enquiryUrl}
                className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-transform hover:-translate-y-0.5"
                style={{
                  backgroundColor: theme.primary,
                  color: theme.onPrimary,
                }}
              >
                <span>Open Enquiry Form</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-5 py-3.5 text-sm font-semibold text-[#f7f5f0] hover:bg-white/[0.1]"
              >
                <MessageCircle className="h-4 w-4" style={{ color: theme.secondary }} />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 09 — EXPLORE OTHER DIVISIONS */}
      <section className="border-t border-white/10 bg-[#0d0a08] py-14 text-[#f7f5f0]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <p className="font-mono text-xs tracking-[0.14em] text-[#a69f96] uppercase">
            Explore Other Nirman Studio Divisions
          </p>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {otherDivisions.map((other) => (
              <Link
                key={other.id}
                href={`/divisions/${other.slug}`}
                className="group flex items-center justify-between gap-4 rounded-2xl border p-6 transition-transform duration-200 hover:-translate-y-1"
                style={{
                  backgroundColor: other.theme.darkSurface,
                  borderColor: other.theme.darkBorderRgba,
                }}
              >
                <div>
                  <span
                    className="font-mono text-[10px] font-semibold tracking-[0.14em] uppercase"
                    style={{ color: other.theme.secondary }}
                  >
                    {other.number} / {other.name} · {other.pillarLabel}
                  </span>
                  <h3 className="mt-1.5 text-xl font-semibold text-[#f7f5f0]">
                    {other.subtitle}
                  </h3>
                  <p className="mt-1 text-xs text-[#f7f5f0]/70">{other.tagline}</p>
                </div>
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-transform group-hover:scale-105"
                  style={{
                    backgroundColor: other.theme.primary,
                    color: other.theme.onPrimary,
                  }}
                >
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
