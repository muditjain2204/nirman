"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  CreditCard,
  Info,
  Megaphone,
  Package,
  Search,
  Server,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  Truck,
  Users,
  Warehouse,
} from "lucide-react";
import {
  type FeatureStatusBadge,
  SHOPIFY_FEATURE_CATEGORIES,
  SHOPIFY_FEATURES,
} from "@/config/shopify/features";

const CATEGORY_ICONS: Record<string, typeof Store> = {
  storefront: Store,
  products: Package,
  admin: BarChart3,
  inventory: Warehouse,
  orders: ShoppingBag,
  customers: Users,
  payments: CreditCard,
  shipping: Truck,
  marketing: Megaphone,
  seo: Search,
  analytics: BarChart3,
  hosting: Server,
  ai: Sparkles,
  additional: ShieldCheck,
};

const BADGE_STYLES: Record<FeatureStatusBadge, string> = {
  "Included in Shopify Basic": "bg-[#008060]/12 text-[#00664d] border-[#008060]/25",
  "Included in Nirman Studio Setup": "bg-[#f24e1e]/12 text-[#c23810] border-[#f24e1e]/25",
  "Optional Setup": "bg-[#32AFFF]/12 text-[#0369a1] border-[#32AFFF]/25",
  "Third-Party Charges Apply": "bg-amber-500/12 text-amber-800 border-amber-500/30",
  "Usage-Based Charges": "bg-purple-500/12 text-purple-800 border-purple-500/25",
  "Shopify Plan Limitation": "bg-red-500/12 text-red-700 border-red-500/25",
};

const STATUS_FILTER_OPTIONS: Array<"All" | FeatureStatusBadge> = [
  "All",
  "Included in Shopify Basic",
  "Included in Nirman Studio Setup",
  "Optional Setup",
  "Third-Party Charges Apply",
  "Usage-Based Charges",
  "Shopify Plan Limitation",
];

