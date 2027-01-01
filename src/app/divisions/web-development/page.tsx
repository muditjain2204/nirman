import { DivisionLandingPage } from "@/components/divisions/DivisionLandingPage";
import { WEB_DEVELOPMENT_DIVISION } from "@/config/divisions/web-development";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

const division = WEB_DEVELOPMENT_DIVISION;

export const metadata = buildPageMetadata({
  title: division.seo.title,
  description: division.seo.description,
  path: `/divisions/${division.slug}`,
});

export default function WebDevelopmentDivisionPage() {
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
