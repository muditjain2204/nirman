"use client";

import { useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  FileDown,
  Lock,
  MessageCircle,
  Plus,
  Send,
  Trash2,
  X,
} from "lucide-react";
import { getWhatsAppUrl } from "@/config/site";
import type { QuotationProjectType } from "@/data/custom-build-catalog";
import {
  type AdditionalChargeLine,
  buildQuotationPlainText,
  type CustomFeatureLine,
  formatInr,
  type QuotationCalculationResult,
} from "@/lib/custom-build-pricing";

interface QuotationSummaryProps {
  projectType: QuotationProjectType;
  calc: QuotationCalculationResult;
  isAdmin: boolean;
  customFeatures: CustomFeatureLine[];
  additionalCharges: AdditionalChargeLine[];
  discountInr: number;
  discountLabel: string;
  referenceId?: string | null;
  onRemoveFeature: (featureId: string) => void;
  onClearAll: () => void;
  onAddCustomFeature: (line: CustomFeatureLine) => void;
  onRemoveCustomFeature: (id: string) => void;
  onAddAdditionalCharge: (line: AdditionalChargeLine) => void;
  onRemoveAdditionalCharge: (id: string) => void;
  onChangeDiscount: (amount: number, label: string) => void;
  onRequestPdf: () => void;
  onRequestSubmit: () => void;
}

