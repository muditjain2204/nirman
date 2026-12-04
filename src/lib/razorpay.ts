import crypto from "crypto";
import Razorpay from "razorpay";
export {
  RAZORPAY_CHECKOUT_PLANS,
  resolvePlanPaymentAmount,
  type CheckoutPlanConfig,
  type RazorpayPaymentMode,
} from "@/lib/razorpay-plans";

export function getRazorpayCredentials(): {
  keyId: string;
  keySecret: string;
} | null {
  const keyId =
    process.env.RAZORPAY_KEY_ID ?? process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID ?? "";
  const keySecret = process.env.RAZORPAY_KEY_SECRET ?? "";
  if (!keyId || !keySecret) return null;
  return { keyId: keyId.trim(), keySecret: keySecret.trim() };
}

export function getRazorpayClient(): { client: Razorpay; keyId: string } | null {
  const creds = getRazorpayCredentials();
  if (!creds) return null;

  return {
    keyId: creds.keyId,
    client: new Razorpay({
      key_id: creds.keyId,
      key_secret: creds.keySecret,
    }),
  };
}

function constantTimeHexEqual(expectedHex: string, actualHex: string): boolean {
  const a = Buffer.from(expectedHex, "utf8");
  const b = Buffer.from(actualHex, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function verifyRazorpayPaymentSignature(input: {
  orderId: string;
  paymentId: string;
  signature: string;
}): boolean {
  const creds = getRazorpayCredentials();
  if (!creds) return false;

  const expected = crypto
    .createHmac("sha256", creds.keySecret)
    .update(`${input.orderId}|${input.paymentId}`)
    .digest("hex");

  return constantTimeHexEqual(expected, input.signature.trim());
}

export function verifyRazorpayWebhookSignature(input: {
  rawBody: string;
  signature: string;
}): boolean {
  const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET ?? "";
  if (!webhookSecret || !input.signature) return false;

  const expected = crypto
    .createHmac("sha256", webhookSecret.trim())
    .update(input.rawBody)
    .digest("hex");

  return constantTimeHexEqual(expected, input.signature.trim());
}
