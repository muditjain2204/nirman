"use client";

import { FormEvent, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  CreditCard,
  Loader2,
  Lock,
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
  const [customerName, setCustomerName] = useState(initialName);
  const [customerEmail, setCustomerEmail] = useState(initialEmail);
  const [customerWhatsapp, setCustomerWhatsapp] = useState("");
  const [processing, setProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [verifiedPayment, setVerifiedPayment] = useState<PaymentRecord | null>(
    null
  );

  const selectedResolution = useMemo(
    () =>
      resolvePlanPaymentAmount(packageSlug, paymentMode) ??
      resolvePlanPaymentAmount("starter-website", "booking")!,
    [packageSlug, paymentMode]
  );

  const handleCheckout = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);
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
      <div className="rounded-[24px] border border-emerald-500/35 bg-[#1a110c] p-7 text-[#f7f5f0] sm:p-9">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="mt-4 font-mono text-xs tracking-[0.14em] text-emerald-400 uppercase">
          Payment Confirmed · Razorpay Verified
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
          ₹{Math.round(verifiedPayment.amountPaise / 100).toLocaleString("en-IN")}{" "}
          Received for {verifiedPayment.packageName}
        </h2>
        <p className="mt-2 text-sm text-[#a69f96]">
          A confirmation receipt has been emailed to{" "}
          <span className="text-[#f7f5f0]">{verifiedPayment.customerEmail}</span>.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-3 rounded-2xl border border-white/10 bg-[#130c08] p-5 font-mono text-xs sm:grid-cols-2">
          <div>
            <span className="text-[#a69f96]">Receipt ID</span>
            <p className="mt-1 text-[#f7f5f0]">{verifiedPayment.receipt}</p>
          </div>
          <div>
            <span className="text-[#a69f96]">Razorpay Payment ID</span>
            <p className="mt-1 text-[#ff633e]">{verifiedPayment.razorpayPaymentId}</p>
          </div>
          <div>
            <span className="text-[#a69f96]">Razorpay Order ID</span>
            <p className="mt-1 text-[#f7f5f0]">{verifiedPayment.razorpayOrderId}</p>
          </div>
          <div>
            <span className="text-[#a69f96]">Plan Selection</span>
            <p className="mt-1 text-[#f7f5f0]">{verifiedPayment.paymentType}</p>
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
            className="rounded-full border border-white/15 px-5 py-2.5 text-xs font-medium text-[#f7f5f0] hover:border-[#ff633e]"
          >
            Make Another Payment
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[24px] border border-white/12 bg-[#1a110c] p-7 text-[#f7f5f0] sm:p-9">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.14em] text-[#ff633e] uppercase">
            <CreditCard className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Razorpay Secure Checkout</span>
          </span>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-tight">
            Book &amp; Pay Online (INR)
          </h2>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#130c08] px-3 py-1 font-mono text-[11px] text-[#a69f96]">
          <Lock className="h-3 w-3 text-emerald-400" aria-hidden="true" />
          <span>UPI · Cards · NetBanking</span>
        </span>
      </div>

      {errorMessage ? (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#ff633e]/40 bg-[#ff633e]/12 px-4 py-3 text-xs leading-relaxed text-[#f7f5f0]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#ff633e]" />
          <span>{errorMessage}</span>
        </div>
      ) : null}

      <form onSubmit={handleCheckout} className="mt-6 space-y-5">
        <div>
          <label
            htmlFor="rzp-package"
            className="block font-mono text-[11px] tracking-[0.12em] text-[#a69f96] uppercase"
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
            className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#130c08] px-4 py-3 text-sm text-[#f7f5f0] focus:border-[#ff633e] focus:outline-none"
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
          <span className="block font-mono text-[11px] tracking-[0.12em] text-[#a69f96] uppercase">
            Payment Option
          </span>
          <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setPaymentMode("booking")}
              className={`rounded-xl border p-4 text-left transition-colors ${
                paymentMode === "booking"
                  ? "border-[#ff633e] bg-[#f24e1e]/15"
                  : "border-white/12 bg-[#130c08] hover:border-white/25"
              }`}
            >
              <span className="font-mono text-[10px] tracking-[0.12em] text-[#ff633e] uppercase">
                Booking Advance
              </span>
              <p className="mt-1 text-base font-semibold text-[#f7f5f0]">
                ₹{selectedResolution.plan.bookingAmountInr.toLocaleString("en-IN")}
              </p>
              <p className="mt-0.5 text-xs text-[#a69f96]">
                {selectedResolution.plan.bookingLabel}
              </p>
            </button>

            {selectedResolution.plan.fullAmountInr &&
            selectedResolution.plan.fullLabel ? (
              <button
                type="button"
                onClick={() => setPaymentMode("full")}
                className={`rounded-xl border p-4 text-left transition-colors ${
                  paymentMode === "full"
                    ? "border-[#ff633e] bg-[#f24e1e]/15"
                    : "border-white/12 bg-[#130c08] hover:border-white/25"
                }`}
              >
                <span className="font-mono text-[10px] tracking-[0.12em] text-[#ff633e] uppercase">
                  Full Package
                </span>
                <p className="mt-1 text-base font-semibold text-[#f7f5f0]">
                  ₹{selectedResolution.plan.fullAmountInr.toLocaleString("en-IN")}
                </p>
                <p className="mt-0.5 text-xs text-[#a69f96]">
                  {selectedResolution.plan.fullLabel}
                </p>
              </button>
            ) : (
              <div className="flex flex-col justify-center rounded-xl border border-dashed border-white/12 bg-[#130c08]/60 p-4 text-xs text-[#a69f96]">
                <span className="font-mono text-[10px] tracking-[0.12em] text-[#ff633e] uppercase">
                  Custom Milestone
                </span>
                <p className="mt-1">
                  Remaining balance is billed per agreed milestone after scope review.
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="rzp-name"
              className="block font-mono text-[11px] tracking-[0.12em] text-[#a69f96] uppercase"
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
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#130c08] px-4 py-3 text-sm text-[#f7f5f0] placeholder:text-[#a69f96]/50 focus:border-[#ff633e] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="rzp-email"
              className="block font-mono text-[11px] tracking-[0.12em] text-[#a69f96] uppercase"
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
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#130c08] px-4 py-3 text-sm text-[#f7f5f0] placeholder:text-[#a69f96]/50 focus:border-[#ff633e] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="rzp-whatsapp"
            className="block font-mono text-[11px] tracking-[0.12em] text-[#a69f96] uppercase"
          >
            WhatsApp / Phone (Optional)
          </label>
          <input
            id="rzp-whatsapp"
            type="tel"
            value={customerWhatsapp}
            onChange={(e) => setCustomerWhatsapp(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#130c08] px-4 py-3 text-sm text-[#f7f5f0] placeholder:text-[#a69f96]/50 focus:border-[#ff633e] focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={processing}
          className="btn-orange-electric inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60"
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
                Pay ₹{selectedResolution.amountInr.toLocaleString("en-IN")} via Razorpay
              </span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
