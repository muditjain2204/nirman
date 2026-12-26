"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Search,
  Send,
} from "lucide-react";
import {
  EnquiryStatusTracker,
  type TrackingViewState,
} from "@/components/EnquiryStatusTracker";
import { ScrollDriftBlock, ScrollReveal } from "@/components/ScrollMotion";
import { SectionPill } from "@/components/SectionPill";
import { getWhatsAppUrl, siteConfig } from "@/config/site";
import { INDUSTRIES } from "@/data/agency";
import { ACTIVE_SERVICES } from "@/data/services";
import { trackEvent } from "@/lib/analytics";

const BUDGET_OPTIONS = [
  "₹10,000 – ₹30,000 (Starter Scope)",
  "₹30,000 – ₹65,000 (Business / Shopify / WordPress Basic)",
  "₹65,000 – ₹1,20,000 (Custom Web + Creative)",
  "₹1,20,000+ / Retainer",
  "Not sure yet — Need recommendation",
];

const SERVICE_OPTIONS = [
  ...ACTIVE_SERVICES.map((s) => s.title),
  "Multiple Services (Web + Social)",
  "Agency White-Label Partnership",
];

const PACKAGE_SERVICE_FALLBACK: Record<string, string> = {
  "Starter Website": "Landing Page Design & Development",
  "Business Website": "Business Website Development",
  "Custom Build": "Business Website Development",
  "3-Month Growth Offer": "Multiple Services (Web + Social)",
};

function resolveInitialService(
  initialService?: string,
  initialPackage?: string
): string {
  if (initialService && SERVICE_OPTIONS.includes(initialService)) {
    return initialService;
  }
  if (initialPackage && PACKAGE_SERVICE_FALLBACK[initialPackage]) {
    return PACKAGE_SERVICE_FALLBACK[initialPackage];
  }
  return "";
}

interface FormValues {
  fullName: string;
  businessName: string;
  email: string;
  whatsapp: string;
  industry: string;
  requiredService: string;
  estimatedBudget: string;
  projectDescription: string;
  existingWebsite: string;
  honeypot: string;
}

const INITIAL_VALUES: FormValues = {
  fullName: "",
  businessName: "",
  email: "",
  whatsapp: "",
  industry: "",
  requiredService: "",
  estimatedBudget: "",
  projectDescription: "",
  existingWebsite: "",
  honeypot: "",
};

interface EnquiryFormProps {
  compact?: boolean;
  initialService?: string;
  initialPackage?: string;
  initialRef?: string;
}

const LAST_REF_STORAGE_KEY = "nirman_last_enquiry_ref";

