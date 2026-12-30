"use client";

import { useMemo, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { SHOPIFY_FAQS, type ShopifyFaqItem } from "@/config/shopify/faqs";

const FAQ_CATEGORIES: Array<"All" | ShopifyFaqItem["category"]> = [
  "All",
  "Basics & Pricing",
  "Products & Store",
  "Payments & Shipping",
  "Marketing & SEO",
  "Ownership & Support",
];

export function ShopifyFaqAccordion() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"All" | ShopifyFaqItem["category"]>("All");
  const [openId, setOpenId] = useState<string | null>(SHOPIFY_FAQS[0].id);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SHOPIFY_FAQS.filter((item) => {
      if (category !== "All" && item.category !== category) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#59544e]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search all ${SHOPIFY_FAQS.length} Shopify FAQs (e.g., COD, RTO, GST, domain, staff)...`}
            className="w-full rounded-full border border-[#171717]/15 bg-white py-2.5 pr-4 pl-10 text-base text-[#171717] placeholder:text-[#59544e] focus:border-[#f24e1e] focus:outline-none sm:text-sm"
          />
        </div>
        <span className="shrink-0 font-mono text-xs text-[#59544e]">
          {filtered.length} of {SHOPIFY_FAQS.length} questions
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {FAQ_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
              category === cat
                ? "border-[#130c08] bg-[#130c08] text-[#f7f5f0]"
                : "border-[#171717]/15 bg-white text-[#171717] hover:border-[#f24e1e]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="divide-y divide-[#171717]/10 overflow-hidden rounded-2xl border border-[#171717]/12 bg-white">
        {filtered.length === 0 ? (
          <p className="p-8 text-center text-sm text-[#59544e]">
            No FAQs matched your search. Clear your query to view all questions.
          </p>
        ) : (
          filtered.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`panel-${item.id}`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#f7f5f0]/80 sm:px-6"
                >
                  <div className="min-w-0">
                    <span className="font-mono text-[10px] tracking-[0.1em] text-[#f24e1e] uppercase">
                      {item.category}
                    </span>
                    <h3 className="mt-0.5 text-sm font-semibold text-[#171717] sm:text-base">
                      {item.question}
                    </h3>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#59544e] transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#f24e1e]" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen ? (
                  <div
                    id={`panel-${item.id}`}
                    className="border-t border-[#171717]/5 bg-[#f7f5f0]/60 px-5 py-4 text-sm leading-relaxed text-[#59544e] sm:px-6"
                  >
                    {item.answer}
                  </div>
                ) : null}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
