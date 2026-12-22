import { routeMetadata, siteConfig } from "../../config/site";
import { languages } from "../../i18n/settings";
import { getAllPosts } from "../../lib/blog";
import { escapeHtml } from "../../lib/html";
import { getLocale } from "../../lib/seo";

export const dynamic = "force-static";
export const revalidate = 300;

export function generateStaticParams() {
  return languages.map((lng) => ({ lng }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ lng: string }> },
) {
  const locale = getLocale((await params).lng);
  const { title, description, path } = routeMetadata[locale].blog;
  const items = (await getAllPosts(locale))
    .map((post) => {
      const url = `${siteConfig.url}${path}/${post.slug}`;
      return `<item><title>${escapeHtml(post.title)}</title><link>${url}</link><guid>${url}</guid><pubDate>${new Date(post.published).toUTCString()}</pubDate><description>${escapeHtml(post.description)}</description></item>`;
    })
    .join("");

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${escapeHtml(title)}</title><link>${siteConfig.url}${path}</link><atom:link href="${siteConfig.url}/${locale}/rss.xml" rel="self" type="application/rss+xml"/><description>${escapeHtml(description)}</description><language>${locale}</language>${items}</channel></rss>`,
    { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } },
  );
}
