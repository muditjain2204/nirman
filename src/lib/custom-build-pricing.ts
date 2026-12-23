import type {
  BuilderProjectType,
  CustomBuildFeature,
  QuotationProjectType,
} from "@/data/custom-build-catalog";

export interface SelectedFeatureSnapshot {
  id: string;
  name: string;
  categoryId: string;
  categoryName: string;
  projectType: BuilderProjectType;
  minPrice: number;
  maxPrice: number;
  suggestedPrice: number;
  quotedPrice: number;
  isOptional: boolean;
  sharedGroup: string | null;
  deduplicatedAsShared?: boolean;
}

export interface CustomFeatureLine {
  id: string;
  name: string;
  category: string;
  priceInr: number;
  projectType: QuotationProjectType;
}

export interface AdditionalChargeLine {
  id: string;
  label: string;
  amountInr: number;
}

export interface CategorySubtotal {
  categoryId: string;
  categoryName: string;
  projectType: BuilderProjectType;
  count: number;
  subtotalInr: number;
}

export interface QuotationCalculationResult {
  projectType: QuotationProjectType;
  items: SelectedFeatureSnapshot[];
  websiteSubtotalInr: number;
  mobileSubtotalInr: number;
  sharedDeductionInr: number;
  sharedGroupsDeducted: string[];
  developmentSubtotalInr: number;
  customFeaturesTotalInr: number;
  additionalChargesTotalInr: number;
  grossTotalInr: number;
  discountInr: number;
  finalTotalInr: number;
  selectedCount: number;
  categorySubtotals: CategorySubtotal[];
}

export function formatInr(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `₹${safe.toLocaleString("en-IN")}`;
}

export function formatPriceRange(feature: {
  minPrice: number;
  maxPrice: number;
  isOpenEnded?: boolean;
}): string {
  return `${formatInr(feature.minPrice)}–${formatInr(feature.maxPrice)}${
    feature.isOpenEnded ? "+" : ""
  }`;
}

export function sanitizePositiveInt(raw: unknown, fallback = 0): number {
  const num = typeof raw === "number" ? raw : Number(raw);
  if (!Number.isFinite(num) || num < 0) return fallback;
  return Math.round(num);
}

/**
 * Computes authoritative quotation totals, category subtotals, and shared-backend
 * deduplication when both Website and Mobile App builders are combined.
 */
export function calculateQuotation(input: {
  projectType: QuotationProjectType;
  catalogue: CustomBuildFeature[];
  selectedFeatureIds: string[];
  priceOverrides?: Record<string, number>;
  customFeatures?: CustomFeatureLine[];
  additionalCharges?: AdditionalChargeLine[];
  discountInr?: number;
}): QuotationCalculationResult {
  const featureMap = new Map<string, CustomBuildFeature>();
  for (const f of input.catalogue) {
    featureMap.set(f.id, f);
  }

  const seenIds = new Set<string>();
  const resolvedItems: SelectedFeatureSnapshot[] = [];

  for (const id of input.selectedFeatureIds) {
    if (seenIds.has(id)) continue;
    const feature = featureMap.get(id);
    if (!feature) continue;
    if (
      input.projectType !== "combined" &&
      feature.projectType !== input.projectType
    ) {
      continue;
    }
    seenIds.add(id);

    const override = input.priceOverrides?.[id];
    const quotedPrice =
      override !== undefined && Number.isFinite(override) && override >= 0
        ? Math.round(override)
        : feature.defaultPrice;

    resolvedItems.push({
      id: feature.id,
      name: feature.name,
      categoryId: feature.categoryId,
      categoryName: feature.categoryName,
      projectType: feature.projectType,
      minPrice: feature.minPrice,
      maxPrice: feature.maxPrice,
      suggestedPrice: feature.defaultPrice,
      quotedPrice,
      isOptional: feature.isOptional,
      sharedGroup: feature.sharedGroup ?? null,
    });
  }

  // Deduplicate genuinely shared backend modules in Combined Web + App quotes.
  // Website keeps the primary backend charge; duplicate Mobile App backend items are deducted transparently.
  let sharedDeductionInr = 0;
  const sharedGroupsDeducted: string[] = [];
  if (input.projectType === "combined") {
    const webSharedGroups = new Set<string>();
    for (const item of resolvedItems) {
      if (item.projectType === "website" && item.sharedGroup) {
        webSharedGroups.add(item.sharedGroup);
      }
    }
    for (const item of resolvedItems) {
      if (
        item.projectType === "mobile_app" &&
        item.sharedGroup &&
        webSharedGroups.has(item.sharedGroup)
      ) {
        item.deduplicatedAsShared = true;
        sharedDeductionInr += item.quotedPrice;
        if (!sharedGroupsDeducted.includes(item.sharedGroup)) {
          sharedGroupsDeducted.push(item.sharedGroup);
        }
      }
    }
  }

  let websiteSubtotalInr = 0;
  let mobileSubtotalInr = 0;
  const categoryMap = new Map<string, CategorySubtotal>();

  for (const item of resolvedItems) {
    const effective = item.deduplicatedAsShared ? 0 : item.quotedPrice;
    if (item.projectType === "website") {
      websiteSubtotalInr += effective;
    } else {
      mobileSubtotalInr += effective;
    }

    const existing = categoryMap.get(item.categoryId);
    if (existing) {
      existing.count += 1;
      existing.subtotalInr += effective;
    } else {
      categoryMap.set(item.categoryId, {
        categoryId: item.categoryId,
        categoryName: item.categoryName,
        projectType: item.projectType,
        count: 1,
        subtotalInr: effective,
      });
    }
  }

  const customFeatures = (input.customFeatures ?? []).filter(
    (c) =>
      c.name.trim().length > 0 &&
      (input.projectType === "combined" || c.projectType === input.projectType)
  );
  const customFeaturesTotalInr = customFeatures.reduce(
    (acc, c) => acc + sanitizePositiveInt(c.priceInr),
    0
  );

  const additionalCharges = (input.additionalCharges ?? []).filter(
    (c) => c.label.trim().length > 0
  );
  const additionalChargesTotalInr = additionalCharges.reduce(
    (acc, c) => acc + sanitizePositiveInt(c.amountInr),
    0
  );

  const developmentSubtotalInr = websiteSubtotalInr + mobileSubtotalInr;
  const grossTotalInr =
    developmentSubtotalInr + customFeaturesTotalInr + additionalChargesTotalInr;
  const rawDiscount = sanitizePositiveInt(input.discountInr ?? 0);
  const discountInr = Math.min(rawDiscount, grossTotalInr);
  const finalTotalInr = Math.max(0, grossTotalInr - discountInr);

  return {
    projectType: input.projectType,
    items: resolvedItems,
    websiteSubtotalInr,
    mobileSubtotalInr,
    sharedDeductionInr,
    sharedGroupsDeducted,
    developmentSubtotalInr,
    customFeaturesTotalInr,
    additionalChargesTotalInr,
    grossTotalInr,
    discountInr,
    finalTotalInr,
    selectedCount: resolvedItems.length + customFeatures.length,
    categorySubtotals: Array.from(categoryMap.values()),
  };
}

