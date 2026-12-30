"use client";

import { useState } from "react";
import { Banknote, CreditCard, Info } from "lucide-react";
import {
  calculatePaymentExample,
  formatShopifyInr,
  SHOPIFY_PRICING_CONSTANTS,
} from "@/config/shopify/pricing";

export function ShopifyPaymentFeeCalculator() {
  const [mode, setMode] = useState<"prepaid" | "cod">("prepaid");
  const [orderValue, setOrderValue] = useState<number>(
    SHOPIFY_PRICING_CONSTANTS.defaultExampleOrderValue
  );
  const [gatewayFeePercent, setGatewayFeePercent] = useState<number>(
    SHOPIFY_PRICING_CONSTANTS.defaultGatewayFeePercent
  );
  const [courierCodFee, setCourierCodFee] = useState<number>(40);

  const result = calculatePaymentExample({
    orderValue,
    mode,
    gatewayFeePercent,
    courierCodFee,
  });

  return (
    <div className="overflow-hidden rounded-[26px] border border-white/12 bg-[#1a110c] p-6 text-[#f7f5f0] sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <span className="font-mono text-[10px] tracking-[0.14em] text-[#ff633e] uppercase">
            Interactive Fee Illustration
          </span>
          <h3 className="mt-1 text-xl font-semibold sm:text-2xl">
            Example Order: {formatShopifyInr(result.orderValue)}
          </h3>
        </div>

        {/* Prepaid vs COD Toggle */}
        <div
          role="tablist"
          aria-label="Order payment mode"
          className="inline-flex rounded-full border border-white/15 bg-[#130c08] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "prepaid"}
            onClick={() => setMode("prepaid")}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              mode === "prepaid"
                ? "bg-[#f24e1e] text-[#f7f5f0]"
                : "text-[#a69f96] hover:text-[#f7f5f0]"
            }`}
          >
            <CreditCard className="h-3.5 w-3.5" aria-hidden="true" />
            Prepaid Order
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "cod"}
            onClick={() => setMode("cod")}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              mode === "cod"
                ? "bg-[#95BF47] text-[#0d1610]"
                : "text-[#a69f96] hover:text-[#f7f5f0]"
            }`}
          >
            <Banknote className="h-3.5 w-3.5" aria-hidden="true" />
            Cash on Delivery
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Editable Inputs */}
        <div className="space-y-4 lg:col-span-5">
          <div>
            <label
              htmlFor="shopify-order-value"
              className="mb-1.5 block font-mono text-[11px] font-semibold text-[#a69f96] uppercase"
            >
              Example Order Value (INR)
            </label>
            <input
              id="shopify-order-value"
              type="number"
              min={1}
              step={100}
              value={orderValue}
              onChange={(e) => setOrderValue(Math.max(0, Number(e.target.value) || 0))}
              className="w-full rounded-xl border border-white/15 bg-[#130c08] px-4 py-2.5 font-mono text-base text-[#f7f5f0] focus:border-[#ff633e] focus:outline-none sm:text-sm"
            />
          </div>

          {mode === "prepaid" ? (
            <div>
              <label
                htmlFor="shopify-gateway-fee"
                className="mb-1.5 block font-mono text-[11px] font-semibold text-[#a69f96] uppercase"
              >
                Example Payment Gateway Fee (%)
              </label>
              <input
                id="shopify-gateway-fee"
                type="number"
                min={0}
                max={10}
                step={0.1}
                value={gatewayFeePercent}
                onChange={(e) =>
                  setGatewayFeePercent(
                    Math.max(0, Math.min(10, Number(e.target.value) || 0))
                  )
                }
                className="w-full rounded-xl border border-white/15 bg-[#130c08] px-4 py-2.5 font-mono text-base text-[#f7f5f0] focus:border-[#ff633e] focus:outline-none sm:text-sm"
              />
              <p className="mt-1.5 text-xs text-[#a69f96]">
                Actual fees vary by payment gateway, card/UPI method, and merchant agreement—not every gateway charges 2%.
              </p>
            </div>
          ) : (
            <div>
              <label
                htmlFor="shopify-cod-fee"
                className="mb-1.5 block font-mono text-[11px] font-semibold text-[#a69f96] uppercase"
              >
                Illustrative Courier COD Fee (INR)
              </label>
              <input
                id="shopify-cod-fee"
                type="number"
                min={0}
                step={5}
                value={courierCodFee}
                onChange={(e) => setCourierCodFee(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-white/15 bg-[#130c08] px-4 py-2.5 font-mono text-base text-[#f7f5f0] focus:border-[#95BF47] focus:outline-none sm:text-sm"
              />
              <p className="mt-1.5 text-xs text-[#a69f96]">
                Shopify&apos;s standard 2% third-party transaction fee does not apply to manual Cash on Delivery, but courier providers may charge COD handling fees.
              </p>
            </div>
          )}
        </div>

        {/* Live Calculation Breakdown */}
        <div className="rounded-2xl border border-white/10 bg-[#130c08] p-5 lg:col-span-7">
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <span className="text-[#a69f96]">Order Value</span>
              <span className="font-mono font-semibold">
                {formatShopifyInr(result.orderValue)}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-[#a69f96]">
                Shopify Third-Party Fee ({result.effectiveShopifyRatePercent}%)
              </span>
              <span
                className={`font-mono font-semibold ${
                  result.shopifyTransactionFee === 0 ? "text-[#b7e268]" : "text-[#ff633e]"
                }`}
              >
                {result.shopifyTransactionFee === 0
                  ? "₹0 (Exempt for manual COD)"
                  : `-${formatShopifyInr(result.shopifyTransactionFee)}`}
              </span>
            </div>

            {mode === "prepaid" ? (
              <div className="flex items-center justify-between">
                <span className="text-[#a69f96]">
                  Example Gateway Fee ({result.effectiveGatewayRatePercent}%)
                </span>
                <span className="font-mono font-semibold text-[#ff633e]">
                  -{formatShopifyInr(result.gatewayFee)}
                </span>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <span className="text-[#a69f96]">Illustrative Courier COD Fee</span>
                <span className="font-mono font-semibold text-[#ff633e]">
                  -{formatShopifyInr(result.courierCodFee)}
                </span>
              </div>
            )}

            <div className="flex items-baseline justify-between border-t border-white/15 pt-3.5">
              <span className="font-semibold text-[#f7f5f0]">
                Illustrative Amount Remaining
              </span>
              <span className="font-mono text-2xl font-bold text-[#b7e268]">
                {formatShopifyInr(result.remainingBeforeTaxesAndShipping)}
              </span>
            </div>
          </div>

          <p className="mt-4 flex items-start gap-2 rounded-xl bg-white/[0.04] p-3 text-xs leading-relaxed text-[#a69f96]">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#65C8FF]" aria-hidden="true" />
            <span>
              Illustrative calculation shown <strong>before applicable taxes (e.g., GST), shipping costs, refunds, or RTO charges</strong>. Payment settlement timelines depend on your payment gateway or courier provider.
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
