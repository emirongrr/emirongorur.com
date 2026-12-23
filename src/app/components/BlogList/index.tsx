import Link from "next/link";
import { useTranslation } from "../../i18n";
import { CoverImage } from "../CoverImage";
import { formatDate, getAllPosts, readingMinutes } from "../../lib/blog";
import { getLocale } from "../../lib/seo";

export const BlogList = async ({
  lng,
  headingLevel,
}: {
  lng: string;
  headingLevel: "h1" | "h2";
}) => {
  const { i18n } = await useTranslation(lng, "blog");
  const t = i18n.getFixedT(lng, "blog");
  const locale = getLocale(lng);
  const posts = await getAllPosts(locale);
  // The home page has no use for an empty section.
  if (posts.length === 0 && headingLevel === "h2") return null;

  const Heading = headingLevel;
  const PostHeading = headingLevel === "h1" ? "h2" : "h3";
  // The blog page shares the background and spacing of the projects page.
  const layout =
    headingLevel === "h1"
      ? "min-h-screen pb-24 pt-40 dark:[background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)]"
      : "bg-white py-24 dark:bg-black";

  return (
    <section id="blog" className={layout}>
      <div className="mx-auto w-full max-w-3xl px-6 lg:max-w-7xl">
        <Heading className="text-3xl font-semibold tracking-tight sm:text-5xl lg:leading-[3.7rem]">
          {t("title")}
        </Heading>
        <p className="mt-6 max-w-5xl leading-relaxed text-zinc-600 dark:text-zinc-300">
          {t("intro")}
        </p>
        {posts.length === 0 ? (
          <p className="mt-6 max-w-5xl rounded-lg bg-zinc-50 p-6 leading-relaxed text-zinc-600 dark:bg-[#080808] dark:text-zinc-300">
            {t("empty")}
          </p>
        ) : null}
        <ul className="mt-6 max-w-5xl divide-y divide-zinc-200 dark:divide-zinc-800">
          {posts.map((post) => (
            <li
              key={post.slug}
              className="flex flex-col-reverse gap-5 py-6 sm:flex-row sm:justify-between"
            >
              <div className="min-w-0">
                <PostHeading className="text-xl font-semibold leading-snug">
                  <Link
                    href={`/${locale}/blog/${post.slug}`}
                    className="hover:underline"
                  >
                    {post.title}
                  </Link>
                </PostHeading>
                <p className="mt-2 dark:text-zinc-400 text-zinc-600">
                  {post.description}
                </p>
                <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">
                  <time dateTime={post.published}>
                    {formatDate(post.published, locale)}
                  </time>
                  {" · "}
                  {readingMinutes(post)} {t("minutes")}
                </p>
              </div>
              <CoverImage
                image={post.cover}
                sizes="(min-width: 640px) 12rem, calc(100vw - 3rem)"
                className="h-auto w-full shrink-0 self-start rounded-lg sm:w-48"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
