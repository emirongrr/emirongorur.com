import { ImageResponse } from "next/og";
import { siteConfig } from "../../../config/site";
import { getPost } from "../../../lib/blog";
import { getLocale } from "../../../lib/seo";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = siteConfig.name;

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ lng: string; slug: string }>;
}) {
  const { lng, slug } = await params;
  const post = await getPost(slug, getLocale(lng));

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: 72,
          background: "#000",
          color: "#fff",
        }}
      >
        <div style={{ fontSize: 28, color: "#a1a1aa" }}>
          {siteConfig.domain}
        </div>
        <div style={{ fontSize: 60, lineHeight: 1.2 }}>
          {post?.title ?? siteConfig.name}
        </div>
        <div style={{ fontSize: 30 }}>{siteConfig.name}</div>
      </div>
    ),
    size,
  );
}
