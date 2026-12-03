import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { AuthFormCard } from "@/components/AuthFormCard";
import { auth, getConfiguredAuthProviders } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Client Sign In",
  description:
    "Sign in to the Nirman Studio Client Portal to track project briefs, enquiry status, and deliverables.",
};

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
