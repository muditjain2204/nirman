import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { AuthFormCard } from "@/components/AuthFormCard";
import { auth, getConfiguredAuthProviders } from "@/lib/auth";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Client Sign In",
  description:
    "Sign in to the Nirman Studio Client Portal to track project briefs, enquiry status, and deliverables.",
  path: "/sign-in",
  noIndex: true,
});

export default async function SignInPage({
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
      mode="sign-in"
      redirectTo={redirectTo}
      configuredProviders={getConfiguredAuthProviders()}
    />
  );
}
