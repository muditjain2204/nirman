import Link from "next/link";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "Read how Nirman Studio collects, secures, and uses enquiry, client portal, and Razorpay checkout details responsibly on nirmanstudio.app.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Privacy Policy", path: "/privacy-policy" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <section className="bg-[#f7f5f0] py-16 text-[#171717] lg:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <span className="font-mono text-xs tracking-[0.14em] text-[#f24e1e] uppercase">
          Legal · {siteConfig.name}
        </span>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-4 text-sm text-[#59544e]">
          Effective date: 2026 · Domain: {siteConfig.domain}
        </p>

        <div className="mt-10 space-y-8 border-t border-[#171717]/12 pt-8 text-base leading-relaxed text-[#171717]/85">
          <div>
            <h2 className="text-xl font-semibold text-[#171717]">
              1. Information You Share
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#59544e]">
              When you submit a project enquiry on {siteConfig.domain}, we collect only the
              information you provide—such as your name, business name, email address,
              WhatsApp number, industry, service selection, budget range, and project
              overview.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-[#171717]">
              2. How We Use Information
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#59544e]">
              Enquiry details are used solely to review your requirements, prepare project
              scopes or estimates, and communicate with you regarding potential or active
              engagements. We never sell or rent your contact details to third parties.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-[#171717]">
              3. Confidentiality &amp; Agency Partnerships
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#59544e]">
              Project briefs, brand guidelines, and white-label partner assets shared with{" "}
              {siteConfig.name} are handled confidentially.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-[#171717]">4. Contact</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#59544e]">
              For questions or data removal requests, write to{" "}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="font-medium text-[#f24e1e] underline"
              >
                {siteConfig.contact.email}
              </a>{" "}
              or reach us via our{" "}
              <Link href="/contact" className="font-medium text-[#f24e1e] underline">
                Contact page
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
