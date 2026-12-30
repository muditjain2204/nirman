export type AddonCategoryId =
  | "logistics"
  | "whatsapp"
  | "cx"
  | "marketing"
  | "automation"
  | "design"
  | "maintenance";

export interface ShopifyAddonCategory {
  id: AddonCategoryId;
  title: string;
  description: string;
}

export interface ShopifyAddonItem {
  id: string;
  category: AddonCategoryId;
  title: string;
  description: string;
  businessBenefit: string;
  /** Numeric setup price in INR (null for custom quote or per-unit items) */
  setupPrice: number | null;
  priceDisplay: string;
  recurringNote: string;
  isCustomQuote?: boolean;
  isPerUnit?: boolean;
  /** Marks bundled items so selecting a bundle automatically prevents double charging */
  replacesIds?: string[];
  disclaimer?: string;
}

export const SHOPIFY_ADDON_CATEGORIES: ShopifyAddonCategory[] = [
  {
    id: "logistics",
    title: "Logistics & Order Automation",
    description: "Connect shipping aggregators, COD checks, RTO protection, and return portals.",
  },
  {
    id: "whatsapp",
    title: "WhatsApp Automation",
    description: "Move beyond simple click-to-chat into automated confirmations, alerts, and recovery.",
  },
  {
    id: "cx",
    title: "Customer Experience",
    description: "Boost buyer trust, product discovery, average order value, and retention.",
  },
  {
    id: "marketing",
    title: "Marketing & Analytics",
    description: "Set up accurate tracking, search consoles, shopping feeds, and social shops.",
  },
  {
    id: "automation",
    title: "Business Automation",
    description: "Connect invoicing, accounting, CRM, ERP, and automated inventory workflows.",
  },
  {
    id: "design",
    title: "Design & Customization",
    description: "Custom theme builds, landing pages, bespoke sections, and extra product uploads.",
  },
  {
    id: "maintenance",
    title: "Ongoing Maintenance",
    description: "Optional monthly technical support & store updates after complimentary Month 1.",
  },
];

/**
 * Editable proposed Nirman Studio service rates (NOT official Shopify fees).
 * Third-party app fees and usage-based messaging charges are always separate.
 */
