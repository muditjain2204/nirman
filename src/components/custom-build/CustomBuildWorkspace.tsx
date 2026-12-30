"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Globe,
  Layers,
  Lock,
  Search,
  Smartphone,
  Sparkles,
  XCircle,
} from "lucide-react";
import {
  ANDROID_STARTER_PRESET,
  type CustomBuildFeature,
  MOBILE_APP_CATEGORIES,
  MOBILE_APP_DEMO_GALLERY,
  type QuotationProjectType,
  WEBSITE_CATEGORIES,
  WEBSITE_DEMO_GALLERY,
} from "@/data/custom-build-catalog";
import {
  type AdditionalChargeLine,
  calculateQuotation,
  type CustomFeatureLine,
  formatInr,
} from "@/lib/custom-build-pricing";
import { SectionPill } from "@/components/SectionPill";
import { ClientInfoModal, type ClientInfoPayload } from "./ClientInfoModal";
import { DemoGalleryLightbox, type LightboxEntry } from "./DemoGalleryLightbox";
import { FeatureCard } from "./FeatureCard";
import { FeatureMockupPreview } from "./FeatureMockupPreview";
import { openBrandedQuotationPrintView } from "./quotationPrint";
import { QuotationSummary } from "./QuotationSummary";

interface CustomBuildWorkspaceProps {
  initialFeatures: CustomBuildFeature[];
  isAdmin: boolean;
  initialProjectType?: QuotationProjectType;
  dataSource: "database" | "seed_fallback";
}

