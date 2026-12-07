import Link from "next/link";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Terms & Conditions",
  description:
    "Review Nirman Studio project scope guidelines, milestone ownership terms, portfolio showcase disclosures, and client engagement policies.",
  path: "/terms",
});

export default function TermsPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Terms & Conditions", path: "/terms" },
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
          Terms &amp; Conditions
        </h1>
        <p className="mt-4 text-sm text-[#59544e]">
          Effective date: 2026 · Domain: {siteConfig.domain}
        </p>

        <div className="mt-10 space-y-8 border-t border-[#171717]/12 pt-8 text-base leading-relaxed text-[#171717]/85">
          <div>
            <h2 className="text-xl font-semibold text-[#171717]">
              1. Proposals &amp; Scope
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#59544e]">
              Every project begins with a written scope document outlining deliverables,
              estimated timeline, included revision rounds, and agreed fees. Indicative
              starting prices shown on the website are adjusted according to exact project
              complexity.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-[#171717]">
              2. Ownership of Delivered Work
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#59544e]">
              Upon full payment of agreed project milestones, clients receive full rights
              and ownership over the custom website deliverables and brand creative assets
              produced for their engagement.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-[#171717]">
              3. Portfolio Showcase Notice
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#59544e]">
              Portfolio entries represent shipped websites, landing pages, software
              platforms, and AI applications built to demonstrate studio capability
              and visual engineering direction.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-[#171717]">4. Enquiries</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#59544e]">
              Questions regarding project terms can be directed to{" "}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="font-medium text-[#f24e1e] underline"
              >
                {siteConfig.contact.email}
              </a>{" "}
              or via{" "}
              <Link href="/contact" className="font-medium text-[#f24e1e] underline">
                our contact page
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
