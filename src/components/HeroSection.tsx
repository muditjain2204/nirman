"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { BUTTERY_EASE } from "@/components/ScrollMotion";
import { trackEvent } from "@/lib/analytics";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.45,
  });
  const logoY = useTransform(smoothScroll, [0, 1], [0, -34]);
  const heroOpacity = useTransform(smoothScroll, [0, 0.72, 1], [1, 0.85, 0.25]);
  const copyY = useTransform(smoothScroll, [0, 1], [0, -24]);

  return (
    <motion.section
      ref={sectionRef}
      style={{ opacity: heroOpacity }}
      aria-label="Hero"
      className="relative flex min-h-[calc(100svh-72px)] flex-col justify-between text-[#F4F0E8]"
    >

      {/* Top Swiss Metadata Strip (full-width divider line) */}
      <div className="relative z-10 w-full border-b border-white/12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-3 px-4 pt-8 pb-5 font-mono text-[11px] tracking-[0.14em] text-[#a69f96] uppercase sm:grid-cols-3 sm:items-center sm:px-6 sm:pt-10 lg:px-10 lg:pt-12"
        >
          <div className="hidden sm:block" aria-hidden="true" />
          <div className="sm:text-center">
            <span>Websites · Landing Pages · Social Creative</span>
          </div>
          <div className="hidden sm:block" aria-hidden="true" />
        </motion.div>
      </div>

      {/* Full-Canvas Translucent Light-Grey Strip Containing NIRMAN STUDIO */}
      <div className="relative z-10 flex w-full flex-1 items-center bg-white/[0.055] backdrop-blur-[3px]">
        <motion.div
          style={{ y: logoY }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.05, ease: BUTTERY_EASE }}
          className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10 lg:py-10"
        >
          <p className="font-display text-[clamp(3.3rem,10.5vw,9.4rem)] leading-[0.86] tracking-[-0.01em] text-[#FF5738] uppercase drop-shadow-[0_10px_24px_rgba(0,0,0,0.75)] select-none [text-shadow:0_2px_8px_rgba(0,0,0,0.65),0_0_32px_rgba(255,87,56,0.24)]">
            NIRMAN STUDIO
          </p>
        </motion.div>
      </div>

      {/* Bottom Headline & CTAs (full-width divider line above) */}
      <div className="relative z-10 w-full border-t border-white/12">
        <div className="mx-auto w-full max-w-[1440px] px-4 pt-7 pb-12 sm:px-6 lg:px-10 lg:pb-16">
          <motion.div
            style={{ y: copyY }}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: BUTTERY_EASE }}
            className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start"
          >
            <div className="hidden lg:col-span-4 lg:block" aria-hidden="true" />

            <div className="lg:col-span-8">
              <h1 className="text-3xl leading-[1.06] font-semibold tracking-[-0.035em] text-[#F4F0E8] sm:text-5xl lg:text-[3.4rem]">
                Your Business Deserves a{" "}
                <span className="text-[#32AFFF]">High-Converting Digital Presence.</span>
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F4F0E8]/75 sm:text-lg">
                We design and build custom business websites, bespoke landing pages,
                e-commerce stores, and cohesive social media systems for growing brands
                in Kota, across India, and beyond.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  onClick={() =>
                    trackEvent("cta_click", { label: "hero_start_project" })
                  }
                  className="btn-orange-electric group inline-flex items-center gap-3 rounded-full py-2.5 pr-2.5 pl-6 text-sm font-semibold tracking-tight"
                >
                  <span>Start a Project</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F4F0E8] text-[#FF5738] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-[#32AFFF] group-hover:text-[#08131B]">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>

                <Link
                  href="/#work"
                  onClick={() =>
                    trackEvent("cta_click", { label: "hero_explore_work" })
                  }
                  className="btn-electric-hover inline-flex items-center gap-2 rounded-full border border-[#32AFFF]/55 bg-[#11100F]/80 px-6 py-3.5 text-sm font-medium tracking-tight text-[#F4F0E8]"
                >
                  <span>Explore Our Work</span>
                  <ArrowDownRight
                    className="h-4 w-4 text-[#32AFFF]"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Bottom Structural Spacer preserving vertical balance */}
          <div
            aria-hidden="true"
            className="pt-8 font-mono text-[11px] leading-normal select-none"
          >
            &nbsp;
          </div>
        </div>
      </div>
    </motion.section>
  );
}
