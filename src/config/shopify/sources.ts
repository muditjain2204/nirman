export interface ShopifyOfficialSource {
  id: string;
  label: string;
  url: string;
  description: string;
  lastVerifiedDate: string;
}

export const SHOPIFY_VERIFICATION_DATE = "2026-12-30";

export const SHOPIFY_OFFICIAL_SOURCES: Record<string, ShopifyOfficialSource> = {
  indiaPricing: {
    id: "indiaPricing",
    label: "Shopify India Pricing",
    url: "https://www.shopify.com/in/pricing",
    description:
      "Official reference for Shopify Basic monthly and annual INR billing, transaction fees, and current plan features.",
    lastVerifiedDate: SHOPIFY_VERIFICATION_DATE,
  },
  basicPlan: {
    id: "basicPlan",
    label: "Shopify Basic Plan Manual",
    url: "https://help.shopify.com/en/manual/intro-to-shopify/pricing-plans/plans-features/basic-shopify-plan",
    description:
      "Official Shopify Help documentation detailing Basic plan capabilities, staff limits, and platform restrictions.",
    lastVerifiedDate: SHOPIFY_VERIFICATION_DATE,
  },
  manualPayments: {
    id: "manualPayments",
    label: "Manual Payments & COD Guide",
    url: "https://help.shopify.com/en/manual/payments/manual-payments",
    description:
      "Details on configuring manual Cash on Delivery (COD), bank transfers, and applicable transaction fee exemptions.",
    lastVerifiedDate: SHOPIFY_VERIFICATION_DATE,
  },
  shippingRates: {
    id: "shippingRates",
    label: "Shipping Rates & Zones Guide",
    url: "https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates",
    description:
      "Official guide covering flat, weight-based, order-value-based, local delivery, and pickup rate configuration.",
    lastVerifiedDate: SHOPIFY_VERIFICATION_DATE,
  },
  whatsappApps: {
    id: "whatsappApps",
    label: "Shopify App Store — WhatsApp Apps",
    url: "https://apps.shopify.com/whatsapp",
    description:
      "Directory of third-party Shopify apps providing automated WhatsApp notifications, cart recovery, and support tools.",
    lastVerifiedDate: SHOPIFY_VERIFICATION_DATE,
  },
};
