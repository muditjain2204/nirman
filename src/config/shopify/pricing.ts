import { PRIMARY_SHOPIFY_PLAN, type ShopifyPlanConfig } from "./plans";

export const SHOPIFY_PRICING_CONSTANTS = {
  basePackagePrice: PRIMARY_SHOPIFY_PLAN.basePackagePrice,
  shopifyMonthlyPrice: PRIMARY_SHOPIFY_PLAN.shopifyMonthlyPrice,
  shopifyAnnualMonthlyEquivalent: PRIMARY_SHOPIFY_PLAN.shopifyAnnualMonthlyEquivalent,
  shopifyAnnualTotal: PRIMARY_SHOPIFY_PLAN.shopifyAnnualTotal,
  includedSubscriptionMonths: PRIMARY_SHOPIFY_PLAN.includedSubscriptionMonths,
  includedMaintenanceMonths: PRIMARY_SHOPIFY_PLAN.includedMaintenanceMonths,
  monthlyMaintenanceStartingPrice: 2000,
  shopifyThirdPartyTransactionRate:
    PRIMARY_SHOPIFY_PLAN.shopifyThirdPartyTransactionRate,
  suggestedInitialProductLimit: PRIMARY_SHOPIFY_PLAN.suggestedInitialProductLimit,
  defaultGatewayFeePercent: 2,
  defaultExampleOrderValue: 1000,
  defaultExtraProductRateMin: 20,
  defaultExtraProductRateMax: 50,
} as const;

export function formatShopifyInr(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `₹${safe.toLocaleString("en-IN")}`;
}

export interface AddonSelectionItem {
  id: string;
  title: string;
  setupPrice: number | null;
  priceDisplay: string;
  recurringNote?: string;
  isCustomQuote?: boolean;
  isPerUnit?: boolean;
  replacesIds?: string[];
  includedInBundle?: string[];
}

export interface ShopifyQuoteCalculation {
  basePackagePrice: number;
  selectedAddonTotal: number;
  oneTimeInitialTotal: number;
  maintenanceMonthly: number;
  shopifyMonthlyFromMonth4: number;
  combinedMonthlyFromMonth4: number;
  payableShopifyMonthsYear1: number;
  payableMaintenanceMonthsYear1: number;
  firstYearShopifyCost: number;
  firstYearMaintenanceCost: number;
  estimatedFirstYearTotal: number;
  firstYearAnnualPlanEstimate: number;
  customQuoteItems: AddonSelectionItem[];
  perUnitItems: AddonSelectionItem[];
  billingTimeline: {
    label: string;
    shopifyStatus: string;
    maintenanceStatus: string;
    estimatedPayable: string;
    note: string;
  }[];
}

/**
 * Computes transparent Shopify Basic first-year & recurring totals.
 * Never double-counts included Shopify months (1–3) or complimentary maintenance month (1).
 */
