"use client";

import { Check, Expand, Link2, Lock } from "lucide-react";
import type { CustomBuildFeature } from "@/data/custom-build-catalog";
import { formatInr, formatPriceRange } from "@/lib/custom-build-pricing";
import { FeatureMockupPreview } from "./FeatureMockupPreview";

interface FeatureCardProps {
  feature: CustomBuildFeature;
  selected: boolean;
  isAdmin: boolean;
  quotedPrice: number;
  deduplicatedAsShared?: boolean;
  onToggle: (featureId: string) => void;
  onPreview: (feature: CustomBuildFeature) => void;
  onOverridePrice?: (featureId: string, nextPrice: number) => void;
}

export function FeatureCard({
  feature,
  selected,
  isAdmin,
  quotedPrice,
  deduplicatedAsShared = false,
  onToggle,
  onPreview,
  onOverridePrice,
}: FeatureCardProps) {
  return (
    <article
      className={`group flex flex-col justify-between rounded-2xl border p-4 transition-all ${
        selected
          ? "border-[#f24e1e] bg-white shadow-[0_8px_30px_rgba(242,78,30,0.08)]"
          : "border-[#171717]/12 bg-white/85 hover:border-[#171717]/30"
      }`}
    >
      <div>
        <div className="relative">
          <button
            type="button"
            onClick={() => onPreview(feature)}
            className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f24e1e] focus-visible:ring-offset-2 rounded-xl"
            aria-label={`Preview ${feature.name}`}
          >
            <FeatureMockupPreview
              previewKey={feature.previewKey}
              imageUrl={feature.imageUrl}
              title={feature.name}
              size="sm"
            />
            <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-full bg-[#130c08]/85 px-2.5 py-1 font-mono text-[10px] text-[#f7f5f0] opacity-90 transition-opacity group-hover:opacity-100">
              <Expand className="h-3 w-3" aria-hidden="true" />
              Preview
            </span>
          </button>
        </div>

        <div className="mt-3.5 flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5">
              {feature.isOptional ? (
                <span className="rounded-full bg-[#e8e6e1] px-2 py-0.5 font-mono text-[10px] font-medium text-[#59544e] uppercase">
                  Optional
                </span>
              ) : null}
              {feature.sharedGroup ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#32AFFF]/12 px-2 py-0.5 font-mono text-[10px] text-[#0369a1]">
                  <Link2 className="h-2.5 w-2.5" aria-hidden="true" />
                  Shared API
                </span>
              ) : null}
            </div>
            <h4 className="mt-1.5 text-sm font-semibold leading-snug text-[#171717]">
              {feature.name}
            </h4>
          </div>

          <button
            type="button"
            role="checkbox"
            aria-checked={selected}
            aria-label={selected ? `Remove ${feature.name}` : `Select ${feature.name}`}
            onClick={() => onToggle(feature.id)}
            className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
              selected
                ? "border-[#f24e1e] bg-[#f24e1e] text-[#f7f5f0]"
                : "border-[#171717]/25 bg-[#f7f5f0] text-transparent hover:border-[#f24e1e]"
            }`}
          >
            <Check className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-1.5 text-xs leading-relaxed text-[#59544e]">
          {feature.description}
        </p>
      </div>

      <div className="mt-4 border-t border-[#171717]/10 pt-3">
        <div className="flex items-end justify-between gap-2">
          <div>
            <p className="font-mono text-[10px] tracking-[0.08em] text-[#59544e] uppercase">
              Est. Range
            </p>
            <p className="font-mono text-xs font-medium text-[#171717]">
              {formatPriceRange(feature)}
            </p>
          </div>

          <div className="text-right">
            <p className="font-mono text-[10px] tracking-[0.08em] text-[#59544e] uppercase">
              {deduplicatedAsShared ? "Combined Mode" : "Suggested Quote"}
            </p>
            {deduplicatedAsShared ? (
              <p className="font-mono text-xs font-bold text-emerald-700">
                Included (Shared)
              </p>
            ) : (
              <p className="font-mono text-sm font-bold text-[#f24e1e]">
                {formatInr(quotedPrice)}
              </p>
            )}
          </div>
        </div>

        {isAdmin && selected && onOverridePrice ? (
          <div className="mt-2.5 flex items-center justify-between gap-2 rounded-lg border border-[#f24e1e]/30 bg-[#f24e1e]/5 px-2.5 py-1.5">
            <label
              htmlFor={`override-${feature.id}`}
              className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-[#f24e1e] uppercase"
            >
              <Lock className="h-3 w-3" aria-hidden="true" />
              Admin Price
            </label>
            <input
              id={`override-${feature.id}`}
              type="number"
              min={0}
              step={250}
              value={quotedPrice}
              onChange={(e) => {
                const next = Number(e.target.value);
                if (Number.isFinite(next) && next >= 0) {
                  onOverridePrice(feature.id, Math.round(next));
                }
              }}
              className="w-24 rounded-md border border-[#171717]/20 bg-white px-2 py-1 text-right font-mono text-base font-semibold text-[#171717] focus:border-[#f24e1e] focus:outline-none sm:text-xs"
            />
          </div>
        ) : null}
      </div>
    </article>
  );
}
