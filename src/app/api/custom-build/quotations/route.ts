import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import type {
  QuotationProjectType,
  QuotationStatus,
} from "@/data/custom-build-catalog";
import {
  insertCustomQuotation,
  isAdminAccount,
  listCustomBuildFeatures,
  listCustomQuotationsForUser,
} from "@/lib/db";
import {
  type AdditionalChargeLine,
  buildQuotationPlainText,
  calculateQuotation,
  type CustomFeatureLine,
  sanitizePositiveInt,
} from "@/lib/custom-build-pricing";
import { sendCustomQuotationNotification } from "@/lib/mailer";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function generateQuotationRef(): string {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  const rand = crypto.randomUUID().slice(0, 4).toUpperCase();
  return `NS-Q-${stamp}-${rand}`;
}

export async function GET(request: NextRequest) {
  const session = await auth.api.getSession({ headers: request.headers });
  if (!session?.user) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const result = await listCustomQuotationsForUser(session.user);
    return NextResponse.json(
      { ok: true, isAdmin: result.isAdmin, quotations: result.quotations },
      { status: 200 }
    );
  } catch (err) {
    console.error("Failed to list custom quotations:", err);
    return NextResponse.json(
      { ok: false, error: "Database unavailable." },
      { status: 503 }
    );
  }
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const session = await auth.api.getSession({ headers: request.headers });
  const isAdmin = Boolean(session?.user && isAdminAccount(session.user));

  const clientName =
    typeof body.clientName === "string" ? body.clientName.trim().slice(0, 120) : "";
  const businessName =
    typeof body.businessName === "string" ? body.businessName.trim().slice(0, 140) : "";
  const phone = typeof body.phone === "string" ? body.phone.trim().slice(0, 30) : "";
  const whatsapp =
    typeof body.whatsapp === "string" ? body.whatsapp.trim().slice(0, 30) : "";
  const clientEmail =
    typeof body.clientEmail === "string"
      ? body.clientEmail.trim().toLowerCase().slice(0, 160)
      : "";
  const businessCategory =
    typeof body.businessCategory === "string"
      ? body.businessCategory.trim().slice(0, 100)
      : "";
  const specialRequirements =
    typeof body.specialRequirements === "string"
      ? body.specialRequirements.trim().slice(0, 2000)
      : "";
  const approxBudget =
    typeof body.approxBudget === "string" ? body.approxBudget.trim().slice(0, 80) : "";
  const preferredTimeline =
    typeof body.preferredTimeline === "string"
      ? body.preferredTimeline.trim().slice(0, 80)
      : "";

  const projectType: QuotationProjectType | null =
    body.projectType === "website" ||
    body.projectType === "mobile_app" ||
    body.projectType === "combined"
      ? body.projectType
      : null;

  if (!projectType) {
    return NextResponse.json(
      { ok: false, error: "Please select a valid project type." },
      { status: 400 }
    );
  }
  if (!clientName || !businessName || !phone || !whatsapp || !businessCategory) {
    return NextResponse.json(
      { ok: false, error: "Please fill all required client and business fields." },
      { status: 400 }
    );
  }
  if (!EMAIL_RE.test(clientEmail)) {
    return NextResponse.json(
      { ok: false, error: "Please provide a valid email address." },
      { status: 400 }
    );
  }
  if (phone.replace(/\D/g, "").length < 8 || whatsapp.replace(/\D/g, "").length < 8) {
    return NextResponse.json(
      { ok: false, error: "Please provide valid phone and WhatsApp numbers." },
      { status: 400 }
    );
  }

  const selectedFeatureIds = Array.isArray(body.selectedFeatureIds)
    ? body.selectedFeatureIds
        .filter((item): item is string => typeof item === "string")
        .slice(0, 250)
    : [];

  // Security boundary: ONLY authenticated admins may override feature prices,
  // add custom priced features, add charges, or apply discounts.
  let priceOverrides: Record<string, number> = {};
  let customFeatures: CustomFeatureLine[] = [];
  let additionalCharges: AdditionalChargeLine[] = [];
  let discountInr = 0;
  let discountLabel: string | null = null;
  let status: QuotationStatus = "sent";

  if (isAdmin) {
    if (body.priceOverrides && typeof body.priceOverrides === "object") {
      const next: Record<string, number> = {};
      for (const [k, v] of Object.entries(body.priceOverrides as Record<string, unknown>)) {
        const parsed = sanitizePositiveInt(v, -1);
        if (parsed >= 0 && parsed <= 10_000_000) {
          next[k] = parsed;
        }
      }
      priceOverrides = next;
    }

    if (Array.isArray(body.customFeatures)) {
      customFeatures = body.customFeatures
        .slice(0, 40)
        .map((row, idx): CustomFeatureLine | null => {
          if (!row || typeof row !== "object") return null;
          const obj = row as Record<string, unknown>;
          const name = typeof obj.name === "string" ? obj.name.trim().slice(0, 120) : "";
          const category =
            typeof obj.category === "string" && obj.category.trim()
              ? obj.category.trim().slice(0, 80)
              : "Custom";
          const rowProjectType: QuotationProjectType =
            obj.projectType === "website" ||
            obj.projectType === "mobile_app" ||
            obj.projectType === "combined"
              ? obj.projectType
              : projectType;
          const priceInr = sanitizePositiveInt(obj.priceInr, -1);
          if (!name || priceInr < 0 || priceInr > 10_000_000) return null;
          return {
            id: typeof obj.id === "string" ? obj.id.slice(0, 64) : `custom-${idx}`,
            name,
            category,
            priceInr,
            projectType: rowProjectType,
          };
        })
        .filter((x): x is CustomFeatureLine => x !== null);
    }

    if (Array.isArray(body.additionalCharges)) {
      additionalCharges = body.additionalCharges
        .slice(0, 20)
        .map((row, idx): AdditionalChargeLine | null => {
          if (!row || typeof row !== "object") return null;
          const obj = row as Record<string, unknown>;
          const label = typeof obj.label === "string" ? obj.label.trim().slice(0, 120) : "";
          const amountInr = sanitizePositiveInt(obj.amountInr, -1);
          if (!label || amountInr < 0 || amountInr > 10_000_000) return null;
          return {
            id: typeof obj.id === "string" ? obj.id.slice(0, 64) : `charge-${idx}`,
            label,
            amountInr,
          };
        })
        .filter((x): x is AdditionalChargeLine => x !== null);
    }

    discountInr = sanitizePositiveInt(body.discountInr, 0);
    if (typeof body.discountLabel === "string" && body.discountLabel.trim()) {
      discountLabel = body.discountLabel.trim().slice(0, 100);
    }
    if (body.status === "draft" || body.status === "sent") {
      status = body.status;
    }
  }

  const { features } = await listCustomBuildFeatures({ includeInactive: false });
  const calc = calculateQuotation({
    projectType,
    catalogue: features,
    selectedFeatureIds,
    priceOverrides,
    customFeatures,
    additionalCharges,
    discountInr,
  });

  if (calc.selectedCount === 0) {
    return NextResponse.json(
      { ok: false, error: "Select at least one feature before submitting a quotation." },
      { status: 400 }
    );
  }

  const referenceId = generateQuotationRef();
  const projectTypeLabel =
    projectType === "combined"
      ? "Combined Website + Mobile App"
      : projectType === "website"
        ? "Custom Website Development"
        : "Custom Mobile Application";

  try {
    const saved = await insertCustomQuotation({
      referenceId,
      userId: session?.user?.id ?? null,
      clientName,
      businessName,
      phone,
      whatsapp,
      clientEmail,
      businessCategory,
      projectType,
      specialRequirements,
      approxBudget,
      preferredTimeline,
      selectedItems: calc.items,
      customFeatures,
      additionalCharges,
      websiteSubtotalInr: calc.websiteSubtotalInr,
      mobileSubtotalInr: calc.mobileSubtotalInr,
      sharedDeductionInr: calc.sharedDeductionInr,
      developmentSubtotalInr: calc.developmentSubtotalInr,
      customFeaturesTotalInr: calc.customFeaturesTotalInr,
      additionalChargesTotalInr: calc.additionalChargesTotalInr,
      discountInr: calc.discountInr,
      discountLabel,
      finalTotalInr: calc.finalTotalInr,
      status,
      createdByAdmin: isAdmin,
    });

    const plainSummary = buildQuotationPlainText({
      referenceId,
      projectType,
      clientName,
      businessName,
      calc,
      customFeatures,
      additionalCharges,
      discountLabel: discountLabel ?? undefined,
    });

    const emailResult = await sendCustomQuotationNotification({
      referenceId,
      clientName,
      businessName,
      clientEmail,
      phone,
      whatsapp,
      businessCategory,
      projectTypeLabel,
      approxBudget,
      preferredTimeline,
      specialRequirements,
      selectedCount: calc.selectedCount,
      developmentSubtotalInr: calc.developmentSubtotalInr,
      sharedDeductionInr: calc.sharedDeductionInr,
      discountInr: calc.discountInr,
      finalTotalInr: calc.finalTotalInr,
      plainSummary,
    });

    return NextResponse.json(
      {
        ok: true,
        referenceId: saved.referenceId,
        quotation: saved,
        emailed: emailResult.sent,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Failed to persist custom quotation:", err);
    return NextResponse.json(
      { ok: false, error: "Could not save quotation right now. Please retry or use WhatsApp." },
      { status: 503 }
    );
  }
}
