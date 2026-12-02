import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import {
  type EnquiryStatus,
  isAdminAccount,
  updateEnquiryStatus,
} from "@/lib/db";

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

  let body: { status?: unknown };
  try {
    body = (await request.json()) as { status?: unknown };
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const status = typeof body.status === "string" ? body.status : "";
  if (!ALLOWED_STATUSES.has(status as EnquiryStatus)) {
    return NextResponse.json(
      { ok: false, error: "Invalid status value." },
      { status: 400 }
    );
  }

  const { id } = await context.params;
  const updated = await updateEnquiryStatus(id, status as EnquiryStatus);
  if (!updated) {
    return NextResponse.json(
      { ok: false, error: "Enquiry not found." },
      { status: 404 }
    );
  }

  return NextResponse.json({ ok: true, enquiry: updated }, { status: 200 });
}
