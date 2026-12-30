import { SHOPIFY_PRICING_CONSTANTS } from "./pricing";

export const SHOPIFY_MAINTENANCE_PLAN = {
  heading: "Keep Your Store Running Smoothly",
  startingPrice: SHOPIFY_PRICING_CONSTANTS.monthlyMaintenanceStartingPrice,
  includedFirstMonths: SHOPIFY_PRICING_CONSTANTS.includedMaintenanceMonths,
  isOptional: true,
  includedItems: [
    "Minor website updates",
    "Minor design adjustments",
    "Technical troubleshooting",
    "Application configuration assistance",
    "Basic store health checks",
    "Minor content changes",
    "Basic performance checks",
    "Order management assistance",
    "Product management assistance",
  ],
  excludedItems: [
    "Complete redesigns",
    "Major feature development",
    "Unlimited product uploading",
    "Paid applications",
    "Shopify subscription",
    "Courier charges",
    "Advertising budgets",
    "Full marketing management",
    "Unlimited development requests",
  ],
  disclaimer:
    "Final maintenance pricing depends on store size, traffic, workload, and support requirements. Maintenance is completely optional after the first complimentary month.",
};
