import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { PortalWorkspace } from "@/components/PortalWorkspace";
import { auth } from "@/lib/auth";
import { listEnquiriesForPortal, listPaymentsForPortal } from "@/lib/db";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Client Portal",
  description:
    "View and track your Nirman Studio website briefs, enquiries, and project milestones.",
  path: "/portal",
  noIndex: true,
});

export const dynamic = "force-dynamic";

export default async function PortalPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user) {
    redirect("/sign-in?redirect=/portal");
  }

  const [{ isAdmin, enquiries }, payments] = await Promise.all([
    listEnquiriesForPortal({
      id: session.user.id,
      email: session.user.email,
      role: session.user.role,
    }),
    listPaymentsForPortal({
      email: session.user.email,
      role: session.user.role,
    }),
  ]);

  return (
    <PortalWorkspace
      user={{
        id: session.user.id,
        name: session.user.name,
        email: session.user.email,
        companyName: session.user.companyName,
        role: session.user.role,
      }}
      isAdmin={isAdmin}
      initialEnquiries={enquiries}
      initialPayments={payments}
    />
  );
}