export function calculateShopifyQuote(input: {
  plan?: ShopifyPlanConfig;
  selectedAddons: AddonSelectionItem[];
  includeMaintenance: boolean;
  extraProductCount?: number;
  extraProductRate?: number;
}): ShopifyQuoteCalculation {
  const plan = input.plan ?? PRIMARY_SHOPIFY_PLAN;
  const maintenancePrice = SHOPIFY_PRICING_CONSTANTS.monthlyMaintenanceStartingPrice;

  const customQuoteItems: AddonSelectionItem[] = [];
  const perUnitItems: AddonSelectionItem[] = [];
  let selectedAddonTotal = 0;

  for (const addon of input.selectedAddons) {
    if (addon.isCustomQuote) {
      customQuoteItems.push(addon);
      continue;
    }
    if (addon.isPerUnit) {
      perUnitItems.push(addon);
      const count = Math.max(0, Math.round(input.extraProductCount ?? 0));
      const rate = Math.max(
        SHOPIFY_PRICING_CONSTANTS.defaultExtraProductRateMin,
        Math.min(
          SHOPIFY_PRICING_CONSTANTS.defaultExtraProductRateMax,
          Math.round(
            input.extraProductRate ?? SHOPIFY_PRICING_CONSTANTS.defaultExtraProductRateMin
          )
        )
      );
      selectedAddonTotal += count * rate;
      continue;
    }
    if (typeof addon.setupPrice === "number" && Number.isFinite(addon.setupPrice)) {
      selectedAddonTotal += Math.max(0, Math.round(addon.setupPrice));
    }
  }

  const oneTimeInitialTotal = plan.basePackagePrice + selectedAddonTotal;
  const maintenanceMonthly = input.includeMaintenance ? maintenancePrice : 0;
  const shopifyMonthlyFromMonth4 = plan.shopifyMonthlyPrice;
  const combinedMonthlyFromMonth4 = shopifyMonthlyFromMonth4 + maintenanceMonthly;

  const payableShopifyMonthsYear1 = Math.max(0, 12 - plan.includedSubscriptionMonths); // 9 months
  const payableMaintenanceMonthsYear1 = input.includeMaintenance
    ? Math.max(0, 12 - plan.includedMaintenanceMonths) // 11 months
    : 0;

  const firstYearShopifyCost = payableShopifyMonthsYear1 * plan.shopifyMonthlyPrice;
  const firstYearMaintenanceCost = payableMaintenanceMonthsYear1 * maintenancePrice;
  const estimatedFirstYearTotal =
    oneTimeInitialTotal + firstYearShopifyCost + firstYearMaintenanceCost;

  // Alternative if client switches to annual billing after Month 3 (pro-rated 9 months illustration)
  const firstYearAnnualPlanEstimate =
    oneTimeInitialTotal +
    payableShopifyMonthsYear1 * plan.shopifyAnnualMonthlyEquivalent +
    firstYearMaintenanceCost;

  const billingTimeline = [
    {
      label: "Month 1",
      shopifyStatus: "Included (Nirman Studio benefit)",
      maintenanceStatus: "Included (complimentary)",
      estimatedPayable: "₹0 recurring",
      note: `Covers setup handover & initial launch window inside ${formatShopifyInr(
        plan.basePackagePrice
      )}.`,
    },
    {
      label: "Month 2",
      shopifyStatus: "Included (Nirman Studio benefit)",
      maintenanceStatus: input.includeMaintenance
        ? `${formatShopifyInr(maintenancePrice)}/mo`
        : "Optional (not selected)",
      estimatedPayable: input.includeMaintenance
        ? formatShopifyInr(maintenancePrice)
        : "₹0 recurring",
      note: "Complimentary maintenance ended after Month 1.",
    },
    {
      label: "Month 3",
      shopifyStatus: "Included (Nirman Studio benefit)",
      maintenanceStatus: input.includeMaintenance
        ? `${formatShopifyInr(maintenancePrice)}/mo`
        : "Optional (not selected)",
      estimatedPayable: input.includeMaintenance
        ? formatShopifyInr(maintenancePrice)
        : "₹0 recurring",
      note: "Final month covered by Nirman Studio subscription benefit.",
    },
    {
      label: "Month 4 onwards",
      shopifyStatus: `${formatShopifyInr(plan.shopifyMonthlyPrice)}/mo (or annual equiv. ${formatShopifyInr(plan.shopifyAnnualMonthlyEquivalent)}/mo)`,
      maintenanceStatus: input.includeMaintenance
        ? `${formatShopifyInr(maintenancePrice)}/mo`
        : "Optional (not selected)",
      estimatedPayable: `${formatShopifyInr(combinedMonthlyFromMonth4)}/mo`,
      note: "Client pays Shopify directly at current applicable rates & taxes.",
    },
  ];

  return {
    basePackagePrice: plan.basePackagePrice,
    selectedAddonTotal,
    oneTimeInitialTotal,
    maintenanceMonthly,
    shopifyMonthlyFromMonth4,
    combinedMonthlyFromMonth4,
    payableShopifyMonthsYear1,
    payableMaintenanceMonthsYear1,
    firstYearShopifyCost,
    firstYearMaintenanceCost,
    estimatedFirstYearTotal,
    firstYearAnnualPlanEstimate,
    customQuoteItems,
    perUnitItems,
    billingTimeline,
  };
}

/**
 * Payment fee illustrator adjusting accurately for Prepaid vs Manual COD orders.
 */
export function calculatePaymentExample(input: {
  orderValue: number;
  mode: "prepaid" | "cod";
  gatewayFeePercent: number;
  courierCodFee: number;
  shopifyFeeRate?: number;
}) {
  const orderValue = Math.max(0, Number.isFinite(input.orderValue) ? input.orderValue : 0);
  const shopifyRate =
    input.shopifyFeeRate ?? SHOPIFY_PRICING_CONSTANTS.shopifyThirdPartyTransactionRate;

  if (input.mode === "cod") {
    const codFee = Math.max(0, Number.isFinite(input.courierCodFee) ? input.courierCodFee : 0);
    return {
      orderValue,
      shopifyTransactionFee: 0,
      gatewayFee: 0,
      courierCodFee: codFee,
      remainingBeforeTaxesAndShipping: Math.max(0, orderValue - codFee),
      effectiveShopifyRatePercent: 0,
      effectiveGatewayRatePercent: 0,
    };
  }

  const gatewayPct = Math.max(
    0,
    Math.min(10, Number.isFinite(input.gatewayFeePercent) ? input.gatewayFeePercent : 0)
  );
  const shopifyTransactionFee = orderValue * shopifyRate;
  const gatewayFee = orderValue * (gatewayPct / 100);
  return {
    orderValue,
    shopifyTransactionFee,
    gatewayFee,
    courierCodFee: 0,
    remainingBeforeTaxesAndShipping: Math.max(0, orderValue - shopifyTransactionFee - gatewayFee),
    effectiveShopifyRatePercent: shopifyRate * 100,
    effectiveGatewayRatePercent: gatewayPct,
  };
}
