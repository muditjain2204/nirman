import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { AdminCustomBuildConsole } from "@/components/custom-build/AdminCustomBuildConsole";
import { auth } from "@/lib/auth";
import {
  isAdminAccount,
  listCustomBuildFeatures,
  listCustomQuotationsForUser,
} from "@/lib/db";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = buildPageMetadata({
  title: "Custom Build Admin Console",
  description: "Admin-only feature catalogue and quotation management console.",
  path: "/portal/custom-build",
  noIndex: true,
});

export default async function PortalCustomBuildPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user) {
    redirect("/sign-in?redirect=/portal/custom-build");
  }
  if (!isAdminAccount(session.user)) {
    redirect("/portal");
  }

  const [featuresResult, quotationsResult] = await Promise.all([
    listCustomBuildFeatures({ includeInactive: true }),
    listCustomQuotationsForUser(session.user).catch(() => ({
      isAdmin: true,
      quotations: [],
    })),
  ]);

  return (
    <AdminCustomBuildConsole
      initialFeatures={featuresResult.features}
      initialQuotations={quotationsResult.quotations}
    />
  );
}
