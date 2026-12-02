"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { ScrollReveal } from "@/components/ScrollMotion";
import { SectionPill } from "@/components/SectionPill";

interface AuthFormCardProps {
  mode: "sign-in" | "sign-up";
  redirectTo?: string;
}

export function AuthFormCard({ mode, redirectTo = "/portal" }: AuthFormCardProps) {
  const router = useRouter();
  const isSignUp = mode === "sign-up";

  const [name, setName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const safeRedirect = redirectTo.startsWith("/") ? redirectTo : "/portal";

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);
    setSubmitting(true);

    try {
      if (isSignUp) {
        const result = await authClient.signUp.email({
          email: email.trim(),
          password,
          name: name.trim(),
          companyName: companyName.trim() || undefined,
          callbackURL: safeRedirect,
        });

        if (result.error) {
          setErrorMessage(
            result.error.message || "Could not create your account. Please check your details."
          );
          return;
        }
      } else {
        const result = await authClient.signIn.email({
          email: email.trim(),
          password,
          callbackURL: safeRedirect,
        });

        if (result.error) {
          setErrorMessage(
            result.error.message || "Invalid email or password. Please try again."
          );
          return;
        }
      }

      router.push(safeRedirect);
      router.refresh();
    } catch {
      setErrorMessage("Network error during authentication. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#130c08] py-16 text-[#f7f5f0] lg:py-24">
      <div
        aria-hidden="true"
        className="editorial-grid-lines pointer-events-none absolute inset-0 mx-auto max-w-[1440px] opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[320px] w-[620px] -translate-x-1/2 rounded-full bg-[#ff633e]/12 blur-[120px]"
      />

      <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-10">
        {/* Left Brand Context */}
        <div className="lg:col-span-6">
          <ScrollReveal yOffset={24}>
            <SectionPill label="Client & Studio Access" tone="dark" />
            <h1 className="mt-5 text-4xl leading-[1.02] font-semibold tracking-[-0.035em] sm:text-5xl">
              {isSignUp ? (
                <>
                  Create your Nirman{" "}
                  <span className="text-[#ff633e]">Client Portal</span> account.
                </>
              ) : (
                <>
                  Sign in to your{" "}
                  <span className="text-[#ff633e]">Nirman Portal.</span>
                </>
              )}
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#a69f96]">
              Track your submitted project briefs, follow status milestones in real time,
              and coordinate directly with Nirman Studio — backed by Better Auth and
              Neon Postgres.
            </p>

            <div className="mt-8 grid max-w-lg grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-[#1a110c] p-4">
                <span className="font-mono text-[10px] tracking-[0.14em] text-[#ff633e] uppercase">
                  Instant Sync
                </span>
                <p className="mt-1.5 text-sm font-medium text-[#f7f5f0]">
                  Project Brief History
                </p>
                <p className="mt-1 text-xs text-[#a69f96]">
                  Enquiries matching your email appear automatically inside your workspace.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#1a110c] p-4">
                <span className="font-mono text-[10px] tracking-[0.14em] text-[#ff633e] uppercase">
                  Edge-Cached Sessions
                </span>
                <p className="mt-1.5 text-sm font-medium text-[#f7f5f0]">
                  Zero-Lag Security
                </p>
                <p className="mt-1 text-xs text-[#a69f96]">
                  Signed cookie sessions keep page transitions responsive and smooth.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Right Form Card */}
        <div className="lg:col-span-6">
          <ScrollReveal yOffset={28} delay={0.08}>
            <div className="mx-auto max-w-lg rounded-[24px] border border-white/12 bg-[#1a110c] p-7 shadow-2xl sm:p-9">
              <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <h2 className="text-xl font-semibold tracking-tight text-[#f7f5f0]">
                    {isSignUp ? "Create Account" : "Welcome Back"}
                  </h2>
                  <p className="mt-0.5 text-xs text-[#a69f96]">
                    {isSignUp
                      ? "Use the email you use for project enquiries."
                      : "Enter your email and password to continue."}
                  </p>
                </div>
                <ShieldCheck className="h-5 w-5 text-[#ff633e]" aria-hidden="true" />
              </div>

              {errorMessage ? (
                <div
                  role="alert"
                  className="mb-5 flex items-start gap-2.5 rounded-xl border border-[#ff633e]/40 bg-[#ff633e]/12 px-4 py-3 text-xs leading-relaxed text-[#f7f5f0]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#ff633e]" />
                  <span>{errorMessage}</span>
                </div>
              ) : null}

              <form onSubmit={handleSubmit} className="space-y-4">
                {isSignUp ? (
                  <>
                    <div>
                      <label
                        htmlFor="auth-name"
                        className="mb-1.5 block font-mono text-[11px] tracking-[0.12em] text-[#a69f96] uppercase"
                      >
                        Full Name *
                      </label>
                      <input
                        id="auth-name"
                        type="text"
                        required
                        minLength={2}
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Aarav Sharma"
                        className="w-full rounded-xl border border-white/15 bg-[#130c08] px-4 py-3 text-sm text-[#f7f5f0] placeholder:text-[#a69f96]/50 focus:border-[#ff633e] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="auth-company"
                        className="mb-1.5 block font-mono text-[11px] tracking-[0.12em] text-[#a69f96] uppercase"
                      >
                        Business / Brand Name
                      </label>
                      <input
                        id="auth-company"
                        type="text"
                        autoComplete="organization"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="Kanak Fine Jewels (Optional)"
                        className="w-full rounded-xl border border-white/15 bg-[#130c08] px-4 py-3 text-sm text-[#f7f5f0] placeholder:text-[#a69f96]/50 focus:border-[#ff633e] focus:outline-none"
                      />
                    </div>
                  </>
                ) : null}

                <div>
                  <label
                    htmlFor="auth-email"
                    className="mb-1.5 block font-mono text-[11px] tracking-[0.12em] text-[#a69f96] uppercase"
                  >
                    Work Email *
                  </label>
                  <input
                    id="auth-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-white/15 bg-[#130c08] px-4 py-3 text-sm text-[#f7f5f0] placeholder:text-[#a69f96]/50 focus:border-[#ff633e] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="auth-password"
                    className="mb-1.5 block font-mono text-[11px] tracking-[0.12em] text-[#a69f96] uppercase"
                  >
                    Password *
                  </label>
                  <div className="relative">
                    <input
                      id="auth-password"
                      type={showPassword ? "text" : "password"}
                      required
                      minLength={8}
                      autoComplete={isSignUp ? "new-password" : "current-password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Minimum 8 characters"
                      className="w-full rounded-xl border border-white/15 bg-[#130c08] px-4 py-3 pr-11 text-sm text-[#f7f5f0] placeholder:text-[#a69f96]/50 focus:border-[#ff633e] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute top-1/2 right-3 -translate-y-1/2 p-1 text-[#a69f96] transition-colors hover:text-[#f7f5f0]"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#f24e1e] px-6 py-3.5 text-sm font-semibold text-[#f7f5f0] transition-colors hover:bg-[#ff633e] disabled:cursor-not-allowed disabled:opacity-65"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>{isSignUp ? "Creating Account..." : "Signing In..."}</span>
                    </>
                  ) : (
                    <>
                      <span>{isSignUp ? "Create Account & Enter Portal" : "Sign In"}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>

              <p className="mt-6 border-t border-white/10 pt-5 text-center text-xs text-[#a69f96]">
                {isSignUp ? (
                  <>
                    Already have an account?{" "}
                    <Link
                      href={`/sign-in${
                        safeRedirect !== "/portal"
                          ? `?redirect=${encodeURIComponent(safeRedirect)}`
                          : ""
                      }`}
                      className="font-semibold text-[#ff633e] hover:underline"
                    >
                      Sign in
                    </Link>
                  </>
                ) : (
                  <>
                    New client with Nirman Studio?{" "}
                    <Link
                      href={`/sign-up${
                        safeRedirect !== "/portal"
                          ? `?redirect=${encodeURIComponent(safeRedirect)}`
                          : ""
                      }`}
                      className="font-semibold text-[#ff633e] hover:underline"
                    >
                      Create an account
                    </Link>
                  </>
                )}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