export const SHOPIFY_ADDONS: ShopifyAddonItem[] = [
  // Logistics & Order Automation
  {
    id: "shiprocket-integration",
    category: "logistics",
    title: "Shiprocket Integration",
    description: "Connect your Shiprocket account with Shopify for synced orders, courier selection, and tracking.",
    businessBenefit: "Eliminate manual booking for every online order.",
    setupPrice: 2000,
    priceDisplay: "₹2,000",
    recurringNote: "Courier charges & Shiprocket plan/wallet fees billed separately.",
  },
  {
    id: "advanced-shipping-config",
    category: "logistics",
    title: "Advanced Shipping Configuration",
    description: "Multi-zone slabs, weight-based matrices, product-specific shipping profiles, and conditional rules.",
    businessBenefit: "Protect delivery margins across diverse order weights and regions.",
    setupPrice: 2500,
    priceDisplay: "₹2,500",
    recurringNote: "One-time setup. Native live carrier checkout rates require eligible plan/app.",
  },
  {
    id: "automated-cod-verification",
    category: "logistics",
    title: "Automated COD Verification",
    description: "Configure OTP or automated confirmation workflows for Cash on Delivery orders via compatible apps.",
    businessBenefit: "Helps filter accidental or fake COD orders before dispatch.",
    setupPrice: 3000,
    priceDisplay: "₹3,000",
    recurringNote: "SMS/WhatsApp/OTP app & usage charges separate.",
    disclaimer: "Reduces risk but cannot guarantee zero RTO.",
  },
  {
    id: "rto-management-automation",
    category: "logistics",
    title: "RTO Management Automation",
    description: "Set up risk rules, NDR follow-up workflows, and delivery exception tracking using compatible tools.",
    businessBenefit: "Improves delivery success visibility on COD shipments.",
    setupPrice: 3000,
    priceDisplay: "₹3,000",
    recurringNote: "App subscriptions & messaging costs billed separately.",
  },
  {
    id: "returns-exchange-portal",
    category: "logistics",
    title: "Returns and Exchange Portal",
    description: "Self-service return request portal where customers log reasons and track approval status.",
    businessBenefit: "Cuts back-and-forth support messages on returns.",
    setupPrice: 3000,
    priceDisplay: "₹3,000",
    recurringNote: "Portal app fees & reverse courier pickup charges separate.",
  },

  // WhatsApp Automation (includes duplicate-billing protection!)
  {
    id: "whatsapp-automation-setup",
    category: "whatsapp",
    title: "WhatsApp Automation Setup (Bundle)",
    description: "Complete WhatsApp Business API integration bundling order notifications and abandoned cart recovery workflows.",
    businessBenefit: "One unified setup—automatically avoids double-charging notifications or cart recovery.",
    setupPrice: 4000,
    priceDisplay: "₹4,000",
    recurringNote: "Official WhatsApp API / provider subscription & per-message charges separate.",
    replacesIds: ["whatsapp-abandoned-cart", "whatsapp-order-notifications"],
  },
  {
    id: "whatsapp-abandoned-cart",
    category: "whatsapp",
    title: "WhatsApp Abandoned Cart Recovery",
    description: "Automated WhatsApp reminders prompting unfinished-checkout visitors to complete their order.",
    businessBenefit: "Re-engages interested shoppers directly on WhatsApp.",
    setupPrice: 2500,
    priceDisplay: "₹2,500",
    recurringNote: "WhatsApp API app & message fees billed separately.",
  },
  {
    id: "whatsapp-order-notifications",
    category: "whatsapp",
    title: "WhatsApp Order Notifications",
    description: "Automated WhatsApp alerts for order confirmation, dispatch, and delivery status updates.",
    businessBenefit: "Keeps buyers reassured without manual messaging.",
    setupPrice: 2000,
    priceDisplay: "₹2,000",
    recurringNote: "WhatsApp API app & message fees billed separately.",
  },
  {
    id: "whatsapp-marketing-setup",
    category: "whatsapp",
    title: "WhatsApp Marketing Setup",
    description: "Template setup, opt-in widget integration, and broadcast workflow configuration.",
    businessBenefit: "Run structured promotional broadcasts to opted-in customers.",
    setupPrice: 3000,
    priceDisplay: "₹3,000",
    recurringNote: "Campaign message charges & API tool subscription separate.",
  },

  // Customer Experience
  {
    id: "product-reviews",
    category: "cx",
    title: "Product Reviews and Ratings",
    description: "Star ratings, verified customer review forms, and review request email setup via compatible app.",
    businessBenefit: "Builds buyer confidence directly on product pages.",
    setupPrice: 1500,
    priceDisplay: "₹1,500",
    recurringNote: "Free tier available on selected apps; paid app upgrades separate.",
  },
  {
    id: "wishlist-integration",
    category: "cx",
    title: "Wishlist Integration",
    description: "Let shoppers save favorite products and return to purchase later.",
    businessBenefit: "Improves repeat visits and browsing convenience.",
    setupPrice: 1500,
    priceDisplay: "₹1,500",
    recurringNote: "Third-party app fees separate if paid tier is selected.",
  },
  {
    id: "advanced-product-filters",
    category: "cx",
    title: "Advanced Product Filters",
    description: "Multi-attribute faceted filters (price, option, tags, availability) across collections.",
    businessBenefit: "Helps buyers find the right product faster in larger catalogs.",
    setupPrice: 2000,
    priceDisplay: "₹2,000",
    recurringNote: "Uses Shopify Search & Discovery or compatible app.",
  },
  {
    id: "loyalty-rewards",
    category: "cx",
    title: "Loyalty and Rewards",
    description: "Points earning rules, referral incentives, and reward redemption widgets.",
    businessBenefit: "Encourages repeat purchases from existing customers.",
    setupPrice: 3000,
    priceDisplay: "₹3,000",
    recurringNote: "Loyalty app subscription fees separate.",
  },
  {
    id: "product-recommendations",
    category: "cx",
    title: "Product Recommendations",
    description: "Configured related, complementary, and cart upsell recommendation blocks.",
    businessBenefit: "Grows average order value naturally during browsing.",
    setupPrice: 3000,
    priceDisplay: "₹3,000",
    recurringNote: "Paid AI recommendation apps billed separately if used.",
  },
  {
    id: "advanced-product-bundles",
    category: "cx",
    title: "Advanced Product Bundles",
    description: "Multi-product combo packs, tiered bundle pricing, and kit builders.",
    businessBenefit: "Simplifies combo offers and lifts basket size.",
    setupPrice: 2500,
    priceDisplay: "₹2,500",
    recurringNote: "Bundle app fees separate if required.",
  },
  {
    id: "multilingual-store",
    category: "cx",
    title: "Multilingual Store Setup",
    description: "Configure secondary storefront languages and language switcher UX.",
    businessBenefit: "Serves regional or international customers comfortably.",
    setupPrice: 3000,
    priceDisplay: "₹3,000",
    recurringNote: "Professional human translation or paid app limits separate.",
  },
  {
    id: "ai-chatbot",
    category: "cx",
    title: "AI Customer Support Chatbot",
    description: "Integrate and train a compatible AI chat assistant for common store FAQs and product help.",
    businessBenefit: "Provides instant answers outside business hours.",
    setupPrice: 5000,
    priceDisplay: "₹5,000",
    recurringNote: "Monthly AI/chat app subscription & usage credits separate.",
  },

  // Marketing & Analytics
  {
    id: "meta-pixel-tracking",
    category: "marketing",
    title: "Meta Pixel and Conversion Tracking",
    description: "Connect Meta Pixel and Conversions API events for accurate ad attribution.",
    businessBenefit: "Essential foundation before spending on Meta Ads.",
    setupPrice: 2000,
    priceDisplay: "₹2,000",
    recurringNote: "Ad spend and campaign management billed separately.",
  },
  {
    id: "ga-gsc-setup",
    category: "marketing",
    title: "Google Analytics and Search Console",
    description: "GA4 ecommerce event integration, Search Console verification, and sitemap submission.",
    businessBenefit: "Clean visibility into organic search & conversion trends.",
    setupPrice: 2000,
    priceDisplay: "₹2,000",
    recurringNote: "One-time setup.",
  },
  {
    id: "google-merchant-center",
    category: "marketing",
    title: "Google Merchant Center Setup",
    description: "Product feed synchronization and compliance setup for Google Shopping listings.",
    businessBenefit: "Makes products eligible for Google Shopping visibility.",
    setupPrice: 3000,
    priceDisplay: "₹3,000",
    recurringNote: "Account approval governed by Google; ad spend separate.",
  },
  {
    id: "advanced-seo-setup",
    category: "marketing",
    title: "Advanced SEO Setup",
    description: "Keyword mapping, structured schema refinement, internal linking, and speed/meta tuning.",
    businessBenefit: "Stronger technical foundation for organic search growth.",
    setupPrice: 5000,
    priceDisplay: "₹5,000",
    recurringNote: "No guaranteed Google rankings. Ongoing SEO retainers separate.",
  },
  {
    id: "advanced-email-marketing",
    category: "marketing",
    title: "Advanced Email Marketing Setup",
    description: "Branded email templates, welcome flows, segmentation, and win-back sequences.",
    businessBenefit: "Automates customer nurturing beyond checkout receipts.",
    setupPrice: 3000,
    priceDisplay: "₹3,000",
    recurringNote: "Email tool subscription/usage costs separate.",
  },
  {
    id: "fb-ig-shop-setup",
    category: "marketing",
    title: "Facebook and Instagram Shop Setup",
    description: "Catalog sync linking Shopify products with eligible Meta commerce channels.",
    businessBenefit: "Tag products seamlessly across Facebook and Instagram.",
    setupPrice: 3000,
    priceDisplay: "₹3,000",
    recurringNote: "Platform eligibility & approval controlled by Meta.",
  },

  // Business Automation
  {
    id: "gst-invoice-integration",
    category: "automation",
    title: "GST Invoice Integration",
    description: "Configure GST-compliant downloadable order invoices with HSN/tax breakup via app.",
    businessBenefit: "Simplifies billing compliance for Indian online orders.",
    setupPrice: 2500,
    priceDisplay: "₹2,500",
    recurringNote: "Invoicing app subscription separate if paid tier is needed.",
  },
  {
    id: "accounting-integration",
    category: "automation",
    title: "Accounting Software Integration",
    description: "Sync order, tax, and refund summaries with compatible accounting tools.",
    businessBenefit: "Cuts manual bookkeeping reconciliation time.",
    setupPrice: 5000,
    priceDisplay: "₹5,000+",
    recurringNote: "Connector app & accounting software license separate.",
  },
  {
    id: "crm-integration",
    category: "automation",
    title: "CRM Integration",
    description: "Connect customer profiles, leads, and order updates into your CRM pipeline.",
    businessBenefit: "Centralizes repeat-buyer and support follow-ups.",
    setupPrice: 5000,
    priceDisplay: "₹5,000+",
    recurringNote: "CRM license & connector fees separate.",
  },
  {
    id: "erp-integration",
    category: "automation",
    title: "ERP Integration",
    description: "Custom integration syncing multi-warehouse stock, billing, and orders with ERP systems.",
    businessBenefit: "Built for larger operations requiring unified data flow.",
    setupPrice: null,
    priceDisplay: "Custom Quote",
    recurringNote: "Scoped after technical API review.",
    isCustomQuote: true,
  },
  {
    id: "advanced-inventory-automation",
    category: "automation",
    title: "Advanced Inventory Automation",
    description: "Automated low-stock alerts, reorder rules, and supplier sync workflows.",
    businessBenefit: "Reduces stockout surprises across growing catalogs.",
    setupPrice: 4000,
    priceDisplay: "₹4,000+",
    recurringNote: "App or middleware charges separate.",
  },

  // Design & Customization
  {
    id: "custom-theme-development",
    category: "design",
    title: "Custom Theme Development",
    description: "Bespoke Liquid theme tailoring beyond standard free-theme layout customization.",
    businessBenefit: "Distinct storefront craft built tightly around your brand.",
    setupPrice: 10000,
    priceDisplay: "₹10,000+",
    recurringNote: "One-time development fee.",
  },
  {
    id: "custom-landing-page",
    category: "design",
    title: "Custom Landing Page",
    description: "Dedicated campaign or flagship product landing page designed for conversions.",
    businessBenefit: "Ideal for paid ads and focused product launches.",
    setupPrice: 5000,
    priceDisplay: "₹5,000+",
    recurringNote: "One-time design & build fee.",
  },
  {
    id: "custom-shopify-section",
    category: "design",
    title: "Custom Shopify Section",
    description: "Reusable custom Liquid section editable directly from the Shopify Theme Editor.",
    businessBenefit: "Adds tailored layout blocks without touching code later.",
    setupPrice: 2000,
    priceDisplay: "₹2,000+",
    recurringNote: "Per custom section.",
  },
  {
    id: "additional-product-uploads",
    category: "design",
    title: "Additional Product Uploads",
    description: "Extra manual product entry beyond the base package onboarding allowance using client-supplied details.",
    businessBenefit: "Get larger catalogs uploaded accurately before launch.",
    setupPrice: null,
    priceDisplay: "₹20–₹50 / product",
    recurringNote: "Calculated dynamically by quantity & complexity.",
    isPerUnit: true,
  },
  {
    id: "product-content-writing",
    category: "design",
    title: "Product Content Writing",
    description: "Structured product titles, descriptions, highlights, and benefit copy.",
    businessBenefit: "Improves clarity and buyer confidence across listings.",
    setupPrice: null,
    priceDisplay: "Custom Quote",
    recurringNote: "Quoted based on catalog size.",
    isCustomQuote: true,
  },
  {
    id: "premium-banner-design",
    category: "design",
    title: "Premium Banner Design",
    description: "Original promotional graphics crafted for hero sliders and seasonal campaigns.",
    businessBenefit: "Gives your online store cohesive visual impact.",
    setupPrice: null,
    priceDisplay: "Custom Quote",
    recurringNote: "Quoted per banner set.",
    isCustomQuote: true,
  },
];
