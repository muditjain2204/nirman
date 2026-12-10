export type RazorpayPaymentMode = "booking" | "full";

export interface CheckoutPlanConfig {
  slug: string;
  name: string;
  bookingAmountInr: number;
  bookingLabel: string;
  allowsCustomAmount?: boolean;
  fullAmountInr: number | null;
  fullLabel: string | null;
  summary: string;
}

export const MIN_CUSTOM_PAYMENT_INR = 1;
export const MAX_CUSTOM_PAYMENT_INR = 10_000_000;

/**
 * Shared package payment schedule (amounts validated server-side before creating Razorpay orders).
 */
export const RAZORPAY_CHECKOUT_PLANS: CheckoutPlanConfig[] = [
  {
    slug: "starter-website",
    name: "Starter Website",
    bookingAmountInr: 2500,
    bookingLabel: "₹2,500 Booking Advance",
    fullAmountInr: 10000,
    fullLabel: "₹10,000 Full Starter Pack",
    summary: "1–3 pages + Instagram & Facebook launch kit",
  },
  {
    slug: "business-website",
    name: "Business Website",
    bookingAmountInr: 5000,
    bookingLabel: "₹5,000 Kickoff Deposit",
    fullAmountInr: 25000,
    fullLabel: "₹25,000 Base Business Pack",
    summary: "5–8 custom pages + payment, shipping & SEO integrations",
  },
  {
    slug: "custom-digital-experience",
    name: "Custom Build",
    bookingAmountInr: 5000,
    bookingLabel: "Custom amount (min ₹5,000 recommended)",
    allowsCustomAmount: true,
    fullAmountInr: null,
    fullLabel: null,
    summary: "Credited 100% toward your bespoke proposal build",
  },
  {
    slug: "growth-3-month-extension",
    name: "3-Month Growth Offer",
    bookingAmountInr: 5000,
    bookingLabel: "₹5,000 Campaign Kickoff Deposit",
    fullAmountInr: 25000,
    fullLabel: "₹25,000 Full Business + 3-Month Offer",
    summary: "3 months of marketing for 2-month price + 3 months free updates",
  },
];

export function resolvePlanPaymentAmount(
  packageSlug: string,
  paymentMode: RazorpayPaymentMode,
  customAmountInr?: number
): {
  plan: CheckoutPlanConfig;
  amountInr: number;
  amountPaise: number;
  modeLabel: string;
} | null {
  const plan = RAZORPAY_CHECKOUT_PLANS.find((item) => item.slug === packageSlug);
  if (!plan) return null;

  if (plan.allowsCustomAmount) {
    if (customAmountInr !== undefined) {
      if (
        !Number.isFinite(customAmountInr) ||
        !Number.isInteger(customAmountInr) ||
        customAmountInr < MIN_CUSTOM_PAYMENT_INR ||
        customAmountInr > MAX_CUSTOM_PAYMENT_INR
      ) {
        return null;
      }
      return {
        plan,
        amountInr: customAmountInr,
        amountPaise: customAmountInr * 100,
        modeLabel: `₹${customAmountInr.toLocaleString("en-IN")} Custom Proposal Payment`,
      };
    }

    return {
      plan,
      amountInr: plan.bookingAmountInr,
      amountPaise: plan.bookingAmountInr * 100,
      modeLabel: plan.bookingLabel,
    };
  }

  if (paymentMode === "full" && plan.fullAmountInr && plan.fullLabel) {
    return {
      plan,
      amountInr: plan.fullAmountInr,
      amountPaise: plan.fullAmountInr * 100,
      modeLabel: plan.fullLabel,
    };
  }

  return {
    plan,
    amountInr: plan.bookingAmountInr,
    amountPaise: plan.bookingAmountInr * 100,
    modeLabel: plan.bookingLabel,
  };
}
