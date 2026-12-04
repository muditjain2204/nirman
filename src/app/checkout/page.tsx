import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { RazorpayCheckoutCard } from "@/components/RazorpayCheckoutCard";
import { SectionPill } from "@/components/SectionPill";
import { siteConfig } from "@/config/site";
import { auth } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Pay Online via Razorpay",
  description: `Book your website or social campaign package securely online with Razorpay for ${siteConfig.name}.`,
};

export const dynamic = "force-dynamic";

export default async function CheckoutPage({
  searchParams,
}: {
  searchParams: Promise<{ package?: string }>;
}) {
  const { package: packageSlug } = await searchParams;

  let sessionName = "";
  let sessionEmail = "";
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    sessionName = session?.user?.name ?? "";
    sessionEmail = session?.user?.email ?? "";
  } catch {
    sessionName = "";
    sessionEmail = "";
  }

  return (
    <section className="editorial-grid-lines min-h-[80vh] bg-[#130c08] py-14 text-[#f7f5f0] lg:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <Link
          href="/#pricing"
          className="inline-flex items-center gap-2 font-mono text-xs text-[#a69f96] uppercase transition-colors hover:text-[#ff633e]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Packages</span>
        </Link>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <SectionPill label="Razorpay Checkout" tone="dark" />
            <h1 className="mt-5 text-4xl leading-[1.02] font-semibold tracking-[-0.035em] sm:text-5xl">
              Lock in your{" "}
              <span className="text-[#ff633e]">project slot online.</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#a69f96]">
              Pay via UPI, debit/credit card, or NetBanking powered by Razorpay. Every
              payment is cryptographically verified server-side, stored in Neon Postgres,
              and synced directly with your Nirman Studio Portal.
            </p>

            <div className="mt-8 space-y-3 rounded-2xl border border-white/10 bg-[#1a110c] p-5 text-xs text-[#a69f96]">
              <p className="flex items-center gap-2 font-semibold text-[#f7f5f0]">
                <ShieldCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                <span>256-Bit Verified Razorpay Checkout</span>
              </p>
              <p>
                After payment confirmation, an email receipt is dispatched to your inbox
                and your project moves straight into onboarding.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <RazorpayCheckoutCard
              initialPackageSlug={packageSlug}
              initialName={sessionName}
              initialEmail={sessionEmail}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
