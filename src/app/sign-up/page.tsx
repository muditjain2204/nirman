import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { AuthFormCard } from "@/components/AuthFormCard";
import { auth, getConfiguredAuthProviders } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Get Started — Create Account",
  description:
    "Get started with Nirman Studio — sign up to track your website briefs and project milestones.",
};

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
