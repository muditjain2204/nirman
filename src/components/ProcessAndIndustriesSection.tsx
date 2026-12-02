"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import {
  BUTTERY_EASE,
  ScrollReveal,
  SPRING_UPLIFT,
} from "@/components/ScrollMotion";
import { SectionPill } from "@/components/SectionPill";
import { INDUSTRIES, PROCESS_STEPS } from "@/data/agency";

export function ProcessAndIndustriesSection() {
  return (
    <>
      {/* H. Our Process — 4-Step Visual Timeline */}
      <section
        id="process"
        aria-labelledby="process-heading"
        className="border-b border-white/10 bg-[#130c08] py-16 text-[#f7f5f0] lg:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <SectionPill label="Our Process" tone="dark" />
                <h2
                  id="process-heading"
                  className="mt-5 text-3xl leading-[1.04] font-semibold tracking-[-0.035em] sm:text-4xl lg:text-[3rem]"
                >
                  Four structured phases from{" "}
                  <span className="text-[#ff633e]">brief to launch.</span>
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#a69f96]">
                Clear milestones mean no guesswork. You review visual direction before
                development begins and verify staging before go-live.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30, scale: 0.985 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: "some" }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.07,
                  ease: BUTTERY_EASE,
                }}
                whileHover={{ y: -6, transition: SPRING_UPLIFT }}
                className="relative flex flex-col justify-between rounded-2xl border border-white/12 bg-[#1a110c] p-7"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-4xl tracking-tight text-[#ff633e]">
                      {step.step}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.14em] text-[#a69f96] uppercase">
                      Phase {step.step}
                    </span>
                  </div>

                  <div className="my-5 h-px w-full bg-white/10" />

                  <h3 className="text-xl font-semibold tracking-tight text-[#f7f5f0]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#a69f96]">
                    {step.description}
                  </p>
                </div>

                <div className="mt-8 border-t border-white/10 pt-4 font-mono text-[11px] text-[#f7f5f0]/80">
                  → {step.deliverableNote}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* I. Industries We Work With */}
      <section
        id="industries"
        aria-labelledby="industries-heading"
        className="border-b border-[#171717]/10 bg-[#f7f5f0] py-16 text-[#171717] lg:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <SectionPill label="Industries We Serve" tone="light" />
                <h2
                  id="industries-heading"
                  className="mt-5 text-3xl leading-[1.04] font-semibold tracking-[-0.035em] sm:text-4xl lg:text-[3rem]"
                >
                  Tailored digital craft across{" "}
                  <span className="text-[#f24e1e]">8 core industries.</span>
                </h2>
              </div>

              <Link
                href="/#enquiry"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#171717] transition-colors hover:text-[#f24e1e]"
              >
                <span>See how we approach your industry</span>
                <ArrowUpRight className="h-4 w-4 text-[#f24e1e]" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map((industry, index) => (
              <motion.article
                key={industry.id}
                initial={{ opacity: 0, y: 28, scale: 0.985 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: "some" }}
                transition={{
                  duration: 0.62,
                  delay: (index % 4) * 0.06,
                  ease: BUTTERY_EASE,
                }}
                whileHover={{ y: -6, transition: SPRING_UPLIFT }}
                className="group flex flex-col justify-between rounded-2xl border border-[#171717]/12 bg-white/75 p-6 transition-colors duration-200 hover:border-[#f24e1e] hover:bg-white"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] tracking-[0.12em] text-[#f24e1e]">
                      {industry.code}
                    </span>
                    <span className="h-2 w-2 rounded-full bg-[#e8e6e1] transition-colors group-hover:bg-[#f24e1e]" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-[#171717]">
                    {industry.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#59544e]">
                    {industry.description}
                  </p>
                </div>

                <p className="mt-5 border-t border-[#171717]/10 pt-3 font-mono text-[11px] text-[#171717]/75">
                  Focus: {industry.focus}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
