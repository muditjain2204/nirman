"use client";

import Image from "next/image";
import { m } from "framer-motion";
import {
  Bot,
  CheckCircle2,
  Code2,
  Globe,
  Layers,
  MessageSquare,
  Mic,
  Sparkles,
  Workflow,
} from "lucide-react";
import type { DivisionTheme } from "@/types/division";

export function WebDivisionVisual({
  theme,
  compact = false,
}: {
  theme: DivisionTheme;
  compact?: boolean;
}) {
  return (
    <div
      className={`relative w-full overflow-hidden rounded-[22px] border p-4 sm:p-5 ${
        compact ? "h-44" : "min-h-[340px] sm:min-h-[380px]"
      }`}
      style={{
        backgroundColor: theme.darkSurface,
        borderColor: theme.darkBorderRgba,
        backgroundImage: `linear-gradient(to right, ${theme.gridLineRgba} 1px, transparent 1px), linear-gradient(to bottom, ${theme.gridLineRgba} 1px, transparent 1px)`,
        backgroundSize: "28px 28px",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full blur-3xl"
        style={{ backgroundColor: theme.glowRgba }}
      />

      {/* Primary Browser Mockup */}
      <m.div
        whileHover={{ y: -4 }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
        className="relative z-10 overflow-hidden rounded-xl border border-white/15 bg-[#130c08] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: theme.primary }} />
            <span className="h-2 w-2 rounded-full bg-amber-400/75" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/75" />
          </div>
          <span className="font-mono text-[9px] text-[#a69f96]">nirman-web.app</span>
          <Globe className="h-3 w-3" style={{ color: theme.secondary }} aria-hidden="true" />
        </div>

        <div className={compact ? "p-2.5" : "p-4"}>
          <div className="grid grid-cols-12 gap-2.5">
            <div className="col-span-7 space-y-2">
              <div
                className="h-2 w-16 rounded-full"
                style={{ backgroundColor: theme.secondary }}
              />
              <div className="h-3 w-4/5 rounded bg-white/85" />
              <div className="h-2.5 w-3/5 rounded bg-white/30" />
              {!compact ? (
                <div className="flex gap-2 pt-2">
                  <span
                    className="rounded-full px-3 py-1 font-mono text-[9px] font-semibold"
                    style={{ backgroundColor: theme.primary, color: theme.onPrimary }}
                  >
                    Launch Site
                  </span>
                  <span className="rounded-full border border-white/20 px-3 py-1 font-mono text-[9px] text-[#a69f96]">
                    View Work
                  </span>
                </div>
              ) : null}
            </div>
            <div className="col-span-5 relative overflow-hidden rounded-lg border border-white/10">
              <div className={compact ? "relative h-16 w-full" : "relative h-28 w-full"}>
                <Image
                  src="/images/projects/maa-laxmi-store.png"
                  alt="Web storefront preview"
                  fill
                  sizes="240px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>

          {!compact ? (
            <div className="mt-4 grid grid-cols-3 gap-2">
              {["Storefronts", "Shopify", "Dashboards"].map((item) => (
                <div
                  key={item}
                  className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-2 font-mono text-[10px] text-[#f7f5f0]/85"
                >
                  {item}
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </m.div>

      {/* Secondary Floating Code Layer */}
      {!compact ? (
        <div className="relative z-20 mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#130c08]/90 px-3.5 py-2 font-mono text-[11px] text-[#f7f5f0]">
            <Code2 className="h-3.5 w-3.5" style={{ color: theme.secondary }} />
            <span>Next.js · Shopify · WooCommerce</span>
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#130c08]/90 px-3 py-2 font-mono text-[10px] text-[#a69f96]">
            <Layers className="h-3.5 w-3.5" style={{ color: theme.primary }} />
            <span>Responsive UI Systems</span>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function AIDivisionVisual({
  theme,
  compact = false,
}: {
  theme: DivisionTheme;
  compact?: boolean;
}) {
  const waveHeights = [30, 62, 44, 88, 56, 94, 42, 76, 36, 68, 50, 82];

  return (
    <div
      className={`relative w-full overflow-hidden rounded-[22px] border p-4 sm:p-5 ${
        compact ? "h-44" : "min-h-[340px] sm:min-h-[380px]"
      }`}
      style={{
        backgroundColor: theme.darkSurface,
        borderColor: theme.darkBorderRgba,
        backgroundImage: `radial-gradient(${theme.gridLineRgba} 1px, transparent 1px)`,
        backgroundSize: "20px 20px",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 h-52 w-52 rounded-full blur-3xl"
        style={{ backgroundColor: theme.glowRgba }}
      />

      {/* Connected Automation Nodes */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        {[
          { label: "Enquiry", icon: MessageSquare },
          { label: "AI Agent", icon: Bot },
          { label: "Workflow", icon: Workflow },
        ].map((node, idx) => {
          const Icon = node.icon;
          return (
            <div key={node.label} className="flex flex-1 items-center gap-2">
              <div
                className="flex flex-1 flex-col items-center justify-center rounded-xl border bg-[#06130d]/90 px-2 py-2.5 text-center"
                style={{
                  borderColor: idx === 1 ? theme.primary : "rgba(255,255,255,0.12)",
                  boxShadow: idx === 1 ? `0 0 24px -6px ${theme.glowRgba}` : undefined,
                }}
              >
                <Icon
                  className={compact ? "h-4 w-4" : "h-5 w-5"}
                  style={{ color: idx === 1 ? theme.secondary : "#9be8c6" }}
                  aria-hidden="true"
                />
                <span className="mt-1 font-mono text-[9.5px] font-medium text-[#e9fbf2]">
                  {node.label}
                </span>
              </div>
              {idx < 2 ? (
                <m.span
                  aria-hidden="true"
                  animate={{ opacity: [0.35, 1, 0.35] }}
                  transition={{ duration: 2.2, repeat: Infinity, delay: idx * 0.5 }}
                  className="hidden h-0.5 w-4 shrink-0 rounded-full sm:block"
                  style={{ backgroundColor: theme.primary }}
                />
              ) : null}
            </div>
          );
        })}
      </div>

      {/* Animated Voice Waveform */}
      <div
        className={`relative z-10 rounded-xl border border-white/10 bg-[#06130d]/90 p-3 ${
          compact ? "mt-3" : "mt-5 p-4"
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span
            className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase"
            style={{ color: theme.secondary }}
          >
            <Mic className="h-3 w-3" aria-hidden="true" />
            Voice &amp; Chat Signal
          </span>
          <span className="font-mono text-[9px] text-[#8ab8a3]">Preview Visual</span>
        </div>
        <div className={`mt-2.5 flex items-center gap-1 ${compact ? "h-8" : "h-12"}`}>
          {waveHeights.map((h, i) => (
            <m.span
              key={i}
              aria-hidden="true"
              animate={{ scaleY: [0.45, 1, 0.55] }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                delay: i * 0.1,
                ease: "easeInOut",
              }}
              className="flex-1 origin-center rounded-full"
              style={{
                height: `${h}%`,
                backgroundColor: i % 3 === 0 ? theme.primary : theme.secondary,
                opacity: 0.85,
              }}
            />
          ))}
        </div>
      </div>

      {/* Sample Conversational Preview Card */}
      {!compact ? (
        <div className="relative z-10 mt-4 space-y-2 rounded-xl border border-white/10 bg-[#06130d]/85 p-3.5 text-xs">
          <div className="flex items-center gap-2 text-[#e9fbf2]">
            <Sparkles className="h-3.5 w-3.5 shrink-0" style={{ color: theme.secondary }} />
            <span className="font-medium">Illustrative Workflow Preview</span>
          </div>
          <div className="flex items-start gap-2 rounded-lg bg-white/[0.04] p-2.5 text-[11px] text-[#b7d9c9]">
            <CheckCircle2
              className="mt-0.5 h-3.5 w-3.5 shrink-0"
              style={{ color: theme.primary }}
            />
            <span>
              Enquiry captured → tagged by service → instant acknowledgement → routed to
              your team for review.
            </span>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function CreativeDivisionVisual({
  theme,
  compact = false,
}: {
  theme: DivisionTheme;
  compact?: boolean;
}) {
  return (
    <div
      className={`relative w-full overflow-hidden rounded-[22px] border p-4 sm:p-5 ${
        compact ? "h-44" : "min-h-[340px] sm:min-h-[380px]"
      }`}
      style={{
        backgroundColor: theme.darkSurface,
        borderColor: theme.darkBorderRgba,
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-16 h-52 w-52 rounded-full blur-3xl"
        style={{ backgroundColor: theme.glowRgba }}
      />

      <div className="relative z-10 grid grid-cols-12 gap-2.5">
        <m.div
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.25 }}
          className={`col-span-7 relative overflow-hidden rounded-xl border border-white/15 ${
            compact ? "h-36" : "h-56"
          }`}
        >
          <Image
            src="/images/projects/sugandh-parfumerie.jpg"
            alt="Editorial creative direction preview"
            fill
            sizes="320px"
            className="object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-2.5">
            <span
              className="font-mono text-[9px] font-semibold tracking-wider uppercase"
              style={{ color: theme.secondary }}
            >
              Editorial Visuals
            </span>
          </div>
        </m.div>

        <div className="col-span-5 flex flex-col gap-2.5">
          <div
            className={`relative overflow-hidden rounded-xl border border-white/15 ${
              compact ? "h-[68px]" : "h-[106px]"
            }`}
          >
            <Image
              src="/images/projects/vastraa-couture.png"
              alt="Campaign creative preview"
              fill
              sizes="200px"
              className="object-cover object-top"
            />
          </div>
          <div
            className={`relative overflow-hidden rounded-xl border border-white/15 ${
              compact ? "h-[68px]" : "h-[106px]"
            }`}
          >
            <Image
              src="/images/projects/nirman-residences-showcase.jpg"
              alt="Architectural visual preview"
              fill
              sizes="200px"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {!compact ? (
        <div className="relative z-10 mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/15 bg-[#160811]/90 px-3.5 py-2.5">
          <span
            className="font-mono text-[10px] font-semibold tracking-wider uppercase"
            style={{ color: theme.secondary }}
          >
            Social · Campaigns · Product Visuals
          </span>
          <div className="flex items-center gap-1.5">
            {[theme.primary, theme.secondary, "#fce7f3"].map((swatch) => (
              <span
                key={swatch}
                aria-hidden="true"
                className="h-3.5 w-3.5 rounded-full border border-white/25"
                style={{ backgroundColor: swatch }}
              />
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function DivisionHeroVisual({
  kind,
  theme,
  compact = false,
}: {
  kind: "web" | "ai" | "creative";
  theme: DivisionTheme;
  compact?: boolean;
}) {
  if (kind === "ai") return <AIDivisionVisual theme={theme} compact={compact} />;
  if (kind === "creative")
    return <CreativeDivisionVisual theme={theme} compact={compact} />;
  return <WebDivisionVisual theme={theme} compact={compact} />;
}
