"use client";

import { useState } from "react";
import { Loader2, Send, X } from "lucide-react";
import type { QuotationProjectType } from "@/data/custom-build-catalog";

export interface ClientInfoPayload {
  clientName: string;
  businessName: string;
  phone: string;
  whatsapp: string;
  clientEmail: string;
  businessCategory: string;
  projectType: QuotationProjectType;
  specialRequirements: string;
  approxBudget: string;
  preferredTimeline: string;
}

interface ClientInfoModalProps {
  open: boolean;
  mode: "submit" | "pdf";
  projectType: QuotationProjectType;
  initialValues?: Partial<ClientInfoPayload>;
  submitting?: boolean;
  errorMessage?: string | null;
  onClose: () => void;
  onConfirm: (values: ClientInfoPayload) => void;
}

const BUSINESS_CATEGORIES = [
  "Fashion & Sarees",
  "Jewellery & Luxury",
  "Sweets & Food / Restaurant",
  "Furniture & Home Decor",
  "Beauty & Perfumes",
  "Electronics & Retail",
  "Healthcare & Clinics",
  "Education & Coaching",
  "Real Estate",
  "Services / SaaS / Startup",
  "Other",
];

const BUDGET_OPTIONS = [
  "₹25,000 – ₹50,000",
  "₹50,000 – ₹1,00,000",
  "₹1,00,000 – ₹2,50,000",
  "₹2,50,000+",
  "Flexible / Need Advice",
];

const TIMELINE_OPTIONS = [
  "Urgent (2–4 weeks)",
  "Standard (4–8 weeks)",
  "Flexible (2–3 months)",
  "Planning Phase",
];

