"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Layers3 } from "lucide-react";
import {
  BUTTERY_EASE,
  ScrollDriftBlock,
  ScrollReveal,
  SPRING_UPLIFT,
} from "@/components/ScrollMotion";
import { ActionPillButton, SectionPill } from "@/components/SectionPill";
import { TaperedProjectTrack } from "@/components/TaperedProjectTrack";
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
    <section
      id="work"
      aria-labelledby="work-heading"
      className="bg-[#130c08] px-3 py-6 sm:px-6 lg:px-10"
    >
      {/* Warm Ivory Rounded Editorial Container */}
      <div className="mx-auto max-w-[1440px] rounded-[28px] bg-[#f7f5f0] px-5 py-12 text-[#171717] sm:rounded-[36px] sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        {/* Top Headline Row */}
        <ScrollReveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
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
              <span>Live Portfolio Showcase</span>
            </span>
          </div>
        </ScrollReveal>

        {/* Full-Width Borderless 15-Degree Tapered Racing Track Project Showcase */}
        {featuredProject ? (
          <ScrollDriftBlock className="mt-8" lift={32}>
            <TaperedProjectTrack />

            <div className="mt-4 flex flex-col justify-between gap-4 border-b border-[#171717]/12 pb-10 sm:flex-row sm:items-center">
              <p className="max-w-lg text-sm leading-relaxed text-[#59544e]">
                Explore real shipped work across full e-commerce websites with payment
                integration, high-craft brand landing pages, real-time software, and
                AI voice applications.
              </p>
              <ActionPillButton
                href="/work"
                label="Explore Full Portfolio"
                variant="orange"
              />
            </div>
          </ScrollDriftBlock>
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
            Showing {filteredProjects.length} of {PROJECTS.length} projects
          </span>
        </div>

        {/* Filterable Project Cards Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.slug}
              layout
              initial={{ opacity: 0, y: 30, scale: 0.985 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, amount: "some" }}
              transition={{
                duration: 0.65,
                delay: (index % 3) * 0.06,
                ease: BUTTERY_EASE,
              }}
              whileHover={{ y: -6, transition: SPRING_UPLIFT }}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#171717]/12 bg-white/80 transition-colors hover:border-[#f24e1e]/60 hover:shadow-[0_20px_40px_-18px_rgba(23,23,23,0.2)]"
            >
              <div>
                {/* Visual Thumbnail + Overlay Caption */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[#171717]">
                  <Image
                    src={project.heroImage}
                    alt={`${project.title} — ${project.badgeLabel}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/25" />

                  {/* Build Type + Category Badges */}
                  <div className="absolute top-3 right-3 left-3 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#130c08]/85 px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider text-[#f7f5f0] uppercase backdrop-blur-sm">
                      {project.badgeLabel}
                    </span>
                    <span className="shrink-0 rounded-full bg-[#f24e1e] px-2.5 py-1 font-mono text-[10px] font-medium text-[#f7f5f0]">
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

              {/* Card Footer CTAs: Live URL + Case Breakdown */}
              <div className="flex items-center justify-between gap-3 border-t border-[#171717]/10 px-6 py-2">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("project_live_visit", { label: project.title })
                  }
                  className="inline-flex min-h-[44px] items-center gap-1.5 py-2 font-mono text-xs font-semibold text-[#171717] transition-colors hover:text-[#f24e1e] sm:min-h-0"
                >
                  <span>Visit Live Site</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>

                <Link
                  href={`/work/${project.slug}`}
                  onClick={() => trackEvent("project_view", { label: project.title })}
                  className="inline-flex min-h-[44px] items-center gap-1.5 py-2 text-xs font-semibold tracking-wide text-[#f24e1e] uppercase transition-colors hover:text-[#171717] sm:min-h-0"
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
