import { SHOPIFY_VERIFICATION_DATE } from "./sources";

export type ShopifyPlanId = "basic" | "grow" | "advanced" | "plus";

export interface ShopifyPlanConfig {
  id: ShopifyPlanId;
  name: string;
  packageName: string;
  badge: string;
  enabled: boolean;
  /** Agency package price (one-time INR) covering setup + included subscription benefit */
  basePackagePrice: number;
  /** Official Shopify India reference billing (INR, excl. taxes) */
  shopifyMonthlyPrice: number;
  shopifyAnnualMonthlyEquivalent: number;
  shopifyAnnualTotal: number;
  /** Nirman Studio package benefits */
  includedSubscriptionMonths: number;
  includedMaintenanceMonths: number;
  /** Transaction fee rate charged by Shopify when using third-party gateways */
  shopifyThirdPartyTransactionRate: number;
  /** Agency onboarding product upload allowance (configurable; pending final approval) */
  suggestedInitialProductLimit: number;
  productLimitApprovalPending: boolean;
  inventoryLocationsLimit: number;
  regularStaffAccounts: number;
  shopifyPaymentsAvailableInIndia: boolean;
  carrierCalculatedRatesIncluded: boolean;
  lastVerifiedDate: string;
  breakdownRows: { label: string; value: string; highlight?: boolean }[];
}

/**
 * Scalable Shopify plan registry.
 * Currently ONLY Shopify Basic is enabled and displayed on the page.
 * To add Grow, Advanced, or Plus later, append configs here with `enabled: true`.
 */
export const SHOPIFY_PLANS: Record<ShopifyPlanId, ShopifyPlanConfig> = {
  basic: {
    id: "basic",
    name: "Shopify Basic",
    packageName: "Shopify Basic — Complete Store Launch",
    badge: "3 Months Shopify Subscription Included",
    enabled: true,
    basePackagePrice: 30000,
    shopifyMonthlyPrice: 1994,
    shopifyAnnualMonthlyEquivalent: 1499,
    shopifyAnnualTotal: 17988,
    includedSubscriptionMonths: 3,
    includedMaintenanceMonths: 1,
    shopifyThirdPartyTransactionRate: 0.02,
    suggestedInitialProductLimit: 50,
    productLimitApprovalPending: true,
    inventoryLocationsLimit: 10,
    regularStaffAccounts: 0,
    shopifyPaymentsAvailableInIndia: false,
    carrierCalculatedRatesIncluded: false,
    lastVerifiedDate: SHOPIFY_VERIFICATION_DATE,
    breakdownRows: [
      { label: "Website Design", value: "Included" },
      { label: "Store Development", value: "Included" },
      { label: "Shopify Basic Setup", value: "Included" },
      { label: "Shopify Subscription — Month 1", value: "Included", highlight: true },
      { label: "Shopify Subscription — Month 2", value: "Included", highlight: true },
      { label: "Shopify Subscription — Month 3", value: "Included", highlight: true },
      { label: "Payment Gateway Setup", value: "Included" },
      { label: "Manual Cash on Delivery Setup", value: "Included" },
      { label: "Basic Shipping Configuration", value: "Included" },
      { label: "Product Management Setup", value: "Included" },
      { label: "Inventory Management Setup", value: "Included" },
      { label: "Order Management Setup", value: "Included" },
      { label: "Basic SEO Configuration", value: "Included" },
      { label: "Responsive Website Design", value: "Included" },
      { label: "Testing and Deployment", value: "Included" },
      { label: "Store Management Training", value: "Included" },
      { label: "First Month Maintenance", value: "Included", highlight: true },
    ],
  },
  // Future tiers reserved structurally (disabled until approved)
  grow: {
    id: "grow",
    name: "Shopify Grow",
    packageName: "Shopify Grow — Scaling Store Setup",
    badge: "Coming Later",
    enabled: false,
    basePackagePrice: 0,
    shopifyMonthlyPrice: 0,
    shopifyAnnualMonthlyEquivalent: 0,
    shopifyAnnualTotal: 0,
    includedSubscriptionMonths: 3,
    includedMaintenanceMonths: 1,
    shopifyThirdPartyTransactionRate: 0.01,
    suggestedInitialProductLimit: 100,
    productLimitApprovalPending: true,
    inventoryLocationsLimit: 10,
    regularStaffAccounts: 5,
    shopifyPaymentsAvailableInIndia: false,
    carrierCalculatedRatesIncluded: false,
    lastVerifiedDate: SHOPIFY_VERIFICATION_DATE,
    breakdownRows: [],
  },
  advanced: {
    id: "advanced",
    name: "Shopify Advanced",
    packageName: "Shopify Advanced — High-Volume Store",
    badge: "Coming Later",
    enabled: false,
    basePackagePrice: 0,
    shopifyMonthlyPrice: 0,
    shopifyAnnualMonthlyEquivalent: 0,
    shopifyAnnualTotal: 0,
    includedSubscriptionMonths: 3,
    includedMaintenanceMonths: 1,
    shopifyThirdPartyTransactionRate: 0.006,
    suggestedInitialProductLimit: 250,
    productLimitApprovalPending: true,
    inventoryLocationsLimit: 10,
    regularStaffAccounts: 15,
    shopifyPaymentsAvailableInIndia: false,
    carrierCalculatedRatesIncluded: true,
    lastVerifiedDate: SHOPIFY_VERIFICATION_DATE,
    breakdownRows: [],
  },
  plus: {
    id: "plus",
    name: "Shopify Plus",
    packageName: "Shopify Plus — Enterprise Commerce",
    badge: "Coming Later",
    enabled: false,
    basePackagePrice: 0,
    shopifyMonthlyPrice: 0,
    shopifyAnnualMonthlyEquivalent: 0,
    shopifyAnnualTotal: 0,
    includedSubscriptionMonths: 0,
    includedMaintenanceMonths: 1,
    shopifyThirdPartyTransactionRate: 0.002,
    suggestedInitialProductLimit: 500,
    productLimitApprovalPending: true,
    inventoryLocationsLimit: 200,
    regularStaffAccounts: 999,
    shopifyPaymentsAvailableInIndia: false,
    carrierCalculatedRatesIncluded: true,
    lastVerifiedDate: SHOPIFY_VERIFICATION_DATE,
    breakdownRows: [],
  },
};

export const ACTIVE_SHOPIFY_PLANS: ShopifyPlanConfig[] = Object.values(
  SHOPIFY_PLANS
).filter((plan) => plan.enabled);

export const PRIMARY_SHOPIFY_PLAN: ShopifyPlanConfig = SHOPIFY_PLANS.basic;
