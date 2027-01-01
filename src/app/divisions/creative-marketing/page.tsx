import { DivisionLandingPage } from "@/components/divisions/DivisionLandingPage";
import { CREATIVE_MARKETING_DIVISION } from "@/config/divisions/creative-marketing";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

const division = CREATIVE_MARKETING_DIVISION;

export const metadata = buildPageMetadata({
  title: division.seo.title,
  description: division.seo.description,
  path: `/divisions/${division.slug}`,
});

export default function CreativeMarketingDivisionPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Divisions", path: "/divisions" },
    { name: division.name, path: `/divisions/${division.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <DivisionLandingPage division={division} />
    </>
  );
}
