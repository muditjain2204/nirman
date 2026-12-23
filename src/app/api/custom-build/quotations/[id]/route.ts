import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import type { QuotationStatus } from "@/data/custom-build-catalog";
import { isAdminAccount, updateCustomQuotationStatus } from "@/lib/db";

const ALLOWED_STATUSES: ReadonlySet<QuotationStatus> = new Set([
  "draft",
  "sent",
  "negotiation",
  "approved",
  "rejected",
  "converted_to_project",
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
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const status = typeof body.status === "string" ? body.status : "";
  if (!ALLOWED_STATUSES.has(status as QuotationStatus)) {
    return NextResponse.json(
      { ok: false, error: "Invalid quotation status." },
      { status: 400 }
    );
  }

  const { id } = await context.params;
  try {
    const updated = await updateCustomQuotationStatus(id, status as QuotationStatus);
    if (!updated) {
      return NextResponse.json(
        { ok: false, error: "Quotation not found." },
        { status: 404 }
      );
    }
    return NextResponse.json({ ok: true, quotation: updated }, { status: 200 });
  } catch (err) {
    console.error("Failed to update quotation status:", err);
    return NextResponse.json(
      { ok: false, error: "Database unavailable." },
      { status: 503 }
    );
  }
}
