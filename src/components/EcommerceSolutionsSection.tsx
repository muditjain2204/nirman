import Link from "next/link";
import { ArrowUpRight, Check, ShoppingBag, Store } from "lucide-react";
import { RevealMotionCard, ScrollReveal } from "@/components/ScrollMotion";
import { SectionPill } from "@/components/SectionPill";
import { TrackedLink } from "@/components/TrackedLinks";

const SHOPIFY_FEATURES = [
  "Shopify store setup and configuration",
  "Custom storefront design",
  "Product catalogue setup",
  "Payment gateway integration",
  "Shipping configuration",
  "Inventory and order management",
  "Mobile-responsive design",
];

const WOOCOMMERCE_FEATURES = [
  "WordPress installation and configuration",
  "WooCommerce store setup",
  "Custom ecommerce design",
  "Product and category management",
  "Payment gateway integration",
  "Cart and checkout setup",
  "Inventory and order management",
];

function ShopifyIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M15.8 6.4c-.1-.5-.5-.8-.9-.8h-.5c-.2-1.4-1.2-2.6-2.5-2.6-.7 0-1.3.3-1.8.8-.3-.2-.6-.3-1-.3-1 0-1.8.9-2 2.1H6.6c-.5 0-.9.3-1 .8L4 19.6c0 .5.4.9.9.9h14.2c.5 0 .9-.4.9-.9L15.8 6.4Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M9.6 6.2c.2-1 .9-1.7 1.8-1.7s1.6.7 1.8 1.7M13.5 11.4c-.4-.3-1-.5-1.6-.4-.8.1-1.2.6-1.2 1.2 0 .7.5 1 1.3 1.3.9.3 1.4.8 1.4 1.6 0 1-.8 1.7-2 1.7-.7 0-1.4-.2-1.9-.6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function WooCommerceIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="2.5"
        y="4.5"
        width="19"
        height="12.5"
        rx="3.5"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M15.5 17L18.5 20V17"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M6.2 8.7l1.2 4.1 1.3-3 1.3 3 1.2-4.1"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="14" cy="10.8" r="1.4" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="17.6" cy="10.8" r="1.4" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function EcommerceSolutionsSection({
  tone = "dark",
}: {
  tone?: "dark" | "light";
}) {
  const isDark = tone === "dark";

  return (
    <section
      id="ecommerce-solutions"
      aria-labelledby="ecommerce-solutions-heading"
      className={
        isDark
          ? "border-t border-white/10 bg-[#130c08] py-16 text-[#f7f5f0] lg:py-24"
          : "border-t border-[#171717]/10 bg-[#e8e6e1]/55 py-16 text-[#171717] lg:py-24"
      }
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Heading Row */}
        <ScrollReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <SectionPill label="Ecommerce Solutions" tone={isDark ? "dark" : "light"} />
            <h2
              id="ecommerce-solutions-heading"
              className="mt-5 text-3xl leading-[0.98] font-semibold tracking-[-0.04em] uppercase sm:text-5xl lg:text-[3.5rem]"
            >
              Ecommerce{" "}
              <span className={isDark ? "text-[#ff633e]" : "text-[#f24e1e]"}>
                Solutions
              </span>
            </h2>
            <p
              className={`mt-3 text-base leading-relaxed sm:text-lg ${
                isDark ? "text-[#a69f96]" : "text-[#59544e]"
              }`}
            >
              Launch, manage and scale your online business with powerful ecommerce
              platforms.
            </p>
          </div>

          <TrackedLink
            href="/services/ecommerce-website-development"
            eventName="service_view"
            eventPayload={{ label: "Ecommerce Website Development" }}
            className={`inline-flex shrink-0 items-center gap-2 self-start rounded-full border px-5 py-2.5 text-xs font-semibold transition-all lg:self-end ${
              isDark
                ? "border-white/15 bg-white/[0.04] text-[#f7f5f0] hover:border-[#32AFFF] hover:text-[#65C8FF]"
                : "border-[#171717]/15 bg-white text-[#171717] hover:border-[#32AFFF] hover:bg-[#11100F] hover:text-[#65C8FF]"
            }`}
          >
            <Store className="h-3.5 w-3.5 text-[#f24e1e]" aria-hidden="true" />
            <span>07 · Explore All Ecommerce Builds</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </TrackedLink>
        </ScrollReveal>

        {/* Two Distinct Platform Cards: Shopify & WordPress + WooCommerce */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Card 1 — Shopify Store Development (Emerald/Dark Hosted Identity) */}
          <RevealMotionCard
            as="article"
            delay={0.04}
            yOffset={28}
            duration={0.65}
            className="group relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-[#95BF47]/30 bg-gradient-to-br from-[#0f1c16] via-[#131915] to-[#130c08] p-7 text-[#f7f5f0] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.55)] transition-all duration-300 hover:-translate-y-1 hover:border-[#95BF47]/70 hover:shadow-[0_28px_64px_-20px_rgba(149,191,71,0.28)] sm:p-9"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[#95BF47]/15 blur-3xl transition-opacity duration-300 group-hover:opacity-90"
            />

            <div className="relative">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#95BF47]/40 bg-[#95BF47]/15 text-[#b7e268]">
                    <ShopifyIcon className="h-7 w-7" />
                  </span>
                  <div>
                    <span className="font-mono text-[10px] tracking-[0.14em] text-[#b7e268] uppercase">
                      08 · Hosted Platform
                    </span>
                    <p className="text-xs font-medium text-[#a69f96]">
                      All-in-One Ecommerce Dashboard
                    </p>
                  </div>
                </div>

                <span className="rounded-full border border-[#95BF47]/30 bg-[#95BF47]/12 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-[#b7e268] uppercase">
                  Shopify
                </span>
              </div>

              <h3 className="mt-6 text-2xl font-semibold tracking-[-0.03em] text-[#f7f5f0] sm:text-3xl">
                Shopify Store Development
              </h3>
              <div className="mt-3 inline-flex items-baseline gap-2 rounded-full border border-[#95BF47]/35 bg-[#95BF47]/12 px-3.5 py-1">
                <span className="font-mono text-sm font-bold text-[#b7e268]">₹30,000+</span>
                <span className="font-mono text-[10px] tracking-wider text-[#f7f5f0]/75 uppercase">
                  Basic Store
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#f7f5f0]/75 sm:text-base">
                Build a professional online store using Shopify. Manage products,
                inventory, payments, orders and customers through a powerful ecommerce
                dashboard.
              </p>

              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="font-mono text-[11px] tracking-[0.14em] text-[#b7e268] uppercase">
                  What&apos;s Included
                </p>
                <ul className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {SHOPIFY_FEATURES.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-[#f7f5f0]/88"
                    >
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#95BF47]/20 text-[#b7e268]">
                        <Check className="h-2.5 w-2.5" aria-hidden="true" />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="relative mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
              <TrackedLink
                href="/services/shopify-store-development"
                eventName="service_view"
                eventPayload={{ label: "Shopify Store Development" }}
                className="inline-flex items-center gap-2 rounded-full bg-[#95BF47] px-6 py-3 text-sm font-semibold text-[#0d1610] transition-all duration-200 hover:bg-[#32AFFF] hover:text-[#08131B] hover:shadow-[0_0_24px_rgba(50,175,255,0.45)]"
              >
                <span>Explore Shopify Solutions</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </TrackedLink>
              <Link
                href="/contact?service=Shopify%20Store%20Development"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-3 text-xs font-semibold text-[#f7f5f0]/85 transition-colors hover:border-[#ff633e] hover:text-[#ff633e]"
              >
                Request Quote
              </Link>
            </div>
          </RevealMotionCard>

          {/* Card 2 — WordPress + WooCommerce Development (Violet/Warm Ivory Open-Source Identity) */}
          <RevealMotionCard
            as="article"
            delay={0.1}
            yOffset={28}
            duration={0.65}
            className="group relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-[#7F54B3]/30 bg-[#f7f5f0] p-7 text-[#171717] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.4)] transition-all duration-300 hover:-translate-y-1 hover:border-[#7F54B3]/75 hover:shadow-[0_28px_64px_-20px_rgba(127,84,179,0.28)] sm:p-9"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[#7F54B3]/14 blur-3xl transition-opacity duration-300 group-hover:opacity-90"
            />

            <div className="relative">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#7F54B3]/30 bg-[#7F54B3]/12 text-[#7F54B3]">
                    <WooCommerceIcon className="h-7 w-7" />
                  </span>
                  <div>
                    <span className="font-mono text-[10px] tracking-[0.14em] text-[#7F54B3] uppercase">
                      09 · Open-Source Flexibility
                    </span>
                    <p className="text-xs font-medium text-[#59544e]">
                      Full Ownership &amp; Custom Plugins
                    </p>
                  </div>
                </div>

                <span className="rounded-full border border-[#7F54B3]/30 bg-[#7F54B3]/10 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-[#7F54B3] uppercase">
                  WooCommerce
                </span>
              </div>

              <h3 className="mt-6 text-2xl font-semibold tracking-[-0.03em] text-[#171717] sm:text-3xl">
                WordPress + WooCommerce Development
              </h3>
              <div className="mt-3 inline-flex items-baseline gap-2 rounded-full border border-[#7F54B3]/30 bg-[#7F54B3]/10 px-3.5 py-1">
                <span className="font-mono text-sm font-bold text-[#7F54B3]">₹30,000+</span>
                <span className="font-mono text-[10px] tracking-wider text-[#59544e] uppercase">
                  Basic Store
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#59544e] sm:text-base">
                Get a flexible and customizable ecommerce website powered by WordPress
                and WooCommerce.
              </p>

              <div className="mt-6 border-t border-[#171717]/10 pt-5">
                <p className="font-mono text-[11px] tracking-[0.14em] text-[#7F54B3] uppercase">
                  What&apos;s Included
                </p>
                <ul className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {WOOCOMMERCE_FEATURES.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-[#171717]/88"
                    >
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#7F54B3]/15 text-[#7F54B3]">
                        <Check className="h-2.5 w-2.5" aria-hidden="true" />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="relative mt-8 flex flex-wrap items-center gap-3 border-t border-[#171717]/10 pt-6">
              <TrackedLink
                href="/services/woocommerce-development"
                eventName="service_view"
                eventPayload={{ label: "WooCommerce Development" }}
                className="inline-flex items-center gap-2 rounded-full bg-[#7F54B3] px-6 py-3 text-sm font-semibold text-[#f7f5f0] transition-all duration-200 hover:bg-[#11100F] hover:text-[#65C8FF] hover:shadow-[0_0_24px_rgba(50,175,255,0.35)]"
              >
                <span>Explore WooCommerce Solutions</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </TrackedLink>
              <Link
                href="/contact?service=WooCommerce%20Development"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#171717]/20 px-4 py-3 text-xs font-semibold text-[#171717] transition-colors hover:border-[#f24e1e] hover:text-[#f24e1e]"
              >
                Request Quote
              </Link>
            </div>
          </RevealMotionCard>
        </div>

        {/* Custom Ecommerce & Calculator Bar */}
        <div
          className={`mt-6 flex flex-col justify-between gap-4 rounded-2xl border p-5 sm:flex-row sm:items-center sm:px-7 ${
            isDark
              ? "border-white/10 bg-[#1a110c] text-[#f7f5f0]"
              : "border-[#171717]/12 bg-white text-[#171717]"
          }`}
        >
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f24e1e]/15 text-[#f24e1e]">
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold">
                Not sure between Shopify, WooCommerce, or a custom Next.js store?
              </p>
              <p
                className={`mt-0.5 text-xs ${
                  isDark ? "text-[#a69f96]" : "text-[#59544e]"
                }`}
              >
                Estimate your exact feature scope live in our Custom Build Calculator or
                request a quick recommendation.
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            <Link
              href="/custom-build"
              className="btn-orange-electric inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
            >
              <span>Estimate Store Cost</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/services/ecommerce-website-development"
              className={`inline-flex items-center gap-1 rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                isDark
                  ? "border-white/15 text-[#f7f5f0]/85 hover:border-[#32AFFF] hover:text-[#65C8FF]"
                  : "border-[#171717]/15 text-[#171717] hover:border-[#32AFFF] hover:text-[#0369a1]"
              }`}
            >
              <span>Custom Ecommerce</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
