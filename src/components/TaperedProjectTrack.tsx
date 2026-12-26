"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/projects";
import { trackEvent } from "@/lib/analytics";
import { warmExternalOrigin } from "@/lib/preconnect";

export function TaperedProjectTrack() {
  const [hoveredProject, setHoveredProject] = useState<ProjectItem | null>(null);
  const loopProjects = [...PROJECTS, ...PROJECTS];
  const isPaused = hoveredProject !== null;

  return (
    <div
      onMouseLeave={() => setHoveredProject(null)}
      className="taper-track-stage relative w-full overflow-x-clip py-2"
    >
      {/* Subtle minimal status strip floating directly on canvas */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.14em] text-[#59544e] uppercase">
          <span
            aria-hidden="true"
            className={`h-2 w-2 rounded-full transition-colors ${
              isPaused
                ? "bg-[#32AFFF] shadow-[0_0_10px_#32AFFF]"
                : "animate-pulse bg-[#f24e1e]"
            }`}
          />
          <span>
            {hoveredProject
              ? `Paused · Inspecting ${hoveredProject.title}`
              : `15° Project Showcase Track · ${PROJECTS.length} Live Builds`}
          </span>
        </span>

        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-[#59544e] uppercase">
          {isPaused ? (
            <>
              <Pause className="h-3 w-3 text-[#f24e1e]" aria-hidden="true" />
              <span className="font-semibold text-[#171717]">Paused on Hover</span>
            </>
          ) : (
            <>
              <Play className="h-3 w-3 text-[#f24e1e]" aria-hidden="true" />
              <span>Hover Any Card to Pause</span>
            </>
          )}
        </span>
      </div>

      {/* Soft seamless cream edge fades (borderless track directly on #f7f5f0) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 bottom-0 left-0 z-10 w-8 bg-gradient-to-r from-[#f7f5f0] to-transparent sm:w-16"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 bottom-0 z-10 w-8 bg-gradient-to-l from-[#f7f5f0] to-transparent sm:w-16"
      />

      {/* Full-Width Borderless 15-Degree Tapered Individual Cards */}
      <div className="taper-track-plane relative py-8">
        <div className="taper-track-lane gap-6 sm:gap-7" data-paused={isPaused}>
          {loopProjects.map((project, idx) => {
            const isActiveCard = hoveredProject?.slug === project.slug;
            return (
              <Link
                key={`${project.slug}-${idx}`}
                href={`/work/${project.slug}`}
                prefetch
                onMouseEnter={() => {
                  setHoveredProject(project);
                  warmExternalOrigin(project.liveUrl);
                }}
                onMouseLeave={() => setHoveredProject(null)}
                onFocus={() => {
                  setHoveredProject(project);
                  warmExternalOrigin(project.liveUrl);
                }}
                onBlur={() => setHoveredProject(null)}
                onClick={() => trackEvent("project_view", { label: project.title })}
                className={`group/card relative flex w-[285px] shrink-0 flex-col overflow-hidden rounded-2xl bg-[#130c08] text-[#f7f5f0] transition-all duration-200 ease-out active:scale-[0.985] sm:w-[340px] lg:w-[375px] ${
                  isActiveCard
                    ? "z-20 -translate-y-4 scale-[1.06] shadow-[0_30px_60px_-14px_rgba(50,175,255,0.45),0_14px_30px_-10px_rgba(242,78,30,0.4)] ring-2 ring-[#32AFFF]"
                    : isPaused
                      ? "opacity-65 shadow-[0_18px_36px_-18px_rgba(23,23,23,0.3)]"
                      : "shadow-[0_24px_45px_-18px_rgba(23,23,23,0.42)] hover:ring-2 hover:ring-[#32AFFF]"
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1b1410]">
                  <Image
                    src={project.heroImage}
                    alt={`${project.title} showcase`}
                    fill
                    sizes="(max-width: 640px) 290px, 380px"
                    className="object-cover object-top transition-transform duration-500 group-hover/card:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                  <span className="absolute top-3 left-3 rounded-full bg-[#130c08]/85 px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider text-[#f7f5f0] uppercase backdrop-blur-xs">
                    {project.category}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 px-5 py-4">
                  <div className="min-w-0">
                    <p className="truncate text-lg font-semibold tracking-tight text-[#f7f5f0] transition-colors group-hover/card:text-[#65C8FF]">
                      {project.title}
                    </p>
                    <p className="mt-0.5 truncate font-mono text-[11px] text-[#a69f96]">
                      {project.industry} · {project.year}
                    </p>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f24e1e] text-[#f7f5f0] transition-all duration-300 group-hover/card:rotate-6 group-hover/card:bg-[#32AFFF] group-hover/card:text-[#08131B]">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
