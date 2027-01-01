"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { DivisionFAQ as DivisionFAQItem, DivisionTheme } from "@/types/division";

export function DivisionFAQ({
  faqs,
  theme,
}: {
  faqs: DivisionFAQItem[];
  theme: DivisionTheme;
}) {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  return (
    <div className="divide-y divide-[#171717]/10 overflow-hidden rounded-2xl border border-[#171717]/12 bg-white">
      {faqs.map((faq) => {
        const isOpen = openId === faq.id;
        return (
          <div key={faq.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : faq.id)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-black/[0.02] sm:px-6"
            >
              <h3 className="text-sm font-semibold text-[#171717] sm:text-base">
                {faq.question}
              </h3>
              <ChevronDown
                className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
                style={{ color: isOpen ? theme.accentOnLight : "#59544e" }}
                aria-hidden="true"
              />
            </button>
            {isOpen ? (
              <div
                className="border-t border-[#171717]/5 px-5 py-4 text-sm leading-relaxed text-[#59544e] sm:px-6"
                style={{ backgroundColor: theme.lightSoft }}
              >
                {faq.answer}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
