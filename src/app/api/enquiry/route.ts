import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { insertEnquiry } from "@/lib/db";
import { sendEnquiryNotification } from "@/lib/mailer";

interface EnquiryPayload {
  fullName?: unknown;
  businessName?: unknown;
  email?: unknown;
  whatsapp?: unknown;
  industry?: unknown;
  requiredService?: unknown;
  estimatedBudget?: unknown;
  projectDescription?: unknown;
  existingWebsite?: unknown;
  honeypot?: unknown;
  formLoadedAt?: unknown;
}

function asTrimmedString(value: unknown, maxLen = 400): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  let body: EnquiryPayload;
  try {
    body = (await request.json()) as EnquiryPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Honeypot spam guard (must stay empty)
  const honeypot = asTrimmedString(body.honeypot, 100);
  if (honeypot.length > 0) {
    return NextResponse.json({ ok: true, referenceId: "NS-ACCEPTED" }, { status: 200 });
  }

  // Minimum human fill duration check (1.2 seconds)
  const formLoadedAt =
    typeof body.formLoadedAt === "number" ? body.formLoadedAt : Number(body.formLoadedAt);
  if (Number.isFinite(formLoadedAt) && Date.now() - formLoadedAt < 1200) {
    return NextResponse.json(
      { ok: false, error: "Please take a moment to review your details and resubmit." },
      { status: 429 }
    );
  }

  const fullName = asTrimmedString(body.fullName, 120);
  const businessName = asTrimmedString(body.businessName, 140);
  const email = asTrimmedString(body.email, 160);
  const whatsapp = asTrimmedString(body.whatsapp, 32);
  const industry = asTrimmedString(body.industry, 100);
  const requiredService = asTrimmedString(body.requiredService, 120);
  const estimatedBudget = asTrimmedString(body.estimatedBudget, 100);
  const projectDescription = asTrimmedString(body.projectDescription, 2500);
  const existingWebsite = asTrimmedString(body.existingWebsite, 300);

  const fieldErrors: Record<string, string> = {};
  if (fullName.length < 2) fieldErrors.fullName = "Please enter your full name.";
  if (businessName.length < 2)
    fieldErrors.businessName = "Please enter your business or brand name.";
  if (!EMAIL_RE.test(email)) fieldErrors.email = "Please enter a valid email address.";
  if (whatsapp.replace(/\D/g, "").length < 7)
    fieldErrors.whatsapp = "Please enter a valid WhatsApp number with country code.";
  if (!industry) fieldErrors.industry = "Please select your industry.";
  if (!requiredService)
    fieldErrors.requiredService = "Please select the service you need.";
  if (!estimatedBudget)
    fieldErrors.estimatedBudget = "Please select an estimated budget range.";
  if (projectDescription.length < 15)
    fieldErrors.projectDescription =
      "Please share a short overview of your project (at least 15 characters).";

  if (existingWebsite) {
    try {
      const normalized = existingWebsite.startsWith("http")
        ? existingWebsite
        : `https://${existingWebsite}`;
      new URL(normalized);
    } catch {
      fieldErrors.existingWebsite = "Please provide a valid website URL or leave blank.";
    }
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please fix the highlighted fields before submitting.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const referenceId = `NS-${Date.now().toString(36).toUpperCase()}`;
  const submission = {
    referenceId,
    submittedAt: new Date().toISOString(),
    fullName,
    businessName,
    email,
    whatsapp,
    industry,
    requiredService,
    estimatedBudget,
    projectDescription,
    existingWebsite: existingWebsite || null,
  };

  let sessionUserId: string | null = null;
  try {
    const session = await auth.api.getSession({ headers: request.headers });
    sessionUserId = session?.user?.id ?? null;
  } catch {
    sessionUserId = null;
  }

  let savedInDatabase = false;
  try {
    await insertEnquiry({
      referenceId,
      userId: sessionUserId,
      fullName,
      businessName,
      email,
      whatsapp,
      industry,
      requiredService,
      estimatedBudget,
      projectDescription,
      existingWebsite: existingWebsite || null,
    });
    savedInDatabase = true;
  } catch (error) {
    console.error("Failed to store enquiry in Neon Postgres:", error);
  }

  const emailResult = await sendEnquiryNotification(submission);

  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
  const webhookSecret = process.env.ENQUIRY_WEBHOOK_SECRET;

  if (webhookUrl) {
    try {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };
      if (webhookSecret) {
        headers["X-Webhook-Secret"] = webhookSecret;
      }

      const webhookResponse = await fetch(webhookUrl, {
        method: "POST",
        headers,
        body: JSON.stringify(submission),
        signal: AbortSignal.timeout(8000),
      });

      if (!webhookResponse.ok && !savedInDatabase && !emailResult.sent) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "We could not forward your enquiry automatically right now. Please use the WhatsApp shortcut below.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json(
        {
          ok: true,
          delivered: webhookResponse.ok || savedInDatabase || emailResult.sent,
          storedInDatabase: savedInDatabase,
          emailed: emailResult.sent,
          referenceId,
          message:
            "Thank you! Your project enquiry has been saved to Nirman Studio. We typically reply within one business day.",
        },
        { status: 201 }
      );
    } catch {
      if (!savedInDatabase && !emailResult.sent) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "Network issue delivering your enquiry. Please try again or reach us directly on WhatsApp.",
          },
          { status: 502 }
        );
      }
    }
  }

  if (!savedInDatabase && !emailResult.sent) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "We could not record your enquiry right now. Please try again or message us directly on WhatsApp.",
      },
      { status: 500 }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      delivered: savedInDatabase || emailResult.sent,
      storedInDatabase: savedInDatabase,
      emailed: emailResult.sent,
      referenceId,
      message:
        "Thank you! Your project enquiry has been saved to your Nirman Studio record. Track it anytime in the Client Portal or message us on WhatsApp.",
    },
    { status: 201 }
  );
}
