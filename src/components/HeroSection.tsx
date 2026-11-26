"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { ElectricHeroWaves } from "@/components/ElectricHeroWaves";
import { siteConfig } from "@/config/site";
import { trackEvent } from "@/lib/analytics";

export function HeroSection() {
  return (
    <section
      aria-label="Hero"
      className="relative flex min-h-[calc(100svh-72px)] flex-col justify-between overflow-hidden border-b border-white/10 bg-[#11100F] text-[#F4F0E8]"
    >
      {/* 12-column Swiss editorial lines */}
      <div
        aria-hidden="true"
        className="editorial-grid-lines pointer-events-none absolute inset-0 mx-auto max-w-[1440px]"
      />
      {/* Animated Electric Blue Waves matching reference layout positions */}
      <ElectricHeroWaves />

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-4 pt-8 pb-12 sm:px-6 sm:pt-10 lg:px-10 lg:pt-12 lg:pb-16">
        {/* Top Swiss Metadata Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="grid grid-cols-1 gap-3 border-b border-white/12 pb-5 font-mono text-[11px] tracking-[0.14em] text-[#a69f96] uppercase sm:grid-cols-3 sm:items-center"
        >
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 bg-[#32AFFF]" aria-hidden="true" />
            <span>Digital Creative Agency · {siteConfig.domain}</span>
          </div>
          <div className="sm:text-center">
            <span>Websites · Landing Pages · Social Creative</span>
          </div>
          <div className="flex items-center gap-2 sm:justify-end">
            <span>{siteConfig.tagline}</span>
            <span className="h-2 w-2 rounded-full bg-[#32AFFF]" aria-hidden="true" />
          </div>
        </motion.div>

        {/* Giant Architectural Condensed + Editorial Headline Zone (Spacious, Uncongested) */}
        <div className="my-auto py-10 lg:py-14">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05, ease: "easeOut" }}
            className="flex flex-col gap-7"
          >
            <p className="font-display text-[clamp(3.3rem,10.5vw,9.4rem)] leading-[0.86] tracking-[-0.01em] text-[#FF5738] uppercase select-none">
              NIRMAN STUDIO
            </p>

            {/* Asymmetrical 12-col split below giant display mark */}
            <div className="grid grid-cols-1 gap-6 border-t border-white/12 pt-7 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-4">
                <span className="font-mono text-xs tracking-[0.12em] text-[#32AFFF] uppercase">
                  (01 — Digital Presence)
                </span>
                <p className="mt-2.5 font-mono text-xs text-[#F4F0E8]/70">
                  Crafted for small businesses, startups &amp; ambitious brands.
                </p>
              </div>

              <div className="lg:col-span-8">
                <h1 className="text-3xl leading-[1.06] font-semibold tracking-[-0.035em] text-[#F4F0E8] sm:text-5xl lg:text-[3.4rem]">
                  Your Business Deserves a{" "}
                  <span className="text-[#32AFFF]">Better Digital Presence.</span>
                </h1>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F4F0E8]/75 sm:text-lg">
                  We design and build digital experiences that help businesses look
                  professional, connect with customers and grow online.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    href="/#enquiry"
                    onClick={() =>
                      trackEvent("cta_click", { label: "hero_start_project" })
                    }
                    className="group inline-flex items-center gap-3 rounded-full bg-[#FF5738] py-2.5 pr-2.5 pl-6 text-sm font-semibold tracking-tight text-[#F4F0E8] transition-colors hover:bg-[#ff6d52]"
                  >
                    <span>Start a Project</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F4F0E8] text-[#FF5738] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </Link>

                  <Link
                    href="/#work"
                    onClick={() =>
                      trackEvent("cta_click", { label: "hero_explore_work" })
                    }
                    className="inline-flex items-center gap-2 rounded-full border border-[#32AFFF]/55 bg-[#11100F]/80 px-6 py-3.5 text-sm font-medium tracking-tight text-[#F4F0E8] transition-colors hover:border-[#32AFFF] hover:bg-[#32AFFF]/10"
                  >
                    <span>Explore Our Work</span>
                    <ArrowDownRight
                      className="h-4 w-4 text-[#32AFFF]"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Subtle Scroll Anchor Bar */}
        <div className="flex items-center justify-between border-t border-white/10 pt-4 font-mono text-[11px] tracking-[0.14em] text-[#a69f96] uppercase">
          <span>Scroll to explore studio &amp; work</span>
          <Link
            href="/#studio-preview"
            className="text-[#32AFFF] transition-colors hover:text-[#65C8FF]"
          >
            02 / Studio Preview ↓
          </Link>
        </div>
      </div>
    </section>
  );
}
