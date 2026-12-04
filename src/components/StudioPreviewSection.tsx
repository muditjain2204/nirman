"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  cubicBezier,
  easeInOut,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Monitor, Smartphone } from "lucide-react";
import { BUTTERY_EASE, ScrollReveal } from "@/components/ScrollMotion";

const LUXURY_EASE = cubicBezier(0.22, 1, 0.36, 1);

export function StudioPreviewSection() {
  const [mockupView, setMockupView] = useState<"desktop" | "social">("desktop");
  const deviceStageRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: deviceStageRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 62,
    damping: 24,
    mass: 0.9,
    restDelta: 0.0005,
  });

  // Velvety ease-in & ease-out curve across full viewport travel
  const deviceOpacity = useTransform(
    smoothProgress,
    [0, 0.14, 0.38, 0.64, 0.88, 1],
    [0, 0.35, 1, 1, 0.35, 0],
    { ease: easeInOut }
  );
  const deviceScale = useTransform(
    smoothProgress,
    [0, 0.14, 0.4, 0.64, 0.88, 1],
    [0, 0.45, 1, 1, 0.45, 0],
    { ease: easeInOut }
  );
  const deviceY = useTransform(
    smoothProgress,
    [0, 0.4, 0.64, 1],
    [-22, 0, 0, 16],
    { ease: LUXURY_EASE }
  );
  const deviceRotateX = useTransform(
    smoothProgress,
    [0, 0.4, 0.64, 1],
    [14, 0, 0, -8],
    { ease: LUXURY_EASE }
  );

  return (
    <section
      id="studio-preview"
      aria-label="Interactive Studio Preview"
      className="relative py-14 text-[#F4F0E8] lg:py-20"
    >
      {/* Subtle electric blue glow behind 3D device stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[360px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#32AFFF]/14 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Mode Switcher Bar */}
        <ScrollReveal yOffset={18}>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-white/[0.03] p-1">
              <button
                type="button"
                onClick={() => setMockupView("desktop")}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                  mockupView === "desktop"
                    ? "bg-[#FF5738] text-[#F4F0E8]"
                    : "text-[#a69f96] hover:text-[#F4F0E8]"
                }`}
              >
                <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Website Studio View</span>
              </button>
              <button
                type="button"
                onClick={() => setMockupView("social")}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                  mockupView === "social"
                    ? "bg-[#FF5738] text-[#F4F0E8]"
                    : "text-[#a69f96] hover:text-[#F4F0E8]"
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Mobile &amp; Social System</span>
              </button>
            </div>

            <span className="font-mono text-[11px] tracking-[0.12em] text-[#a69f96] uppercase">
              Interactive 3D Studio Preview · Custom Design Architecture
            </span>
          </div>
        </ScrollReveal>

        {/* Scroll-Driven 3D Device Reveal Stage (Laptop & Mobile) */}
        <div
          ref={deviceStageRef}
          className="relative mx-auto max-w-5xl [perspective:1600px]"
        >
          <motion.div
            style={{
              opacity: deviceOpacity,
              scale: deviceScale,
              y: deviceY,
              rotateX: deviceRotateX,
              transformStyle: "preserve-3d",
            }}
            className="will-change-transform"
          >
            <AnimatePresence mode="wait">
              {mockupView === "desktop" ? (
                <motion.div
                  key="desktop-3d-laptop"
                  initial={{ opacity: 0, rotateX: 8, scale: 0.96 }}
                  animate={{ opacity: 1, rotateX: 0, scale: 1 }}
                  exit={{ opacity: 0, rotateX: -6, scale: 0.96 }}
                  transition={{ duration: 0.42, ease: BUTTERY_EASE }}
                  className="relative"
                >
                  {/* 3D Aluminum Lid Rim + Bezel */}
                  <div className="relative rounded-t-[22px] border-[2px] border-[#32AFFF]/75 bg-gradient-to-b from-[#23201e] via-[#151312] to-[#0f0d0c] p-2.5 shadow-[0_0_55px_-8px_rgba(50,175,255,0.48),inset_0_1px_1px_rgba(255,255,255,0.22)] sm:rounded-t-[30px] sm:p-4">
                    {/* Subtle diagonal screen glass sheen */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-20 rounded-t-[20px] bg-gradient-to-tr from-transparent via-white/[0.03] to-white/[0.08] sm:rounded-t-[28px]"
                    />

                    {/* Camera Notch */}
                    <div className="mx-auto mb-2 flex h-3 w-24 items-center justify-center gap-1.5 rounded-full bg-[#0d0b0a] shadow-inner">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#1d2d3a] ring-1 ring-[#32AFFF]/35" />
                      <span className="h-1 w-8 rounded-full bg-[#272321]" />
                    </div>

                    {/* Live Laptop Display */}
                    <div className="relative z-10 overflow-hidden rounded-lg bg-[#ff621f] text-[#0b0a09] shadow-[inset_0_0_0_1px_rgba(0,0,0,0.28)] sm:rounded-xl">
                      {/* Top Micro Window Bar */}
                      <div className="flex items-center justify-between border-b border-black/15 px-4 py-2 font-mono text-[10px] tracking-[0.14em] uppercase">
                        <span>NIRMAN.STUDIO / BUILD—2026</span>
                        <span className="hidden sm:inline">CONVERSION ARCHITECTURE</span>
                        <span>MOBILE-FIRST</span>
                      </div>

                      {/* Condensed Ultra-Bold Screen Display */}
                      <div className="px-4 pt-5 pb-4 sm:px-8 sm:pt-7">
                        <div className="font-display text-[clamp(2.8rem,9vw,7.4rem)] leading-[0.86] tracking-[-0.01em] text-[#0b0a09] uppercase">
                          WE BUILD. YOU GROW.
                        </div>

                        {/* Spaced Horizontal Micro Strip */}
                        <div className="mt-4 grid grid-cols-3 gap-2 border-y border-black/20 py-2 font-mono text-[9px] font-medium tracking-[0.18em] uppercase sm:grid-cols-6 sm:text-[10px]">
                          <span>STRATEGY</span>
                          <span>DESIGN</span>
                          <span>WEBSITES</span>
                          <span>LANDING PAGES</span>
                          <span>INSTAGRAM</span>
                          <span>GROWTH</span>
                        </div>

                        {/* Bottom Screen Actions */}
                        <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                          <p className="max-w-md text-xs leading-relaxed font-medium text-[#0b0a09]/90 sm:text-sm">
                            Original editorial design, responsive web builds, and cohesive
                            social presence built specifically to turn visitors into enquiries.
                          </p>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <Link
                              href="/contact"
                              className="inline-flex items-center gap-1.5 rounded-sm bg-[#0b0a09] px-4 py-2 font-mono text-[11px] font-medium tracking-wider text-[#f7f5f0] uppercase transition-colors hover:bg-[#1f1a17]"
                            >
                              <span>↳ Free Discovery Call</span>
                            </Link>
                            <Link
                              href="/work"
                              className="inline-flex items-center gap-1 rounded-sm border border-black/30 px-3.5 py-2 font-mono text-[11px] font-medium tracking-wider text-[#0b0a09] uppercase transition-colors hover:bg-black/10"
                            >
                              <span>See Cases</span>
                            </Link>
                          </div>
                        </div>
                      </div>

                      {/* Signature White Architectural Speed Lines */}
                      <div className="space-y-1.5 bg-[#0b0a09] pt-2 pb-2" aria-hidden="true">
                        <div className="h-[3px] w-full bg-[#f7f5f0]" />
                        <div className="h-[4px] w-full bg-[#f7f5f0]" />
                        <div className="h-[5px] w-full bg-[#f7f5f0]" />
                        <div className="h-[6px] w-full bg-[#f7f5f0]" />
                      </div>
                    </div>
                  </div>

                  {/* 3D Hinged Unibody Aluminum Keyboard Deck + Trackpad */}
                  <div className="relative mx-auto -mt-px w-[104%] -translate-x-[2%] [perspective:900px]">
                    {/* Hinge clutch */}
                    <div className="mx-auto h-2 w-[82%] rounded-b-sm bg-gradient-to-b from-[#0b0908] to-[#262220]" />

                    {/* 3D Angled Keyboard Unibody Deck */}
                    <div
                      aria-hidden="true"
                      className="mx-auto origin-top rounded-t-sm rounded-b-2xl border-x border-b border-white/15 bg-gradient-to-b from-[#2f2b29] via-[#211d1b] to-[#13100f] px-8 pt-2 pb-3 shadow-[0_24px_50px_-10px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.18)] [transform:rotateX(34deg)] sm:px-16"
                    >
                      {/* Keycap Well */}
                      <div className="mx-auto max-w-2xl space-y-1 rounded-md border border-black/40 bg-[#141110] px-3 py-2 opacity-85">
                        <div className="grid grid-cols-12 gap-1">
                          {Array.from({ length: 12 }).map((_, i) => (
                            <span key={i} className="h-1 rounded-[1px] bg-[#2a2523]" />
                          ))}
                        </div>
                        <div className="grid grid-cols-10 gap-1">
                          {Array.from({ length: 10 }).map((_, i) => (
                            <span key={i} className="h-1 rounded-[1px] bg-[#2a2523]" />
                          ))}
                        </div>
                      </div>
                      {/* Recessed Trackpad */}
                      <div className="mx-auto mt-2 h-3.5 w-36 rounded-[3px] border border-white/[0.06] bg-[#1a1615] sm:w-44" />
                    </div>

                    {/* Machined Front Lip + Thumb Notch */}
                    <div className="relative mx-auto -mt-1.5 h-3 w-[97%] rounded-b-2xl border-x border-b border-white/12 bg-gradient-to-b from-[#332e2b] to-[#151211] shadow-[0_12px_28px_rgba(0,0,0,0.75)]">
                      <div className="mx-auto h-1.5 w-24 rounded-b-md bg-[#0e0c0b] shadow-inner" />
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="mobile-3d-phone"
                  initial={{ opacity: 0, rotateY: -10, scale: 0.96 }}
                  animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                  exit={{ opacity: 0, rotateY: 10, scale: 0.96 }}
                  transition={{ duration: 0.42, ease: BUTTERY_EASE }}
                  className="grid grid-cols-1 items-center gap-6 rounded-[24px] border border-white/10 bg-[#16110e]/90 p-5 shadow-[0_30px_65px_-16px_rgba(0,0,0,0.75)] sm:grid-cols-12 sm:p-8"
                >
                  {/* Realistic 3D Titanium Smartphone Chassis */}
                  <div className="flex justify-center [perspective:1200px] sm:col-span-5">
                    <div className="relative w-full max-w-[300px] rounded-[42px] border-[2px] border-[#32AFFF]/70 bg-gradient-to-br from-[#2a2623] via-[#171412] to-[#0c0a09] p-2.5 shadow-[12px_22px_48px_-8px_rgba(0,0,0,0.85),-6px_0_24px_-6px_rgba(50,175,255,0.35),inset_0_1px_1px_rgba(255,255,255,0.28)] [transform:rotateY(10deg)_rotateX(3deg)]">
                      {/* Hardware Side Titanium Buttons */}
                      <span
                        aria-hidden="true"
                        className="absolute top-20 -left-[5px] h-7 w-[3px] rounded-l-sm bg-[#443e3a]"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute top-32 -left-[5px] h-11 w-[3px] rounded-l-sm bg-[#443e3a]"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute top-28 -right-[5px] h-14 w-[3px] rounded-r-sm bg-[#443e3a]"
                      />

                      {/* Phone OLED Glass Screen */}
                      <div className="relative overflow-hidden rounded-[32px] bg-[#f7f5f0] p-4 text-[#171717] shadow-[inset_0_0_0_1px_rgba(0,0,0,0.12)]">
                        {/* Dynamic Island */}
                        <div className="mx-auto mb-3 flex h-5 w-24 items-center justify-end rounded-full bg-[#110e0d] px-2">
                          <span className="h-2 w-2 rounded-full bg-[#1d2e3d] ring-1 ring-[#32AFFF]/40" />
                        </div>

                        <div className="flex items-center justify-between border-b border-[#171717]/10 pb-2.5 font-mono text-[10px] uppercase">
                          <span>@nirman.social</span>
                          <span className="rounded-full bg-[#FF5738] px-2 py-0.5 text-[9px] text-[#f7f5f0]">
                            IG + FB
                          </span>
                        </div>

                        <div className="mt-3 grid grid-cols-3 gap-1.5">
                          <div className="aspect-square rounded-sm bg-[#171717] p-2 text-[9px] font-semibold text-[#f7f5f0]">
                            01. GRID
                          </div>
                          <div className="aspect-square rounded-sm bg-[#FF5738] p-2 text-[9px] font-semibold text-[#f7f5f0]">
                            02. REEL
                          </div>
                          <div className="aspect-square rounded-sm bg-[#e8e6e1] p-2 text-[9px] font-semibold text-[#171717]">
                            03. DROP
                          </div>
                          <div className="aspect-square rounded-sm bg-[#e8e6e1] p-2 text-[9px] font-semibold text-[#171717]">
                            04. STORY
                          </div>
                          <div className="aspect-square rounded-sm bg-[#171717] p-2 text-[9px] font-semibold text-[#ff633e]">
                            05. COPY
                          </div>
                          <div className="aspect-square rounded-sm bg-[#FF5738] p-2 text-[9px] font-semibold text-[#f7f5f0]">
                            06. CTA
                          </div>
                        </div>

                        <p className="mt-3 text-xs leading-snug text-[#59544e]">
                          Consistent carousels, visual guidelines, and publishing
                          calendars built around your brand identity.
                        </p>

                        {/* Home Bar Indicator */}
                        <div
                          aria-hidden="true"
                          className="mx-auto mt-4 h-1 w-24 rounded-full bg-[#171717]/25"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Mobile + Web Conversion Flow Summary */}
                  <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#1e1510] p-6 sm:col-span-7">
                    <div>
                      <span className="font-mono text-[10px] tracking-[0.14em] text-[#32AFFF] uppercase">
                        Connected Web + Social Architecture
                      </span>
                      <h2 className="mt-2 text-xl font-semibold tracking-tight text-[#f7f5f0] sm:text-2xl">
                        From first Instagram impression to booked WhatsApp enquiry.
                      </h2>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#a69f96]">
                        When your social feed and business website share one disciplined
                        visual language, prospects trust your brand faster and reach out
                        with confidence.
                      </p>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {[
                        "Mobile-First UI",
                        "Direct WhatsApp Flow",
                        "Cohesive Grid Design",
                      ].map((pill) => (
                        <span
                          key={pill}
                          className="rounded-full border border-white/15 px-3 py-1 font-mono text-[11px] text-[#f7f5f0]/85"
                        >
                          {pill}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
