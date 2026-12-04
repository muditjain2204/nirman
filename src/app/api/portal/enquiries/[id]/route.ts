import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import {
  type EnquiryStatus,
  isAdminAccount,
  replyToEnquiry,
  updateEnquiryStatus,
} from "@/lib/db";
import { sendOwnerReplyEmail } from "@/lib/mailer";

const ALLOWED_STATUSES: ReadonlySet<EnquiryStatus> = new Set([
  "new",
  "in_review",
  "quoted",
  "active",
  "completed",
]);

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await auth.api.getSession({ headers: request.headers });
  if (!session?.user) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  if (!isAdminAccount(session.user)) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  let body: { status?: unknown; replyText?: unknown };
  try {
    body = (await request.json()) as { status?: unknown; replyText?: unknown };
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const { id } = await context.params;
  const replyText =
    typeof body.replyText === "string" ? body.replyText.trim().slice(0, 3000) : "";

  if (replyText.length > 0) {
    const updated = await replyToEnquiry(id, replyText);
    if (!updated) {
      return NextResponse.json(
        { ok: false, error: "Enquiry not found." },
        { status: 404 }
      );
    }

    const emailResult = await sendOwnerReplyEmail({
      referenceId: updated.referenceId,
      clientEmail: updated.email,
      clientName: updated.fullName,
      businessName: updated.businessName,
      replyText,
    });

    return NextResponse.json(
      { ok: true, enquiry: updated, emailed: emailResult.sent },
      { status: 200 }
    );
  }

  const status = typeof body.status === "string" ? body.status : "";
  if (!ALLOWED_STATUSES.has(status as EnquiryStatus)) {
    return NextResponse.json(
      { ok: false, error: "Invalid status value." },
      { status: 400 }
    );
  }

  const updated = await updateEnquiryStatus(id, status as EnquiryStatus);
  if (!updated) {
    return NextResponse.json(
      { ok: false, error: "Enquiry not found." },
      { status: 404 }
    );
  }

  return NextResponse.json({ ok: true, enquiry: updated }, { status: 200 });
}
