import { NextRequest, NextResponse } from "next/server";
import { markPaymentFailed, markPaymentVerified } from "@/lib/db";
import { sendPaymentConfirmationEmail } from "@/lib/mailer";
import { verifyRazorpayPaymentSignature } from "@/lib/razorpay";

export async function POST(request: NextRequest) {
  let body: {
    razorpay_order_id?: unknown;
    razorpay_payment_id?: unknown;
    razorpay_signature?: unknown;
  };

  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid verification payload." },
      { status: 400 }
    );
  }

  const orderId =
    typeof body.razorpay_order_id === "string"
      ? body.razorpay_order_id.trim()
      : "";
  const paymentId =
    typeof body.razorpay_payment_id === "string"
      ? body.razorpay_payment_id.trim()
      : "";
  const signature =
    typeof body.razorpay_signature === "string"
      ? body.razorpay_signature.trim()
      : "";

  if (!orderId || !paymentId || !signature) {
    return NextResponse.json(
      { ok: false, error: "Missing Razorpay payment confirmation fields." },
      { status: 400 }
    );
  }

  const isValid = verifyRazorpayPaymentSignature({
    orderId,
    paymentId,
    signature,
  });

  if (!isValid) {
    await markPaymentFailed(orderId, paymentId).catch(() => undefined);
    return NextResponse.json(
      { ok: false, error: "Razorpay signature verification failed." },
      { status: 400 }
    );
  }

  const updated = await markPaymentVerified({
    razorpayOrderId: orderId,
    razorpayPaymentId: paymentId,
    razorpaySignature: signature,
  });

  if (!updated) {
    return NextResponse.json(
      { ok: false, error: "Order record not found." },
      { status: 404 }
    );
  }

  await sendPaymentConfirmationEmail({
    receipt: updated.receipt,
    razorpayOrderId: updated.razorpayOrderId,
    razorpayPaymentId: paymentId,
    packageName: updated.packageName,
    paymentType: updated.paymentType,
    amountInr: Math.round(updated.amountPaise / 100),
    customerName: updated.customerName,
    customerEmail: updated.customerEmail,
    customerWhatsapp: updated.customerWhatsapp,
  });

  return NextResponse.json({ ok: true, payment: updated }, { status: 200 });
}
