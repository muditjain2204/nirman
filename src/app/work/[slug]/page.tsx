import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, ExternalLink, Layers3 } from "lucide-react";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { SectionPill } from "@/components/SectionPill";
import { TrackedExternalLink } from "@/components/TrackedLinks";
import { getProjectBySlug, getRelatedProjects, PROJECTS } from "@/data/projects";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { WORK_SEO_MAP } from "@/lib/seo-pages";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  const seo = WORK_SEO_MAP[slug];

  return buildPageMetadata({
    title: seo?.title || `${project.title} — ${project.badgeLabel}`,
    description: seo?.description || project.tagline,
    path: `/work/${project.slug}`,
    image: project.heroImage,
    imageAlt: `${project.title} — ${project.badgeLabel} website preview`,
    noIndex: Boolean(project.isDemoReference),
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const seo = WORK_SEO_MAP[project.slug];
  const related = getRelatedProjects(project.slug, 2);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Our Work", path: "/work" },
    { name: project.title, path: `/work/${project.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <section className="editorial-grid-lines border-b border-white/10 bg-[#130c08] py-8 text-[#f7f5f0] lg:py-10">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 font-mono text-xs text-[#a69f96] uppercase transition-colors hover:text-[#32AFFF]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to All Projects</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2.5">
              <SectionPill label={project.category} tone="dark" />
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f24e1e]/20 px-3 py-1.5 font-mono text-[11px] tracking-[0.12em] text-[#ff633e] uppercase">
                <Layers3 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{project.badgeLabel}</span>
              </span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
            {/* Left: Project Title, Summary, Primary CTA & Specs */}
            <div className="lg:col-span-5">
              <h1 className="text-4xl leading-[0.98] font-semibold tracking-[-0.04em] sm:text-5xl lg:text-[3.5rem]">
                {project.title}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[#a69f96] sm:text-lg">
                {project.tagline}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <TrackedExternalLink
                  href={project.liveUrl}
                  eventName="project_live_visit"
                  eventPayload={{ label: project.title }}
                  className="btn-orange-electric inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
                >
                  <span>Visit Live Website</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </TrackedExternalLink>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/12 pt-5">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.14em] text-[#a69f96] uppercase">
                    Industry
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#f7f5f0]">
                    {project.industry}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.14em] text-[#a69f96] uppercase">
                    Launch Year
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#f7f5f0]">{project.year}</p>
                </div>
                <div className="col-span-2">
                  <p className="font-mono text-[10px] tracking-[0.14em] text-[#a69f96] uppercase">
                    Services Delivered
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {project.servicesDelivered.map((svc) => (
                      <span
                        key={svc}
                        className="rounded-full border border-white/15 px-2.5 py-1 text-xs text-[#f7f5f0]/85"
                      >
                        {svc}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Compact Clickable Website Preview Container + Description Below */}
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-[22px] border border-white/15 bg-[#1b120d] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.75)] transition-all duration-300 hover:border-[#32AFFF]/65 hover:shadow-[0_24px_60px_-16px_rgba(50,175,255,0.28)]">
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff633e]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                  </div>
                  <TrackedExternalLink
                    href={project.liveUrl}
                    eventName="project_live_visit"
                    eventPayload={{ label: project.title }}
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#a69f96] transition-colors hover:text-[#32AFFF]"
                  >
                    <span>{project.mockupPreview.domain}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </TrackedExternalLink>
                  <span className="font-mono text-[10px] text-[#ff633e] uppercase">
                    {project.badgeLabel}
                  </span>
                </div>

                <TrackedExternalLink
                  href={project.liveUrl}
                  eventName="project_live_visit"
                  eventPayload={{ label: project.title }}
                  ariaLabel={`Open ${project.title} live website`}
                  className="group relative block aspect-[16/9] w-full overflow-hidden bg-[#120b07]"
                >
                  <Image
                    src={project.heroImage}
                    alt={`${project.title} — ${project.badgeLabel} website preview`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-[#32AFFF]/50 bg-[#130c08]/85 px-3 py-1.5 font-mono text-[11px] font-medium text-[#f7f5f0] backdrop-blur-sm transition-all duration-200 group-hover:border-[#32AFFF] group-hover:bg-[#32AFFF] group-hover:text-[#08131B]">
                    <span>{project.mockupPreview.ctaLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </TrackedExternalLink>

                {/* Description below the website container */}
                <div className="border-t border-white/10 bg-[#160f0b] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] tracking-[0.14em] text-[#32AFFF] uppercase">
                      {project.mockupPreview.brandMark}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {project.mockupPreview.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/15 px-2.5 py-0.5 font-mono text-[10px] text-[#f7f5f0]/80"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <h2 className="mt-2 text-lg leading-snug font-semibold tracking-tight text-[#f7f5f0] sm:text-xl">
                    {project.mockupPreview.headline}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#a69f96]">
                    {project.shortDescription}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Breakdown: Overview, Problem, Approach, Outcome, Gallery */}
      <section className="bg-[#f7f5f0] py-16 text-[#171717] lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-10 lg:col-span-7">
              <div>
                <span className="font-mono text-xs tracking-[0.14em] text-[#f24e1e] uppercase">
                  01 · Project Overview
                </span>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                  Context &amp; Objective
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#59544e]">
                  {project.overview}
                </p>
              </div>

              <div className="border-t border-[#171717]/12 pt-8">
                <span className="font-mono text-xs tracking-[0.14em] text-[#f24e1e] uppercase">
                  02 · Problem Statement
                </span>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                  The Challenge
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#59544e]">
                  {project.problemStatement}
                </p>
              </div>

              <div className="border-t border-[#171717]/12 pt-8">
                <span className="font-mono text-xs tracking-[0.14em] text-[#f24e1e] uppercase">
                  03 · Our Approach
                </span>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                  Design &amp; Structural Direction
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#59544e]">
                  {project.ourApproach}
                </p>
              </div>

              <div className="border-t border-[#171717]/12 pt-8">
                <span className="font-mono text-xs tracking-[0.14em] text-[#f24e1e] uppercase">
                  04 · Project Outcome
                </span>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                  Delivered Experience &amp; Value
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#59544e]">
                  {project.outcome}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#171717]/12 bg-[#e8e6e1]/70 p-8">
                <span className="font-mono text-xs tracking-[0.14em] text-[#f24e1e] uppercase">
                  Scope Deliverables
                </span>
                <ul className="mt-5 space-y-3">
                  {project.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#f24e1e]" />
                      <span className="font-medium text-[#171717]">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 border-t border-[#171717]/12 pt-6">
                  <p className="text-xs leading-relaxed text-[#59544e]">
                    Want a tailored website, landing page, or AI web product built for
                    your brand?
                  </p>
                  <Link
                    href={`/contact?service=${encodeURIComponent(project.servicesDelivered[0] || "Business Website Development")}`}
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#f24e1e] px-5 py-3 text-sm font-semibold text-[#f7f5f0] transition-colors hover:bg-[#ff633e]"
                  >
                    <span>Start a Similar Project</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  {seo?.relatedServiceSlug && seo?.relatedServiceLabel ? (
                    <Link
                      href={`/services/${seo.relatedServiceSlug}`}
                      className="mt-2 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 py-1.5 font-mono text-xs text-[#171717]/80 underline decoration-[#f24e1e]/60 underline-offset-4 hover:text-[#f24e1e] sm:min-h-0"
                    >
                      <span>Explore {seo.relatedServiceLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  ) : null}
                </div>
              </div>
            </div>
          </div>

          {/* Visual Gallery */}
          <div className="mt-16 border-t border-[#171717]/12 pt-12">
            <h2 className="text-2xl font-semibold tracking-tight">Visual Gallery</h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {project.galleryImages.map((img) => (
                <figure
                  key={img.caption}
                  className="overflow-hidden rounded-2xl border border-[#171717]/12 bg-white"
                >
                  <div className="relative aspect-[16/10]">
                    <Image
                      src={img.src}
                      alt={img.caption}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption className="px-5 py-3.5 text-xs text-[#59544e]">
                    {img.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          {/* Related Projects */}
          <div className="mt-16 border-t border-[#171717]/12 pt-12">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold tracking-tight">Related Projects</h2>
              <Link
                href="/work"
                className="text-sm font-semibold text-[#f24e1e] hover:underline"
              >
                All Projects
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/work/${rel.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-[#171717]/12 bg-white p-6 transition-colors hover:border-[#f24e1e]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-[#f24e1e] uppercase">
                        {rel.category}
                      </span>
                      <span className="font-mono text-[11px] text-[#59544e]">
                        {rel.badgeLabel}
                      </span>
                    </div>
                    <h3 className="mt-3 text-xl font-semibold text-[#171717] group-hover:text-[#f24e1e]">
                      {rel.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#59544e]">{rel.shortDescription}</p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[#171717] uppercase group-hover:text-[#f24e1e]">
                    <span>View Case</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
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
