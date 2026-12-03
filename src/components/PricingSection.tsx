"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  BUTTERY_EASE,
  ScrollReveal,
  SPRING_UPLIFT,
} from "@/components/ScrollMotion";
import { SectionPill } from "@/components/SectionPill";
import { PRICING_PACKAGES } from "@/data/agency";
import { trackEvent } from "@/lib/analytics";

export function PricingSection() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="border-b border-white/10 bg-[#130c08] py-16 text-[#f7f5f0] lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <SectionPill label="Packages & Scope" tone="dark" />
              <h2
                id="pricing-heading"
                className="mt-5 text-3xl leading-[1.04] font-semibold tracking-[-0.035em] sm:text-4xl lg:text-[3rem]"
              >
                Flexible packages starting{" "}
                <span className="text-[#ff633e]">around ₹10,000.</span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-[#a69f96]">
              Four clear options from ₹10,000 starter launches and ₹25,000+ complete
              websites to custom scopes and our 3-month marketing extension. Open any
              tier to explore full features.
            </p>
          </div>
        </ScrollReveal>

        {/* Compact 4-Tier Grid: 10k, 25k+, Custom, 3-Month Offer */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PRICING_PACKAGES.map((pkg, idx) => {
            const highlighted = Boolean(pkg.highlighted);
            return (
              <motion.article
                key={pkg.id}
                initial={{ opacity: 0, y: 28, scale: 0.985 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: "some" }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.06,
                  ease: BUTTERY_EASE,
                }}
                whileHover={{ y: -6, transition: SPRING_UPLIFT }}
                className={`group flex min-h-[250px] flex-col justify-between rounded-[22px] border p-6 transition-shadow duration-300 hover:shadow-[0_22px_45px_-16px_rgba(50,175,255,0.28)] sm:p-7 ${
                  highlighted
                    ? "border-[#ff633e] bg-[#f7f5f0] text-[#171717]"
                    : "border-white/12 bg-[#1a110c] text-[#f7f5f0]"
                }`}
              >
                <div>
                  <span
                    className={`inline-flex rounded-full px-3 py-1 font-mono text-[10px] tracking-[0.12em] uppercase ${
                      highlighted
                        ? "bg-[#f24e1e] text-[#f7f5f0]"
                        : "border border-white/15 text-[#ff633e]"
                    }`}
                  >
                    {pkg.badge}
                  </span>

                  <h3 className="mt-4 text-lg font-semibold tracking-tight">{pkg.name}</h3>

                  <p
                    className={`mt-2 font-mono text-3xl font-bold tracking-tight sm:text-[2rem] ${
                      highlighted ? "text-[#f24e1e]" : "text-[#ff633e]"
                    }`}
                  >
                    {pkg.shortAmount}
                  </p>
                </div>

                <div className="mt-7 pt-2">
                  <Link
                    href={`/pricing/${pkg.slug}`}
                    onClick={() =>
                      trackEvent("package_select", { label: pkg.name })
                    }
                    className={`group/btn flex w-full items-center justify-between rounded-full px-4 py-2.5 text-xs font-semibold ${
                      highlighted
                        ? "btn-electric-hover border border-[#171717]/20 bg-[#171717] text-[#f7f5f0]"
                        : "btn-orange-electric"
                    }`}
                  >
                    <span>Explore Features &amp; Details</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
