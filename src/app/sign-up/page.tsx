import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { AuthFormCard } from "@/components/AuthFormCard";
import { auth, getConfiguredAuthProviders } from "@/lib/auth";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Create Client Account",
  description:
    "Get started with Nirman Studio — create a client portal account to track website briefs and project milestones.",
  path: "/sign-up",
  noIndex: true,
});

export default async function SignUpPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string }>;
}) {
  const params = await searchParams;
  const redirectTo =
    typeof params.redirect === "string" && params.redirect.startsWith("/")
      ? params.redirect
      : "/portal";

  const session = await auth.api.getSession({ headers: await headers() });
  if (session?.user) {
    redirect(redirectTo);
  }

  return (
    <AuthFormCard
      mode="sign-up"
      redirectTo={redirectTo}
      configuredProviders={getConfiguredAuthProviders()}
    />
  );
}
