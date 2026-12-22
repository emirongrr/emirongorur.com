import { JsonLd } from "@components/JsonLd";
import { LandingSection } from "@components/LandingSection";
import { AboutMeSection } from "@components/AboutMeSection";
import { BlogList } from "@components/BlogList";
import { ProjectsSection } from "@components/ProjectsSection";
import { languages, fallbackLng } from "../i18n/settings";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "../lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lng: string }>;
}) {
  const { lng } = await params;
  return buildPageMetadata(lng, "home");
}

export default async function Home({
  params,
}: {
  params: Promise<{
    lng: string;
  }>;
}) {
  const { lng: requestedLng } = await params;
  const lng = languages.includes(requestedLng) ? requestedLng : fallbackLng;
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(lng, "home");

  return (
    <section className="min-h-3xl">
      <JsonLd data={breadcrumbJsonLd} />
      <LandingSection lng={lng} />
      <AboutMeSection lng={lng} />
      <BlogList lng={lng} headingLevel="h2" />
      <ProjectsSection lng={lng} />
    </section>
  );
}
