"use client";

import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/ScrollMotion";
import { SectionPill } from "@/components/SectionPill";
import { TRUST_POINTS } from "@/data/agency";

export function TrustSection() {
  return (
    <section
      aria-labelledby="trust-heading"
      className="border-b border-[#171717]/10 bg-[#f7f5f0] text-[#171717]"
    >
      <div className="editorial-grid-lines-light mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <ScrollReveal className="lg:col-span-5" yOffset={28}>
            <SectionPill label="Why Work With Nirman" tone="light" />
            <h2
              id="trust-heading"
              className="mt-5 text-3xl leading-[1.06] font-semibold tracking-[-0.035em] text-[#171717] sm:text-4xl lg:text-[2.75rem]"
            >
              Built on <span className="text-[#f24e1e]">clarity, craft,</span> and direct
              accountability.
            </h2>
          </ScrollReveal>

          <ScrollReveal className="lg:col-span-6 lg:col-start-7" delay={0.08} yOffset={28}>
            <p className="text-base leading-relaxed text-[#59544e]">
              No inflated promises or confusing agency layers. We partner closely with
              founders and teams to design purposeful digital products grounded in clear
              communication and reliable execution.
            </p>
          </ScrollReveal>
        </div>

        {/* Clean 3x2 Architectural Grid without heavy rounded card clutter */}
        <div className="mt-12 grid grid-cols-1 border-t border-l border-[#171717]/12 sm:grid-cols-2 lg:grid-cols-3">
          {TRUST_POINTS.map((point, idx) => (
            <motion.div
              key={point.index}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: "some" }}
              transition={{
                duration: 0.62,
                delay: idx * 0.055,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{
                y: -4,
                transition: { type: "spring", stiffness: 300, damping: 24 },
              }}
              className="group border-r border-b border-[#171717]/12 bg-[#f7f5f0]/70 p-7 transition-all duration-200 hover:border-[#32AFFF]/45 hover:bg-[#E3F5FF]/85 hover:shadow-[0_14px_30px_-14px_rgba(50,175,255,0.42),inset_0_1px_0_rgba(255,255,255,0.85)] sm:p-8"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-medium tracking-[0.14em] text-[#f24e1e]">
                  {point.index}
                </span>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#171717]/25 transition-all duration-200 group-hover:bg-[#32AFFF] group-hover:shadow-[0_0_8px_#32AFFF]"
                />
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-tight text-[#171717]">
                {point.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#59544e]">
                {point.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
