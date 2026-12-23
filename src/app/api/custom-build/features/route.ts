import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import type { BuilderProjectType, PreviewKey } from "@/data/custom-build-catalog";
import {
  createCustomBuildFeature,
  isAdminAccount,
  listCustomBuildFeatures,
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

export async function GET(request: NextRequest) {
  const includeInactiveParam =
    request.nextUrl.searchParams.get("includeInactive") === "true";

  let includeInactive = false;
  if (includeInactiveParam) {
    const session = await auth.api.getSession({ headers: request.headers });
    if (session?.user && isAdminAccount(session.user)) {
      includeInactive = true;
    }
  }

  const result = await listCustomBuildFeatures({ includeInactive });
  const websiteCount = result.features.filter((f) => f.projectType === "website").length;
  const mobileAppCount = result.features.filter(
    (f) => f.projectType === "mobile_app"
  ).length;

  return NextResponse.json(
    {
      ok: true,
      source: result.source,
      counts: {
        total: result.features.length,
        website: websiteCount,
        mobileApp: mobileAppCount,
      },
      features: result.features,
    },
    { status: 200 }
  );
}

export async function POST(request: NextRequest) {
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

  const projectType: BuilderProjectType | null =
    body.projectType === "website" || body.projectType === "mobile_app"
      ? body.projectType
      : null;
  const name = typeof body.name === "string" ? body.name.trim().slice(0, 120) : "";
  const description =
    typeof body.description === "string" ? body.description.trim().slice(0, 500) : "";
  const categoryId =
    typeof body.categoryId === "string" ? body.categoryId.trim().slice(0, 64) : "";
  const categoryName =
    typeof body.categoryName === "string" ? body.categoryName.trim().slice(0, 100) : "";
  const minPrice = sanitizePositiveInt(body.minPrice, -1);
  const maxPrice = sanitizePositiveInt(body.maxPrice, -1);
  const defaultPrice = sanitizePositiveInt(body.defaultPrice, -1);
  const previewKey =
    typeof body.previewKey === "string" && VALID_PREVIEW_KEYS.has(body.previewKey)
      ? (body.previewKey as PreviewKey)
      : projectType === "mobile_app"
        ? "app-homepage"
        : "web-homepage";
  const imageUrl =
    typeof body.imageUrl === "string" && body.imageUrl.trim().length > 0
      ? body.imageUrl.trim().slice(0, 500)
      : null;

  if (!projectType || !name || !description || !categoryId || !categoryName) {
    return NextResponse.json(
      { ok: false, error: "Missing required feature fields." },
      { status: 400 }
    );
  }
  if (minPrice < 0 || maxPrice < minPrice || defaultPrice < 0) {
    return NextResponse.json(
      { ok: false, error: "Invalid INR pricing range values." },
      { status: 400 }
    );
  }
  if (!isSafeImageUrl(imageUrl)) {
    return NextResponse.json(
      { ok: false, error: "Image URL must be relative or http(s)." },
      { status: 400 }
    );
  }

  try {
    const feature = await createCustomBuildFeature({
      projectType,
      categoryId,
      categoryName,
      name,
      description,
      minPrice,
      maxPrice,
      defaultPrice,
      isOpenEnded: Boolean(body.isOpenEnded),
      imageUrl,
      previewKey,
      isOptional: Boolean(body.isOptional),
      isActive: body.isActive === undefined ? true : Boolean(body.isActive),
      sortOrder: sanitizePositiveInt(body.sortOrder, 500),
      sharedGroup:
        typeof body.sharedGroup === "string" && body.sharedGroup.trim()
          ? body.sharedGroup.trim().slice(0, 64)
          : null,
    });
    return NextResponse.json({ ok: true, feature }, { status: 201 });
  } catch (err) {
    console.error("Failed to create custom build feature:", err);
    return NextResponse.json(
      { ok: false, error: "Database unavailable or failed to save feature." },
      { status: 503 }
    );
  }
}
