import { Comments } from "@components/Comments";
import { PostBody } from "@components/PostBody";
import { SanityImage } from "@components/SanityImage";
import { ShareLinks } from "@components/ShareLinks";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BiChevronRight, BiSolidTime } from "react-icons/bi";
import { HiCalendar, HiChat } from "react-icons/hi";
import { TbRewindBackward10 } from "react-icons/tb";
import { getDictionary } from "../../../lib/i18n";
import { imageAttributes } from "../../../lib/image";
import { getLocale } from "../../../lib/locale";
import {
  excerpt,
  formatDate,
  getPost,
  getPosts,
  readingMinutes,
} from "../../../lib/posts";
import { site } from "../../../lib/site";

type Props = { params: Promise<{ lng: string; post: string }> };

export async function generateStaticParams({
  params,
}: {
  params: { lng: string };
}) {
  const posts = await getPosts(getLocale(params.lng));
  return posts.map(({ slug }) => ({ post: slug }));
}

async function load(params: Props["params"]) {
  const { lng, post: slug } = await params;
  const locale = getLocale(lng);
  const post = await getPost(locale, decodeURIComponent(slug));
  if (!post) notFound();
  return { locale, post };
}

const mainUrl = (locale: string, slug: string) =>
  `${site.mainUrl}/${locale}/blog/${slug}`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, post } = await load(params);
  const cover = imageAttributes(post.cover, {
    sizes: "100vw",
    aspectRatio: 1200 / 630,
  });

  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    alternates: {
      canonical: post.canonicalLink || mainUrl(locale, post.slug),
      languages: Object.fromEntries(
        post.languages.map((lng) => [lng, mainUrl(lng, post.slug)]),
      ),
    },
    openGraph: {
      type: "article",
      siteName: getDictionary(locale).title,
      title: post.title,
      description: post.description,
      url: `/${locale}/${post.slug}`,
      images: cover?.src ?? site.fallbackCover,
      publishedTime: post.published,
      modifiedTime: post.updated,
      tags: post.tags,
    },
  };
}

const asideSection =
  "border-b border-zinc-200 pb-10 dark:border-zinc-800 last:border-b-0";
const asideTitle = "mb-4 text-xl font-semibold tracking-tight";

export default async function PostPage({ params }: Props) {
  const { locale, post } = await load(params);
  const t = getDictionary(locale);
  const related = (await getPosts(locale)).filter(
    ({ featured, slug }) => featured && slug !== post.slug,
  );
  const authorUrl = post.author?.twitterUrl || site.x;
  const repoId = process.env.NEXT_PUBLIC_GISCUS_REPOID;
  const categoryId = process.env.NEXT_PUBLIC_GISCUS_CATEGORYID;
  const hasComments = Boolean(repoId && categoryId);

  return (
    <main className="mx-auto mt-12 max-w-7xl px-6 md:px-16">
      <div className="flex items-center gap-x-2 border-b border-zinc-200 pb-8 text-sm text-zinc-400 dark:border-zinc-800">
        <Link
          href={`/${locale}`}
          aria-label={t.backHome}
          className="border-b border-zinc-200 hover:text-zinc-700 dark:border-zinc-700 hover:dark:text-white"
        >
          <TbRewindBackward10 aria-hidden="true" />
        </Link>
        <BiChevronRight aria-hidden="true" />
        <p className="truncate">{post.title}</p>
      </div>

      <div className="relative grid grid-cols-1 lg:grid-cols-[75%,25%]">
        <article className="min-w-0 border-zinc-200 pb-4 pt-10 lg:border-r lg:pr-6 dark:border-zinc-800">
          <div className="mb-8 flex flex-wrap items-center gap-4 text-zinc-600 dark:text-zinc-400">
            <p className="flex items-center gap-x-2">
              <HiCalendar aria-hidden="true" />
              <time dateTime={post.published}>
                {formatDate(post.published, locale)}
              </time>
            </p>
            {hasComments ? (
              <a href="#comments" className="flex items-center gap-x-2">
                <HiChat aria-hidden="true" />
                {t.comments}
              </a>
            ) : null}
            <p className="flex items-center gap-x-2">
              <BiSolidTime aria-hidden="true" />
              {readingMinutes(post)} {t.minutes}
            </p>
          </div>

          <header className="mb-10">
            <h1 className="mb-6 max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl lg:leading-[3.7rem]">
              {post.title}
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              {post.description}
            </p>
          </header>

          <SanityImage
            image={post.cover}
            aspectRatio={1200 / 630}
            sizes="(min-width: 1280px) 52rem, calc(100vw - 3rem)"
            priority
            className="h-auto w-full rounded-xl border border-zinc-100 dark:border-zinc-800"
          />

          <PostBody body={post.body ?? []} t={t} />
        </article>

        <aside className="flex h-max flex-col gap-y-8 py-10 lg:sticky lg:top-20 lg:px-6">
          <section className={asideSection}>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              {t.writtenBy}
            </p>
            <address className="mt-4 flex items-center gap-x-3 not-italic">
              <SanityImage
                image={post.author?.photo}
                fallback={site.avatar}
                aspectRatio={1}
                sizes="48px"
                className="h-12 w-12 rounded-full bg-zinc-300 object-cover dark:bg-zinc-800"
              />
              <div>
                <p className="text-lg font-semibold tracking-tight">
                  {post.author?.name ?? site.name}
                </p>
                <a
                  href={authorUrl}
                  className="text-sm text-blue-500"
                  rel="noreferrer noopener"
                  target="_blank"
                >
                  @{authorUrl.split("/").filter(Boolean).at(-1)}
                </a>
              </div>
            </address>
          </section>

          {post.tags.length > 0 ? (
            <section className={asideSection}>
              <h2 className={asideTitle}>{t.tags}</h2>
              <ul className="flex flex-wrap items-center gap-2 tracking-tight">
                {post.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-md border border-zinc-200 bg-zinc-100 px-2 py-1 text-sm dark:border-zinc-800 dark:bg-primary-bg"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <section className={asideSection}>
            <h2 className={asideTitle}>{t.share}</h2>
            <ShareLinks
              title={post.title}
              url={`${site.url}/${locale}/${post.slug}`}
              t={t}
            />
          </section>

          {related.length > 0 ? (
            <section className={asideSection}>
              <h2 className={asideTitle}>{t.featured}</h2>
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${locale}/${item.slug}`}
                  className="mb-4 flex flex-col gap-4 rounded-lg border border-zinc-200 bg-secondary-bg p-5 dark:border-zinc-800 dark:bg-primary-bg"
                >
                  <SanityImage
                    image={item.cover}
                    aspectRatio={400 / 230}
                    sizes="(min-width: 1024px) 16rem, 100vw"
                    className="h-auto w-full rounded-md"
                  />
                  <h3 className="text-lg tracking-tight">{item.title}</h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    {excerpt(item.description, 80)}
                  </p>
                </Link>
              ))}
            </section>
          ) : null}
        </aside>
      </div>

      {repoId && categoryId ? (
        <section
          id="comments"
          className="mt-10 max-w-3xl scroll-mt-28 border-zinc-200 pb-10 lg:border-t lg:py-10 dark:border-zinc-800"
        >
          <h2 className="mb-8 text-3xl font-semibold tracking-tight lg:text-4xl">
            {t.comments}
          </h2>
          <Comments locale={locale} repoId={repoId} categoryId={categoryId} />
        </section>
      ) : null}
    </main>
  );
}
