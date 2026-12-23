import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import type { PreviewKey } from "@/data/custom-build-catalog";
import {
  deleteCustomBuildFeature,
  isAdminAccount,
  updateCustomBuildFeature,
} from "@/lib/db";
import { sanitizePositiveInt } from "@/lib/custom-build-pricing";

const VALID_PREVIEW_KEYS: ReadonlySet<string> = new Set([
  "web-homepage",
  "web-listing",
  "web-detail",
  "web-cart",
  "web-checkout",
  "web-profile",
  "web-admin",
  "web-inventory",
  "web-orders",
  "web-customers",
  "web-analytics",
  "web-coupons",
  "web-seo",
  "web-marketing",
  "web-marketplace",
  "app-splash",
  "app-homepage",
  "app-listing",
  "app-detail",
  "app-cart",
  "app-checkout",
  "app-payment",
  "app-profile",
  "app-tracking",
  "app-notifications",
  "app-admin",
  "app-advanced",
  "app-deploy",
]);

function isSafeImageUrl(url: string | null | undefined): boolean {
  if (!url) return true;
  if (url.startsWith("/")) return true;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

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

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const patch: Parameters<typeof updateCustomBuildFeature>[1] = {};
  if (typeof body.name === "string" && body.name.trim()) {
    patch.name = body.name.trim().slice(0, 120);
  }
  if (typeof body.description === "string" && body.description.trim()) {
    patch.description = body.description.trim().slice(0, 500);
  }
  if (typeof body.categoryId === "string" && body.categoryId.trim()) {
    patch.categoryId = body.categoryId.trim().slice(0, 64);
  }
  if (typeof body.categoryName === "string" && body.categoryName.trim()) {
    patch.categoryName = body.categoryName.trim().slice(0, 100);
  }
  if (body.minPrice !== undefined) {
    patch.minPrice = sanitizePositiveInt(body.minPrice, 0);
  }
  if (body.maxPrice !== undefined) {
    patch.maxPrice = sanitizePositiveInt(body.maxPrice, 0);
  }
  if (body.defaultPrice !== undefined) {
    patch.defaultPrice = sanitizePositiveInt(body.defaultPrice, 0);
  }
  if (
    patch.minPrice !== undefined &&
    patch.maxPrice !== undefined &&
    patch.maxPrice < patch.minPrice
  ) {
    return NextResponse.json(
      { ok: false, error: "Max price must be greater than or equal to min price." },
      { status: 400 }
    );
  }
  if (body.isOpenEnded !== undefined) patch.isOpenEnded = Boolean(body.isOpenEnded);
  if (body.isOptional !== undefined) patch.isOptional = Boolean(body.isOptional);
  if (body.isActive !== undefined) patch.isActive = Boolean(body.isActive);
  if (body.sortOrder !== undefined) patch.sortOrder = sanitizePositiveInt(body.sortOrder, 0);
  if (body.imageUrl !== undefined) {
    const cleanUrl =
      typeof body.imageUrl === "string" && body.imageUrl.trim().length > 0
        ? body.imageUrl.trim().slice(0, 500)
        : null;
    if (!isSafeImageUrl(cleanUrl)) {
      return NextResponse.json(
        { ok: false, error: "Image URL must be relative or http(s)." },
        { status: 400 }
      );
    }
    patch.imageUrl = cleanUrl;
  }
  if (typeof body.previewKey === "string" && VALID_PREVIEW_KEYS.has(body.previewKey)) {
    patch.previewKey = body.previewKey as PreviewKey;
  }
  if (body.sharedGroup !== undefined) {
    patch.sharedGroup =
      typeof body.sharedGroup === "string" && body.sharedGroup.trim()
        ? body.sharedGroup.trim().slice(0, 64)
        : null;
  }

  const { id } = await context.params;
  try {
    const updated = await updateCustomBuildFeature(id, patch);
    if (!updated) {
      return NextResponse.json(
        { ok: false, error: "Feature not found." },
        { status: 404 }
      );
    }
    return NextResponse.json({ ok: true, feature: updated }, { status: 200 });
  } catch (err) {
    console.error("Failed to update custom build feature:", err);
    return NextResponse.json(
      { ok: false, error: "Database unavailable or failed to update feature." },
      { status: 503 }
    );
  }
}

export async function DELETE(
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

  const { id } = await context.params;
  try {
    const removed = await deleteCustomBuildFeature(id);
    if (!removed) {
      return NextResponse.json(
        { ok: false, error: "Feature not found." },
        { status: 404 }
      );
    }
    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err) {
    console.error("Failed to delete custom build feature:", err);
    return NextResponse.json(
      { ok: false, error: "Database unavailable or failed to delete feature." },
      { status: 503 }
    );
  }
}