export function EnquiryForm({
  compact = false,
  initialService,
  initialPackage,
  initialRef,
}: EnquiryFormProps) {
  const [values, setValues] = useState<FormValues>(() => ({
    ...INITIAL_VALUES,
    requiredService: resolveInitialService(initialService, initialPackage),
    projectDescription: initialPackage
      ? `Interested in the ${initialPackage} package. Here are a few details about our business:`
      : "",
  }));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle"
  );
  const [serverMessage, setServerMessage] = useState("");
  const [referenceId, setReferenceId] = useState("");
  const [formLoadedAt] = useState<number>(() => Date.now());
  const [lookupInput, setLookupInput] = useState(initialRef ?? "");
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [lookupTracking, setLookupTracking] = useState<TrackingViewState | null>(
    null
  );

  const runTrackingLookup = useCallback(async (rawRef: string) => {
    const cleaned = rawRef.trim().toUpperCase();
    if (!cleaned) return;
    setLookupLoading(true);
    setLookupError(null);
    try {
      const response = await fetch(
        `/api/enquiry/status?ref=${encodeURIComponent(cleaned)}`,
        { cache: "no-store" }
      );
      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        tracking?: TrackingViewState;
      };
      if (!response.ok || !data.ok || !data.tracking) {
        setLookupTracking(null);
        setLookupError(data.error || "Enquiry reference not found.");
        return;
      }
      setLookupTracking(data.tracking);
    } catch {
      setLookupError("Could not look up enquiry status right now.");
    } finally {
      setLookupLoading(false);
    }
  }, []);

  useEffect(() => {
    const refToLoad =
      initialRef?.trim() ||
      (typeof window !== "undefined"
        ? window.localStorage.getItem(LAST_REF_STORAGE_KEY) ?? ""
        : "");
    if (!refToLoad) return;

    let cancelled = false;
    fetch(`/api/enquiry/status?ref=${encodeURIComponent(refToLoad)}`, {
      cache: "no-store",
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { ok?: boolean; tracking?: TrackingViewState } | null) => {
        if (!cancelled && data?.ok && data.tracking) {
          setLookupInput(data.tracking.referenceId);
          setLookupTracking(data.tracking);
        }
      })
      .catch(() => {
        // Ignore silent initial lookup failure
      });

    return () => {
      cancelled = true;
    };
  }, [initialRef]);

  // Listen for in-page prefill requests from Pricing or Agency Partner CTAs
  useEffect(() => {
    const handlePrefill = (event: Event) => {
      const customEvent = event as CustomEvent<{
        service?: string;
        packageName?: string;
      }>;
      const { service, packageName } = customEvent.detail || {};
      setValues((prev) => ({
        ...prev,
        requiredService:
          service && SERVICE_OPTIONS.includes(service) ? service : prev.requiredService,
        projectDescription: packageName
          ? `Interested in the ${packageName} package. Here are a few details about our business:`
          : prev.projectDescription,
      }));
    };

    window.addEventListener("nirman:prefill-enquiry", handlePrefill);
    return () => window.removeEventListener("nirman:prefill-enquiry", handlePrefill);
  }, []);

  const validateClient = (): Record<string, string> => {
    const nextErrors: Record<string, string> = {};
    if (values.fullName.trim().length < 2)
      nextErrors.fullName = "Please enter your full name.";
    if (values.businessName.trim().length < 2)
      nextErrors.businessName = "Please enter your business name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
      nextErrors.email = "Please enter a valid email address.";
    if (values.whatsapp.replace(/\D/g, "").length < 7)
      nextErrors.whatsapp = "Please enter a valid WhatsApp number.";
    if (!values.industry) nextErrors.industry = "Please select your industry.";
    if (!values.requiredService)
      nextErrors.requiredService = "Please choose a required service.";
    if (!values.estimatedBudget)
      nextErrors.estimatedBudget = "Please select an estimated budget.";
    if (values.projectDescription.trim().length < 15)
      nextErrors.projectDescription =
        "Please describe your goals in at least 15 characters.";
    if (values.existingWebsite.trim()) {
      try {
        const normalized = values.existingWebsite.trim().startsWith("http")
          ? values.existingWebsite.trim()
          : `https://${values.existingWebsite.trim()}`;
        new URL(normalized);
      } catch {
        nextErrors.existingWebsite = "Please enter a valid URL (e.g. https://example.com).";
      }
    }
    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerMessage("");

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    setErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          formLoadedAt,
        }),
      });

      const data = (await response.json()) as {
        ok: boolean;
        message?: string;
        error?: string;
        referenceId?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) setErrors(data.fieldErrors);
        setStatus("error");
        setServerMessage(
          data.error ||
            "Something went wrong while submitting your enquiry. Please try again or use WhatsApp."
        );
        return;
      }

      const newRef = data.referenceId || "";
      setStatus("success");
      setReferenceId(newRef);
      if (newRef && typeof window !== "undefined") {
        window.localStorage.setItem(LAST_REF_STORAGE_KEY, newRef);
        setLookupInput(newRef);
        setLookupTracking({
          referenceId: newRef,
          delivered: true,
          seen: false,
          ownerReply: null,
          ownerSeenAt: null,
        });
      }
      setServerMessage(
        data.message ||
          "Thank you! Your enquiry has been delivered and is queued for owner review."
      );
      trackEvent("enquiry_submit", {
        category: "conversion",
        label: values.requiredService,
      });
    } catch {
      setStatus("error");
      setServerMessage(
        "Unable to reach the server right now. Please connect with us directly on WhatsApp."
      );
    }
  };

  const buildWhatsAppSummary = () => {
    const parts = [
      `Hi Nirman Studio, I'd like to start a project.`,
      values.fullName ? `Name: ${values.fullName}` : "",
      values.businessName ? `Business: ${values.businessName}` : "",
      values.requiredService ? `Service: ${values.requiredService}` : "",
      values.estimatedBudget ? `Budget: ${values.estimatedBudget}` : "",
      values.projectDescription ? `Brief: ${values.projectDescription}` : "",
      referenceId ? `Ref: ${referenceId}` : "",
    ].filter(Boolean);
    return getWhatsAppUrl(parts.join("\n"));
  };

  const inputBase =
    "mt-1.5 w-full rounded-xl border border-[#171717]/18 bg-white px-4 py-3 text-base sm:text-sm text-[#171717] placeholder:text-[#59544e]/60 transition-colors focus:border-[#f24e1e] focus:outline-none";

  return (
    <section
      id="enquiry"
      aria-labelledby="enquiry-heading"
      className="border-b border-[#171717]/10 bg-[#f7f5f0] py-16 text-[#171717] lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Context & Direct Channels */}
          {!compact ? (
            <div className="lg:col-span-5">
              <ScrollReveal yOffset={28}>
                <SectionPill label="Start a Project" tone="light" />
                <h2
                  id="enquiry-heading"
                  className="mt-5 text-3xl leading-[1.04] font-semibold tracking-[-0.035em] sm:text-4xl lg:text-[2.9rem]"
                >
                  Tell us what you&apos;re building.{" "}
                  <span className="text-[#f24e1e]">Get a clear scope &amp; quote.</span>
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#59544e]">
                  Share a few essentials about your business, goals, and preferred service.
                  We review every enquiry personally and respond with clear next steps.
                </p>

                <div className="mt-8 space-y-4 rounded-2xl border border-[#171717]/12 bg-[#e8e6e1]/75 p-6">
                  <p className="font-mono text-xs tracking-[0.14em] text-[#f24e1e] uppercase">
                    Prefer direct conversation?
                  </p>
                  <p className="text-sm leading-relaxed text-[#171717]/85">
                    Message us directly on WhatsApp or email with your existing site link or
                    project notes.
                  </p>
                  <div className="flex flex-col gap-3 pt-2 sm:flex-row lg:flex-col">
                    <a
                      href={buildWhatsAppSummary()}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent("whatsapp_click", { label: "enquiry_box" })}
                      className="inline-flex items-center justify-between rounded-full bg-[#171717] px-5 py-3 text-sm font-medium text-[#f7f5f0] transition-colors hover:bg-[#f24e1e]"
                    >
                      <span className="inline-flex items-center gap-2">
                        <MessageCircle className="h-4 w-4 text-[#ff633e]" />
                        <span>Chat on WhatsApp</span>
                      </span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="inline-flex items-center justify-between rounded-full border border-[#171717]/20 bg-white px-5 py-3 text-sm font-medium text-[#171717] transition-colors hover:border-[#f24e1e]"
                    >
                      <span>{siteConfig.contact.email}</span>
                      <ArrowUpRight className="h-4 w-4 text-[#f24e1e]" />
                    </a>
                  </div>
                </div>

                {/* Live Reference ID Enquiry Status Lookup (works without signup!) */}
                <div className="mt-6 rounded-2xl border border-[#171717]/12 bg-white p-6">
                  <p className="font-mono text-xs tracking-[0.14em] text-[#f24e1e] uppercase">
                    Track Existing Enquiry
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#59544e]">
                    Already submitted an enquiry? Enter your Reference ID to check whether
                    it is Delivered or Seen by Owner.
                  </p>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      void runTrackingLookup(lookupInput);
                    }}
                    className="mt-3 flex gap-2"
                  >
                    <input
                      type="text"
                      value={lookupInput}
                      onChange={(e) => setLookupInput(e.target.value)}
                      placeholder="NS-XXXXXX"
                      aria-label="Enquiry Reference ID"
                      className="w-full rounded-full border border-[#171717]/18 bg-[#f7f5f0] px-4 py-2 font-mono text-base sm:text-xs text-[#171717] uppercase placeholder:text-[#59544e]/60 focus:border-[#f24e1e] focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={lookupLoading || !lookupInput.trim()}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#171717] px-4 py-2 text-xs font-semibold text-[#f7f5f0] transition-colors hover:bg-[#f24e1e] disabled:opacity-50"
                    >
                      {lookupLoading ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Search className="h-3.5 w-3.5" />
                      )}
                      <span>Track</span>
                    </button>
                  </form>

                  {lookupError ? (
                    <p className="mt-2.5 text-xs text-[#f24e1e]">{lookupError}</p>
                  ) : null}

                  {lookupTracking ? (
                    <div className="mt-4">
                      <EnquiryStatusTracker
                        tone="light"
                        initialState={lookupTracking}
                        autoPoll
                      />
                    </div>
                  ) : null}
                </div>
              </ScrollReveal>
            </div>
          ) : null}

          {/* Form Card */}
          <div className={compact ? "lg:col-span-12" : "lg:col-span-7"}>
            <ScrollDriftBlock lift={28}>
              <div className="rounded-[24px] border border-[#171717]/12 bg-[#e8e6e1]/55 p-6 sm:p-8 lg:p-10">
              {status === "success" ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-2xl border border-[#171717]/15 bg-white p-8 text-[#171717]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f24e1e]/12 text-[#f24e1e]">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-2xl font-semibold tracking-tight">
                    Enquiry Delivered — Live Tracker
                  </h3>
                  {referenceId ? (
                    <p className="mt-2 font-mono text-xs text-[#f24e1e]">
                      Reference ID: {referenceId}
                    </p>
                  ) : null}
                  <p className="mt-3 text-sm leading-relaxed text-[#59544e]">
                    {serverMessage}
                  </p>

                  {referenceId ? (
                    <div className="mt-5">
                      <EnquiryStatusTracker
                        tone="light"
                        autoPoll
                        initialState={{
                          referenceId,
                          delivered: true,
                          seen: false,
                          ownerReply: null,
                          ownerSeenAt: null,
                        }}
                      />
                    </div>
                  ) : null}

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={buildWhatsAppSummary()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#f24e1e] px-5 py-3 text-sm font-semibold text-[#f7f5f0] hover:bg-[#ff633e]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Send Brief on WhatsApp Too</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setValues(INITIAL_VALUES);
                        setStatus("idle");
                        setReferenceId("");
                      }}
                      className="rounded-full border border-[#171717]/20 px-5 py-3 text-sm font-medium text-[#171717] hover:bg-[#f7f5f0]"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Honeypot Anti-Spam Field */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="company-website-confirm">
                      Leave this field empty
                    </label>
                    <input
                      id="company-website-confirm"
                      name="companyWebsiteConfirm"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={values.honeypot}
                      onChange={(e) =>
                        setValues((prev) => ({ ...prev, honeypot: e.target.value }))
                      }
                    />
                  </div>

                  {status === "error" && serverMessage ? (
                    <div
                      role="alert"
                      className="flex flex-col gap-3 rounded-xl border border-[#f24e1e]/40 bg-[#f24e1e]/10 p-4 text-sm text-[#171717]"
                    >
                      <div className="flex items-start gap-2.5">
                        <AlertCircle
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#f24e1e]"
                          aria-hidden="true"
                        />
                        <span>{serverMessage}</span>
                      </div>
                      <div>
                        <a
                          href={buildWhatsAppSummary()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-semibold text-[#f24e1e] underline"
                        >
                          <MessageCircle className="h-4 w-4" />
                          <span>Fallback: Send enquiry via WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  ) : null}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-semibold tracking-wide text-[#171717] uppercase"
                      >
                        Full Name <span className="text-[#f24e1e]">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        placeholder="Aarav Mehta"
                        value={values.fullName}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, fullName: e.target.value }))
                        }
                        aria-invalid={Boolean(errors.fullName)}
                        className={inputBase}
                      />
                      {errors.fullName ? (
                        <p className="mt-1 text-xs text-[#f24e1e]">{errors.fullName}</p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="businessName"
                        className="block text-xs font-semibold tracking-wide text-[#171717] uppercase"
                      >
                        Business Name <span className="text-[#f24e1e]">*</span>
                      </label>
                      <input
                        id="businessName"
                        name="businessName"
                        type="text"
                        required
                        placeholder="Your Brand or Company"
                        value={values.businessName}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, businessName: e.target.value }))
                        }
                        aria-invalid={Boolean(errors.businessName)}
                        className={inputBase}
                      />
                      {errors.businessName ? (
                        <p className="mt-1 text-xs text-[#f24e1e]">{errors.businessName}</p>
                      ) : null}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold tracking-wide text-[#171717] uppercase"
                      >
                        Email Address <span className="text-[#f24e1e]">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={values.email}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, email: e.target.value }))
                        }
                        aria-invalid={Boolean(errors.email)}
                        className={inputBase}
                      />
                      {errors.email ? (
                        <p className="mt-1 text-xs text-[#f24e1e]">{errors.email}</p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="whatsapp"
                        className="block text-xs font-semibold tracking-wide text-[#171717] uppercase"
                      >
                        WhatsApp Number <span className="text-[#f24e1e]">*</span>
                      </label>
                      <input
                        id="whatsapp"
                        name="whatsapp"
                        type="tel"
                        required
                        placeholder="+91 98XXX XXXXX"
                        value={values.whatsapp}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, whatsapp: e.target.value }))
                        }
                        aria-invalid={Boolean(errors.whatsapp)}
                        className={inputBase}
                      />
                      {errors.whatsapp ? (
                        <p className="mt-1 text-xs text-[#f24e1e]">{errors.whatsapp}</p>
                      ) : null}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="industry"
                        className="block text-xs font-semibold tracking-wide text-[#171717] uppercase"
                      >
                        Industry <span className="text-[#f24e1e]">*</span>
                      </label>
                      <select
                        id="industry"
                        name="industry"
                        required
                        value={values.industry}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, industry: e.target.value }))
                        }
                        aria-invalid={Boolean(errors.industry)}
                        className={inputBase}
                      >
                        <option value="">Select industry...</option>
                        {INDUSTRIES.map((ind) => (
                          <option key={ind.id} value={ind.name}>
                            {ind.name}
                          </option>
                        ))}
                        <option value="Startup / Technology">Startup / Technology</option>
                        <option value="Marketing Agency">Marketing Agency</option>
                        <option value="Other">Other</option>
                      </select>
                      {errors.industry ? (
                        <p className="mt-1 text-xs text-[#f24e1e]">{errors.industry}</p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="requiredService"
                        className="block text-xs font-semibold tracking-wide text-[#171717] uppercase"
                      >
                        Required Service <span className="text-[#f24e1e]">*</span>
                      </label>
                      <select
                        id="requiredService"
                        name="requiredService"
                        required
                        value={values.requiredService}
                        onChange={(e) =>
                          setValues((prev) => ({
                            ...prev,
                            requiredService: e.target.value,
                          }))
                        }
                        aria-invalid={Boolean(errors.requiredService)}
                        className={inputBase}
                      >
                        <option value="">Select a service...</option>
                        {SERVICE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.requiredService ? (
                        <p className="mt-1 text-xs text-[#f24e1e]">
                          {errors.requiredService}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="estimatedBudget"
                        className="block text-xs font-semibold tracking-wide text-[#171717] uppercase"
                      >
                        Estimated Budget <span className="text-[#f24e1e]">*</span>
                      </label>
                      <select
                        id="estimatedBudget"
                        name="estimatedBudget"
                        required
                        value={values.estimatedBudget}
                        onChange={(e) =>
                          setValues((prev) => ({
                            ...prev,
                            estimatedBudget: e.target.value,
                          }))
                        }
                        aria-invalid={Boolean(errors.estimatedBudget)}
                        className={inputBase}
                      >
                        <option value="">Select budget range...</option>
                        {BUDGET_OPTIONS.map((budget) => (
                          <option key={budget} value={budget}>
                            {budget}
                          </option>
                        ))}
                      </select>
                      {errors.estimatedBudget ? (
                        <p className="mt-1 text-xs text-[#f24e1e]">
                          {errors.estimatedBudget}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="existingWebsite"
                        className="block text-xs font-semibold tracking-wide text-[#171717] uppercase"
                      >
                        Existing Website{" "}
                        <span className="font-normal text-[#59544e] normal-case">
                          (optional)
                        </span>
                      </label>
                      <input
                        id="existingWebsite"
                        name="existingWebsite"
                        type="url"
                        placeholder="https://yourwebsite.com"
                        value={values.existingWebsite}
                        onChange={(e) =>
                          setValues((prev) => ({
                            ...prev,
                            existingWebsite: e.target.value,
                          }))
                        }
                        aria-invalid={Boolean(errors.existingWebsite)}
                        className={inputBase}
                      />
                      {errors.existingWebsite ? (
                        <p className="mt-1 text-xs text-[#f24e1e]">
                          {errors.existingWebsite}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="projectDescription"
                      className="block text-xs font-semibold tracking-wide text-[#171717] uppercase"
                    >
                      Project Description <span className="text-[#f24e1e]">*</span>
                    </label>
                    <textarea
                      id="projectDescription"
                      name="projectDescription"
                      rows={4}
                      required
                      placeholder="Tell us about your business, what you'd like to improve or launch, and any key timeline goals..."
                      value={values.projectDescription}
                      onChange={(e) =>
                        setValues((prev) => ({
                          ...prev,
                          projectDescription: e.target.value,
                        }))
                      }
                      aria-invalid={Boolean(errors.projectDescription)}
                      className={inputBase}
                    />
                    {errors.projectDescription ? (
                      <p className="mt-1 text-xs text-[#f24e1e]">
                        {errors.projectDescription}
                      </p>
                    ) : null}
                  </div>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#f24e1e] px-7 py-3.5 text-sm font-semibold text-[#f7f5f0] transition-colors hover:bg-[#ff633e] disabled:cursor-not-allowed disabled:opacity-65"
                    >
                      {status === "submitting" ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>Sending Enquiry...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" aria-hidden="true" />
                          <span>Submit Project Enquiry</span>
                        </>
                      )}
                    </button>

                    <a
                      href={buildWhatsAppSummary()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#171717]/80 hover:text-[#f24e1e]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#f24e1e]" />
                      <span>Or send directly via WhatsApp</span>
                    </a>
                  </div>
                </form>
              )}
              </div>
            </ScrollDriftBlock>
          </div>
        </div>
      </div>
    </section>
  );
}

export function EnquiryFormWithSearchParams() {
  const searchParams = useSearchParams();
  const service = searchParams.get("service") ?? undefined;
  const pkg = searchParams.get("package") ?? undefined;
  const ref = searchParams.get("ref") ?? undefined;

  return (
    <EnquiryForm
      key={`${service ?? ""}|${pkg ?? ""}|${ref ?? ""}`}
      initialService={service}
      initialPackage={pkg}
      initialRef={ref}
    />
  );
}
