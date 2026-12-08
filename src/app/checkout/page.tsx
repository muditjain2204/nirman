import { headers } from "next/headers";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { RazorpayCheckoutCard } from "@/components/RazorpayCheckoutCard";
import { SectionPill } from "@/components/SectionPill";
import { siteConfig } from "@/config/site";
import { auth } from "@/lib/auth";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Book & Pay Online",
  description: `Book your website or social campaign package securely online with Razorpay for ${siteConfig.name}.`,
  path: "/checkout",
  noIndex: true,
});

export const dynamic = "force-dynamic";

const CHECKOUT_PAYMENT_METHODS = [
  "Pay via UPI",
  "Debit / Credit Card",
  "NetBanking",
];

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
    <section className="editorial-grid-lines relative overflow-hidden bg-[#130c08] pt-5 pb-10 text-[#f7f5f0] lg:pt-7 lg:pb-12">
      {/* Subtle electric-blue atmospheric accent matching hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[360px] w-[520px] rounded-full bg-[#32AFFF]/14 blur-[120px]"
      />
      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <Link
          href="/#pricing"
          className="inline-flex items-center gap-2 font-mono text-xs text-[#a69f96] uppercase transition-colors hover:text-[#32AFFF]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Packages</span>
        </Link>

        <div className="mt-4 grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start lg:gap-10">
          <div className="lg:col-span-5 lg:pt-2">
            <SectionPill label="Razorpay Checkout" tone="dark" />
            <h1 className="mt-4 text-3xl leading-[1.03] font-semibold tracking-[-0.035em] sm:text-4xl lg:text-[3.1rem]">
              Lock in your{" "}
              <span className="text-[#ff633e]">project slot</span>{" "}
              <span className="text-[#32AFFF]">online.</span>
            </h1>

            <ul className="mt-6 space-y-3">
              {CHECKOUT_PAYMENT_METHODS.map((method) => (
                <li
                  key={method}
                  className="flex items-center gap-3 text-base font-medium text-[#32AFFF]"
                >
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 shrink-0 rounded-full bg-[#32AFFF] shadow-[0_0_10px_#32AFFF]"
                  />
                  <span>{method}</span>
                </li>
              ))}
            </ul>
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
