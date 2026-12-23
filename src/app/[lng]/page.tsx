import { FeaturedHero } from "@components/FeaturedHero";
import { PostCard } from "@components/PostCard";
import { PostExplorer } from "@components/PostExplorer";
import { getDictionary } from "../../lib/i18n";
import { getPosts } from "../../lib/posts";
import { getLocale } from "../../lib/locale";

type Props = { params: Promise<{ lng: string }> };

export default async function HomePage({ params }: Props) {
  const locale = getLocale((await params).lng);
  const t = getDictionary(locale);
  const posts = await getPosts(locale);
  const featured = posts
    .filter((post) => post.featured)
    .slice(0, 4)
    // The hero is interactive; do not send the full text to the browser twice.
    .map((post) => ({ ...post, text: "" }));

  return (
    <main className="mx-auto max-w-6xl space-y-10 p-8">
      <h1 className="sr-only">{t.title}</h1>
      <FeaturedHero posts={featured} locale={locale} t={t} />
      <PostExplorer
        locale={locale}
        t={t}
        items={posts.map((post) => ({
          slug: post.slug,
          text: [post.title, post.description, ...post.tags, post.text].join(
            " ",
          ),
          card: <PostCard post={post} locale={locale} t={t} />,
        }))}
      />
    </main>
  );
}
