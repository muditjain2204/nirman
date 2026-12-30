"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  CreditCard,
  ExternalLink,
  FileDown,
  Info,
  Layers,
  MessageCircle,
  RotateCcw,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Store,
  Truck,
  XCircle,
} from "lucide-react";
import { getWhatsAppUrl } from "@/config/site";
import {
  SHOPIFY_ADDON_CATEGORIES,
  SHOPIFY_ADDONS,
  type ShopifyAddonItem,
} from "@/config/shopify/addons";
import {
  CLIENT_OWNERSHIP_ITEMS,
  CLIENT_REQUIREMENTS_CHECKLIST,
  DEVELOPMENT_PROCESS_STEPS,
  SHOPIFY_EXCLUSION_GROUPS,
} from "@/config/shopify/exclusions";
import { SHOPIFY_MAINTENANCE_PLAN } from "@/config/shopify/maintenance";
import { PRIMARY_SHOPIFY_PLAN } from "@/config/shopify/plans";
import {
  calculateShopifyQuote,
  formatShopifyInr,
  SHOPIFY_PRICING_CONSTANTS,
} from "@/config/shopify/pricing";
import { SHOPIFY_OFFICIAL_SOURCES } from "@/config/shopify/sources";
import { SectionPill } from "@/components/SectionPill";
import { ShopifyFaqAccordion } from "./ShopifyFaqAccordion";
import { ShopifyFeaturesExplorer } from "./ShopifyFeaturesExplorer";
import { ShopifyHeroVisual } from "./ShopifyHeroVisual";
import { ShopifyPaymentFeeCalculator } from "./ShopifyPaymentFeeCalculator";
import { openShopifyQuotationPrintView } from "./shopifyQuotationPrint";

const SECTION_NAV = [
  { id: "overview", label: "Overview" },
  { id: "pricing", label: "Pricing" },
  { id: "features", label: "Features" },
  { id: "our-services", label: "Our Services" },
  { id: "additional-costs", label: "Additional Costs" },
  { id: "add-ons", label: "Add-ons" },
  { id: "calculator", label: "Calculator" },
  { id: "process", label: "Process" },
  { id: "faqs", label: "FAQs" },
];

const JOURNEY_STEPS = [
  { label: "Customer visits website", owner: "Shopify" },
  { label: "Explores products", owner: "Shopify" },
  { label: "Adds products to cart", owner: "Shopify" },
  { label: "Completes checkout", owner: "Gateway + Shopify" },
  { label: "Store owner receives order", owner: "Shopify" },
  { label: "Order is packed", owner: "Store owner" },
  { label: "Courier collects shipment", owner: "Courier partner" },
  { label: "Customer receives product", owner: "Courier partner" },
  { label: "Store owner tracks sales & revenue", owner: "Shopify" },
];

const AGENCY_DELIVERABLES_SECTIONS = [
  {
    code: "01",
    title: "Store Setup",
    items: [
      "Client-owned Shopify store setup",
      "Business information configuration",
      "Store name and branding",
      "Currency configuration",
      "Basic store settings",
      "Domain connection",
      "Shopify subscription assistance",
    ],
  },
  {
    code: "02",
    title: "Website Design",
    items: [
      "Professional free-theme customization",
      "Brand color implementation",
      "Typography",
      "Homepage design",
      "Product page design",
      "Collection page design",
      "Navigation setup",
      "Footer design",
      "Mobile optimization",
      "Promotional banners using supplied assets",
    ],
  },
  {
    code: "03",
    title: "Essential Pages",
    items: [
      "Homepage",
      "Shop page",
      "Product pages",
      "About Us",
      "Contact Us",
      "Frequently Asked Questions",
      "Privacy Policy (client-approved)",
      "Terms and Conditions (client-approved)",
      "Shipping Policy (client-approved)",
      "Refund and Return Policy (client-approved)",
    ],
  },
  {
    code: "04",
    title: "Product Setup",
    items: [
      "Product listing configuration",
      "Product categories",
      "Collections",
      "Product variants",
      "Inventory configuration",
      `Initial product uploading (suggested ${PRIMARY_SHOPIFY_PLAN.suggestedInitialProductLimit} products with client-provided content; subject to approval)`,
    ],
  },
  {
    code: "05",
    title: "Payment Setup",
    items: [
      "One supported payment gateway integration",
      "Manual COD setup",
      "Payment method configuration",
      "Checkout testing",
      "Payment testing where possible",
    ],
  },
  {
    code: "06",
    title: "Shipping Setup",
    items: [
      "Basic shipping zones",
      "Standard shipping rates",
      "Free shipping rules",
      "Local pickup settings where required",
      "Manual fulfillment configuration",
    ],
  },
  {
    code: "07",
    title: "Basic Marketing & SEO",
    items: [
      "Basic metadata",
      "Basic image alt text",
      "Store indexing configuration",
      "Discount code setup",
      "Standard abandoned checkout configuration",
      "Basic email notification branding",
      "Simple WhatsApp click-to-chat button",
    ],
  },
  {
    code: "08",
    title: "Testing & Launch",
    items: [
      "Mobile testing",
      "Desktop testing",
      "Navigation testing",
      "Cart testing",
      "Checkout testing",
      "Payment configuration testing",
      "Order notification testing",
      "Domain configuration",
      "Store launch assistance",
    ],
  },
  {
    code: "09",
    title: "Training & Handover",
    items: [
      "Store ownership handover",
      "Admin dashboard walkthrough",
      "Product management training",
      "Order management training",
      "Inventory management training",
      "Discount creation training",
      "Basic store operation guidance",
    ],
  },
  {
    code: "10",
    title: "Complimentary Support",
    items: [
      "1 month complimentary maintenance after launch",
      "Minor bug fixes related to delivered work",
      "Basic technical assistance",
      "Store operation guidance",
    ],
  },
];