export function CustomBuildWorkspace({
  initialFeatures,
  isAdmin,
  initialProjectType = "website",
  dataSource,
}: CustomBuildWorkspaceProps) {
  const [projectType, setProjectType] =
    useState<QuotationProjectType>(initialProjectType);
  const [selectedIds, setSelectedIds] = useState<string[]>([
    "web-homepage-design",
    "web-responsive-design",
    "web-product-listing",
    "web-shopping-cart",
    "web-razorpay-integration",
  ]);
  const [activeWebCategory, setActiveWebCategory] = useState<string>(
    WEBSITE_CATEGORIES[0].id
  );
  const [activeAppCategory, setActiveAppCategory] = useState<string>(
    MOBILE_APP_CATEGORIES[0].id
  );
  const [webSearch, setWebSearch] = useState("");
  const [appSearch, setAppSearch] = useState("");

  // Admin-only overrides and adjustments
  const [priceOverrides, setPriceOverrides] = useState<Record<string, number>>({});
  const [customFeatures, setCustomFeatures] = useState<CustomFeatureLine[]>([]);
  const [additionalCharges, setAdditionalCharges] = useState<AdditionalChargeLine[]>([]);
  const [discountInr, setDiscountInr] = useState(0);
  const [discountLabel, setDiscountLabel] = useState("");

  // Modals & submission state
  const [clientModalMode, setClientModalMode] = useState<"submit" | "pdf" | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [savedClientInfo, setSavedClientInfo] = useState<Partial<ClientInfoPayload>>({});

  // Lightbox state
  const [lightboxEntries, setLightboxEntries] = useState<LightboxEntry[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const activeFeatures = useMemo(
    () => initialFeatures.filter((f) => f.isActive),
    [initialFeatures]
  );

  const websiteFeatures = useMemo(
    () => activeFeatures.filter((f) => f.projectType === "website"),
    [activeFeatures]
  );
  const mobileFeatures = useMemo(
    () => activeFeatures.filter((f) => f.projectType === "mobile_app"),
    [activeFeatures]
  );

  const calc = useMemo(
    () =>
      calculateQuotation({
        projectType,
        catalogue: activeFeatures,
        selectedFeatureIds: selectedIds,
        priceOverrides: isAdmin ? priceOverrides : undefined,
        customFeatures: isAdmin ? customFeatures : undefined,
        additionalCharges: isAdmin ? additionalCharges : undefined,
        discountInr: isAdmin ? discountInr : 0,
      }),
    [
      projectType,
      activeFeatures,
      selectedIds,
      isAdmin,
      priceOverrides,
      customFeatures,
      additionalCharges,
      discountInr,
    ]
  );

  const deduplicatedIds = useMemo(() => {
    const s = new Set<string>();
    for (const item of calc.items) {
      if (item.deduplicatedAsShared) s.add(item.id);
    }
    return s;
  }, [calc.items]);

  const androidPresetSum = useMemo(() => {
    const presetCalc = calculateQuotation({
      projectType: "mobile_app",
      catalogue: activeFeatures,
      selectedFeatureIds: ANDROID_STARTER_PRESET.featureIds,
    });
    return presetCalc.developmentSubtotalInr;
  }, [activeFeatures]);

  const presetGap = androidPresetSum - ANDROID_STARTER_PRESET.targetPriceInr;

  const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds]);

  const toggleFeature = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectCategoryAll = (categoryFeatures: CustomBuildFeature[]) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      for (const f of categoryFeatures) next.add(f.id);
      return Array.from(next);
    });
  };

  const clearCategoryAll = (categoryFeatures: CustomBuildFeature[]) => {
    const toRemove = new Set(categoryFeatures.map((f) => f.id));
    setSelectedIds((prev) => prev.filter((id) => !toRemove.has(id)));
  };

  const applyAndroidPreset = () => {
    setProjectType("mobile_app");
    setSelectedIds(ANDROID_STARTER_PRESET.featureIds);
    setActiveAppCategory("app-cat-b");
    const target = document.getElementById("mobile-app-builder");
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const openFeatureLightbox = (feature: CustomBuildFeature) => {
    const pool = feature.projectType === "website" ? websiteFeatures : mobileFeatures;
    const entries: LightboxEntry[] = pool.map((f) => ({
      id: f.id,
      title: f.name,
      caption: f.description,
      previewKey: f.previewKey,
      imageUrl: f.imageUrl,
      categoryLabel: f.categoryName,
      relatedCategoryId: f.categoryId,
    }));
    const idx = entries.findIndex((e) => e.id === feature.id);
    setLightboxEntries(entries);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  const openDemoGalleryLightbox = (
    scope: "website" | "mobile_app",
    index: number
  ) => {
    const list = scope === "website" ? WEBSITE_DEMO_GALLERY : MOBILE_APP_DEMO_GALLERY;
    setLightboxEntries(
      list.map((d) => ({
        id: d.id,
        title: d.title,
        caption: d.caption,
        previewKey: d.previewKey,
        categoryLabel: scope === "website" ? "Website Demo" : "Mobile App Demo",
        relatedCategoryId: d.relatedCategoryId,
      }))
    );
    setLightboxIndex(index);
  };

  const jumpToCategory = (categoryId: string) => {
    if (categoryId.startsWith("web-")) {
      if (projectType === "mobile_app") setProjectType("combined");
      setActiveWebCategory(categoryId);
      document.getElementById("website-builder")?.scrollIntoView({ behavior: "smooth" });
    } else {
      if (projectType === "website") setProjectType("combined");
      setActiveAppCategory(categoryId);
      document.getElementById("mobile-app-builder")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleClientModalConfirm = async (client: ClientInfoPayload) => {
    setSavedClientInfo(client);
    if (clientModalMode === "pdf") {
      openBrandedQuotationPrintView({
        referenceId: submittedRef ?? undefined,
        projectType,
        client,
        calc,
        customFeatures: isAdmin ? customFeatures : [],
        additionalCharges: isAdmin ? additionalCharges : [],
        discountLabel: isAdmin ? discountLabel : undefined,
      });
      setClientModalMode(null);
      return;
    }

    setSubmitting(true);
    setSubmitError(null);
    try {
      const response = await fetch("/api/custom-build/quotations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...client,
          projectType,
          selectedFeatureIds: selectedIds,
          ...(isAdmin
            ? {
                priceOverrides,
                customFeatures,
                additionalCharges,
                discountInr,
                discountLabel,
              }
            : {}),
        }),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        referenceId?: string;
        error?: string;
      };
      if (!response.ok || !data.ok) {
        setSubmitError(data.error || "Could not submit quotation. Please try again.");
        return;
      }
      setSubmittedRef(data.referenceId ?? null);
      setClientModalMode(null);
    } catch {
      setSubmitError("Network error while submitting quotation.");
    } finally {
      setSubmitting(false);
    }
  };

  const filteredWebFeatures = useMemo(() => {
    const q = webSearch.trim().toLowerCase();
    return websiteFeatures.filter((f) => {
      if (q) {
        return (
          f.name.toLowerCase().includes(q) ||
          f.description.toLowerCase().includes(q) ||
          f.categoryName.toLowerCase().includes(q)
        );
      }
      return f.categoryId === activeWebCategory;
    });
  }, [websiteFeatures, activeWebCategory, webSearch]);

  const filteredAppFeatures = useMemo(() => {
    const q = appSearch.trim().toLowerCase();
    return mobileFeatures.filter((f) => {
      if (q) {
        return (
          f.name.toLowerCase().includes(q) ||
          f.description.toLowerCase().includes(q) ||
          f.categoryName.toLowerCase().includes(q)
        );
      }
      return f.categoryId === activeAppCategory;
    });
  }, [mobileFeatures, activeAppCategory, appSearch]);

  const showWebsiteBuilder = projectType === "website" || projectType === "combined";
  const showMobileBuilder = projectType === "mobile_app" || projectType === "combined";

  return (
    <div className="pb-24 lg:pb-0">
      {/* Dark Hero Header */}
      <section className="editorial-grid-lines border-b border-white/10 bg-[#130c08] py-14 text-[#f7f5f0] lg:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <SectionPill label="Custom Build & Dynamic Pricing" tone="dark" />
            <div className="flex flex-wrap items-center gap-2.5">
              {isAdmin ? (
                <Link
                  href="/portal/custom-build"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#f24e1e]/40 bg-[#f24e1e]/15 px-3.5 py-1.5 font-mono text-[11px] font-semibold text-[#ff633e] hover:bg-[#f24e1e]/25"
                >
                  <Lock className="h-3 w-3" aria-hidden="true" />
                  <span>Admin Console</span>
                </Link>
              ) : null}
              <Link
                href="/services/shopify-store-development"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#95BF47]/40 bg-[#95BF47]/10 px-3.5 py-1.5 font-mono text-[11px] font-semibold text-[#b7e268] hover:bg-[#95BF47]/20"
              >
                <span>Shopify Basic (₹30,000)</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[11px] text-[#f7f5f0] hover:border-[#ff633e]"
              >
                <span>Compare Standard Packages</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <h1 className="text-4xl leading-[0.98] font-semibold tracking-[-0.04em] sm:text-5xl lg:col-span-7 lg:text-[3.75rem]">
              Build your scope feature by feature with{" "}
              <span className="text-[#ff633e]">real INR pricing.</span>
            </h1>
            <div className="space-y-3 lg:col-span-5">
              <p className="text-sm leading-relaxed text-[#a69f96] sm:text-base">
                Pick only the Website or Mobile App features your business needs. Preview
                realistic UI mockups, review category subtotals, download a branded
                quotation PDF, and send your scope directly to Nirman Studio.
              </p>
              <div className="flex flex-wrap gap-2 font-mono text-[11px] text-[#f7f5f0]/80">
                <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1">
                  {websiteFeatures.length} Website Features
                </span>
                <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1">
                  {mobileFeatures.length} Mobile App Features
                </span>
                {dataSource === "seed_fallback" ? (
                  <span className="rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 text-amber-300">
                    Standard Catalogue
                  </span>
                ) : null}
              </div>
            </div>
          </div>

          {/* 3-Mode Project Switcher */}
          <div className="mt-10 flex flex-wrap gap-3">
            {[
              {
                id: "website" as QuotationProjectType,
                label: "Website Custom Build",
                sub: "9 categories · Storefront to Marketplace",
                icon: Globe,
              },
              {
                id: "mobile_app" as QuotationProjectType,
                label: "Mobile App Custom Build",
                sub: "8 categories · Android & Cross-Platform",
                icon: Smartphone,
              },
              {
                id: "combined" as QuotationProjectType,
                label: "Combined Web + App",
                sub: "Auto-deduplicates shared backend APIs",
                icon: Layers,
              },
            ].map((mode) => {
              const Icon = mode.icon;
              const active = projectType === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setProjectType(mode.id)}
                  className={`flex items-center gap-3 rounded-2xl border px-5 py-3.5 text-left transition-all ${
                    active
                      ? "border-[#f24e1e] bg-[#f24e1e] text-[#f7f5f0] shadow-[0_12px_32px_rgba(242,78,30,0.28)]"
                      : "border-white/15 bg-[#1a110c] text-[#f7f5f0] hover:border-[#ff633e]"
                  }`}
                >
                  <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold">{mode.label}</p>
                    <p
                      className={`font-mono text-[10px] ${
                        active ? "text-white/85" : "text-[#a69f96]"
                      }`}
                    >
                      {mode.sub}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Success Banner after Quotation Submit */}
      {submittedRef ? (
        <div className="border-b border-emerald-200 bg-emerald-50 py-4 text-emerald-900">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 sm:px-6 lg:px-10">
            <div className="flex items-center gap-2 text-sm font-medium">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
              <span>
                Quotation enquiry saved! Reference ID:{" "}
                <strong className="font-mono">{submittedRef}</strong>. Our team will
                review and follow up shortly.
              </span>
            </div>
            <button
              type="button"
              onClick={() => setClientModalMode("pdf")}
              className="rounded-full bg-emerald-700 px-4 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800"
            >
              Download PDF Copy
            </button>
          </div>
        </div>
      ) : null}

      {/* Main Content Area: Builders + Sticky Quotation Summary */}
      <section className="bg-[#f7f5f0] py-12 text-[#171717] lg:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          {/* Package Comparison Strip (Preserves existing Starter / Business / Custom Build) */}
          <div className="mb-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            <Link
              href="/pricing/starter-website"
              className="flex flex-col justify-between rounded-2xl border border-[#171717]/12 bg-white p-5 transition-colors hover:border-[#f24e1e]"
            >
              <div>
                <span className="font-mono text-[10px] text-[#59544e] uppercase">
                  Standard Package
                </span>
                <div className="mt-1 flex items-baseline justify-between gap-2">
                  <h2 className="text-lg font-semibold">Starter Pack</h2>
                  <span className="font-mono text-base font-bold text-[#f24e1e]">
                    ₹10,000
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#59544e]">
                  Fixed fast-launch landing page &amp; essential business presence.
                </p>
              </div>
              <span className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#171717]">
                View Starter Pack <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Link>

            <Link
              href="/pricing/business-website"
              className="flex flex-col justify-between rounded-2xl border border-[#171717]/12 bg-white p-5 transition-colors hover:border-[#f24e1e]"
            >
              <div>
                <span className="font-mono text-[10px] text-[#59544e] uppercase">
                  Popular Package
                </span>
                <div className="mt-1 flex items-baseline justify-between gap-2">
                  <h2 className="text-lg font-semibold">Business Pack</h2>
                  <span className="font-mono text-base font-bold text-[#f24e1e]">
                    ₹30,000+
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#59544e]">
                  Multi-page website, SEO foundations, lead forms &amp; brand polish.
                </p>
              </div>
              <span className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#171717]">
                View Business Pack <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Link>

            <div className="flex flex-col justify-between rounded-2xl border border-[#f24e1e] bg-[#130c08] p-5 text-[#f7f5f0]">
              <div>
                <span className="font-mono text-[10px] text-[#ff633e] uppercase">
                  You Are Here
                </span>
                <div className="mt-1 flex items-baseline justify-between gap-2">
                  <h2 className="text-lg font-semibold">Custom Build</h2>
                  <span className="font-mono text-base font-bold text-[#ff633e]">
                    {formatInr(calc.finalTotalInr)}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#a69f96]">
                  Full feature-by-feature Website, Mobile App, or Combined estimator.
                </p>
              </div>
              <span className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#ff633e]">
                Live Total · {calc.selectedCount} selected
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
            {/* LEFT: Builders + Preset + Galleries */}
            <div className="min-w-0 flex-1 space-y-12">
              {/* WEBSITE CUSTOM BUILD CONTAINER */}
              {showWebsiteBuilder ? (
                <section
                  id="website-builder"
                  className="overflow-hidden rounded-[28px] border border-[#171717]/12 bg-[#e8e6e1]/55 p-5 sm:p-7"
                >
                  <div className="flex flex-col justify-between gap-4 border-b border-[#171717]/10 pb-5 sm:flex-row sm:items-end">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#130c08] px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#ff633e] uppercase">
                        <Globe className="h-3 w-3" aria-hidden="true" />
                        Builder 01 · Website
                      </span>
                      <h2 className="mt-2.5 text-2xl font-semibold tracking-tight sm:text-3xl">
                        Website Custom Build
                      </h2>
                      <p className="mt-1 text-xs text-[#59544e] sm:text-sm">
                        Select features across 9 categories — from storefront design to
                        admin analytics and marketplace integrations.
                      </p>
                    </div>
                    <div className="relative w-full sm:w-64">
                      <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#59544e]" />
                      <input
                        type="search"
                        value={webSearch}
                        onChange={(e) => setWebSearch(e.target.value)}
                        placeholder="Search website features..."
                        className="w-full rounded-full border border-[#171717]/15 bg-white py-2 pr-4 pl-9 text-base text-[#171717] placeholder:text-[#59544e] focus:border-[#f24e1e] focus:outline-none sm:text-xs"
                      />
                    </div>
                  </div>

                  {/* Category Tabs */}
                  {!webSearch.trim() ? (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {WEBSITE_CATEGORIES.map((cat) => {
                        const catItems = websiteFeatures.filter(
                          (f) => f.categoryId === cat.id
                        );
                        const catSelected = catItems.filter((f) =>
                          selectedSet.has(f.id)
                        ).length;
                        const active = activeWebCategory === cat.id;
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => setActiveWebCategory(cat.id)}
                            className={`rounded-full border px-3.5 py-2 text-xs font-medium transition-colors ${
                              active
                                ? "border-[#130c08] bg-[#130c08] text-[#f7f5f0]"
                                : "border-[#171717]/15 bg-white text-[#171717] hover:border-[#f24e1e]"
                            }`}
                          >
                            {cat.shortName}{" "}
                            <span
                              className={`font-mono text-[10px] ${
                                active ? "text-[#ff633e]" : "text-[#59544e]"
                              }`}
                            >
                              {catSelected}/{catItems.length}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  ) : null}

                  {/* Category Actions */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono text-[11px] font-semibold text-[#59544e] uppercase">
                      {webSearch.trim()
                        ? `Search results (${filteredWebFeatures.length})`
                        : WEBSITE_CATEGORIES.find((c) => c.id === activeWebCategory)?.name}
                    </p>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => selectCategoryAll(filteredWebFeatures)}
                        className="rounded-full border border-[#171717]/15 bg-white px-3 py-1 font-mono text-[10px] font-semibold text-[#171717] hover:border-[#f24e1e]"
                      >
                        Select All Shown
                      </button>
                      <button
                        type="button"
                        onClick={() => clearCategoryAll(filteredWebFeatures)}
                        className="rounded-full border border-[#171717]/15 bg-white px-3 py-1 font-mono text-[10px] font-semibold text-[#59544e] hover:border-[#171717]"
                      >
                        Clear Shown
                      </button>
                    </div>
                  </div>

                  {/* Feature Cards Grid */}
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {filteredWebFeatures.map((feature) => {
                      const quoted =
                        isAdmin && priceOverrides[feature.id] !== undefined
                          ? priceOverrides[feature.id]
                          : feature.defaultPrice;
                      return (
                        <FeatureCard
                          key={feature.id}
                          feature={feature}
                          selected={selectedSet.has(feature.id)}
                          isAdmin={isAdmin}
                          quotedPrice={quoted}
                          onToggle={toggleFeature}
                          onPreview={openFeatureLightbox}
                          onOverridePrice={(id, price) =>
                            setPriceOverrides((prev) => ({ ...prev, [id]: price }))
                          }
                        />
                      );
                    })}
                  </div>
                </section>
              ) : null}

              {/* ₹50,000 ANDROID APP STARTER SOLUTION PRESET */}
              <section className="overflow-hidden rounded-[28px] border border-[#f24e1e]/40 bg-[#130c08] p-6 text-[#f7f5f0] sm:p-8">
                <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                  <div className="max-w-2xl">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f24e1e] px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.12em] text-white uppercase">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      Ready Preset Package
                    </span>
                    <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                      {ANDROID_STARTER_PRESET.name}
                    </h2>
                    <p className="mt-2 text-sm text-[#a69f96]">
                      {ANDROID_STARTER_PRESET.tagline}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/15 bg-[#1a110c] p-4 text-left lg:min-w-[260px]">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-mono text-[10px] text-[#a69f96] uppercase">
                        Itemized Sum
                      </span>
                      <span className="font-mono text-lg font-bold text-[#f7f5f0]">
                        {formatInr(androidPresetSum)}
                      </span>
                    </div>
                    <div className="mt-1 flex items-baseline justify-between gap-3">
                      <span className="font-mono text-[10px] text-[#a69f96] uppercase">
                        Starter Target
                      </span>
                      <span className="font-mono text-lg font-bold text-[#ff633e]">
                        {formatInr(ANDROID_STARTER_PRESET.targetPriceInr)}
                      </span>
                    </div>
                    <p className="mt-2 font-mono text-[10px] text-[#a69f96]">
                      {presetGap > 0
                        ? `Diff: +${formatInr(presetGap)} (bundle discount discussed on call)`
                        : presetGap < 0
                          ? `${formatInr(Math.abs(presetGap))} under ${formatInr(ANDROID_STARTER_PRESET.targetPriceInr)} target`
                          : "Matches target budget exactly"}
                    </p>
                    <button
                      type="button"
                      onClick={applyAndroidPreset}
                      className="btn-orange-electric mt-3 w-full rounded-full px-4 py-2.5 text-xs font-semibold"
                    >
                      Load Preset Into App Builder
                    </button>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-5 border-t border-white/10 pt-5 md:grid-cols-2">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.12em] text-emerald-400 uppercase">
                      Included Scope
                    </p>
                    <ul className="mt-2.5 space-y-1.5 text-xs text-[#f7f5f0]/85">
                      {ANDROID_STARTER_PRESET.includedHighlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.12em] text-[#ff633e] uppercase">
                      Explicitly Excluded (Optional Add-ons)
                    </p>
                    <ul className="mt-2.5 space-y-1.5 text-xs text-[#a69f96]">
                      {ANDROID_STARTER_PRESET.excludedHighlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#ff633e]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <p className="mt-4 text-[11px] text-[#a69f96]">
                  {ANDROID_STARTER_PRESET.note}
                </p>
              </section>

              {/* MOBILE APP CUSTOM BUILD CONTAINER */}
              {showMobileBuilder ? (
                <section
                  id="mobile-app-builder"
                  className="overflow-hidden rounded-[28px] border border-[#171717]/12 bg-white p-5 sm:p-7"
                >
                  <div className="flex flex-col justify-between gap-4 border-b border-[#171717]/10 pb-5 sm:flex-row sm:items-end">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#32AFFF]/15 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#0369a1] uppercase">
                        <Smartphone className="h-3 w-3" aria-hidden="true" />
                        Builder 02 · Mobile App
                      </span>
                      <h2 className="mt-2.5 text-2xl font-semibold tracking-tight sm:text-3xl">
                        Mobile App Custom Build
                      </h2>
                      <p className="mt-1 text-xs text-[#59544e] sm:text-sm">
                        Select screens and modules across 8 categories. In Combined mode,
                        shared backend modules are auto-deduplicated transparently.
                      </p>
                    </div>
                    <div className="relative w-full sm:w-64">
                      <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#59544e]" />
                      <input
                        type="search"
                        value={appSearch}
                        onChange={(e) => setAppSearch(e.target.value)}
                        placeholder="Search app features..."
                        className="w-full rounded-full border border-[#171717]/15 bg-[#f7f5f0] py-2 pr-4 pl-9 text-base text-[#171717] placeholder:text-[#59544e] focus:border-[#f24e1e] focus:outline-none sm:text-xs"
                      />
                    </div>
                  </div>

                  {!appSearch.trim() ? (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {MOBILE_APP_CATEGORIES.map((cat) => {
                        const catItems = mobileFeatures.filter(
                          (f) => f.categoryId === cat.id
                        );
                        const catSelected = catItems.filter((f) =>
                          selectedSet.has(f.id)
                        ).length;
                        const active = activeAppCategory === cat.id;
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => setActiveAppCategory(cat.id)}
                            className={`rounded-full border px-3.5 py-2 text-xs font-medium transition-colors ${
                              active
                                ? "border-[#130c08] bg-[#130c08] text-[#f7f5f0]"
                                : "border-[#171717]/15 bg-[#f7f5f0] text-[#171717] hover:border-[#f24e1e]"
                            }`}
                          >
                            {cat.shortName}{" "}
                            <span
                              className={`font-mono text-[10px] ${
                                active ? "text-[#ff633e]" : "text-[#59544e]"
                              }`}
                            >
                              {catSelected}/{catItems.length}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  ) : null}

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono text-[11px] font-semibold text-[#59544e] uppercase">
                      {appSearch.trim()
                        ? `Search results (${filteredAppFeatures.length})`
                        : MOBILE_APP_CATEGORIES.find((c) => c.id === activeAppCategory)
                            ?.name}
                    </p>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => selectCategoryAll(filteredAppFeatures)}
                        className="rounded-full border border-[#171717]/15 bg-[#f7f5f0] px-3 py-1 font-mono text-[10px] font-semibold text-[#171717] hover:border-[#f24e1e]"
                      >
                        Select All Shown
                      </button>
                      <button
                        type="button"
                        onClick={() => clearCategoryAll(filteredAppFeatures)}
                        className="rounded-full border border-[#171717]/15 bg-[#f7f5f0] px-3 py-1 font-mono text-[10px] font-semibold text-[#59544e] hover:border-[#171717]"
                      >
                        Clear Shown
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {filteredAppFeatures.map((feature) => {
                      const quoted =
                        isAdmin && priceOverrides[feature.id] !== undefined
                          ? priceOverrides[feature.id]
                          : feature.defaultPrice;
                      return (
                        <FeatureCard
                          key={feature.id}
                          feature={feature}
                          selected={selectedSet.has(feature.id)}
                          isAdmin={isAdmin}
                          quotedPrice={quoted}
                          deduplicatedAsShared={deduplicatedIds.has(feature.id)}
                          onToggle={toggleFeature}
                          onPreview={openFeatureLightbox}
                          onOverridePrice={(id, price) =>
                            setPriceOverrides((prev) => ({ ...prev, [id]: price }))
                          }
                        />
                      );
                    })}
                  </div>
                </section>
              ) : null}

              {/* WEBSITE DEMO GALLERY (12 Demos) */}
              <section id="website-demo-gallery">
                <div className="mb-5">
                  <span className="font-mono text-[10px] tracking-[0.14em] text-[#f24e1e] uppercase">
                    Visual Showcase · 12 Website Screens
                  </span>
                  <h2 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
                    Website Demo Gallery
                  </h2>
                  <p className="mt-1 text-xs text-[#59544e] sm:text-sm">
                    Click any screen preview to inspect enlarged UI frames and jump straight
                    to the matching feature category.
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {WEBSITE_DEMO_GALLERY.map((demo, idx) => (
                    <button
                      key={demo.id}
                      type="button"
                      onClick={() => openDemoGalleryLightbox("website", idx)}
                      className="group rounded-2xl border border-[#171717]/12 bg-white p-3.5 text-left transition-all hover:border-[#f24e1e] hover:shadow-md"
                    >
                      <FeatureMockupPreview
                        previewKey={demo.previewKey}
                        title={demo.title}
                        size="sm"
                      />
                      <p className="mt-3 text-sm font-semibold text-[#171717] group-hover:text-[#f24e1e]">
                        {demo.title}
                      </p>
                      <p className="mt-1 text-xs text-[#59544e]">{demo.caption}</p>
                    </button>
                  ))}
                </div>
              </section>

              {/* MOBILE APP DEMO GALLERY (11 Demos) */}
              <section id="mobile-demo-gallery">
                <div className="mb-5">
                  <span className="font-mono text-[10px] tracking-[0.14em] text-[#0369a1] uppercase">
                    Visual Showcase · 11 Mobile Screens
                  </span>
                  <h2 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
                    Mobile App Demo Gallery
                  </h2>
                  <p className="mt-1 text-xs text-[#59544e] sm:text-sm">
                    Click any device frame to open full-size interactive UI details.
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {MOBILE_APP_DEMO_GALLERY.map((demo, idx) => (
                    <button
                      key={demo.id}
                      type="button"
                      onClick={() => openDemoGalleryLightbox("mobile_app", idx)}
                      className="group rounded-2xl border border-[#171717]/12 bg-white p-3.5 text-left transition-all hover:border-[#32AFFF] hover:shadow-md"
                    >
                      <FeatureMockupPreview
                        previewKey={demo.previewKey}
                        title={demo.title}
                        size="sm"
                      />
                      <p className="mt-3 text-sm font-semibold text-[#171717] group-hover:text-[#0369a1]">
                        {demo.title}
                      </p>
                      <p className="mt-1 text-xs text-[#59544e]">{demo.caption}</p>
                    </button>
                  ))}
                </div>
              </section>
            </div>

            {/* RIGHT: Sticky Quotation Summary */}
            <QuotationSummary
              projectType={projectType}
              calc={calc}
              isAdmin={isAdmin}
              customFeatures={customFeatures}
              additionalCharges={additionalCharges}
              discountInr={discountInr}
              discountLabel={discountLabel}
              referenceId={submittedRef}
              onRemoveFeature={(id) =>
                setSelectedIds((prev) => prev.filter((x) => x !== id))
              }
              onClearAll={() => setSelectedIds([])}
              onAddCustomFeature={(line) => setCustomFeatures((prev) => [...prev, line])}
              onRemoveCustomFeature={(id) =>
                setCustomFeatures((prev) => prev.filter((x) => x.id !== id))
              }
              onAddAdditionalCharge={(line) =>
                setAdditionalCharges((prev) => [...prev, line])
              }
              onRemoveAdditionalCharge={(id) =>
                setAdditionalCharges((prev) => prev.filter((x) => x.id !== id))
              }
              onChangeDiscount={(amt, lbl) => {
                setDiscountInr(amt);
                setDiscountLabel(lbl);
              }}
              onRequestPdf={() => {
                setSubmitError(null);
                setClientModalMode("pdf");
              }}
              onRequestSubmit={() => {
                setSubmitError(null);
                setClientModalMode("submit");
              }}
            />
          </div>
        </div>
      </section>

      <DemoGalleryLightbox
        entries={lightboxEntries}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(next) => setLightboxIndex(next)}
        onJumpToCategory={jumpToCategory}
      />

      <ClientInfoModal
        open={clientModalMode !== null}
        mode={clientModalMode ?? "submit"}
        projectType={projectType}
        initialValues={savedClientInfo}
        submitting={submitting}
        errorMessage={submitError}
        onClose={() => setClientModalMode(null)}
        onConfirm={handleClientModalConfirm}
      />
    </div>
  );
}