export function ShopifyFeaturesExplorer() {
  const [activeCategory, setActiveCategory] = useState<string>("storefront");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | FeatureStatusBadge>("All");

  const isSearching = searchQuery.trim().length > 0 || statusFilter !== "All";

  const filteredFeatures = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SHOPIFY_FEATURES.filter((feature) => {
      if (!isSearching && feature.category !== activeCategory) return false;
      if (statusFilter !== "All" && !feature.statuses.includes(statusFilter)) {
        return false;
      }
      if (!q) return true;
      return (
        feature.title.toLowerCase().includes(q) ||
        feature.description.toLowerCase().includes(q) ||
        feature.businessBenefit.toLowerCase().includes(q) ||
        (feature.limitations ?? "").toLowerCase().includes(q)
      );
    });
  }, [activeCategory, isSearching, searchQuery, statusFilter]);

  const activeCategoryMeta = SHOPIFY_FEATURE_CATEGORIES.find(
    (c) => c.id === activeCategory
  );

  return (
    <div className="space-y-6">
      {/* Search + Status Filter Controls */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#171717]/12 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#59544e]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search 180+ Shopify Basic capabilities (e.g., UPI, COD, GST, Staff, Shiprocket)..."
            className="w-full rounded-full border border-[#171717]/15 bg-[#f7f5f0] py-2.5 pr-4 pl-10 text-base text-[#171717] placeholder:text-[#59544e] focus:border-[#f24e1e] focus:outline-none sm:text-sm"
          />
        </div>

        <select
          aria-label="Filter features by status"
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(e.target.value as "All" | FeatureStatusBadge)
          }
          className="rounded-full border border-[#171717]/15 bg-[#f7f5f0] px-4 py-2.5 text-base font-medium text-[#171717] focus:border-[#f24e1e] focus:outline-none sm:text-xs"
        >
          {STATUS_FILTER_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt === "All" ? "All Status Badges" : opt}
            </option>
          ))}
        </select>
      </div>

      {/* Category Pills (14 Categories) */}
      <div className="flex flex-wrap gap-2">
        {SHOPIFY_FEATURE_CATEGORIES.map((cat) => {
          const count = SHOPIFY_FEATURES.filter((f) => f.category === cat.id).length;
          const active = !isSearching && activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setSearchQuery("");
                setStatusFilter("All");
                setActiveCategory(cat.id);
              }}
              className={`rounded-full border px-3.5 py-2 text-xs font-medium transition-colors ${
                active
                  ? "border-[#130c08] bg-[#130c08] text-[#f7f5f0]"
                  : "border-[#171717]/15 bg-white text-[#171717] hover:border-[#f24e1e]"
              }`}
            >
              <span className="font-mono text-[10px] opacity-70">{cat.code}</span>{" "}
              {cat.shortTitle}{" "}
              <span
                className={`font-mono text-[10px] ${
                  active ? "text-[#ff633e]" : "text-[#59544e]"
                }`}
              >
                ({count})
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Category Header & Important Note */}
      {!isSearching && activeCategoryMeta ? (
        <div className="rounded-2xl border border-[#171717]/12 bg-[#e8e6e1]/65 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#f24e1e] uppercase">
                Category {activeCategoryMeta.code} of 14
              </span>
              <h3 className="mt-1 text-xl font-semibold text-[#171717]">
                {activeCategoryMeta.title}
              </h3>
              <p className="mt-1 text-sm text-[#59544e]">
                {activeCategoryMeta.summary}
              </p>
            </div>
            <span className="rounded-full bg-white px-3 py-1 font-mono text-xs font-semibold text-[#171717]">
              {filteredFeatures.length} features
            </span>
          </div>

          {activeCategoryMeta.categoryNote ? (
            <p className="mt-3 flex items-start gap-2 rounded-xl border border-amber-500/25 bg-amber-50 p-3 text-xs text-amber-900">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{activeCategoryMeta.categoryNote}</span>
            </p>
          ) : null}
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-2 px-1">
          <p className="font-mono text-xs font-semibold text-[#59544e] uppercase">
            Showing {filteredFeatures.length} matching features
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setStatusFilter("All");
            }}
            className="font-mono text-xs font-semibold text-[#f24e1e] underline underline-offset-4"
          >
            Clear filters
          </button>
        </div>
      )}

      {/* Feature Cards Grid */}
      {filteredFeatures.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#171717]/20 bg-white p-10 text-center text-sm text-[#59544e]">
          No features matched your search filter. Try another keyword or clear filters.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredFeatures.map((feature) => {
            const Icon = CATEGORY_ICONS[feature.category] ?? Store;
            return (
              <article
                key={feature.id}
                className="flex flex-col justify-between rounded-2xl border border-[#171717]/12 bg-white p-5 transition-colors hover:border-[#f24e1e]/60"
              >
                <div>
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f7f5f0] text-[#f24e1e]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h4 className="text-sm font-semibold leading-snug text-[#171717]">
                        {feature.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#59544e]">
                        {feature.description}
                      </p>
                    </div>
                  </div>

                  <p className="mt-3 rounded-xl bg-[#f7f5f0] px-3 py-2 text-xs text-[#171717]/85">
                    <strong className="font-semibold text-[#00664d]">Benefit:</strong>{" "}
                    {feature.businessBenefit}
                  </p>

                  {feature.limitations ? (
                    <p className="mt-2.5 flex items-start gap-1.5 text-[11px] leading-relaxed text-amber-800">
                      <AlertTriangle
                        className="mt-0.5 h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{feature.limitations}</span>
                    </p>
                  ) : null}
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#171717]/10 pt-3">
                  {feature.statuses.map((status) => (
                    <span
                      key={status}
                      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[9.5px] font-medium ${BADGE_STYLES[status]}`}
                    >
                      {status === "Included in Nirman Studio Setup" ? (
                        <CheckCircle2 className="h-2.5 w-2.5" aria-hidden="true" />
                      ) : null}
                      {status}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
