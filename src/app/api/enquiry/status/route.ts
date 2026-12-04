import { NextRequest, NextResponse } from "next/server";
import { getEnquiryTrackingByReference } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const ref = request.nextUrl.searchParams.get("ref")?.trim() ?? "";

  if (!/^NS-[A-Z0-9-]{4,24}$/i.test(ref)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid Reference ID (e.g. NS-XXXXXX)." },
      { status: 400 }
    );
  }

  try {
    const snapshot = await getEnquiryTrackingByReference(ref);
    if (!snapshot) {
      return NextResponse.json(
        { ok: false, error: "No enquiry found for that Reference ID." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { ok: true, tracking: snapshot },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("Failed to fetch enquiry status:", error);
    return NextResponse.json(
      { ok: false, error: "Unable to check enquiry status right now." },
      { status: 500 }
    );
  }
}