export function QuotationSummary({
  projectType,
  calc,
  isAdmin,
  customFeatures,
  additionalCharges,
  discountInr,
  discountLabel,
  referenceId,
  onRemoveFeature,
  onClearAll,
  onAddCustomFeature,
  onRemoveCustomFeature,
  onAddAdditionalCharge,
  onRemoveAdditionalCharge,
  onChangeDiscount,
  onRequestPdf,
  onRequestSubmit,
}: QuotationSummaryProps) {
  const [copied, setCopied] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showItems, setShowItems] = useState(false);

  // Admin inline add forms
  const [cfName, setCfName] = useState("");
  const [cfPrice, setCfPrice] = useState("5000");
  const [acLabel, setAcLabel] = useState("");
  const [acAmount, setAcAmount] = useState("2500");

  const projectLabel =
    projectType === "combined"
      ? "Website + Mobile App"
      : projectType === "website"
        ? "Website Custom Build"
        : "Mobile App Custom Build";

  const handleCopy = async () => {
    const text = buildQuotationPlainText({
      referenceId: referenceId ?? undefined,
      projectType,
      calc,
      customFeatures,
      additionalCharges,
      discountLabel: discountLabel || undefined,
    });
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard fallback ignored if blocked by browser permissions
    }
  };

  const whatsappSummary = `Hi Nirman Studio, I'd like to discuss my ${projectLabel} quotation (${calc.selectedCount} features, est. ${formatInr(calc.finalTotalInr)}).${
    referenceId ? ` Ref: ${referenceId}` : ""
  }`;

  const renderPanelBody = () => (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-2 border-b border-white/10 pb-3.5">
        <div>
          <span className="font-mono text-[10px] tracking-[0.14em] text-[#ff633e] uppercase">
            Live Quotation Summary
          </span>
          <h3 className="mt-1 text-lg font-semibold text-[#f7f5f0]">{projectLabel}</h3>
          <p className="mt-0.5 font-mono text-xs text-[#a69f96]">
            {calc.selectedCount} selected {calc.selectedCount === 1 ? "item" : "items"}
            {referenceId ? ` · Ref: ${referenceId}` : ""}
          </p>
        </div>
        {calc.selectedCount > 0 ? (
          <button
            type="button"
            onClick={onClearAll}
            className="font-mono text-[10px] text-[#a69f96] underline underline-offset-4 hover:text-[#ff633e]"
          >
            Clear All
          </button>
        ) : null}
      </div>

      {/* Category Subtotals */}
      {calc.categorySubtotals.length > 0 ? (
        <div className="space-y-1.5 border-b border-white/10 pb-3.5">
          <p className="font-mono text-[10px] tracking-[0.12em] text-[#a69f96] uppercase">
            Category Breakdown
          </p>
          {calc.categorySubtotals.map((cat) => (
            <div
              key={cat.categoryId}
              className="flex items-center justify-between gap-2 text-xs"
            >
              <span className="truncate text-[#f7f5f0]/80">
                {cat.categoryName}{" "}
                <span className="font-mono text-[10px] text-[#a69f96]">
                  ({cat.count})
                </span>
              </span>
              <span className="shrink-0 font-mono font-medium text-[#f7f5f0]">
                {formatInr(cat.subtotalInr)}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-white/15 bg-white/[0.02] p-4 text-center text-xs text-[#a69f96]">
          Select website or mobile app features from the catalogue to build your live
          INR estimate.
        </div>
      )}

      {/* Expandable selected items list with remove buttons */}
      {calc.items.length > 0 ? (
        <div>
          <button
            type="button"
            onClick={() => setShowItems((v) => !v)}
            className="flex w-full items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 font-mono text-[11px] text-[#f7f5f0] hover:border-white/25"
          >
            <span>
              {showItems ? "Hide" : "Review"} Selected Features ({calc.items.length})
            </span>
            {showItems ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>

          {showItems ? (
            <ul className="mt-2 max-h-52 space-y-1.5 overflow-y-auto pr-1">
              {calc.items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-2 rounded-lg bg-white/[0.04] px-2.5 py-1.5 text-xs"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium text-[#f7f5f0]">{item.name}</p>
                    <p className="font-mono text-[10px] text-[#a69f96]">
                      {item.deduplicatedAsShared
                        ? "Included (Shared Backend)"
                        : formatInr(item.quotedPrice)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveFeature(item.id)}
                    aria-label={`Remove ${item.name}`}
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[#a69f96] hover:bg-white/10 hover:text-[#ff633e]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}

      {/* Admin-only Custom Feature, Additional Charges & Discount controls */}
      {isAdmin ? (
        <div className="space-y-3 rounded-xl border border-[#f24e1e]/35 bg-[#f24e1e]/8 p-3">
          <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#ff633e] uppercase">
            <Lock className="h-3 w-3" aria-hidden="true" />
            <span>Admin Quote Controls</span>
          </div>

          <div className="space-y-1.5">
            <p className="text-[11px] font-medium text-[#f7f5f0]/85">Add Custom Feature</p>
            <div className="flex gap-1.5">
              <input
                type="text"
                placeholder="Feature name"
                value={cfName}
                onChange={(e) => setCfName(e.target.value)}
                className="min-w-0 flex-1 rounded-lg border border-white/15 bg-[#130c08] px-2 py-1.5 text-base text-[#f7f5f0] placeholder:text-[#a69f96] sm:text-xs"
              />
              <input
                type="number"
                min={0}
                value={cfPrice}
                onChange={(e) => setCfPrice(e.target.value)}
                className="w-20 rounded-lg border border-white/15 bg-[#130c08] px-2 py-1.5 text-right font-mono text-base text-[#f7f5f0] sm:text-xs"
              />
              <button
                type="button"
                aria-label="Add custom feature"
                onClick={() => {
                  const price = Math.max(0, Math.round(Number(cfPrice) || 0));
                  if (!cfName.trim()) return;
                  onAddCustomFeature({
                    id: `cf-${Date.now()}`,
                    name: cfName.trim(),
                    category: "Custom",
                    priceInr: price,
                    projectType,
                  });
                  setCfName("");
                }}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#f24e1e] text-white hover:bg-[#ff633e]"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
            {customFeatures.map((c) => (
              <div
                key={c.id}
                className="flex items-center justify-between gap-2 text-[11px] text-[#f7f5f0]/85"
              >
                <span className="truncate">{c.name}</span>
                <span className="inline-flex items-center gap-1 font-mono">
                  {formatInr(c.priceInr)}
                  <button
                    type="button"
                    onClick={() => onRemoveCustomFeature(c.id)}
                    aria-label={`Remove ${c.name}`}
                    className="text-[#a69f96] hover:text-[#ff633e]"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-1.5 border-t border-white/10 pt-2">
            <p className="text-[11px] font-medium text-[#f7f5f0]/85">
              Additional Integration / Charge
            </p>
            <div className="flex gap-1.5">
              <input
                type="text"
                placeholder="e.g. Data migration"
                value={acLabel}
                onChange={(e) => setAcLabel(e.target.value)}
                className="min-w-0 flex-1 rounded-lg border border-white/15 bg-[#130c08] px-2 py-1.5 text-base text-[#f7f5f0] placeholder:text-[#a69f96] sm:text-xs"
              />
              <input
                type="number"
                min={0}
                value={acAmount}
                onChange={(e) => setAcAmount(e.target.value)}
                className="w-20 rounded-lg border border-white/15 bg-[#130c08] px-2 py-1.5 text-right font-mono text-base text-[#f7f5f0] sm:text-xs"
              />
              <button
                type="button"
                aria-label="Add additional charge"
                onClick={() => {
                  const amt = Math.max(0, Math.round(Number(acAmount) || 0));
                  if (!acLabel.trim()) return;
                  onAddAdditionalCharge({
                    id: `ac-${Date.now()}`,
                    label: acLabel.trim(),
                    amountInr: amt,
                  });
                  setAcLabel("");
                }}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#32AFFF] text-[#130c08] hover:bg-[#65C8FF]"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
            {additionalCharges.map((c) => (
              <div
                key={c.id}
                className="flex items-center justify-between gap-2 text-[11px] text-[#f7f5f0]/85"
              >
                <span className="truncate">{c.label}</span>
                <span className="inline-flex items-center gap-1 font-mono">
                  {formatInr(c.amountInr)}
                  <button
                    type="button"
                    onClick={() => onRemoveAdditionalCharge(c.id)}
                    aria-label={`Remove ${c.label}`}
                    className="text-[#a69f96] hover:text-[#ff633e]"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-1.5 border-t border-white/10 pt-2">
            <p className="text-[11px] font-medium text-[#f7f5f0]/85">Discount (INR)</p>
            <div className="flex gap-1.5">
              <input
                type="text"
                placeholder="Reason (e.g. Starter Offer)"
                value={discountLabel}
                onChange={(e) => onChangeDiscount(discountInr, e.target.value)}
                className="min-w-0 flex-1 rounded-lg border border-white/15 bg-[#130c08] px-2 py-1.5 text-base text-[#f7f5f0] placeholder:text-[#a69f96] sm:text-xs"
              />
              <input
                type="number"
                min={0}
                value={discountInr}
                onChange={(e) =>
                  onChangeDiscount(
                    Math.max(0, Math.round(Number(e.target.value) || 0)),
                    discountLabel
                  )
                }
                className="w-24 rounded-lg border border-white/15 bg-[#130c08] px-2 py-1.5 text-right font-mono text-base text-[#f7f5f0] sm:text-xs"
              />
            </div>
          </div>
        </div>
      ) : null}

      {/* Totals */}
      <div className="space-y-1.5 border-t border-white/10 pt-3.5 text-xs">
        {projectType === "combined" ? (
          <>
            <div className="flex justify-between text-[#a69f96]">
              <span>Website Subtotal</span>
              <span className="font-mono text-[#f7f5f0]">
                {formatInr(calc.websiteSubtotalInr)}
              </span>
            </div>
            <div className="flex justify-between text-[#a69f96]">
              <span>Mobile App Subtotal</span>
              <span className="font-mono text-[#f7f5f0]">
                {formatInr(calc.mobileSubtotalInr)}
              </span>
            </div>
          </>
        ) : null}
        {calc.sharedDeductionInr > 0 ? (
          <div className="flex justify-between text-emerald-300">
            <span>Shared Backend Deduction</span>
            <span className="font-mono">-{formatInr(calc.sharedDeductionInr)}</span>
          </div>
        ) : null}
        <div className="flex justify-between text-[#a69f96]">
          <span>Development Subtotal</span>
          <span className="font-mono text-[#f7f5f0]">
            {formatInr(calc.developmentSubtotalInr)}
          </span>
        </div>
        {calc.customFeaturesTotalInr > 0 ? (
          <div className="flex justify-between text-[#a69f96]">
            <span>Custom Features</span>
            <span className="font-mono text-[#f7f5f0]">
              {formatInr(calc.customFeaturesTotalInr)}
            </span>
          </div>
        ) : null}
        {calc.additionalChargesTotalInr > 0 ? (
          <div className="flex justify-between text-[#a69f96]">
            <span>Additional Charges</span>
            <span className="font-mono text-[#f7f5f0]">
              {formatInr(calc.additionalChargesTotalInr)}
            </span>
          </div>
        ) : null}
        {calc.discountInr > 0 ? (
          <div className="flex justify-between text-[#ff633e]">
            <span>Discount{discountLabel ? ` (${discountLabel})` : ""}</span>
            <span className="font-mono">-{formatInr(calc.discountInr)}</span>
          </div>
        ) : null}

        <div className="flex items-baseline justify-between border-t border-white/15 pt-3">
          <span className="text-sm font-semibold text-[#f7f5f0]">Final Quotation</span>
          <span className="font-mono text-2xl font-bold text-[#ff633e]">
            {formatInr(calc.finalTotalInr)}
          </span>
        </div>
      </div>

      {/* 4 Working Action Buttons */}
      <div className="space-y-2 pt-1">
        <button
          type="button"
          disabled={calc.selectedCount === 0}
          onClick={onRequestSubmit}
          className="btn-orange-electric flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Send className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Send Enquiry to Nirman Studio</span>
        </button>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            disabled={calc.selectedCount === 0}
            onClick={onRequestPdf}
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-2.5 text-[11px] font-semibold text-[#f7f5f0] transition-colors hover:border-[#ff633e] disabled:opacity-50"
          >
            <FileDown className="h-3.5 w-3.5 text-[#ff633e]" aria-hidden="true" />
            <span>Quotation PDF</span>
          </button>
          <button
            type="button"
            disabled={calc.selectedCount === 0}
            onClick={handleCopy}
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-2.5 text-[11px] font-semibold text-[#f7f5f0] transition-colors hover:border-[#32AFFF] disabled:opacity-50"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-[#32AFFF]" aria-hidden="true" />
            )}
            <span>{copied ? "Copied!" : "Copy Quote"}</span>
          </button>
        </div>
        <a
          href={getWhatsAppUrl(whatsappSummary)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-2.5 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20"
        >
          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Request Consultation (WhatsApp)</span>
        </a>
      </div>

      <p className="text-[10px] leading-relaxed text-[#a69f96]">
        Final pricing and development timelines are subject to technical review, project
        scope and mutual approval.
      </p>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:block lg:w-[360px] lg:shrink-0">
        <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto rounded-[24px] border border-white/12 bg-[#130c08] p-5 text-[#f7f5f0] shadow-xl">
          {renderPanelBody()}
        </div>
      </aside>

      {/* Mobile Bottom Quotation Bar + Expandable Sheet */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-[#130c08]/95 text-[#f7f5f0] backdrop-blur-md lg:hidden">
        {mobileOpen ? (
          <div className="max-h-[75vh] overflow-y-auto border-b border-white/10 p-4">
            {renderPanelBody()}
          </div>
        ) : null}
        <div className="flex items-center justify-between gap-3 px-4 py-3">
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="flex items-center gap-2 text-left"
          >
            <div>
              <p className="font-mono text-[10px] text-[#a69f96] uppercase">
                {calc.selectedCount} selected
              </p>
              <p className="font-mono text-lg font-bold text-[#ff633e]">
                {formatInr(calc.finalTotalInr)}
              </p>
            </div>
            {mobileOpen ? (
              <ChevronDown className="h-4 w-4 text-[#a69f96]" />
            ) : (
              <ChevronUp className="h-4 w-4 text-[#a69f96]" />
            )}
          </button>
          <button
            type="button"
            disabled={calc.selectedCount === 0}
            onClick={() => setMobileOpen(true)}
            className="rounded-full bg-[#f24e1e] px-5 py-2.5 text-xs font-semibold text-white disabled:opacity-50"
          >
            View Quotation
          </button>
        </div>
      </div>
    </>
  );
}
