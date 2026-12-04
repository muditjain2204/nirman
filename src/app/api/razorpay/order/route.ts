import { NextRequest, NextResponse } from "next/server";
import { insertPaymentOrder } from "@/lib/db";
import {
  getRazorpayClient,
  type RazorpayPaymentMode,
  resolvePlanPaymentAmount,
} from "@/lib/razorpay";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  let body: {
    packageSlug?: unknown;
    paymentMode?: unknown;
    customerName?: unknown;
    customerEmail?: unknown;
    customerWhatsapp?: unknown;
  };

  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const packageSlug =
    typeof body.packageSlug === "string" ? body.packageSlug.trim() : "";
  const paymentMode: RazorpayPaymentMode =
    body.paymentMode === "full" ? "full" : "booking";
  const customerName =
    typeof body.customerName === "string" ? body.customerName.trim().slice(0, 120) : "";
  const customerEmail =
    typeof body.customerEmail === "string"
      ? body.customerEmail.trim().slice(0, 160)
      : "";
  const customerWhatsapp =
    typeof body.customerWhatsapp === "string"
      ? body.customerWhatsapp.trim().slice(0, 32)
      : "";

  if (customerName.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please enter your full name." },
      { status: 400 }
    );
  }

  if (!EMAIL_RE.test(customerEmail)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const resolved = resolvePlanPaymentAmount(packageSlug, paymentMode);
  if (!resolved) {
    return NextResponse.json(
      { ok: false, error: "Selected package could not be resolved." },
      { status: 400 }
    );
  }

  const rzp = getRazorpayClient();
  if (!rzp) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Razorpay API keys are not configured yet. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in your environment variables.",
      },
      { status: 503 }
    );
  }

  const receipt = `NS-PAY-${Date.now().toString(36).toUpperCase()}`;

  try {
    const order = await rzp.client.orders.create({
      amount: resolved.amountPaise,
      currency: "INR",
      receipt,
      notes: {
        packageSlug: resolved.plan.slug,
        packageName: resolved.plan.name,
        paymentType: resolved.modeLabel,
        customerName,
        customerEmail,
      },
    });

    await insertPaymentOrder({
      receipt,
      razorpayOrderId: order.id,
      packageSlug: resolved.plan.slug,
      packageName: resolved.plan.name,
      paymentType: resolved.modeLabel,
      amountPaise: resolved.amountPaise,
      currency: order.currency,
      customerName,
      customerEmail,
      customerWhatsapp: customerWhatsapp || null,
    });

    return NextResponse.json(
      {
        ok: true,
        keyId: rzp.keyId,
        orderId: order.id,
        amount: order.amount,
        currency: order.currency,
        receipt,
        packageName: resolved.plan.name,
        paymentType: resolved.modeLabel,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Failed to create Razorpay order:", error);
    return NextResponse.json(
      {
        ok: false,
        error:
          "Unable to initialize Razorpay order right now. Please verify your Razorpay keys or message us on WhatsApp.",
      },
      { status: 502 }
    );
  }
}