export function ShopifyLaunchExperience() {
  const plan = PRIMARY_SHOPIFY_PLAN;
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [includeMaintenance, setIncludeMaintenance] = useState(false);
  const [extraProductCount, setExtraProductCount] = useState(25);
  const [extraProductRate, setExtraProductRate] = useState(30);
  const [expandedAddonInfoId, setExpandedAddonInfoId] = useState<string | null>(null);
  const [mobileSummaryOpen, setMobileSummaryOpen] = useState(false);

  // Duplicate billing protection: if a bundle is selected, its constituent add-ons are auto-removed
  const bundleCoveredIds = useMemo(() => {
    const covered = new Set<string>();
    for (const id of selectedAddonIds) {
      const item = SHOPIFY_ADDONS.find((a) => a.id === id);
      if (item?.replacesIds) {
        for (const subId of item.replacesIds) covered.add(subId);
      }
    }
    return covered;
  }, [selectedAddonIds]);

  const toggleAddon = (addon: ShopifyAddonItem) => {
    setSelectedAddonIds((prev) => {
      if (prev.includes(addon.id)) {
        return prev.filter((id) => id !== addon.id);
      }
      // Remove any individual items superseded by this bundle
      let next = [...prev];
      if (addon.replacesIds && addon.replacesIds.length > 0) {
        const drop = new Set(addon.replacesIds);
        next = next.filter((id) => !drop.has(id));
      }
      // If picking an individual item while its bundle is active, swap cleanly
      for (const existingId of [...next]) {
        const existing = SHOPIFY_ADDONS.find((a) => a.id === existingId);
        if (existing?.replacesIds?.includes(addon.id)) {
          next = next.filter((id) => id !== existingId);
        }
      }
      next.push(addon.id);
      return next;
    });
  };

  const selectedAddons = useMemo(
    () =>
      selectedAddonIds
        .map((id) => SHOPIFY_ADDONS.find((a) => a.id === id))
        .filter((a): a is ShopifyAddonItem => Boolean(a)),
    [selectedAddonIds]
  );

  const calc = useMemo(
    () =>
      calculateShopifyQuote({
        plan,
        selectedAddons,
        includeMaintenance,
        extraProductCount,
        extraProductRate,
      }),
    [plan, selectedAddons, includeMaintenance, extraProductCount, extraProductRate]
  );

  const baseYear1 = useMemo(
    () =>
      calculateShopifyQuote({
        plan,
        selectedAddons: [],
        includeMaintenance: false,
      }),
    [plan]
  );

  const baseYear1WithMaintenance = useMemo(
    () =>
      calculateShopifyQuote({
        plan,
        selectedAddons: [],
        includeMaintenance: true,
      }),
    [plan]
  );

  const resetSelection = () => {
    setSelectedAddonIds([]);
    setIncludeMaintenance(false);
    setExtraProductCount(25);
    setExtraProductRate(30);
  };

  const whatsappMessage = `Hi Nirman Studio, I'm interested in the ${plan.packageName} (${formatShopifyInr(
    plan.basePackagePrice
  )}). Selected initial total: ${formatShopifyInr(calc.oneTimeInitialTotal)}${
    selectedAddons.length > 0
      ? ` with add-ons: ${selectedAddons.map((a) => a.title).join(", ")}`
      : ""
  }${includeMaintenance ? " + Optional Monthly Maintenance" : ""}.`;

  const proposalHref = `/contact?service=${encodeURIComponent(
    "Shopify Store Development"
  )}&package=${encodeURIComponent(
    `${plan.packageName} (${formatShopifyInr(calc.oneTimeInitialTotal)})`
  )}`;

  const renderCalculatorCard = () => (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-2 border-b border-white/10 pb-3.5">
        <div>
          <span className="font-mono text-[10px] tracking-[0.14em] text-[#b7e268] uppercase">
            Live Quotation Calculator
          </span>
          <h3 className="mt-1 text-lg font-semibold text-[#f7f5f0]">
            {plan.name} Estimate
          </h3>
          <p className="mt-0.5 font-mono text-xs text-[#a69f96]">
            {selectedAddons.length} add-on{selectedAddons.length === 1 ? "" : "s"} selected
          </p>
        </div>
        {(selectedAddons.length > 0 || includeMaintenance) ? (
          <button
            type="button"
            onClick={resetSelection}
            className="inline-flex items-center gap-1 font-mono text-[10px] text-[#a69f96] underline underline-offset-4 hover:text-[#ff633e]"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Reset Selection
          </button>
        ) : null}
      </div>

      {/* Breakdown Rows */}
      <div className="space-y-2 text-xs">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[#f7f5f0]">Base Package (incl. 3 mo Shopify)</span>
          <span className="font-mono font-semibold text-[#f7f5f0]">
            {formatShopifyInr(calc.basePackagePrice)}
          </span>
        </div>

        {selectedAddons.map((addon) => (
          <div
            key={addon.id}
            className="flex items-center justify-between gap-2 text-[#a69f96]"
          >
            <span className="truncate">{addon.title}</span>
            <span className="shrink-0 font-mono text-[#f7f5f0]">
              {addon.isCustomQuote
                ? "Custom Quote"
                : addon.isPerUnit
                  ? formatShopifyInr(extraProductCount * extraProductRate)
                  : addon.priceDisplay}
            </span>
          </div>
        ))}

        {/* Maintenance Toggle inside Summary */}
        <label className="mt-2 flex cursor-pointer items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-xs hover:border-[#95BF47]/50">
          <span className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={includeMaintenance}
              onChange={(e) => setIncludeMaintenance(e.target.checked)}
              className="accent-[#95BF47]"
            />
            <span className="text-[#f7f5f0]/90">Optional Maintenance (Mo 2+)</span>
          </span>
          <span className="font-mono text-[#b7e268]">
            {formatShopifyInr(SHOPIFY_PRICING_CONSTANTS.monthlyMaintenanceStartingPrice)}/mo
          </span>
        </label>
      </div>

      {/* Totals */}
      <div className="space-y-2 border-t border-white/10 pt-3.5 text-xs">
        <div className="flex items-baseline justify-between">
          <span className="font-semibold text-[#f7f5f0]">Total Initial Investment</span>
          <span className="font-mono text-2xl font-bold text-[#ff633e]">
            {formatShopifyInr(calc.oneTimeInitialTotal)}
          </span>
        </div>
        <div className="flex justify-between text-[#a69f96]">
          <span>Shopify Subscription (Mo 4+)</span>
          <span className="font-mono text-[#f7f5f0]">
            {formatShopifyInr(calc.shopifyMonthlyFromMonth4)}/mo
          </span>
        </div>
        <div className="flex justify-between text-[#a69f96]">
          <span>Combined Recurring (Mo 4+)</span>
          <span className="font-mono font-semibold text-[#b7e268]">
            {formatShopifyInr(calc.combinedMonthlyFromMonth4)}/mo
          </span>
        </div>
        <div className="rounded-xl border border-[#95BF47]/25 bg-[#95BF47]/10 p-3">
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-mono text-[10px] tracking-wider text-[#b7e268] uppercase">
              Est. First-Year Total (Monthly)
            </span>
            <span className="font-mono text-base font-bold text-[#f7f5f0]">
              {formatShopifyInr(calc.estimatedFirstYearTotal)}
            </span>
          </div>
          <p className="mt-1 text-[10px] text-[#f7f5f0]/75">
            {formatShopifyInr(calc.oneTimeInitialTotal)} + ({calc.payableShopifyMonthsYear1} ×{" "}
            {formatShopifyInr(plan.shopifyMonthlyPrice)})
            {includeMaintenance
              ? ` + (${calc.payableMaintenanceMonthsYear1} × ${formatShopifyInr(
                  SHOPIFY_PRICING_CONSTANTS.monthlyMaintenanceStartingPrice
                )})`
              : ""}
            . Excludes taxes &amp; third-party usage costs.
          </p>
        </div>

        {calc.customQuoteItems.length > 0 ? (
          <p className="rounded-xl border border-amber-400/30 bg-amber-500/10 p-2.5 text-[10px] text-amber-200">
            Separate custom quote needed for:{" "}
            <strong>{calc.customQuoteItems.map((i) => i.title).join(", ")}</strong>.
          </p>
        ) : null}
      </div>

      {/* Action Buttons */}
      <div className="space-y-2 pt-1">
        <Link
          href={proposalHref}
          className="btn-orange-electric flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold"
        >
          <span>Request Detailed Proposal</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() =>
              openShopifyQuotationPrintView({
                plan,
                selectedAddons,
                includeMaintenance,
                extraProductCount,
                extraProductRate,
                calc,
              })
            }
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-2.5 text-[11px] font-semibold text-[#f7f5f0] hover:border-[#ff633e]"
          >
            <FileDown className="h-3.5 w-3.5 text-[#ff633e]" aria-hidden="true" />
            <span>Download Quote</span>
          </button>
          <a
            href="#add-ons"
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-2.5 text-[11px] font-semibold text-[#f7f5f0] hover:border-[#32AFFF]"
          >
            <span>Customize</span>
          </a>
        </div>
        <a
          href={getWhatsAppUrl(whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#95BF47]/40 bg-[#95BF47]/15 px-4 py-2.5 text-xs font-semibold text-[#b7e268] hover:bg-[#95BF47]/25"
        >
          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Discuss on WhatsApp</span>
        </a>
      </div>

      <p className="text-[10px] leading-relaxed text-[#a69f96]">
        Proposed Nirman Studio rates (not official Shopify fees). Taxes, domains, apps, gateway fees &amp; courier costs are separate.
      </p>
    </div>
  );

  return (
    <div className="pb-24 lg:pb-0">
      {/* PHASE 2 — HERO SECTION */}
      <section className="editorial-grid-lines border-b border-white/10 bg-[#130c08] py-14 text-[#f7f5f0] lg:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <SectionPill label="Shopify Website Development · India" tone="dark" />
            <span className="inline-flex items-center gap-2 rounded-full border border-[#95BF47]/40 bg-[#95BF47]/15 px-4 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-[#b7e268] uppercase">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              3 Months of Shopify Basic Subscription Included
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <h1 className="text-4xl leading-[0.98] font-semibold tracking-[-0.04em] sm:text-5xl lg:text-[3.85rem]">
                Launch Your Own Online Store with{" "}
                <span className="text-[#95BF47]">Shopify</span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#a69f96] sm:text-lg">
                We design, configure and launch your complete online store, giving you
                everything you need to start selling your products online.
              </p>

              {/* Price Display */}
              <div className="mt-6 flex flex-wrap items-end gap-4 rounded-2xl border border-white/12 bg-[#1a110c] p-5">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.14em] text-[#a69f96] uppercase">
                    Complete Shopify Store Setup
                  </span>
                  <p className="mt-1 font-mono text-4xl font-bold text-[#ff633e] sm:text-5xl">
                    {formatShopifyInr(plan.basePackagePrice)}
                  </p>
                </div>
                <div className="border-l border-white/15 pl-4 text-xs text-[#f7f5f0]/85">
                  <p className="font-semibold text-[#b7e268]">
                    3 Months Subscription Covered
                  </p>
                  <p className="mt-0.5 text-[#a69f96]">
                    Nirman Studio package benefit (not a free trial)
                  </p>
                </div>
              </div>

              <ul className="mt-6 grid grid-cols-1 gap-2.5 text-sm text-[#f7f5f0]/88 sm:grid-cols-2">
                {[
                  "Professional storefront design",
                  "Secure online payments",
                  "Product and inventory management",
                  "Order management dashboard",
                  "Mobile-friendly experience",
                  "1 month complimentary maintenance",
                ].map((highlight) => (
                  <li key={highlight} className="flex items-center gap-2">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#95BF47]"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#pricing"
                  className="btn-orange-electric inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
                >
                  <span>Get My Shopify Store</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#features"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3.5 text-sm font-semibold text-[#f7f5f0] hover:border-[#32AFFF] hover:text-[#65C8FF]"
                >
                  Explore All Features
                </a>
                <a
                  href="#add-ons"
                  className="inline-flex items-center gap-1.5 px-2 py-2 font-mono text-xs font-semibold text-[#b7e268] underline underline-offset-4 hover:text-[#f7f5f0]"
                >
                  Customize My Package
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ShopifyHeroVisual />
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Section Navigation */}
      <nav
        aria-label="Shopify page sections"
        className="sticky top-[61px] z-30 border-b border-white/10 bg-[#130c08]/95 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-[1440px] gap-1.5 overflow-x-auto px-4 py-2.5 sm:px-6 lg:px-10">
          {SECTION_NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="shrink-0 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[11px] font-medium text-[#f7f5f0]/80 transition-colors hover:border-[#ff633e] hover:text-[#f7f5f0]"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {/* PHASE 3 — WHAT IS SHOPIFY? */}
      <section
        id="overview"
        className="scroll-mt-28 bg-[#f7f5f0] py-16 text-[#171717] lg:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl">
            <SectionPill label="What Is Shopify?" tone="light" />
            <h2 className="mt-5 text-3xl leading-[1.02] font-semibold tracking-[-0.035em] sm:text-4xl lg:text-[3rem]">
              Everything You Need to Run Your Online Business
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#59544e]">
              Shopify is an e-commerce platform that lets business owners create an online
              store, list products, accept payments, manage orders, track inventory, and
              understand customer activity from one easy dashboard—without managing web
              servers or complex technical hosting.
            </p>
          </div>

          {/* 9-Step Customer Journey */}
          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-9">
            {JOURNEY_STEPS.map((step, idx) => (
              <div
                key={step.label}
                className="relative flex flex-col justify-between rounded-2xl border border-[#171717]/12 bg-white p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-bold text-[#f24e1e]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  {idx < JOURNEY_STEPS.length - 1 ? (
                    <ArrowRight
                      className="hidden h-3 w-3 text-[#59544e]/50 lg:block"
                      aria-hidden="true"
                    />
                  ) : null}
                </div>
                <p className="mt-3 text-xs font-semibold leading-snug text-[#171717]">
                  {step.label}
                </p>
                <span className="mt-3 inline-flex w-fit rounded-full bg-[#e8e6e1] px-2 py-0.5 font-mono text-[9px] text-[#59544e]">
                  {step.owner}
                </span>
              </div>
            ))}
          </div>

          {/* Responsibility Split */}
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-[#008060]/25 bg-white p-6">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#00664d] uppercase">
                <Store className="h-4 w-4" aria-hidden="true" />
                Handled by Shopify
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#59544e]">
                Website hosting, SSL security, product catalog storage, shopping cart,
                checkout infrastructure, order dashboard, inventory tracking, customer
                profiles, and sales reporting.
              </p>
            </div>
            <div className="rounded-2xl border border-[#f24e1e]/25 bg-white p-6">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#f24e1e] uppercase">
                <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                Handled by Business Owner
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#59544e]">
                Product sourcing, product photos/details, pricing, packing orders,
                verifying bank KYC, handling physical returns, customer support, and
                business decisions.
              </p>
            </div>
            <div className="rounded-2xl border border-[#32AFFF]/30 bg-white p-6">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#0369a1] uppercase">
                <Truck className="h-4 w-4" aria-hidden="true" />
                External Service Providers
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#59544e]">
                Domain registrar, payment gateway (Razorpay/Cashfree/etc.), courier
                pickup &amp; delivery partners, WhatsApp/SMS messaging APIs, paid apps,
                and advertising platforms.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PHASE 4 — MAIN PRICING CARD */}
      <section
        id="pricing"
        className="scroll-mt-28 border-t border-white/10 bg-[#130c08] py-16 text-[#f7f5f0] lg:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Highlighted Shopify Basic Card */}
            <div className="rounded-[28px] border border-[#95BF47]/45 bg-[#1a110c] p-7 shadow-2xl sm:p-9 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-full bg-[#95BF47] px-3.5 py-1 font-mono text-[10px] font-bold tracking-wider text-[#0d1610] uppercase">
                  {plan.badge}
                </span>
                <span className="font-mono text-xs text-[#a69f96]">
                  Only Active Plan Displayed · Scalable Config
                </span>
              </div>

              <div className="mt-5 flex flex-wrap items-baseline justify-between gap-4 border-b border-white/10 pb-6">
                <div>
                  <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                    {plan.packageName}
                  </h2>
                  <p className="mt-1 text-xs text-[#a69f96]">
                    Complete one-time agency setup package with 3 months Shopify coverage
                  </p>
                </div>
                <p className="font-mono text-4xl font-bold text-[#ff633e] sm:text-5xl">
                  {formatShopifyInr(plan.basePackagePrice)}
                </p>
              </div>

              <div className="mt-6 divide-y divide-white/[0.08]">
                {plan.breakdownRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-4 py-2.5 text-sm"
                  >
                    <span className="text-[#f7f5f0]/88">{row.label}</span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                        row.highlight
                          ? "bg-[#95BF47]/20 text-[#b7e268]"
                          : "bg-white/[0.06] text-[#f7f5f0]/85"
                      }`}
                    >
                      <Check className="h-3 w-3" aria-hidden="true" />
                      {row.value}
                    </span>
                  </div>
                ))}
                <div className="flex items-center justify-between gap-4 pt-4">
                  <span className="text-base font-semibold">Total Package Price</span>
                  <span className="font-mono text-2xl font-bold text-[#ff633e]">
                    {formatShopifyInr(plan.basePackagePrice)}
                  </span>
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-[#95BF47]/30 bg-[#95BF47]/10 p-4 text-xs leading-relaxed text-[#f7f5f0]/90">
                <p>
                  <strong>Clear Subscription Coverage:</strong> Your first three months of
                  Shopify Basic subscription are covered by Nirman Studio within the{" "}
                  {formatShopifyInr(plan.basePackagePrice)} package. From the fourth month,
                  you will be responsible for continuing your Shopify subscription at
                  Shopify&apos;s applicable rates.
                </p>
                <p className="mt-1.5 text-[#a69f96]">
                  Coverage begins from the agreed Shopify subscription activation date.
                  This is a <strong>Nirman Studio package benefit</strong>, not an official
                  Shopify free trial.
                </p>
              </div>
            </div>

            {/* Official Shopify India Reference Pricing */}
            <div className="space-y-5 lg:col-span-5">
              <div className="rounded-[24px] border border-white/12 bg-[#f7f5f0] p-7 text-[#171717]">
                <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#00664d] uppercase">
                  Official Shopify India Reference
                </span>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                  From Month 4 Onwards
                </h3>
                <p className="mt-2 text-sm text-[#59544e]">
                  After the 3 included months, you pay Shopify directly according to your
                  chosen billing cycle:
                </p>

                <div className="mt-5 space-y-3">
                  <div className="flex items-baseline justify-between rounded-xl border border-[#171717]/12 bg-white px-4 py-3">
                    <div>
                      <p className="text-sm font-semibold">Monthly Billing</p>
                      <p className="text-[11px] text-[#59544e]">Pay month-to-month</p>
                    </div>
                    <span className="font-mono text-xl font-bold text-[#171717]">
                      {formatShopifyInr(plan.shopifyMonthlyPrice)}/mo
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between rounded-xl border border-[#008060]/30 bg-[#008060]/8 px-4 py-3">
                    <div>
                      <p className="text-sm font-semibold">Annual Billing Equivalent</p>
                      <p className="text-[11px] text-[#59544e]">
                        Billed annually: {formatShopifyInr(plan.shopifyAnnualTotal)}/year
                      </p>
                    </div>
                    <span className="font-mono text-xl font-bold text-[#00664d]">
                      {formatShopifyInr(plan.shopifyAnnualMonthlyEquivalent)}/mo
                    </span>
                  </div>
                </div>

                <ul className="mt-4 space-y-1.5 text-xs text-[#59544e]">
                  <li>• Annual billing requires an annual commitment and upfront payment.</li>
                  <li>
                    • Reference rates are subject to Shopify&apos;s current pricing,
                    applicable taxes (e.g., GST), and eligibility conditions.
                  </li>
                  <li>• Nirman Studio does not promise promotional Shopify rates.</li>
                </ul>

                <a
                  href={SHOPIFY_OFFICIAL_SOURCES.indiaPricing.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#00664d] underline underline-offset-4 hover:text-[#f24e1e]"
                >
                  <span>Verify on shopify.com/in/pricing</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              {/* Base First-Year Snapshot */}
              <div className="rounded-[24px] border border-white/12 bg-[#1a110c] p-6">
                <span className="font-mono text-[10px] tracking-[0.14em] text-[#ff633e] uppercase">
                  First-Year Base Estimate (Monthly Billing)
                </span>
                <div className="mt-3 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#a69f96]">Base package only</span>
                    <span className="font-mono font-bold text-[#f7f5f0]">
                      {formatShopifyInr(baseYear1.estimatedFirstYearTotal)}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#a69f96]">
                    {formatShopifyInr(plan.basePackagePrice)} + (
                    {baseYear1.payableShopifyMonthsYear1} ×{" "}
                    {formatShopifyInr(plan.shopifyMonthlyPrice)}) — excludes taxes &amp;
                    third-party usage costs.
                  </p>
                  <div className="flex justify-between border-t border-white/10 pt-2">
                    <span className="text-[#a69f96]">With optional maintenance</span>
                    <span className="font-mono font-bold text-[#b7e268]">
                      {formatShopifyInr(baseYear1WithMaintenance.estimatedFirstYearTotal)}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#a69f96]">
                    {formatShopifyInr(plan.basePackagePrice)} + (
                    {baseYear1WithMaintenance.payableShopifyMonthsYear1} ×{" "}
                    {formatShopifyInr(plan.shopifyMonthlyPrice)}) + (
                    {baseYear1WithMaintenance.payableMaintenanceMonthsYear1} ×{" "}
                    {formatShopifyInr(
                      SHOPIFY_PRICING_CONSTANTS.monthlyMaintenanceStartingPrice
                    )}
                    ) — Month {plan.includedMaintenanceMonths} maintenance is free.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PHASE 5 — EVERYTHING SHOPIFY BASIC PROVIDES (14 CATEGORIES) */}
      <section
        id="features"
        className="scroll-mt-28 bg-[#f7f5f0] py-16 text-[#171717] lg:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="mb-8 max-w-3xl">
            <SectionPill label="14 Feature Categories" tone="light" />
            <h2 className="mt-5 text-3xl leading-[1.02] font-semibold tracking-[-0.035em] sm:text-4xl lg:text-[3rem]">
              Everything Shopify Basic Provides
            </h2>
            <p className="mt-3 text-base text-[#59544e]">
              A Shopify feature being available on the platform does not automatically
              mean advanced configuration is included in the base setup. Every item below
              clearly flags availability, agency setup status, and plan limitations.
            </p>
          </div>

          <ShopifyFeaturesExplorer />
        </div>
      </section>

      {/* PHASE 6 — WHAT NIRMAN STUDIO PROVIDES */}
      <section
        id="our-services"
        className="scroll-mt-28 border-t border-white/10 bg-[#130c08] py-16 text-[#f7f5f0] lg:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl">
            <SectionPill label="Agency Scope · 10 Workstreams" tone="dark" />
            <h2 className="mt-5 text-3xl leading-[1.02] font-semibold tracking-[-0.035em] sm:text-4xl lg:text-[3rem]">
              You Focus on Your Business.{" "}
              <span className="text-[#ff633e]">We Build Your Store.</span>
            </h2>
            <p className="mt-3 text-base text-[#a69f96]">
              Nirman Studio handles the technical setup, design, configuration, testing,
              and launch handover inside the {formatShopifyInr(plan.basePackagePrice)}{" "}
              base package.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {AGENCY_DELIVERABLES_SECTIONS.map((group) => (
              <article
                key={group.code}
                className="rounded-2xl border border-white/12 bg-[#1a110c] p-6"
              >
                <span className="font-mono text-[11px] font-semibold text-[#ff633e]">
                  {group.code}
                </span>
                <h3 className="mt-1.5 text-lg font-semibold">{group.title}</h3>
                <ul className="mt-4 space-y-2 text-xs text-[#f7f5f0]/82">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#95BF47]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <p className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-xs leading-relaxed text-[#a69f96]">
            <strong className="text-[#f7f5f0]">Policy &amp; Maintenance Note:</strong>{" "}
            Essential policy pages use client-approved content (no professional legal
            drafting included). Complimentary Month 1 maintenance excludes major
            redesigns, new features, unlimited content updates, and third-party expenses.
          </p>
        </div>
      </section>

      {/* PHASE 7 — WHAT IS NOT INCLUDED */}
      <section
        id="additional-costs"
        className="scroll-mt-28 bg-[#f7f5f0] py-16 text-[#171717] lg:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl">
            <SectionPill label="Full Transparency" tone="light" />
            <h2 className="mt-5 text-3xl leading-[1.02] font-semibold tracking-[-0.035em] sm:text-4xl lg:text-[3rem]">
              Understand Your Additional Business Expenses
            </h2>
            <p className="mt-3 text-base text-[#59544e]">
              Clear separation between third-party expenses, optional integrations,
              Shopify Basic platform limits, and day-to-day business operations—no hidden
              surprises after launch.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {SHOPIFY_EXCLUSION_GROUPS.map((group) => (
              <article
                key={group.id}
                className="flex flex-col justify-between rounded-[24px] border border-[#171717]/12 bg-white p-7"
              >
                <div>
                  <span className="inline-flex rounded-full bg-[#f24e1e]/10 px-3 py-1 font-mono text-[10px] font-bold tracking-wider text-[#f24e1e] uppercase">
                    Group {group.code}
                  </span>
                  <h3 className="mt-3 text-xl font-semibold text-[#171717]">
                    {group.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#59544e]">{group.subtitle}</p>
                  <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-[#171717]/85"
                      >
                        <XCircle
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#f24e1e]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="mt-5 rounded-xl bg-[#f7f5f0] p-3 text-xs text-[#59544e]">
                  {group.note}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PHASE 8 & 9 — SHIPPING, COD, RTO + PAYMENT CHARGES EXPLAINER */}
      <section className="border-t border-white/10 bg-[#130c08] py-16 text-[#f7f5f0] lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          {/* Phase 8 */}
          <div className="max-w-3xl">
            <SectionPill label="Fulfillment & Logistics" tone="dark" />
            <h2 className="mt-5 text-3xl leading-[1.02] font-semibold tracking-[-0.035em] sm:text-4xl lg:text-[3rem]">
              How Will Your Products Reach Your Customers?
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "1. Customer places an order.",
              "2. Shopify receives the order.",
              "3. Shipping provider receives info via integration or manual booking.",
              "4. Seller packs the product.",
              "5. Courier collects the shipment.",
              "6. Customer receives tracking information.",
              "7. Courier delivers the product.",
              "8. COD settled per courier provider policy.",
            ].map((step) => (
              <div
                key={step}
                className="rounded-xl border border-white/10 bg-[#1a110c] p-4 text-xs leading-relaxed text-[#f7f5f0]/88"
              >
                {step}
              </div>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              {
                title: "Option 1 — Self-Managed Shipping",
                desc: "The business owner arranges local delivery or independent courier bookings directly and enters tracking numbers in Shopify.",
              },
              {
                title: "Option 2 — Shipping Aggregator",
                desc: "Integrate an aggregator such as Shiprocket (optional ₹2,000 setup) to manage multiple courier partners and shipments.",
              },
              {
                title: "Option 3 — Direct Courier Integration",
                desc: "Connect a compatible courier provider directly, subject to technical availability and plan/subscription requirements.",
              },
            ].map((opt) => (
              <div
                key={opt.title}
                className="rounded-2xl border border-white/12 bg-white/[0.03] p-5"
              >
                <h3 className="text-sm font-semibold text-[#ff633e]">{opt.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#a69f96]">{opt.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-[#95BF47]/30 bg-[#95BF47]/10 p-5 text-xs leading-relaxed">
              <h3 className="font-mono text-xs font-bold tracking-wider text-[#b7e268] uppercase">
                Cash on Delivery (COD) Explained
              </h3>
              <p className="mt-2 text-[#f7f5f0]/88">
                Shopify supports manual Cash on Delivery natively. Automated COD
                verification through WhatsApp, SMS, calls, or OTP requires additional
                third-party solutions and usage fees.
              </p>
            </div>
            <div className="rounded-2xl border border-amber-400/30 bg-amber-500/10 p-5 text-xs leading-relaxed">
              <h3 className="font-mono text-xs font-bold tracking-wider text-amber-300 uppercase">
                RTO (Return to Origin) Explained
              </h3>
              <p className="mt-2 text-[#f7f5f0]/88">
                RTO occurs when a customer refuses delivery or delivery fails and the
                parcel returns to the seller. Couriers may charge additional return fees.
                Verification and delivery tracking help reduce risk—never guaranteed to
                reach zero RTO.
              </p>
            </div>
          </div>

          {/* Phase 9 */}
          <div className="mt-16 border-t border-white/10 pt-14">
            <div className="mb-6 max-w-3xl">
              <SectionPill label="Payment Charges" tone="dark" />
              <h2 className="mt-4 text-3xl leading-[1.02] font-semibold tracking-[-0.035em] sm:text-4xl">
                What Happens When You Receive an Online Payment?
              </h2>
              <p className="mt-2 text-sm text-[#a69f96]">
                Compare an illustrative Prepaid online order against a Manual Cash on
                Delivery order below. Adjust the order value and gateway fee percentage.
              </p>
            </div>

            <ShopifyPaymentFeeCalculator />
          </div>
        </div>
      </section>

      {/* PHASE 10 & 11 — PREMIUM ADD-ONS + LIVE CALCULATOR & BILLING TIMELINE */}
      <section
        id="add-ons"
        className="scroll-mt-28 bg-[#f7f5f0] py-16 text-[#171717] lg:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="mb-8 max-w-3xl">
            <SectionPill label="Optional Add-ons · Editable Agency Rates" tone="light" />
            <h2 className="mt-5 text-3xl leading-[1.02] font-semibold tracking-[-0.035em] sm:text-4xl lg:text-[3rem]">
              Customize Your Store as Your Business Grows
            </h2>
            <p className="mt-3 text-sm text-[#59544e] sm:text-base">
              Select optional Nirman Studio setup services below to update your live
              quotation immediately. Bundle selections (such as WhatsApp Automation Setup)
              automatically prevent double-charging overlapping items.
            </p>
          </div>

          <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
            {/* Left: Add-on Categories */}
            <div className="min-w-0 flex-1 space-y-10">
              {SHOPIFY_ADDON_CATEGORIES.filter((c) => c.id !== "maintenance").map(
                (cat) => {
                  const items = SHOPIFY_ADDONS.filter((a) => a.category === cat.id);
                  return (
                    <div key={cat.id}>
                      <div className="mb-4 border-b border-[#171717]/12 pb-3">
                        <h3 className="text-xl font-semibold text-[#171717]">
                          {cat.title}
                        </h3>
                        <p className="text-xs text-[#59544e]">{cat.description}</p>
                      </div>

                      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        {items.map((addon) => {
                          const selected = selectedAddonIds.includes(addon.id);
                          const coveredByBundle = bundleCoveredIds.has(addon.id);
                          const expanded = expandedAddonInfoId === addon.id;
                          return (
                            <article
                              key={addon.id}
                              className={`flex flex-col justify-between rounded-2xl border p-5 transition-all ${
                                selected
                                  ? "border-[#f24e1e] bg-white shadow-md"
                                  : coveredByBundle
                                    ? "border-[#008060]/35 bg-[#008060]/5"
                                    : "border-[#171717]/12 bg-white hover:border-[#171717]/30"
                              }`}
                            >
                              <div>
                                <div className="flex items-start justify-between gap-3">
                                  <div>
                                    <h4 className="text-sm font-semibold text-[#171717]">
                                      {addon.title}
                                    </h4>
                                    <p className="mt-1 font-mono text-base font-bold text-[#f24e1e]">
                                      {coveredByBundle
                                        ? "Included in Bundle"
                                        : addon.priceDisplay}
                                    </p>
                                  </div>

                                  <button
                                    type="button"
                                    role="checkbox"
                                    aria-checked={selected}
                                    aria-label={
                                      selected
                                        ? `Remove ${addon.title}`
                                        : `Select ${addon.title}`
                                    }
                                    onClick={() => toggleAddon(addon)}
                                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                                      selected
                                        ? "border-[#f24e1e] bg-[#f24e1e] text-white"
                                        : "border-[#171717]/25 bg-[#f7f5f0] text-transparent hover:border-[#f24e1e]"
                                    }`}
                                  >
                                    <Check className="h-4 w-4" aria-hidden="true" />
                                  </button>
                                </div>

                                <p className="mt-2 text-xs leading-relaxed text-[#59544e]">
                                  {addon.description}
                                </p>

                                {addon.isPerUnit && selected ? (
                                  <div className="mt-3 grid grid-cols-2 gap-2 rounded-xl bg-[#f7f5f0] p-3">
                                    <div>
                                      <label className="block font-mono text-[10px] text-[#59544e] uppercase">
                                        Extra Products
                                      </label>
                                      <input
                                        type="number"
                                        min={1}
                                        value={extraProductCount}
                                        onChange={(e) =>
                                          setExtraProductCount(
                                            Math.max(1, Number(e.target.value) || 1)
                                          )
                                        }
                                        className="mt-1 w-full rounded-lg border border-[#171717]/20 bg-white px-2.5 py-1.5 font-mono text-base sm:text-xs"
                                      />
                                    </div>
                                    <div>
                                      <label className="block font-mono text-[10px] text-[#59544e] uppercase">
                                        Rate (₹20–₹50)
                                      </label>
                                      <input
                                        type="number"
                                        min={20}
                                        max={50}
                                        value={extraProductRate}
                                        onChange={(e) =>
                                          setExtraProductRate(
                                            Math.max(
                                              20,
                                              Math.min(50, Number(e.target.value) || 20)
                                            )
                                          )
                                        }
                                        className="mt-1 w-full rounded-lg border border-[#171717]/20 bg-white px-2.5 py-1.5 font-mono text-base sm:text-xs"
                                      />
                                    </div>
                                  </div>
                                ) : null}

                                {expanded ? (
                                  <div className="mt-3 space-y-1.5 rounded-xl bg-[#f7f5f0] p-3 text-[11px] text-[#59544e]">
                                    <p>
                                      <strong className="text-[#00664d]">
                                        Business Benefit:
                                      </strong>{" "}
                                      {addon.businessBenefit}
                                    </p>
                                    <p>
                                      <strong className="text-[#171717]">
                                        Recurring / External:
                                      </strong>{" "}
                                      {addon.recurringNote}
                                    </p>
                                    {addon.disclaimer ? (
                                      <p className="text-amber-800">{addon.disclaimer}</p>
                                    ) : null}
                                  </div>
                                ) : null}
                              </div>

                              <div className="mt-3 flex items-center justify-between border-t border-[#171717]/10 pt-2.5">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setExpandedAddonInfoId(expanded ? null : addon.id)
                                  }
                                  className="font-mono text-[10px] font-semibold text-[#f24e1e] underline underline-offset-4"
                                >
                                  {expanded ? "Hide Details" : "Learn More"}
                                </button>
                                <span className="truncate pl-2 text-[10px] text-[#59544e]">
                                  {addon.isCustomQuote ? "Quoted separately" : "Setup rate"}
                                </span>
                              </div>
                            </article>
                          );
                        })}
                      </div>
                    </div>
                  );
                }
              )}

              {/* Billing Timeline */}
              <div
                id="calculator"
                className="scroll-mt-28 rounded-[24px] border border-[#171717]/12 bg-white p-6 sm:p-7"
              >
                <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#f24e1e] uppercase">
                  Transparent Billing Timeline
                </span>
                <h3 className="mt-1 text-2xl font-semibold text-[#171717]">
                  Month-by-Month Recurring Overview
                </h3>
                <p className="mt-1 text-xs text-[#59544e]">
                  Assumes launch and subscription activation coincide for illustration.
                  Actual billing dates follow your agreed activation &amp; launch dates.
                </p>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {calc.billingTimeline.map((row) => (
                    <div
                      key={row.label}
                      className="rounded-2xl border border-[#171717]/12 bg-[#f7f5f0] p-4"
                    >
                      <span className="font-mono text-xs font-bold text-[#f24e1e]">
                        {row.label}
                      </span>
                      <p className="mt-2 font-mono text-lg font-bold text-[#171717]">
                        {row.estimatedPayable}
                      </p>
                      <p className="mt-2 text-[11px] text-[#59544e]">
                        <strong>Shopify:</strong> {row.shopifyStatus}
                      </p>
                      <p className="mt-1 text-[11px] text-[#59544e]">
                        <strong>Maintenance:</strong> {row.maintenanceStatus}
                      </p>
                      <p className="mt-2 text-[10px] text-[#59544e]/85">{row.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Sticky Quotation Calculator */}
            <aside className="hidden lg:block lg:w-[370px] lg:shrink-0">
              <div className="sticky top-[120px] max-h-[calc(100vh-8.5rem)] overflow-y-auto rounded-[26px] border border-white/12 bg-[#130c08] p-6 text-[#f7f5f0] shadow-xl">
                {renderCalculatorCard()}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* PHASE 12 — MAINTENANCE PLANS */}
      <section className="border-t border-white/10 bg-[#130c08] py-16 text-[#f7f5f0] lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <SectionPill label="Optional Ongoing Care" tone="dark" />
              <h2 className="mt-5 text-3xl leading-[1.02] font-semibold tracking-[-0.035em] sm:text-4xl">
                {SHOPIFY_MAINTENANCE_PLAN.heading}
              </h2>
              <p className="mt-4 font-mono text-3xl font-bold text-[#b7e268]">
                Starting at {formatShopifyInr(SHOPIFY_MAINTENANCE_PLAN.startingPrice)}
                /month
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#a69f96]">
                {SHOPIFY_MAINTENANCE_PLAN.disclaimer}
              </p>
              <label className="mt-5 inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#95BF47]/40 bg-[#95BF47]/15 px-5 py-2.5 text-xs font-semibold text-[#b7e268]">
                <input
                  type="checkbox"
                  checked={includeMaintenance}
                  onChange={(e) => setIncludeMaintenance(e.target.checked)}
                  className="accent-[#95BF47]"
                />
                Include Optional Maintenance in My Quote
              </label>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
              <div className="rounded-2xl border border-[#95BF47]/30 bg-[#1a110c] p-6">
                <h3 className="font-mono text-xs font-bold tracking-wider text-[#b7e268] uppercase">
                  Proposed Coverage
                </h3>
                <ul className="mt-4 space-y-2 text-xs text-[#f7f5f0]/88">
                  {SHOPIFY_MAINTENANCE_PLAN.includedItems.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#95BF47]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-white/12 bg-[#1a110c] p-6">
                <h3 className="font-mono text-xs font-bold tracking-wider text-[#ff633e] uppercase">
                  Excluded Unless Agreed
                </h3>
                <ul className="mt-4 space-y-2 text-xs text-[#a69f96]">
                  {SHOPIFY_MAINTENANCE_PLAN.excludedItems.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#ff633e]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PHASE 13 & 14 — CLIENT REQUIREMENTS, OWNERSHIP & 10-STEP PROCESS */}
      <section className="bg-[#f7f5f0] py-16 text-[#171717] lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-[24px] border border-[#171717]/12 bg-white p-7 lg:col-span-7">
              <SectionPill label="Before We Begin" tone="light" />
              <h2 className="mt-4 text-2xl font-semibold sm:text-3xl">
                Client Requirements Checklist
              </h2>
              <p className="mt-2 text-xs text-[#59544e]">
                Never send passwords, banking credentials, or sensitive KYC documents
                through public lead forms—use authorized collaborator access &amp; secure
                provider portals only.
              </p>
              <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {CLIENT_REQUIREMENTS_CHECKLIST.map((req) => (
                  <li key={req} className="flex items-start gap-2 text-xs text-[#171717]/85">
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00664d]"
                      aria-hidden="true"
                    />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[24px] border border-[#171717]/12 bg-[#130c08] p-7 text-[#f7f5f0] lg:col-span-5">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#b7e268] uppercase">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                You Own Everything
              </div>
              <h2 className="mt-3 text-2xl font-semibold">100% Client Ownership</h2>
              <p className="mt-2 text-sm text-[#a69f96]">
                Every core asset stays registered directly in the business owner&apos;s
                name. Nirman Studio operates via authorized collaborator access wherever
                possible.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm">
                {CLIENT_OWNERSHIP_ITEMS.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-[#95BF47]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 10-Step Development Process */}
          <div id="process" className="mt-16 scroll-mt-28">
            <SectionPill label="Workflow" tone="light" />
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              10-Step Store Launch Process
            </h2>
            <p className="mt-2 text-sm text-[#59544e]">
              Timelines are confirmed transparently during requirements approval based on
              catalog readiness and selected integrations.
            </p>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {DEVELOPMENT_PROCESS_STEPS.map((s) => (
                <div
                  key={s.step}
                  className="rounded-2xl border border-[#171717]/12 bg-white p-5"
                >
                  <span className="font-mono text-xs font-bold text-[#f24e1e]">
                    Step {s.step}
                  </span>
                  <h3 className="mt-2 text-sm font-semibold text-[#171717]">
                    {s.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#59544e]">{s.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PHASE 15 — 45 SEARCHABLE FAQS */}
      <section
        id="faqs"
        className="scroll-mt-28 border-t border-[#171717]/10 bg-[#e8e6e1]/55 py-16 text-[#171717] lg:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="mb-8 max-w-3xl">
            <SectionPill label="Answers in Plain English" tone="light" />
            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-sm text-[#59544e]">
              Everything business owners ask about Shopify Basic, billing, COD, RTO,
              shipping, WhatsApp, ownership, and ongoing maintenance.
            </p>
          </div>
          <ShopifyFaqAccordion />
        </div>
      </section>

      {/* OFFICIAL VERIFICATION SOURCES & SAFEGUARDS */}
      <section className="border-t border-white/10 bg-[#130c08] py-12 text-[#f7f5f0]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#b7e268] uppercase">
              <Info className="h-3.5 w-3.5" aria-hidden="true" />
              Official Shopify Reference Sources (Verified {plan.lastVerifiedDate})
            </span>
            <Link
              href="/custom-build"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#65C8FF] underline underline-offset-4 hover:text-[#f7f5f0]"
            >
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              Compare with Custom Build Calculator
            </Link>
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            {Object.values(SHOPIFY_OFFICIAL_SOURCES).map((src) => (
              <a
                key={src.id}
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[11px] text-[#a69f96] hover:border-[#95BF47] hover:text-[#f7f5f0]"
              >
                <CreditCard className="h-3 w-3 text-[#95BF47]" aria-hidden="true" />
                {src.label}
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            ))}
          </div>
          <p className="mt-4 text-[11px] leading-relaxed text-[#a69f96]">
            Nirman Studio is an independent digital agency and does not claim official
            Shopify Partner certification unless separately verified. We do not guarantee
            sales, Google rankings, payment gateway approval, courier delivery times, or
            zero RTO. Proposed agency pricing excludes applicable taxes and is subject to
            final approval before publishing.
          </p>
        </div>
      </section>

      {/* Mobile Sticky Bottom Quotation Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-[#130c08]/95 text-[#f7f5f0] backdrop-blur-md lg:hidden">
        {mobileSummaryOpen ? (
          <div className="max-h-[75vh] overflow-y-auto border-b border-white/10 p-4">
            {renderCalculatorCard()}
          </div>
        ) : null}
        <div className="flex items-center justify-between gap-3 px-4 py-3">
          <button
            type="button"
            onClick={() => setMobileSummaryOpen((v) => !v)}
            className="flex items-center gap-2 text-left"
          >
            <div>
              <p className="font-mono text-[10px] text-[#b7e268] uppercase">
                Shopify Basic Quote
              </p>
              <p className="font-mono text-lg font-bold text-[#ff633e]">
                {formatShopifyInr(calc.oneTimeInitialTotal)}
              </p>
            </div>
            {mobileSummaryOpen ? (
              <ChevronDown className="h-4 w-4 text-[#a69f96]" aria-hidden="true" />
            ) : (
              <ChevronUp className="h-4 w-4 text-[#a69f96]" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileSummaryOpen((v) => !v)}
            className="rounded-full bg-[#f24e1e] px-5 py-2.5 text-xs font-semibold text-white"
          >
            {mobileSummaryOpen ? "Hide Quote" : "View Quote"}
          </button>
        </div>
      </div>
    </div>
  );
}
