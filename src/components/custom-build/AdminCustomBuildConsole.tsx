"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Loader2,
  Pencil,
  Plus,
  Save,
  Trash2,
  X,
} from "lucide-react";
import {
  type BuilderProjectType,
  type CustomBuildFeature,
  MOBILE_APP_CATEGORIES,
  type PreviewKey,
  QUOTATION_STATUS_LABELS,
  type QuotationStatus,
  WEBSITE_CATEGORIES,
} from "@/data/custom-build-catalog";
import type { CustomQuotationRecord } from "@/lib/db";
import { formatInr, formatPriceRange } from "@/lib/custom-build-pricing";
import { SectionPill } from "@/components/SectionPill";

interface AdminCustomBuildConsoleProps {
  initialFeatures: CustomBuildFeature[];
  initialQuotations: CustomQuotationRecord[];
}

const ALL_STATUSES: QuotationStatus[] = [
  "draft",
  "sent",
  "negotiation",
  "approved",
  "rejected",
  "converted_to_project",
];

export function AdminCustomBuildConsole({
  initialFeatures,
  initialQuotations,
}: AdminCustomBuildConsoleProps) {
  const [tab, setTab] = useState<"quotations" | "features">("quotations");
  const [quotations, setQuotations] = useState<CustomQuotationRecord[]>(initialQuotations);
  const [features, setFeatures] = useState<CustomBuildFeature[]>(initialFeatures);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [featureFilter, setFeatureFilter] = useState<"all" | BuilderProjectType>("all");

  // Feature editor state
  const [editing, setEditing] = useState<CustomBuildFeature | null>(null);
  const [creating, setCreating] = useState(false);
  const [formState, setFormState] = useState({
    projectType: "website" as BuilderProjectType,
    categoryId: WEBSITE_CATEGORIES[0].id as string,
    name: "",
    description: "",
    minPrice: "2000",
    maxPrice: "5000",
    defaultPrice: "3500",
    imageUrl: "",
    isOptional: false,
    isActive: true,
  });

  const handleQuotationStatus = async (id: string, status: QuotationStatus) => {
    setSavingId(id);
    setStatusMessage(null);
    try {
      const res = await fetch(`/api/custom-build/quotations/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        quotation?: CustomQuotationRecord;
        error?: string;
      };
      if (!res.ok || !data.ok || !data.quotation) {
        setStatusMessage(data.error || "Failed to update quotation status.");
        return;
      }
      setQuotations((prev) =>
        prev.map((q) => (q.id === id ? data.quotation! : q))
      );
      setStatusMessage(
        `Updated ${data.quotation.referenceId} to "${QUOTATION_STATUS_LABELS[status]}".`
      );
    } finally {
      setSavingId(null);
    }
  };

  const openCreate = () => {
    setEditing(null);
    setFormState({
      projectType: "website",
      categoryId: WEBSITE_CATEGORIES[0].id,
      name: "",
      description: "",
      minPrice: "2000",
      maxPrice: "5000",
      defaultPrice: "3500",
      imageUrl: "",
      isOptional: false,
      isActive: true,
    });
    setCreating(true);
  };

  const openEdit = (feature: CustomBuildFeature) => {
    setCreating(false);
    setEditing(feature);
    setFormState({
      projectType: feature.projectType,
      categoryId: feature.categoryId,
      name: feature.name,
      description: feature.description,
      minPrice: String(feature.minPrice),
      maxPrice: String(feature.maxPrice),
      defaultPrice: String(feature.defaultPrice),
      imageUrl: feature.imageUrl ?? "",
      isOptional: feature.isOptional,
      isActive: feature.isActive,
    });
  };

  const handleSaveFeature = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);
    setSavingId("feature-form");
    const categories =
      formState.projectType === "website" ? WEBSITE_CATEGORIES : MOBILE_APP_CATEGORIES;
    const cat = categories.find((c) => c.id === formState.categoryId) ?? categories[0];

    const payload = {
      projectType: formState.projectType,
      categoryId: cat.id,
      categoryName: cat.name,
      name: formState.name.trim(),
      description: formState.description.trim(),
      minPrice: Number(formState.minPrice) || 0,
      maxPrice: Number(formState.maxPrice) || 0,
      defaultPrice: Number(formState.defaultPrice) || 0,
      imageUrl: formState.imageUrl.trim() || null,
      previewKey: (cat.previewKey as PreviewKey) || "web-homepage",
      isOptional: formState.isOptional,
      isActive: formState.isActive,
    };

    try {
      const res = editing
        ? await fetch(`/api/custom-build/features/${editing.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          })
        : await fetch("/api/custom-build/features", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
      const data = (await res.json()) as {
        ok?: boolean;
        feature?: CustomBuildFeature;
        error?: string;
      };
      if (!res.ok || !data.ok || !data.feature) {
        setStatusMessage(data.error || "Failed to save feature.");
        return;
      }
      if (editing) {
        setFeatures((prev) =>
          prev.map((f) => (f.id === editing.id ? data.feature! : f))
        );
        setStatusMessage(`Saved changes to "${data.feature.name}".`);
        setEditing(null);
      } else {
        setFeatures((prev) => [...prev, data.feature!]);
        setStatusMessage(`Created feature "${data.feature.name}".`);
        setCreating(false);
      }
    } finally {
      setSavingId(null);
    }
  };

  const handleDeleteFeature = async (feature: CustomBuildFeature) => {
    setSavingId(feature.id);
    setStatusMessage(null);
    try {
      const res = await fetch(`/api/custom-build/features/${feature.id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        setStatusMessage("Failed to delete feature.");
        return;
      }
      setFeatures((prev) => prev.filter((f) => f.id !== feature.id));
      setStatusMessage(`Deleted "${feature.name}".`);
    } finally {
      setSavingId(null);
    }
  };

  const visibleFeatures =
    featureFilter === "all"
      ? features
      : features.filter((f) => f.projectType === featureFilter);

  return (
    <section className="min-h-[80vh] bg-[#130c08] py-14 text-[#f7f5f0] lg:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <Link
              href="/portal"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#a69f96] hover:text-[#ff633e]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Studio Portal
            </Link>
            <div className="mt-3">
              <SectionPill label="Admin Only · Custom Build Console" tone="dark" />
            </div>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Quotations &amp; Feature Catalogue
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/custom-build"
              className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-[#f7f5f0] hover:border-[#ff633e]"
            >
              Open Public Calculator
            </Link>
            <button
              type="button"
              onClick={() => setTab("quotations")}
              className={`rounded-full px-4 py-2 text-xs font-semibold ${
                tab === "quotations"
                  ? "bg-[#f24e1e] text-white"
                  : "border border-white/15 text-[#a69f96] hover:text-white"
              }`}
            >
              Saved Quotations ({quotations.length})
            </button>
            <button
              type="button"
              onClick={() => setTab("features")}
              className={`rounded-full px-4 py-2 text-xs font-semibold ${
                tab === "features"
                  ? "bg-[#f24e1e] text-white"
                  : "border border-white/15 text-[#a69f96] hover:text-white"
              }`}
            >
              Feature Catalogue ({features.length})
            </button>
          </div>
        </div>

        {statusMessage ? (
          <div className="mt-5 rounded-xl border border-[#32AFFF]/40 bg-[#32AFFF]/10 px-4 py-3 text-xs text-[#65C8FF]">
            {statusMessage}
          </div>
        ) : null}

        {tab === "quotations" ? (
          <div className="mt-8 space-y-4">
            {quotations.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-white/15 p-10 text-center text-sm text-[#a69f96]">
                No custom build quotations submitted yet.
              </div>
            ) : (
              quotations.map((q) => (
                <article
                  key={q.id}
                  className="rounded-2xl border border-white/12 bg-[#1a110c] p-5"
                >
                  <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-bold text-[#ff633e]">
                          {q.referenceId}
                        </span>
                        <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[10px] uppercase">
                          {q.projectType.replace("_", " ")}
                        </span>
                        <span className="font-mono text-xs text-[#a69f96]">
                          {new Date(q.createdAt).toLocaleDateString("en-IN")}
                        </span>
                      </div>
                      <h2 className="mt-1.5 text-lg font-semibold">
                        {q.businessName} — {q.clientName}
                      </h2>
                      <p className="text-xs text-[#a69f96]">
                        {q.clientEmail} · {q.phone} · {q.businessCategory} ·{" "}
                        {q.selectedItems.length + q.customFeatures.length} items
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <div className="text-right">
                        <p className="font-mono text-[10px] text-[#a69f96] uppercase">
                          Final Total
                        </p>
                        <p className="font-mono text-xl font-bold text-[#ff633e]">
                          {formatInr(q.finalTotalInr)}
                        </p>
                      </div>
                      <select
                        aria-label={`Status for ${q.referenceId}`}
                        value={q.status}
                        disabled={savingId === q.id}
                        onChange={(e) =>
                          handleQuotationStatus(q.id, e.target.value as QuotationStatus)
                        }
                        className="rounded-full border border-white/20 bg-[#130c08] px-4 py-2 text-base font-medium text-[#f7f5f0] sm:text-xs"
                      >
                        {ALL_STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {QUOTATION_STATUS_LABELS[s]}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>
        ) : (
          <div className="mt-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                {(["all", "website", "mobile_app"] as const).map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setFeatureFilter(filter)}
                    className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase ${
                      featureFilter === filter
                        ? "bg-white text-[#130c08]"
                        : "border border-white/15 text-[#a69f96]"
                    }`}
                  >
                    {filter === "all"
                      ? "All"
                      : filter === "website"
                        ? "Website"
                        : "Mobile App"}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={openCreate}
                className="btn-orange-electric inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add New Feature</span>
              </button>
            </div>

            {creating || editing ? (
              <form
                onSubmit={handleSaveFeature}
                className="mt-5 rounded-2xl border border-[#f24e1e]/40 bg-[#1a110c] p-5"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <h2 className="text-base font-semibold">
                    {editing ? `Edit: ${editing.name}` : "Create New Feature"}
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      setEditing(null);
                      setCreating(false);
                    }}
                    className="text-[#a69f96] hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  <select
                    value={formState.projectType}
                    disabled={Boolean(editing)}
                    onChange={(e) => {
                      const pt = e.target.value as BuilderProjectType;
                      const cats =
                        pt === "website" ? WEBSITE_CATEGORIES : MOBILE_APP_CATEGORIES;
                      setFormState((p) => ({
                        ...p,
                        projectType: pt,
                        categoryId: cats[0].id,
                      }));
                    }}
                    className="rounded-xl border border-white/15 bg-[#130c08] px-3 py-2 text-base text-white sm:text-xs"
                  >
                    <option value="website">Website</option>
                    <option value="mobile_app">Mobile App</option>
                  </select>
                  <select
                    value={formState.categoryId}
                    onChange={(e) =>
                      setFormState((p) => ({ ...p, categoryId: e.target.value }))
                    }
                    className="rounded-xl border border-white/15 bg-[#130c08] px-3 py-2 text-base text-white sm:text-xs"
                  >
                    {(formState.projectType === "website"
                      ? WEBSITE_CATEGORIES
                      : MOBILE_APP_CATEGORIES
                    ).map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                  <input
                    required
                    type="text"
                    placeholder="Feature name"
                    value={formState.name}
                    onChange={(e) =>
                      setFormState((p) => ({ ...p, name: e.target.value }))
                    }
                    className="rounded-xl border border-white/15 bg-[#130c08] px-3 py-2 text-base text-white sm:text-xs"
                  />
                  <input
                    required
                    type="number"
                    min={0}
                    placeholder="Min INR"
                    value={formState.minPrice}
                    onChange={(e) =>
                      setFormState((p) => ({ ...p, minPrice: e.target.value }))
                    }
                    className="rounded-xl border border-white/15 bg-[#130c08] px-3 py-2 font-mono text-base text-white sm:text-xs"
                  />
                  <input
                    required
                    type="number"
                    min={0}
                    placeholder="Max INR"
                    value={formState.maxPrice}
                    onChange={(e) =>
                      setFormState((p) => ({ ...p, maxPrice: e.target.value }))
                    }
                    className="rounded-xl border border-white/15 bg-[#130c08] px-3 py-2 font-mono text-base text-white sm:text-xs"
                  />
                  <input
                    required
                    type="number"
                    min={0}
                    placeholder="Suggested default INR"
                    value={formState.defaultPrice}
                    onChange={(e) =>
                      setFormState((p) => ({ ...p, defaultPrice: e.target.value }))
                    }
                    className="rounded-xl border border-white/15 bg-[#130c08] px-3 py-2 font-mono text-base text-white sm:text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Optional image URL (/images/... or https://...)"
                    value={formState.imageUrl}
                    onChange={(e) =>
                      setFormState((p) => ({ ...p, imageUrl: e.target.value }))
                    }
                    className="rounded-xl border border-white/15 bg-[#130c08] px-3 py-2 text-base text-white sm:col-span-2 sm:text-xs"
                  />
                  <div className="flex items-center gap-4 text-xs">
                    <label className="flex items-center gap-1.5">
                      <input
                        type="checkbox"
                        checked={formState.isOptional}
                        onChange={(e) =>
                          setFormState((p) => ({ ...p, isOptional: e.target.checked }))
                        }
                      />
                      Optional
                    </label>
                    <label className="flex items-center gap-1.5">
                      <input
                        type="checkbox"
                        checked={formState.isActive}
                        onChange={(e) =>
                          setFormState((p) => ({ ...p, isActive: e.target.checked }))
                        }
                      />
                      Active
                    </label>
                  </div>
                  <textarea
                    required
                    rows={2}
                    placeholder="Short plain-English description"
                    value={formState.description}
                    onChange={(e) =>
                      setFormState((p) => ({ ...p, description: e.target.value }))
                    }
                    className="rounded-xl border border-white/15 bg-[#130c08] px-3 py-2 text-base text-white sm:col-span-2 lg:col-span-3 sm:text-xs"
                  />
                </div>
                <div className="mt-4 flex justify-end gap-2">
                  <button
                    type="submit"
                    disabled={savingId === "feature-form"}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#f24e1e] px-5 py-2 text-xs font-semibold text-white"
                  >
                    {savingId === "feature-form" ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Save className="h-3.5 w-3.5" />
                    )}
                    Save Feature
                  </button>
                </div>
              </form>
            ) : null}

            <div className="mt-5 overflow-x-auto rounded-2xl border border-white/12 bg-[#1a110c]">
              <table className="w-full min-w-[720px] border-collapse text-left text-xs">
                <thead className="border-b border-white/10 bg-white/[0.03] font-mono text-[10px] text-[#a69f96] uppercase">
                  <tr>
                    <th className="px-4 py-3">Feature</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Range</th>
                    <th className="px-4 py-3">Default</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {visibleFeatures.map((f) => (
                    <tr key={f.id} className="hover:bg-white/[0.02]">
                      <td className="px-4 py-3">
                        <p className="font-semibold text-[#f7f5f0]">{f.name}</p>
                        <p className="max-w-xs truncate text-[#a69f96]">{f.description}</p>
                      </td>
                      <td className="px-4 py-3 font-mono text-[11px] text-[#a69f96]">
                        {f.projectType === "website" ? "Web" : "App"} · {f.categoryName}
                      </td>
                      <td className="px-4 py-3 font-mono">{formatPriceRange(f)}</td>
                      <td className="px-4 py-3 font-mono font-semibold text-[#ff633e]">
                        {formatInr(f.defaultPrice)}
                      </td>
                      <td className="px-4 py-3 font-mono text-[11px]">
                        {f.isActive ? (
                          <span className="text-emerald-400">Active</span>
                        ) : (
                          <span className="text-[#a69f96]">Disabled</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEdit(f)}
                            aria-label={`Edit ${f.name}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 hover:border-[#32AFFF] hover:text-[#32AFFF]"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={savingId === f.id}
                            onClick={() => handleDeleteFeature(f)}
                            aria-label={`Delete ${f.name}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 hover:border-[#f24e1e] hover:text-[#f24e1e]"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
