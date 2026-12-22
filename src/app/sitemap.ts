import type { MetadataRoute } from "next";
import { languages } from "./i18n/settings";
import { routeMetadata, siteConfig, type Locale } from "./config/site";
import { getAllPosts } from "./lib/blog";
import { postLanguages } from "./lib/seo";

const routes = Object.keys(routeMetadata.en) as Array<
  keyof typeof routeMetadata.en
>;

const alternates = (path: string) => ({
  languages: {
    en: `${siteConfig.url}/en${path}`,
    tr: `${siteConfig.url}/tr${path}`,
    "x-default": `${siteConfig.url}/en${path}`,
  },
});

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries = languages.map(async (lng) => {
    const posts = await getAllPosts(lng as Locale);

    // An empty blog index is not worth submitting.
    const listed = routes.filter((r) => r !== "blog" || posts.length > 0);

    return [
      ...listed.map((route) => {
        const { path } = routeMetadata[lng as Locale][route];
        return {
          url: `${siteConfig.url}${path}`,
          // Only claim a modification date where a real one is known.
          ...(route === "blog" && posts[0]
            ? { lastModified: posts[0].updated }
            : {}),
          alternates: alternates(path.slice(`/${lng}`.length)),
        };
      }),
      ...posts.map((post) => ({
        url: `${siteConfig.url}/${lng}/blog/${post.slug}`,
        lastModified: post.updated,
        alternates: { languages: postLanguages(post) },
      })),
    ];
  });

  return (await Promise.all(entries)).flat();
}
