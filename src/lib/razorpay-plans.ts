export type RazorpayPaymentMode = "booking" | "full";

export interface CheckoutPlanConfig {
  slug: string;
  name: string;
  bookingAmountInr: number;
  bookingLabel: string;
  fullAmountInr: number | null;
  fullLabel: string | null;
  summary: string;
}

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
    bookingLabel: "₹5,000 Discovery & Architecture Deposit",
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
  paymentMode: RazorpayPaymentMode
): {
  plan: CheckoutPlanConfig;
  amountInr: number;
  amountPaise: number;
  modeLabel: string;
} | null {
  const plan = RAZORPAY_CHECKOUT_PLANS.find((item) => item.slug === packageSlug);
  if (!plan) return null;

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
