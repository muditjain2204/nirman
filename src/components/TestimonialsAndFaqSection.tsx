"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, Quote } from "lucide-react";
import {
  BUTTERY_EASE,
  ScrollReveal,
  SPRING_UPLIFT,
} from "@/components/ScrollMotion";
import { SectionPill } from "@/components/SectionPill";
import { FAQS } from "@/data/faqs";
import { TESTIMONIALS } from "@/data/testimonials";

export function TestimonialsAndFaqSection() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0]?.id ?? null);

  return (
    <>
      {/* L. Testimonials (Clearly Marked Placeholder Architecture) */}
      <section
        aria-labelledby="testimonials-heading"
        className="border-b border-white/10 bg-[#130c08] py-16 text-[#f7f5f0] lg:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <SectionPill label="Client Feedback" tone="dark" />
                <h2
                  id="testimonials-heading"
                  className="mt-5 text-3xl leading-[1.04] font-semibold tracking-[-0.035em] sm:text-4xl lg:text-[2.85rem]"
                >
                  Built for real client trust—
                  <span className="text-[#ff633e]">never fabricated quotes.</span>
                </h2>
              </div>

              <span className="inline-flex w-fit items-center rounded-full border border-white/15 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[11px] tracking-[0.12em] text-[#a69f96] uppercase">
                Development Placeholders · Live Reviews Added Post-Launch
              </span>
            </div>
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {TESTIMONIALS.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 30, scale: 0.985 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: "some" }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.08,
                  ease: BUTTERY_EASE,
                }}
                whileHover={{ y: -6, transition: SPRING_UPLIFT }}
                className="flex flex-col justify-between rounded-2xl border border-dashed border-white/18 bg-[#1a110c]/85 p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#f24e1e]/15 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-[#ff633e] uppercase">
                      {item.isPlaceholder ? "Placeholder Slot" : "Verified Client"}
                    </span>
                    <Quote className="h-4 w-4 text-white/25" aria-hidden="true" />
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-[#f7f5f0]/80">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-8 flex items-center gap-3.5 border-t border-white/10 pt-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/[0.08] font-mono text-xs font-semibold text-[#ff633e]">
                    {item.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#f7f5f0]">
                      {item.clientName}
                    </p>
                    <p className="text-xs text-[#a69f96]">
                      {item.businessName} · {item.projectCategory}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* M. FAQ Section — Accessible Accordion */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="border-b border-[#171717]/10 bg-[#e8e6e1] py-16 text-[#171717] lg:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <ScrollReveal yOffset={28}>
                <SectionPill label="Questions & Answers" tone="light" />
                <h2
                  id="faq-heading"
                  className="mt-5 text-3xl leading-[1.04] font-semibold tracking-[-0.035em] sm:text-4xl lg:text-[2.85rem]"
                >
                  Clear answers before{" "}
                  <span className="text-[#f24e1e]">we start.</span>
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#59544e] sm:text-base">
                  Everything you might want to know about pricing, timelines, custom design,
                  and ongoing support.
                </p>
              </ScrollReveal>
            </div>

            <div className="divide-y divide-[#171717]/14 border-y border-[#171717]/14 lg:col-span-8">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaqId === faq.id;
                const panelId = `faq-panel-${faq.id}`;
                const buttonId = `faq-button-${faq.id}`;
                return (
                  <ScrollReveal key={faq.id} delay={idx * 0.04} yOffset={20}>
                    <div>
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                        className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#f24e1e]"
                      >
                        <span className="text-base font-semibold tracking-tight sm:text-lg">
                          {faq.question}
                        </span>
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                            isOpen
                              ? "border-[#f24e1e] bg-[#f24e1e] text-[#f7f5f0]"
                              : "border-[#171717]/20 text-[#171717]"
                          }`}
                        >
                          {isOpen ? (
                            <Minus className="h-4 w-4" aria-hidden="true" />
                          ) : (
                            <Plus className="h-4 w-4" aria-hidden="true" />
                          )}
                        </span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 pr-12 text-sm leading-relaxed text-[#59544e] sm:text-base">
                            {faq.answer}
                          </p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
