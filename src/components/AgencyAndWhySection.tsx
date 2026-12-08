"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, ShieldCheck } from "lucide-react";
import {
  BUTTERY_EASE,
  ScrollDriftBlock,
  ScrollReveal,
  SPRING_UPLIFT,
} from "@/components/ScrollMotion";
import { SectionPill } from "@/components/SectionPill";
import { WHITE_LABEL_POINTS, WHY_CHOOSE_POINTS } from "@/data/agency";
import { trackEvent } from "@/lib/analytics";

export function AgencyAndWhySection() {
  return (
    <>
      {/* F. Agency Partner / White-Label Section */}
      <section
        aria-labelledby="partner-heading"
        className="border-b border-white/10 bg-[#130c08] py-16 text-[#f7f5f0] lg:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <ScrollDriftBlock lift={30}>
            <div className="rounded-3xl border border-white/12 bg-[#1a110b] p-7 sm:p-10 lg:p-14">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <SectionPill label="Agency Partnerships" tone="dark" />
                <h2
                  id="partner-heading"
                  className="mt-5 text-3xl leading-[1.06] font-semibold tracking-[-0.035em] text-[#f7f5f0] sm:text-4xl lg:text-[2.75rem]"
                >
                  Your Creative &amp; Development Partner{" "}
                  <span className="text-[#ff633e]">Behind the Scenes.</span>
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#a69f96]">
                  Marketing agencies, brand consultants, and independent freelancers rely on
                  Nirman Studio for confidential website builds and landing page production
                  delivered cleanly under their own brand.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <Link
                    href={`/contact?service=${encodeURIComponent("Agency White-Label Partnership")}`}
                    onClick={() => {
                      trackEvent("cta_click", { label: "agency_partner_enquiry" });
                    }}
                    className="group inline-flex items-center gap-3 rounded-full bg-[#f24e1e] py-2.5 pr-2.5 pl-6 text-sm font-semibold text-[#f7f5f0] transition-colors hover:bg-[#ff633e]"
                  >
                    <span>Discuss a Partnership</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f7f5f0] text-[#f24e1e]">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </Link>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#a69f96]">
                    <ShieldCheck className="h-4 w-4 text-[#ff633e]" aria-hidden="true" />
                    NDA-Ready Discretion
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                {WHITE_LABEL_POINTS.map((item, idx) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 26, scale: 0.985 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: false, amount: "some" }}
                    transition={{
                      duration: 0.62,
                      delay: idx * 0.06,
                      ease: BUTTERY_EASE,
                    }}
                    whileHover={{ y: -6, transition: SPRING_UPLIFT }}
                    className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#130c08] p-6"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-[#ff633e]">
                        WL—0{idx + 1}
                      </span>
                      <CheckCircle2
                        className="h-4 w-4 text-[#ff633e]/80"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="mt-6">
                      <h3 className="text-lg font-semibold tracking-tight text-[#f7f5f0]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#a69f96]">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
          </ScrollDriftBlock>
        </div>
      </section>

      {/* G. Why Choose Nirman — Editorial Manifesto List (Not ordinary icon cards!) */}
      <section
        id="why-nirman"
        aria-labelledby="why-nirman-heading"
        className="border-b border-[#171717]/10 bg-[#e8e6e1] py-16 text-[#171717] lg:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Sticky Editorial Anchor */}
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-24">
                <SectionPill label="The Nirman Standard" tone="light" />
                <h2
                  id="why-nirman-heading"
                  className="mt-5 text-3xl leading-[1.04] font-semibold tracking-[-0.035em] text-[#171717] sm:text-4xl lg:text-[2.9rem]"
                >
                  Why choose <span className="text-[#f24e1e]">Nirman Studio</span> over a
                  template build?
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#59544e] sm:text-base">
                  Every decision—from layout hierarchy to code ownership—is designed to
                  serve your business longevity rather than short-term shortcuts.
                </p>
                <div className="mt-5">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#171717] underline decoration-[#f24e1e]/70 underline-offset-4 transition-colors hover:text-[#f24e1e]"
                  >
                    <span>Read About Nirman Studio &amp; Our Workflow</span>
                    <ArrowUpRight className="h-4 w-4 text-[#f24e1e]" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Hairline Editorial Numbered Rows */}
            <div className="border-t border-[#171717]/15 lg:col-span-8">
              {WHY_CHOOSE_POINTS.map((point, idx) => (
                <ScrollReveal key={point.number} delay={idx * 0.04} yOffset={22}>
                  <div className="grid grid-cols-1 gap-3 border-b border-[#171717]/15 py-6 transition-colors hover:bg-[#f7f5f0]/50 sm:grid-cols-12 sm:items-baseline sm:px-4">
                    <span className="font-mono text-xs font-medium tracking-[0.14em] text-[#f24e1e] sm:col-span-2">
                      ({point.number})
                    </span>
                    <h3 className="text-lg font-semibold tracking-tight text-[#171717] sm:col-span-4">
                      {point.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#59544e] sm:col-span-6">
                      {point.summary}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
