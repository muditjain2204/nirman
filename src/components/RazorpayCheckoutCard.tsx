"use client";

import { FormEvent, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  RAZORPAY_CHECKOUT_PLANS,
  type RazorpayPaymentMode,
  resolvePlanPaymentAmount,
} from "@/lib/razorpay-plans";
import type { PaymentRecord } from "@/lib/db";

interface RazorpayHandlerResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

interface RazorpayCheckoutOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  prefill?: {
    name?: string;
    email?: string;
    contact?: string;
  };
  theme?: {
    color?: string;
  };
  modal?: {
    ondismiss?: () => void;
  };
  handler: (response: RazorpayHandlerResponse) => void;
}

interface RazorpayWindow extends Window {
  Razorpay?: new (options: RazorpayCheckoutOptions) => {
    open: () => void;
  };
}

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    const win = window as RazorpayWindow;
    if (win.Razorpay) {
      resolve(true);
      return;
    }

    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
    );
    if (existing) {
      existing.addEventListener("load", () => resolve(Boolean(win.Razorpay)));
      existing.addEventListener("error", () => resolve(false));
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

interface RazorpayCheckoutCardProps {
  initialPackageSlug?: string;
  initialName?: string;
  initialEmail?: string;
}

export function RazorpayCheckoutCard({
  initialPackageSlug = "starter-website",
  initialName = "",
  initialEmail = "",
}: RazorpayCheckoutCardProps) {
  const validInitialSlug = RAZORPAY_CHECKOUT_PLANS.some(
    (p) => p.slug === initialPackageSlug
  )
    ? initialPackageSlug
    : "starter-website";

  const [packageSlug, setPackageSlug] = useState(validInitialSlug);
  const [paymentMode, setPaymentMode] = useState<RazorpayPaymentMode>("booking");
  const [customAmountInput, setCustomAmountInput] = useState("");
  const [customerName, setCustomerName] = useState(initialName);
  const [customerEmail, setCustomerEmail] = useState(initialEmail);
  const [customerWhatsapp, setCustomerWhatsapp] = useState("");
  const [processing, setProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [verifiedPayment, setVerifiedPayment] = useState<PaymentRecord | null>(
    null
  );

  const selectedPlan = useMemo(
    () =>
      RAZORPAY_CHECKOUT_PLANS.find((p) => p.slug === packageSlug) ??
      RAZORPAY_CHECKOUT_PLANS[0],
    [packageSlug]
  );

  const parsedCustomAmount = useMemo(() => {
    const trimmed = customAmountInput.trim();
    if (!trimmed) return undefined;
    const n = Number(trimmed);
    return Number.isInteger(n) && n >= 1 ? n : null;
  }, [customAmountInput]);

  const selectedResolution = useMemo(
    () =>
      resolvePlanPaymentAmount(
        packageSlug,
        paymentMode,
        selectedPlan.allowsCustomAmount ? (parsedCustomAmount ?? undefined) : undefined
      ) ?? resolvePlanPaymentAmount("starter-website", "booking")!,
    [packageSlug, paymentMode, selectedPlan.allowsCustomAmount, parsedCustomAmount]
  );

  const hasValidPayableAmount =
    !selectedPlan.allowsCustomAmount ||
    (parsedCustomAmount !== undefined && parsedCustomAmount !== null);

  const handleCheckout = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);

    if (selectedPlan.allowsCustomAmount && !hasValidPayableAmount) {
      setErrorMessage("Please enter the amount in INR you want to pay (minimum ₹1).");
      return;
    }

    setProcessing(true);

    try {
      const sdkLoaded = await loadRazorpayScript();
      const win = window as RazorpayWindow;
      if (!sdkLoaded || !win.Razorpay) {
        setErrorMessage(
          "Could not load Razorpay Checkout script. Please check your connection and try again."
        );
        setProcessing(false);
        return;
      }

      const orderRes = await fetch("/api/razorpay/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          packageSlug,
          paymentMode,
          customAmountInr: selectedPlan.allowsCustomAmount
            ? parsedCustomAmount
            : undefined,
          customerName,
          customerEmail,
          customerWhatsapp,
        }),
      });

      const orderData = (await orderRes.json()) as {
        ok?: boolean;
        error?: string;
        keyId?: string;
        orderId?: string;
        amount?: number;
        currency?: string;
        packageName?: string;
        paymentType?: string;
      };

      if (!orderRes.ok || !orderData.ok || !orderData.orderId || !orderData.keyId) {
        setErrorMessage(
          orderData.error || "Unable to initiate Razorpay payment right now."
        );
        setProcessing(false);
        return;
      }

      const checkout = new win.Razorpay({
        key: orderData.keyId,
        amount: orderData.amount ?? selectedResolution.amountPaise,
        currency: orderData.currency ?? "INR",
        name: siteConfig.name,
        description: `${orderData.packageName ?? selectedResolution.plan.name} — ${
          orderData.paymentType ?? selectedResolution.modeLabel
        }`,
        order_id: orderData.orderId,
        prefill: {
          name: customerName.trim(),
          email: customerEmail.trim(),
          contact: customerWhatsapp.trim(),
        },
        theme: {
          color: "#f24e1e",
        },
        modal: {
          ondismiss: () => {
            setProcessing(false);
          },
        },
        handler: async (response) => {
          try {
            const verifyRes = await fetch("/api/razorpay/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(response),
            });
            const verifyData = (await verifyRes.json()) as {
              ok?: boolean;
              error?: string;
              payment?: PaymentRecord;
            };
            if (!verifyRes.ok || !verifyData.ok || !verifyData.payment) {
              setErrorMessage(
                verifyData.error ||
                  "Payment completed, but verification could not finish automatically. Contact us with your Payment ID."
              );
              return;
            }
            setVerifiedPayment(verifyData.payment);
          } catch {
            setErrorMessage("Network issue while verifying payment.");
          } finally {
            setProcessing(false);
          }
        },
      });

      checkout.open();
    } catch {
      setErrorMessage("Unexpected error starting checkout. Please try again.");
      setProcessing(false);
    }
  };

  if (verifiedPayment) {
    return (
      <div className="rounded-[24px] border border-[#32AFFF]/45 bg-white p-6 text-[#111111] shadow-[0_24px_60px_-16px_rgba(50,175,255,0.28)] sm:p-8">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/12 text-emerald-600">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="mt-4 font-mono text-xs tracking-[0.14em] text-emerald-600 uppercase">
          Payment Confirmed · Razorpay Verified
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#111111] sm:text-3xl">
          ₹{Math.round(verifiedPayment.amountPaise / 100).toLocaleString("en-IN")}{" "}
          Received for {verifiedPayment.packageName}
        </h2>
        <p className="mt-2 text-sm text-[#57534e]">
          A confirmation receipt has been emailed to{" "}
          <span className="font-medium text-[#111111]">{verifiedPayment.customerEmail}</span>.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-3 rounded-2xl border border-[#171717]/10 bg-[#f7f6f2] p-5 font-mono text-xs sm:grid-cols-2">
          <div>
            <span className="text-[#6b655e]">Receipt ID</span>
            <p className="mt-1 font-medium text-[#111111]">{verifiedPayment.receipt}</p>
          </div>
          <div>
            <span className="text-[#6b655e]">Razorpay Payment ID</span>
            <p className="mt-1 font-medium text-[#f24e1e]">{verifiedPayment.razorpayPaymentId}</p>
          </div>
          <div>
            <span className="text-[#6b655e]">Razorpay Order ID</span>
            <p className="mt-1 font-medium text-[#111111]">{verifiedPayment.razorpayOrderId}</p>
          </div>
          <div>
            <span className="text-[#6b655e]">Plan Selection</span>
            <p className="mt-1 font-medium text-[#111111]">{verifiedPayment.paymentType}</p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/portal"
            className="btn-orange-electric inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold"
          >
            <span>Open Client Portal</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => setVerifiedPayment(null)}
            className="rounded-full border border-[#171717]/15 px-5 py-2.5 text-xs font-medium text-[#111111] transition-colors hover:border-[#32AFFF]"
          >
            Make Another Payment
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[24px] border border-[#32AFFF]/40 bg-white p-5 text-[#111111] shadow-[0_24px_60px_-16px_rgba(50,175,255,0.28),0_10px_28px_-12px_rgba(0,0,0,0.45)] sm:p-7">
      <div className="border-b border-[#171717]/10 pb-3.5">
        <h2 className="text-xl font-semibold tracking-tight text-[#111111] sm:text-2xl">
          Book &amp; Pay Online (INR)
        </h2>
      </div>

      {errorMessage ? (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#f24e1e]/35 bg-[#f24e1e]/8 px-4 py-2.5 text-xs leading-relaxed text-[#111111]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#f24e1e]" />
          <span>{errorMessage}</span>
        </div>
      ) : null}

      <form onSubmit={handleCheckout} className="mt-4 space-y-3.5">
        <div>
          <label
            htmlFor="rzp-package"
            className="block font-mono text-[11px] tracking-[0.12em] text-[#57534e] uppercase"
          >
            Select Package *
          </label>
          <select
            id="rzp-package"
            value={packageSlug}
            onChange={(e) => {
              const nextSlug = e.target.value;
              setPackageSlug(nextSlug);
              const nextPlan = RAZORPAY_CHECKOUT_PLANS.find((p) => p.slug === nextSlug);
              if (nextPlan && !nextPlan.fullAmountInr) {
                setPaymentMode("booking");
              }
            }}
            className="mt-1.5 w-full rounded-xl border border-[#171717]/15 bg-[#faf9f6] px-4 py-2.5 text-base sm:text-sm font-medium text-[#111111] transition-colors focus:border-[#32AFFF] focus:bg-white focus:outline-none"
          >
            {RAZORPAY_CHECKOUT_PLANS.map((plan) => (
              <option key={plan.slug} value={plan.slug}>
                {plan.name} — {plan.summary}
              </option>
            ))}
          </select>
        </div>

        {/* Payment Type Selector */}
        <div>
          <span className="block font-mono text-[11px] tracking-[0.12em] text-[#57534e] uppercase">
            Payment Option
          </span>
          <div className="mt-1.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {selectedPlan.allowsCustomAmount ? (
              <div className="relative rounded-xl border border-[#f24e1e] bg-[#fff5f2] p-3.5 text-left shadow-[0_6px_16px_-10px_rgba(242,78,30,0.45)]">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="rzp-custom-amount"
                    className="font-mono text-[10px] tracking-[0.12em] text-[#f24e1e] uppercase"
                  >
                    Custom Amount (INR)
                  </label>
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#f24e1e] text-white">
                    <Check className="h-2.5 w-2.5" aria-hidden="true" />
                  </span>
                </div>
                <div className="mt-1.5 flex items-center rounded-lg border border-[#171717]/15 bg-white px-3 py-1.5 transition-colors focus-within:border-[#32AFFF]">
                  <span className="mr-1.5 text-base font-bold text-[#111111]">₹</span>
                  <input
                    id="rzp-custom-amount"
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    value={customAmountInput}
                    onChange={(e) =>
                      setCustomAmountInput(e.target.value.replace(/[^\d]/g, ""))
                    }
                    placeholder="min 5000"
                    className="w-full bg-transparent text-base font-bold text-[#111111] placeholder:font-medium placeholder:text-[#78716c]/75 focus:outline-none"
                  />
                </div>
                <p className="mt-1.5 text-xs text-[#57534e]">
                  Pay any custom amount (e.g. ₹100 or min ₹5,000 recommended)
                </p>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setPaymentMode("booking")}
                className={`relative rounded-xl border p-3.5 text-left transition-all ${
                  paymentMode === "booking"
                    ? "border-[#f24e1e] bg-[#fff5f2] shadow-[0_6px_16px_-10px_rgba(242,78,30,0.45)]"
                    : "border-[#171717]/12 bg-[#faf9f6] hover:border-[#32AFFF]/60"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] tracking-[0.12em] text-[#f24e1e] uppercase">
                    Booking Advance
                  </span>
                  {paymentMode === "booking" ? (
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#f24e1e] text-white">
                      <Check className="h-2.5 w-2.5" aria-hidden="true" />
                    </span>
                  ) : null}
                </div>
                <p className="mt-0.5 text-base font-bold text-[#111111]">
                  ₹{selectedResolution.plan.bookingAmountInr.toLocaleString("en-IN")}
                </p>
                <p className="mt-0.5 text-xs text-[#57534e]">
                  {selectedResolution.plan.bookingLabel}
                </p>
              </button>
            )}

            {selectedResolution.plan.fullAmountInr &&
            selectedResolution.plan.fullLabel ? (
              <button
                type="button"
                onClick={() => setPaymentMode("full")}
                className={`relative rounded-xl border p-3.5 text-left transition-all ${
                  paymentMode === "full"
                    ? "border-[#f24e1e] bg-[#fff5f2] shadow-[0_6px_16px_-10px_rgba(242,78,30,0.45)]"
                    : "border-[#171717]/12 bg-[#faf9f6] hover:border-[#32AFFF]/60"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] tracking-[0.12em] text-[#f24e1e] uppercase">
                    Full Package
                  </span>
                  {paymentMode === "full" ? (
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#f24e1e] text-white">
                      <Check className="h-2.5 w-2.5" aria-hidden="true" />
                    </span>
                  ) : null}
                </div>
                <p className="mt-0.5 text-base font-bold text-[#111111]">
                  ₹{selectedResolution.plan.fullAmountInr.toLocaleString("en-IN")}
                </p>
                <p className="mt-0.5 text-xs text-[#57534e]">
                  {selectedResolution.plan.fullLabel}
                </p>
              </button>
            ) : (
              <div className="flex flex-col justify-center rounded-xl border border-dashed border-[#171717]/15 bg-[#faf9f6] p-3.5 text-xs text-[#57534e]">
                <span className="font-mono text-[10px] tracking-[0.12em] text-[#f24e1e] uppercase">
                  Custom Milestone
                </span>
                <p className="mt-1">
                  Remaining balance is billed per agreed milestone after scope review.
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="rzp-name"
              className="block font-mono text-[11px] tracking-[0.12em] text-[#57534e] uppercase"
            >
              Full Name *
            </label>
            <input
              id="rzp-name"
              type="text"
              required
              minLength={2}
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Aarav Sharma"
              className="mt-1.5 w-full rounded-xl border border-[#171717]/15 bg-[#faf9f6] px-4 py-2.5 text-base sm:text-sm text-[#111111] placeholder:text-[#78716c] transition-colors focus:border-[#32AFFF] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="rzp-email"
              className="block font-mono text-[11px] tracking-[0.12em] text-[#57534e] uppercase"
            >
              Receipt Email *
            </label>
            <input
              id="rzp-email"
              type="email"
              required
              value={customerEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
              placeholder="you@company.com"
              className="mt-1.5 w-full rounded-xl border border-[#171717]/15 bg-[#faf9f6] px-4 py-2.5 text-base sm:text-sm text-[#111111] placeholder:text-[#78716c] transition-colors focus:border-[#32AFFF] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="rzp-whatsapp"
            className="block font-mono text-[11px] tracking-[0.12em] text-[#57534e] uppercase"
          >
            WhatsApp / Phone (Optional)
          </label>
          <input
            id="rzp-whatsapp"
            type="tel"
            value={customerWhatsapp}
            onChange={(e) => setCustomerWhatsapp(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="mt-1.5 w-full rounded-xl border border-[#171717]/15 bg-[#faf9f6] px-4 py-2.5 text-base sm:text-sm text-[#111111] placeholder:text-[#78716c] transition-colors focus:border-[#32AFFF] focus:bg-white focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={processing}
          className="btn-orange-electric inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60"
        >
          {processing ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Opening Razorpay Checkout...</span>
            </>
          ) : (
            <>
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>
                {selectedPlan.allowsCustomAmount && !hasValidPayableAmount
                  ? "Enter Amount to Pay via Razorpay"
                  : `Pay ₹${selectedResolution.amountInr.toLocaleString("en-IN")} via Razorpay`}
              </span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
