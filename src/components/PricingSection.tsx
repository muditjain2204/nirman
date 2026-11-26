"use client";

import Link from "next/link";
import { ArrowUpRight, Check, Clock, Shield } from "lucide-react";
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
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <SectionPill label="Packages & Scope" tone="dark" />
            <h2
              id="pricing-heading"
              className="mt-5 text-3xl leading-[1.04] font-semibold tracking-[-0.035em] sm:text-4xl lg:text-[3rem]"
            >
              Flexible packages starting{" "}
              <span className="text-[#ff633e]">around ₹20,000.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#a69f96]">
            Projects typically start near ₹20,000 for focused starter launches, with final
            pricing determined transparently by page count, custom assets, and scope.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PRICING_PACKAGES.map((pkg) => {
            const highlighted = Boolean(pkg.highlighted);
            return (
              <article
                key={pkg.id}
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
                    className={`mt-2 font-mono text-lg font-semibold ${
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
                    className={`mt-6 space-y-2 border-y py-4 text-xs ${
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

                  <ul className="mt-6 space-y-2.5">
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
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
