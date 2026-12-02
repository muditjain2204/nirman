"use client";

import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { ScrollDriftBlock } from "@/components/ScrollMotion";
import { getWhatsAppUrl } from "@/config/site";
import { trackEvent } from "@/lib/analytics";

export function FinalCtaSection() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="relative overflow-hidden bg-[#f24e1e] py-16 text-[#130c08] lg:py-24"
    >
      {/* Subtle architectural dark grid lines over vivid orange */}
      <div
        aria-hidden="true"
        className="editorial-grid-lines-light pointer-events-none absolute inset-0 mx-auto max-w-[1440px]"
      />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <ScrollDriftBlock lift={26}>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[#130c08]/80 uppercase">
              Ready When You Are · We Build. You Grow.
            </span>
            <h2
              id="final-cta-heading"
              className="mt-4 font-display text-5xl leading-[0.92] tracking-tight text-[#130c08] uppercase sm:text-6xl lg:text-[5.2rem]"
            >
              Have an Idea? Let&apos;s Build Something Great.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed font-medium text-[#130c08]/85 sm:text-lg">
              Tell us about your business and what you want to achieve. Let&apos;s create
              something that makes a difference.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/#enquiry"
              onClick={() => trackEvent("cta_click", { label: "final_cta_start" })}
              className="group inline-flex items-center gap-3 rounded-full bg-[#130c08] py-3 pr-3 pl-6 text-sm font-semibold text-[#f7f5f0] transition-colors hover:bg-[#2a1d16]"
            >
              <span>Start Your Project</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f7f5f0] text-[#130c08] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("whatsapp_click", { label: "final_cta_whatsapp" })}
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#130c08] bg-transparent px-6 py-3.5 text-sm font-semibold text-[#130c08] transition-colors hover:bg-[#130c08] hover:text-[#f7f5f0]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
        </ScrollDriftBlock>
      </div>
    </section>
  );
}
