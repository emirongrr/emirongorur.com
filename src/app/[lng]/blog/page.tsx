import { BlogList } from "@components/BlogList";
import { JsonLd } from "@components/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  getLocale,
} from "../../lib/seo";

type Props = { params: Promise<{ lng: string }> };

export async function generateMetadata({ params }: Props) {
  return buildPageMetadata((await params).lng, "blog");
}

export default async function Blog({ params }: Props) {
  const lng = getLocale((await params).lng);

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <JsonLd data={buildBreadcrumbJsonLd(lng, "blog")} />
      <BlogList lng={lng} headingLevel="h1" />
    </div>
  );
}
