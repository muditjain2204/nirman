import { headers } from "next/headers";
import { CustomBuildWorkspace } from "@/components/custom-build/CustomBuildWorkspace";
import type { QuotationProjectType } from "@/data/custom-build-catalog";
import { auth } from "@/lib/auth";
import { isAdminAccount, listCustomBuildFeatures } from "@/lib/db";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = buildPageMetadata({
  title: "Custom Build & Dynamic Pricing Calculator (INR)",
  description:
    "Build your own custom Website, Mobile App, or Combined digital scope feature by feature with transparent INR estimates, interactive UI previews, and instant PDF quotations.",
  path: "/custom-build",
});

export default async function CustomBuildPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const [{ type }, reqHeaders] = await Promise.all([searchParams, headers()]);

  let isAdmin = false;
  try {
    const session = await auth.api.getSession({ headers: reqHeaders });
    if (session?.user && isAdminAccount(session.user)) {
      isAdmin = true;
    }
  } catch {
    isAdmin = false;
  }

  const result = await listCustomBuildFeatures({ includeInactive: false });
  const initialProjectType: QuotationProjectType =
    type === "mobile_app" || type === "combined" ? type : "website";

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Pricing", path: "/pricing" },
    { name: "Custom Build Calculator", path: "/custom-build" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <CustomBuildWorkspace
        initialFeatures={result.features}
        isAdmin={isAdmin}
        initialProjectType={initialProjectType}
        dataSource={result.source}
      />
    </>
  );
}
