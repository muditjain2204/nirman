import { NextRequest, NextResponse } from "next/server";
import { markPaymentFailed, markPaymentVerified } from "@/lib/db";
import { verifyRazorpayWebhookSignature } from "@/lib/razorpay";

interface RazorpayWebhookBody {
  event?: string;
  payload?: {
    payment?: {
      entity?: {
        id?: string;
        order_id?: string;
      };
    };
  };
}

export async function POST(request: NextRequest) {
  const rawBody = await request.text();
  const signature = request.headers.get("x-razorpay-signature") ?? "";

  if (!verifyRazorpayWebhookSignature({ rawBody, signature })) {
    return NextResponse.json(
      { ok: false, error: "Invalid webhook signature." },
      { status: 400 }
    );
  }

  let parsed: RazorpayWebhookBody;
  try {
    parsed = JSON.parse(rawBody) as RazorpayWebhookBody;
  } catch {
    return NextResponse.json({ ok: false, error: "Malformed JSON." }, { status: 400 });
  }

  const paymentEntity = parsed.payload?.payment?.entity;
  const orderId = paymentEntity?.order_id;
  const paymentId = paymentEntity?.id;

  if (orderId && paymentId) {
    if (parsed.event === "payment.captured" || parsed.event === "order.paid") {
      await markPaymentVerified({
        razorpayOrderId: orderId,
        razorpayPaymentId: paymentId,
        razorpaySignature: null,
      });
    } else if (parsed.event === "payment.failed") {
      await markPaymentFailed(orderId, paymentId);
    }
  }

  return NextResponse.json({ ok: true }, { status: 200 });
}