export function ClientInfoModal({
  open,
  mode,
  projectType,
  initialValues,
  submitting = false,
  errorMessage,
  onClose,
  onConfirm,
}: ClientInfoModalProps) {
  const [clientName, setClientName] = useState(initialValues?.clientName ?? "");
  const [businessName, setBusinessName] = useState(initialValues?.businessName ?? "");
  const [phone, setPhone] = useState(initialValues?.phone ?? "");
  const [whatsapp, setWhatsapp] = useState(initialValues?.whatsapp ?? "");
  const [clientEmail, setClientEmail] = useState(initialValues?.clientEmail ?? "");
  const [businessCategory, setBusinessCategory] = useState(
    initialValues?.businessCategory ?? BUSINESS_CATEGORIES[0]
  );
  const [localProjectType, setLocalProjectType] = useState<QuotationProjectType>(
    initialValues?.projectType ?? projectType
  );
  const [specialRequirements, setSpecialRequirements] = useState(
    initialValues?.specialRequirements ?? ""
  );
  const [approxBudget, setApproxBudget] = useState(
    initialValues?.approxBudget ?? BUDGET_OPTIONS[1]
  );
  const [preferredTimeline, setPreferredTimeline] = useState(
    initialValues?.preferredTimeline ?? TIMELINE_OPTIONS[1]
  );
  const [validationError, setValidationError] = useState<string | null>(null);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    if (
      !clientName.trim() ||
      !businessName.trim() ||
      !phone.trim() ||
      !whatsapp.trim() ||
      !clientEmail.trim()
    ) {
      setValidationError("Please complete all required fields marked with *.");
      return;
    }

    onConfirm({
      clientName: clientName.trim(),
      businessName: businessName.trim(),
      phone: phone.trim(),
      whatsapp: whatsapp.trim(),
      clientEmail: clientEmail.trim(),
      businessCategory,
      projectType: localProjectType,
      specialRequirements: specialRequirements.trim(),
      approxBudget,
      preferredTimeline,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#130c08]/85 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Client Quotation Details"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[24px] border border-white/15 bg-[#f7f5f0] text-[#171717] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#171717]/10 bg-[#130c08] px-6 py-5 text-[#f7f5f0]">
          <div>
            <span className="font-mono text-[10px] tracking-[0.14em] text-[#ff633e] uppercase">
              {mode === "pdf" ? "Branded PDF Quotation" : "Submit Quotation Enquiry"}
            </span>
            <h3 className="mt-1 text-xl font-semibold">
              {mode === "pdf"
                ? "Add client details for your PDF"
                : "Send your custom build scope"}
            </h3>
            <p className="mt-1 text-xs text-[#a69f96]">
              Your selected features and transparent INR breakdown are attached automatically.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-[#f7f5f0] hover:border-[#ff633e]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          {validationError || errorMessage ? (
            <div className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
              {validationError || errorMessage}
            </div>
          ) : null}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block font-mono text-[11px] font-semibold text-[#59544e] uppercase">
                Client Name *
              </label>
              <input
                type="text"
                required
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Aarav Sharma"
                className="w-full rounded-xl border border-[#171717]/20 bg-white px-3.5 py-2.5 text-base text-[#171717] focus:border-[#f24e1e] focus:outline-none sm:text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block font-mono text-[11px] font-semibold text-[#59544e] uppercase">
                Business Name *
              </label>
              <input
                type="text"
                required
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="Kamal Sweets"
                className="w-full rounded-xl border border-[#171717]/20 bg-white px-3.5 py-2.5 text-base text-[#171717] focus:border-[#f24e1e] focus:outline-none sm:text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block font-mono text-[11px] font-semibold text-[#59544e] uppercase">
                Phone Number *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (!whatsapp) setWhatsapp(e.target.value);
                }}
                placeholder="+91 98XXX XXXXX"
                className="w-full rounded-xl border border-[#171717]/20 bg-white px-3.5 py-2.5 text-base text-[#171717] focus:border-[#f24e1e] focus:outline-none sm:text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block font-mono text-[11px] font-semibold text-[#59544e] uppercase">
                WhatsApp Number *
              </label>
              <input
                type="tel"
                required
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="+91 98XXX XXXXX"
                className="w-full rounded-xl border border-[#171717]/20 bg-white px-3.5 py-2.5 text-base text-[#171717] focus:border-[#f24e1e] focus:outline-none sm:text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block font-mono text-[11px] font-semibold text-[#59544e] uppercase">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={clientEmail}
                onChange={(e) => setClientEmail(e.target.value)}
                placeholder="you@business.in"
                className="w-full rounded-xl border border-[#171717]/20 bg-white px-3.5 py-2.5 text-base text-[#171717] focus:border-[#f24e1e] focus:outline-none sm:text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block font-mono text-[11px] font-semibold text-[#59544e] uppercase">
                Business Category *
              </label>
              <select
                value={businessCategory}
                onChange={(e) => setBusinessCategory(e.target.value)}
                className="w-full rounded-xl border border-[#171717]/20 bg-white px-3.5 py-2.5 text-base text-[#171717] focus:border-[#f24e1e] focus:outline-none sm:text-sm"
              >
                {BUSINESS_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block font-mono text-[11px] font-semibold text-[#59544e] uppercase">
                Project Type
              </label>
              <select
                value={localProjectType}
                onChange={(e) => setLocalProjectType(e.target.value as QuotationProjectType)}
                className="w-full rounded-xl border border-[#171717]/20 bg-white px-3.5 py-2.5 text-base text-[#171717] focus:border-[#f24e1e] focus:outline-none sm:text-sm"
              >
                <option value="website">Website Custom Build</option>
                <option value="mobile_app">Mobile App Custom Build</option>
                <option value="combined">Combined Website + Mobile App</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block font-mono text-[11px] font-semibold text-[#59544e] uppercase">
                Approximate Budget
              </label>
              <select
                value={approxBudget}
                onChange={(e) => setApproxBudget(e.target.value)}
                className="w-full rounded-xl border border-[#171717]/20 bg-white px-3.5 py-2.5 text-base text-[#171717] focus:border-[#f24e1e] focus:outline-none sm:text-sm"
              >
                {BUDGET_OPTIONS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block font-mono text-[11px] font-semibold text-[#59544e] uppercase">
                Preferred Delivery Timeline
              </label>
              <select
                value={preferredTimeline}
                onChange={(e) => setPreferredTimeline(e.target.value)}
                className="w-full rounded-xl border border-[#171717]/20 bg-white px-3.5 py-2.5 text-base text-[#171717] focus:border-[#f24e1e] focus:outline-none sm:text-sm"
              >
                {TIMELINE_OPTIONS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block font-mono text-[11px] font-semibold text-[#59544e] uppercase">
                Special Requirements / Notes
              </label>
              <textarea
                rows={3}
                value={specialRequirements}
                onChange={(e) => setSpecialRequirements(e.target.value)}
                placeholder="Share reference sites, language needs, existing catalog size, or custom integrations..."
                className="w-full rounded-xl border border-[#171717]/20 bg-white px-3.5 py-2.5 text-base text-[#171717] focus:border-[#f24e1e] focus:outline-none sm:text-sm"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[#171717]/10 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-[#171717]/20 px-5 py-2.5 text-xs font-semibold text-[#171717] hover:border-[#171717]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-full bg-[#f24e1e] px-6 py-2.5 text-xs font-semibold text-[#f7f5f0] transition-colors hover:bg-[#ff633e] disabled:opacity-60"
            >
              {submitting ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Send className="h-3.5 w-3.5" />
              )}
              <span>
                {mode === "pdf"
                  ? "Generate Branded Quotation PDF"
                  : submitting
                    ? "Submitting Quotation..."
                    : "Submit Quotation Enquiry"}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
