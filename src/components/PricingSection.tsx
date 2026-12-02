"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Calendar,
  Check,
  Clock,
  Layers,
  Shield,
  Sparkles,
} from "lucide-react";
import {
  BUTTERY_EASE,
  ScrollDriftBlock,
  ScrollReveal,
  SPRING_UPLIFT,
} from "@/components/ScrollMotion";
import { SectionPill } from "@/components/SectionPill";
import { PACK_COMPARISON_ROWS, PRICING_PACKAGES } from "@/data/agency";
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
              Projects typically start near ₹10,000 for focused starter launches, with
              Business and Premium Packs layering complete websites, on-site showroom
              reels, payment &amp; shipping integrations, and 3-month growth campaigns.
            </p>
          </div>
        </ScrollReveal>

        {/* Three Tier Cards: Starter Pack, Business Pack, Premium Pack */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PRICING_PACKAGES.map((pkg, idx) => {
            const highlighted = Boolean(pkg.highlighted);
            return (
              <motion.article
                key={pkg.id}
                initial={{ opacity: 0, y: 34, scale: 0.985 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: "some" }}
                transition={{
                  duration: 0.68,
                  delay: idx * 0.08,
                  ease: BUTTERY_EASE,
                }}
                whileHover={{ y: -6, transition: SPRING_UPLIFT }}
                className={`flex flex-col justify-between rounded-[24px] border p-7 sm:p-8 ${
                  highlighted
                    ? "border-[#ff633e] bg-[#f7f5f0] text-[#171717]"
                    : "border-white/12 bg-[#1a110c] text-[#f7f5f0]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-3 py-1 font-mono text-[10px] tracking-[0.12em] uppercase ${
                        highlighted
                          ? "bg-[#f24e1e] text-[#f7f5f0]"
                          : "border border-white/15 text-[#ff633e]"
                      }`}
                    >
                      {pkg.badge}
                    </span>
                    <span
                      className={`font-mono text-xs ${
                        highlighted ? "text-[#59544e]" : "text-[#a69f96]"
                      }`}
                    >
                      {pkg.timeline}
                    </span>
                  </div>

                  <h3 className="mt-5 text-2xl font-semibold tracking-tight">{pkg.name}</h3>
                  <p
                    className={`mt-1 font-mono text-[11px] font-medium ${
                      highlighted ? "text-[#59544e]" : "text-[#a69f96]"
                    }`}
                  >
                    {pkg.packTitle}
                  </p>

                  <p
                    className={`mt-3 font-mono text-lg font-semibold ${
                      highlighted ? "text-[#f24e1e]" : "text-[#ff633e]"
                    }`}
                  >
                    {pkg.startingPrice}
                  </p>
                  <p
                    className={`mt-1 text-xs ${
                      highlighted ? "text-[#59544e]" : "text-[#a69f96]"
                    }`}
                  >
                    {pkg.priceNote}
                  </p>

                  <p
                    className={`mt-4 text-sm leading-relaxed ${
                      highlighted ? "text-[#171717]/80" : "text-[#f7f5f0]/80"
                    }`}
                  >
                    {pkg.description}
                  </p>

                  <div
                    className={`mt-5 space-y-2 border-y py-4 text-xs ${
                      highlighted
                        ? "border-[#171717]/10 text-[#171717]/85"
                        : "border-white/10 text-[#f7f5f0]/80"
                    }`}
                  >
                    <p className="flex items-center gap-2">
                      <Clock className="h-3.5 w-3.5 shrink-0 text-[#f24e1e]" />
                      <span>Scope: {pkg.pagesScope}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Shield className="h-3.5 w-3.5 shrink-0 text-[#f24e1e]" />
                      <span>{pkg.support}</span>
                    </p>
                  </div>

                  {pkg.extendsFrom ? (
                    <div
                      className={`mt-5 flex items-center gap-2 rounded-xl px-3.5 py-2 font-mono text-[11px] font-semibold uppercase ${
                        highlighted
                          ? "bg-[#e8e6e1] text-[#f24e1e]"
                          : "border border-[#ff633e]/30 bg-[#f24e1e]/15 text-[#ff633e]"
                      }`}
                    >
                      <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{pkg.extendsFrom}</span>
                    </div>
                  ) : null}

                  {/* Existing Core Deliverables */}
                  <ul className="mt-5 space-y-2">
                    {pkg.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            highlighted ? "text-[#f24e1e]" : "text-[#ff633e]"
                          }`}
                          aria-hidden="true"
                        />
                        <span
                          className={highlighted ? "text-[#171717]/85" : "text-[#f7f5f0]/85"}
                        >
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Grouped Plan Services */}
                  <div className="mt-6 space-y-4">
                    {pkg.featureGroups.map((group) => (
                      <div
                        key={group.heading}
                        className={`rounded-xl border p-4 ${
                          highlighted
                            ? "border-[#171717]/10 bg-white/80"
                            : "border-white/10 bg-white/[0.03]"
                        }`}
                      >
                        <p
                          className={`font-mono text-[11px] font-semibold uppercase ${
                            highlighted ? "text-[#f24e1e]" : "text-[#ff633e]"
                          }`}
                        >
                          {group.heading}
                        </p>
                        <ul className="mt-2.5 space-y-1.5">
                          {group.items.map((entry) => (
                            <li
                              key={entry}
                              className={`flex items-start gap-2 text-xs leading-relaxed ${
                                highlighted ? "text-[#171717]/80" : "text-[#f7f5f0]/75"
                              }`}
                            >
                              <span
                                aria-hidden="true"
                                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f24e1e]"
                              />
                              <span>{entry}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  {pkg.offerCallout ? (
                    <div
                      className={`mt-4 rounded-xl border p-3.5 ${
                        highlighted
                          ? "border-[#f24e1e]/30 bg-[#f24e1e]/10 text-[#171717]"
                          : "border-[#ff633e]/40 bg-[#f24e1e]/15 text-[#f7f5f0]"
                      }`}
                    >
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold tracking-wider text-[#ff633e] uppercase">
                        <Sparkles className="h-3 w-3" aria-hidden="true" />
                        <span>{pkg.offerCallout.badge}</span>
                      </span>
                      <p className="mt-1 text-xs leading-relaxed">
                        {pkg.offerCallout.text}
                      </p>
                    </div>
                  ) : null}
                </div>

                <div className="mt-8 pt-4">
                  <Link
                    href="/#enquiry"
                    onClick={() => {
                      trackEvent("package_select", { label: pkg.name });
                      if (typeof window !== "undefined") {
                        window.dispatchEvent(
                          new CustomEvent("nirman:prefill-enquiry", {
                            detail: { packageName: pkg.name },
                          })
                        );
                      }
                    }}
                    className={`group flex w-full items-center justify-between rounded-full px-5 py-3 text-sm font-semibold transition-colors ${
                      highlighted
                        ? "bg-[#171717] text-[#f7f5f0] hover:bg-[#f24e1e]"
                        : "bg-[#f24e1e] text-[#f7f5f0] hover:bg-[#ff633e]"
                    }`}
                  >
                    <span>{pkg.ctaLabel}</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Premium Pack 3-Month Marketing & Modification Timeline */}
        <ScrollDriftBlock lift={28}>
          <div className="mt-10 rounded-[24px] border border-[#ff633e]/35 bg-[#1b120d] p-7 sm:p-9">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.14em] text-[#ff633e] uppercase">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Premium Pack 3-Month Campaign &amp; Free Update Timeline</span>
              </span>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[#f7f5f0] sm:text-3xl">
                3 Months of Marketing for the Price of 1 Month —{" "}
                <span className="text-[#ff633e]">~20 Reels + 3 Months Free Updates</span>
              </h3>
            </div>
            <span className="shrink-0 rounded-full bg-[#f24e1e] px-4 py-1.5 font-mono text-xs font-semibold text-[#f7f5f0]">
              Instagram · Facebook · Twitter/X
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              {
                month: "Month 01",
                modLimit: "Unlimited Website Modifications",
                marketing: "On-site showroom shoots & ~7 pro reels published across IG, FB & X",
                note: "Full launch refinements + zero extra maintenance fees",
              },
              {
                month: "Month 02",
                modLimit: "Up to 5 Website Modifications",
                marketing: "New arrival & featured product reels (~6–7 reels published)",
                note: "Content updates & agreed edits included free",
              },
              {
                month: "Month 03",
                modLimit: "Up to 5 Website Modifications",
                marketing: "Sustained promotional reels (~6–7 reels · ~20 total across 3 months)",
                note: "Completes 3 full months of free updates & marketing",
              },
            ].map((phase) => (
              <div
                key={phase.month}
                className="rounded-2xl border border-white/10 bg-[#130c08] p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#ff633e] uppercase">
                    {phase.month}
                  </span>
                  <span className="rounded-full border border-white/15 px-2.5 py-0.5 font-mono text-[10px] text-[#f7f5f0]/80">
                    Free Updates
                  </span>
                </div>
                <p className="mt-3 text-base font-semibold text-[#f7f5f0]">
                  {phase.modLimit}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#a69f96]">
                  {phase.marketing}
                </p>
                <p className="mt-3 border-t border-white/10 pt-2.5 font-mono text-[11px] text-[#f7f5f0]/75">
                  {phase.note}
                </p>
              </div>
            ))}
          </div>
        </div>
        </ScrollDriftBlock>

        {/* Starter Pack vs Business Pack vs Premium Pack Comparison */}
        <ScrollReveal yOffset={28}>
          <div className="mt-10 overflow-hidden rounded-[24px] border border-white/12 bg-[#1a110c]">
          <div className="flex flex-col justify-between gap-2 border-b border-white/10 px-6 py-5 sm:flex-row sm:items-center">
            <div>
              <span className="font-mono text-[11px] tracking-[0.14em] text-[#ff633e] uppercase">
                Plan Breakdown Comparison
              </span>
              <h3 className="mt-1 text-xl font-semibold tracking-tight text-[#f7f5f0] sm:text-2xl">
                Starter Pack vs Business Pack vs Premium Pack
              </h3>
            </div>
            <p className="text-xs text-[#a69f96]">
              Business Pack extends Starter Pack · Premium Pack includes everything
            </p>
          </div>

          <div className="divide-y divide-white/10">
            <div className="hidden grid-cols-12 bg-white/[0.03] px-6 py-3 font-mono text-[11px] font-semibold tracking-wider text-[#a69f96] uppercase lg:grid">
              <div className="col-span-3">Feature</div>
              <div className="col-span-3">Starter Pack</div>
              <div className="col-span-3 text-[#ff633e]">Business Pack</div>
              <div className="col-span-3 text-[#f7f5f0]">Premium Pack</div>
            </div>

            {PACK_COMPARISON_ROWS.map((row) => (
              <div
                key={row.feature}
                className="grid grid-cols-1 gap-3 px-6 py-4 text-xs lg:grid-cols-12 lg:items-center"
              >
                <div className="text-sm font-semibold text-[#f7f5f0] lg:col-span-3">
                  {row.feature}
                </div>
                <div className="text-[#a69f96] lg:col-span-3">
                  <span className="mr-1 font-mono font-semibold text-[#f7f5f0] lg:hidden">
                    Starter:
                  </span>
                  {row.starter}
                </div>
                <div className="text-[#f7f5f0]/90 lg:col-span-3">
                  <span className="mr-1 font-mono font-semibold text-[#ff633e] lg:hidden">
                    Business:
                  </span>
                  {row.business}
                </div>
                <div className="font-medium text-[#f7f5f0] lg:col-span-3">
                  <span className="mr-1 font-mono font-semibold text-[#ff633e] lg:hidden">
                    Premium:
                  </span>
                  {row.premium}
                </div>
              </div>
            ))}
          </div>
        </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
