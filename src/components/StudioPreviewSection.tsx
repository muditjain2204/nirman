"use client";

import { useState } from "react";
import Link from "next/link";
import { m } from "framer-motion";

interface EditorialDivisionRow {
  id: string;
  label: string;
  href: string;
  accent: string;
}

const EDITORIAL_DIVISIONS: EditorialDivisionRow[] = [
  {
    id: "web-development",
    label: "Web",
    href: "/divisions/web-development",
    accent: "#FF4D0A",
  },
  {
    id: "ai-automation",
    label: "AI",
    href: "/divisions/ai-automation",
    accent: "#3DF0A8",
  },
  {
    id: "creative-marketing",
    label: "Creative",
    href: "/divisions/creative-marketing",
    accent: "#FF3F9A",
  },
];

const CINEMATIC_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Pure Swiss-editorial typography-driven division selector matching the exact
 * NIRMAN Web / NIRMAN AI / NIRMAN Creative composition.
 * - Top edge blends seamlessly from the Hero's #11100F + Swiss grid lines into #050505.
 * - Positioned at z-[5] so ElectricHeroWaves (z-[8], pointer-events-none, mix-blend-screen)
 *   flows and overlaps right across the blended dark canvas without blocking clicks.
 * - Each <Link> spans 100% width and height edge-to-edge and is ALWAYS visible (never
 *   hidden behind a 108% overflow clip waiting for scroll threshold).
 */
export function StudioPreviewSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section
      id="studio-preview"
      aria-label="Nirman Studio Divisions"
      className="relative z-[5] w-full p-0 pt-10 pb-8 text-[#F7F5EE] sm:pt-14 sm:pb-12 lg:pt-20 lg:pb-14"
      style={{
        background:
          "linear-gradient(to bottom, rgba(17, 16, 15, 0) 0%, rgba(10, 9, 8, 0.65) 14%, #050505 32%, #050505 100%)",
      }}
      onMouseLeave={() => setHoveredId(null)}
    >
      <div className="flex w-full flex-col">
        {EDITORIAL_DIVISIONS.map((division, idx) => {
          const isHovered = hoveredId === division.id;
          const isDimmed = hoveredId !== null && !isHovered;
          const hasDivider = idx < EDITORIAL_DIVISIONS.length - 1;

          return (
            <Link
              key={division.id}
              href={division.href}
              prefetch
              onMouseEnter={() => setHoveredId(division.id)}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => setHoveredId(division.id)}
              onBlur={() => setHoveredId(null)}
              aria-label={`Nirman ${division.label}`}
              className="group relative block w-full px-[3%] py-2 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] active:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-[-2px] sm:py-2.5 lg:py-3 motion-reduce:transition-none"
              style={{
                opacity: isDimmed ? 0.28 : 1,
              }}
            >
              <m.div
                initial={{ opacity: 0.92, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: CINEMATIC_EASE,
                }}
                className="flex w-full items-baseline justify-between gap-3 whitespace-nowrap sm:gap-6"
              >
                {/* Left: Oversized True Italic Ultra-Black Geometric Sans (Montserrat 900 Italic) */}
                <span
                  className="inline-block pr-[0.06em] text-[clamp(2rem,10.5vw,11.4rem)] leading-[0.82] font-black italic tracking-[-0.03em] uppercase transition-[transform,color] duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] sm:group-hover:translate-x-3.5 sm:group-focus-visible:translate-x-3.5 motion-reduce:transform-none motion-reduce:transition-none"
                  style={{
                    fontFamily:
                      "var(--font-nirman-black), var(--font-dm-sans), ui-sans-serif, sans-serif",
                    color: isHovered ? division.accent : "#F7F5EE",
                  }}
                >
                  NIRMAN
                </span>

                {/* Right: Oversized High-Contrast Didone Italic Serif (Bodoni Moda Italic 600) */}
                <span
                  className="inline-block pr-[0.1em] text-right text-[clamp(2.15rem,11.1vw,12.2rem)] leading-[0.82] font-semibold italic tracking-[-0.02em] transition-[transform,color] duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] sm:group-hover:-translate-x-3.5 sm:group-focus-visible:-translate-x-3.5 motion-reduce:transform-none motion-reduce:transition-none"
                  style={{
                    fontFamily:
                      "var(--font-bodoni-moda), Georgia, 'Times New Roman', serif",
                    color: isHovered ? "#F7F5EE" : division.accent,
                  }}
                >
                  {division.label}
                </span>
              </m.div>

              {/* Subtle 1px internal divider only (between rows 1–2 and 2–3) */}
              {hasDivider ? (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-[3.2%] bottom-0 left-[3.2%] h-px bg-white/[0.16] sm:right-[4%] sm:left-[4%]"
                />
              ) : null}

              {/* Accent 1px divider sweeping left-to-right on hover/focus */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-0 bottom-0 left-0 h-px origin-left transition-transform duration-[540ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                style={{
                  backgroundColor: division.accent,
                  transform: isHovered ? "scaleX(1)" : "scaleX(0)",
                }}
              />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
