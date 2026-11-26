"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Layers3 } from "lucide-react";
import { ActionPillButton, SectionPill } from "@/components/SectionPill";
import { PORTFOLIO_CATEGORIES, ProjectCategory, PROJECTS } from "@/data/projects";
import { trackEvent } from "@/lib/analytics";

export function PortfolioSection() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All Projects" | ProjectCategory
  >("All Projects");

  const filteredProjects =
    selectedCategory === "All Projects"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  const featuredProject = PROJECTS[0];

  return (
    <section id="work" aria-labelledby="work-heading" className="bg-[#130c08] px-3 py-6 sm:px-6 lg:px-10">
      {/* Warm Ivory Rounded Editorial Container (ref2 lower showcase silhouette) */}
      <div className="mx-auto max-w-[1440px] rounded-[28px] bg-[#f7f5f0] px-5 py-12 text-[#171717] sm:rounded-[36px] sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        {/* Top Headline Row */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
          <div>
            <h2
              id="work-heading"
              className="text-4xl leading-[0.98] font-semibold tracking-[-0.04em] sm:text-5xl lg:text-[4rem]"
            >
              <span className="text-[#f24e1e]">Projects</span>{" "}
              <span className="text-[#171717]">that</span>
              <br />
              <span className="text-[#171717]">drive enquiries</span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-2 sm:items-end">
            <SectionPill label="Selected Work" tone="light" />
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#171717]/15 bg-[#e8e6e1] px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-[#59544e] uppercase">
              <Layers3 className="h-3 w-3 text-[#f24e1e]" aria-hidden="true" />
              <span>Sample Concept Showcases</span>
            </span>
          </div>
        </div>

        {/* Ref2-inspired Signature 3-Panel Featured Concept Triptych */}
        {featuredProject ? (
          <div className="mt-10">
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              {/* Left Vertical Visual */}
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#130c08] lg:col-span-3 lg:aspect-auto lg:min-h-[340px]">
                <Image
                  src="/images/showcase-amber-portrait.jpg"
                  alt="Nirman Studio visual direction specimen"
                  fill
                  sizes="(max-width: 1024px) 100vw, 25vw"
                  className="object-cover"
                />
              </div>

              {/* Center Wide Feature Identity Card */}
              <Link
                href={`/work/${featuredProject.slug}`}
                onClick={() =>
                  trackEvent("project_view", { label: featuredProject.title })
                }
                className="group relative flex min-h-[320px] flex-col justify-between overflow-hidden rounded-2xl bg-[#130c08] p-6 text-[#f7f5f0] sm:p-8 lg:col-span-6 lg:min-h-[340px]"
              >
                <Image
                  src="/images/showcase-gradient-identity.jpg"
                  alt={`${featuredProject.title} editorial visual system`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/35" />

                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="font-mono text-xs tracking-[0.14em] text-[#f7f5f0] uppercase">
                    ◆ {featuredProject.mockupPreview.brandMark}
                  </span>
                  <span className="rounded-full border border-white/25 bg-black/30 px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-[#f7f5f0] uppercase backdrop-blur-sm">
                    {featuredProject.sampleLabel}
                  </span>
                </div>

                <div className="relative z-10 mt-auto flex items-end justify-between gap-4 pt-12">
                  <div>
                    <h3 className="text-2xl leading-tight font-semibold tracking-tight sm:text-3xl">
                      {featuredProject.title} —<br />
                      {featuredProject.category}
                    </h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {featuredProject.mockupPreview.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/35 px-3 py-1 text-[11px] font-medium text-[#f7f5f0]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f7f5f0] text-[#171717] transition-transform duration-200 group-hover:translate-x-1">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>

              {/* Right Studio Social/Print Visual */}
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#e8e6e1] lg:col-span-3 lg:aspect-auto lg:min-h-[340px]">
                <Image
                  src="/images/work-social-showcase.jpg"
                  alt="Editorial grid and social creative direction showcase"
                  fill
                  sizes="(max-width: 1024px) 100vw, 25vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-col justify-between gap-4 border-b border-[#171717]/12 pb-10 sm:flex-row sm:items-center">
              <p className="max-w-lg text-sm leading-relaxed text-[#59544e]">
                Every sample project below illustrates our approach to layout clarity,
                industry storytelling, and conversion structure—ready to replace with your
                live brand story.
              </p>
              <ActionPillButton
                href="/work"
                label="Explore Full Portfolio"
                variant="orange"
              />
            </div>
          </div>
        ) : null}

        {/* Interactive Category Filter Bar */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter portfolio projects by category"
            className="flex flex-wrap gap-2"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(category);
                    trackEvent("portfolio_filter", { label: category });
                  }}
                  className={`rounded-full px-4 py-2 text-xs font-semibold tracking-tight transition-all sm:text-sm ${
                    active
                      ? "bg-[#171717] text-[#f7f5f0]"
                      : "border border-[#171717]/15 bg-transparent text-[#59544e] hover:border-[#171717]/40 hover:text-[#171717]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <span className="font-mono text-xs text-[#59544e]">
            Showing {filteredProjects.length} of {PROJECTS.length} concepts
          </span>
        </div>

        {/* Filterable Project Cards Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.slug}
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#171717]/12 bg-white/75 transition-colors hover:border-[#f24e1e]/60"
            >
              <div>
                {/* Visual Thumbnail + Interactive Mini UI Mockup Header */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#171717]">
                  <Image
                    src={project.heroImage}
                    alt={`${project.title} — ${project.sampleLabel}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Sample Label + Category Badges */}
                  <div className="absolute top-3 right-3 left-3 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#130c08]/85 px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider text-[#f7f5f0] uppercase backdrop-blur-sm">
                      {project.sampleLabel}
                    </span>
                    <span className="rounded-full bg-[#f24e1e] px-2.5 py-1 font-mono text-[10px] font-medium text-[#f7f5f0]">
                      {project.category}
                    </span>
                  </div>

                  {/* Mockup Overlay Caption */}
                  <div className="absolute right-4 bottom-3 left-4 text-[#f7f5f0]">
                    <p className="font-mono text-[10px] tracking-[0.14em] text-[#ff633e] uppercase">
                      {project.industry} · {project.year}
                    </p>
                    <h3 className="mt-1 text-xl font-semibold tracking-tight">
                      {project.title}
                    </h3>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6">
                  <p className="text-sm leading-relaxed text-[#59544e]">
                    {project.shortDescription}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.servicesDelivered.map((svc) => (
                      <span
                        key={svc}
                        className="rounded-full border border-[#171717]/12 bg-[#f7f5f0] px-2.5 py-1 text-[11px] font-medium text-[#171717]/80"
                      >
                        {svc}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer CTA */}
              <div className="flex items-center justify-between border-t border-[#171717]/10 px-6 py-4">
                <span className="font-mono text-[11px] text-[#59544e]">
                  Case Breakdown
                </span>
                <Link
                  href={`/work/${project.slug}`}
                  onClick={() => trackEvent("project_view", { label: project.title })}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#f24e1e] uppercase transition-colors hover:text-[#171717]"
                >
                  <span>View Project</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
