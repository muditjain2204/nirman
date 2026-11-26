"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Monitor, Smartphone } from "lucide-react";

export function StudioPreviewSection() {
  const [mockupView, setMockupView] = useState<"desktop" | "social">("desktop");

  return (
    <section
      id="studio-preview"
      aria-label="Interactive Studio Preview"
      className="relative overflow-hidden border-b border-white/10 bg-[#11100F] py-14 text-[#F4F0E8] lg:py-20"
    >
      {/* 12-column Swiss editorial lines */}
      <div
        aria-hidden="true"
        className="editorial-grid-lines pointer-events-none absolute inset-0 mx-auto max-w-[1440px]"
      />
      {/* Subtle electric blue glow behind laptop frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[340px] w-[780px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#32AFFF]/14 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 1, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          {/* Mode Switcher Bar */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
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
              Interactive Studio Preview · Custom Design Architecture
            </span>
          </div>

          {/* Matte Studio Laptop Bezel with luminous electric-blue rim glow */}
          <div className="relative mx-auto max-w-5xl">
            <div className="rounded-t-[20px] border-[2px] border-[#32AFFF]/75 bg-[#161413] p-2.5 shadow-[0_0_52px_-8px_rgba(50,175,255,0.48)] sm:rounded-t-[28px] sm:p-4">
              {/* Top Camera Notch */}
              <div className="mx-auto mb-2 h-1.5 w-16 rounded-full bg-[#2a2523]" />

              {mockupView === "desktop" ? (
                <div className="overflow-hidden rounded-lg bg-[#ff621f] text-[#0b0a09] sm:rounded-xl">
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
                          href="/#enquiry"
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
              ) : (
                <div className="grid grid-cols-1 gap-4 rounded-lg bg-[#16110e] p-4 sm:grid-cols-12 sm:rounded-xl sm:p-6">
                  {/* Mobile Preview Card */}
                  <div className="rounded-xl border border-white/10 bg-[#f7f5f0] p-4 text-[#171717] sm:col-span-5">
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
                      Consistent carousels, visual guidelines, and publishing calendars
                      built around your brand identity.
                    </p>
                  </div>

                  {/* Mobile + Web Conversion Flow Summary */}
                  <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#1e1510] p-5 sm:col-span-7">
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
                      {["Mobile-First UI", "Direct WhatsApp Flow", "Cohesive Grid Design"].map(
                        (pill) => (
                          <span
                            key={pill}
                            className="rounded-full border border-white/15 px-3 py-1 font-mono text-[11px] text-[#f7f5f0]/85"
                          >
                            {pill}
                          </span>
                        )
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Laptop Pedestal Lip + Reflection */}
            <div className="mx-auto h-3.5 w-[96%] rounded-b-xl border-x border-b border-white/10 bg-gradient-to-b from-[#292524] to-[#120f0d]" />
            <div className="mx-auto h-4 w-32 rounded-b-md bg-[#201c1a]" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