export function buildQuotationPlainText(input: {
  referenceId?: string;
  projectType: QuotationProjectType;
  clientName?: string;
  businessName?: string;
  calc: QuotationCalculationResult;
  customFeatures: CustomFeatureLine[];
  additionalCharges: AdditionalChargeLine[];
  discountLabel?: string;
}): string {
  const projectLabel =
    input.projectType === "combined"
      ? "Combined Website + Mobile App"
      : input.projectType === "website"
        ? "Custom Website Development"
        : "Custom Mobile Application";

  const lines: string[] = [
    "NIRMAN STUDIO — CUSTOM BUILD QUOTATION",
    "Website: https://nirmanstudio.app",
    input.referenceId ? `Reference: ${input.referenceId}` : "",
    `Project Type: ${projectLabel}`,
    input.clientName ? `Client: ${input.clientName}` : "",
    input.businessName ? `Business: ${input.businessName}` : "",
    "",
    "SELECTED FEATURES:",
  ].filter((l, i) => l !== "" || i === 6);

  for (const item of input.calc.items) {
    const scopeTag = input.projectType === "combined" ? `[${item.projectType === "website" ? "Web" : "App"}] ` : "";
    const priceText = item.deduplicatedAsShared
      ? "Included (Shared Backend)"
      : formatInr(item.quotedPrice);
    lines.push(`- ${scopeTag}${item.name} (${item.categoryName}): ${priceText}`);
  }

  for (const custom of input.customFeatures) {
    lines.push(`- [Custom] ${custom.name}: ${formatInr(custom.priceInr)}`);
  }

  for (const charge of input.additionalCharges) {
    lines.push(`- [Additional] ${charge.label}: ${formatInr(charge.amountInr)}`);
  }

  lines.push("");
  if (input.calc.sharedDeductionInr > 0) {
    lines.push(`Shared Backend Deduction: -${formatInr(input.calc.sharedDeductionInr)}`);
  }
  lines.push(`Development Subtotal: ${formatInr(input.calc.developmentSubtotalInr)}`);
  if (input.calc.customFeaturesTotalInr > 0) {
    lines.push(`Custom Features: ${formatInr(input.calc.customFeaturesTotalInr)}`);
  }
  if (input.calc.additionalChargesTotalInr > 0) {
    lines.push(`Additional Integrations/Charges: ${formatInr(input.calc.additionalChargesTotalInr)}`);
  }
  if (input.calc.discountInr > 0) {
    lines.push(
      `Discount${input.discountLabel ? ` (${input.discountLabel})` : ""}: -${formatInr(input.calc.discountInr)}`
    );
  }
  lines.push(`FINAL QUOTATION: ${formatInr(input.calc.finalTotalInr)}`);
  lines.push("");
  lines.push(
    "Note: Final pricing and development timelines are subject to technical review, project scope and mutual approval."
  );

  return lines.join("\n");
}
