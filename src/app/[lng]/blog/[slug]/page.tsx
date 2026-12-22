import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@components/JsonLd";
import { siteConfig } from "../../../config/site";
import { useTranslation } from "../../../i18n";
import {
  formatDate,
  getPost,
  getPostSlugs,
  getToc,
  readingMinutes,
  renderBody,
  toDay,
} from "../../../lib/blog";
import {
  buildBreadcrumbJsonLd,
  buildPostJsonLd,
  buildPostMetadata,
  getLocale,
} from "../../../lib/seo";

type Props = { params: Promise<{ lng: string; slug: string }> };

export async function generateStaticParams() {
  return (await getPostSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { lng, slug } = await params;
  const post = await getPost(slug, getLocale(lng));
  return post ? buildPostMetadata(lng, post) : {};
}

export default async function BlogPost({ params }: Props) {
  const { lng, slug } = await params;
  const locale = getLocale(lng);
  const post = await getPost(slug, locale);
  if (!post) notFound();

  const { i18n } = await useTranslation(locale, "blog");
  const t = i18n.getFixedT(locale, "blog");
  const toc = getToc(post);

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <JsonLd data={buildPostJsonLd(locale, post)} />
      <JsonLd data={buildBreadcrumbJsonLd(locale, "blog", post)} />
      <article className="mx-auto max-w-3xl px-6 py-16">
        <Link
          href={`/${locale}/blog`}
          className="text-sm text-zinc-500 dark:text-zinc-400 hover:underline"
        >
          ← {t("back")}
        </Link>
        <header className="mt-8">
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-tight text-balance">
            {post.title}
          </h1>
          <p className="mt-6 text-sm text-zinc-500 dark:text-zinc-400">
            <Link href={`/${locale}/about`} className="hover:underline">
              {siteConfig.name}
            </Link>
            {" · "}
            <time dateTime={post.published}>
              {formatDate(post.published, locale)}
            </time>
            {" · "}
            {readingMinutes(post)} {t("minutes")}
            {toDay(post.updated) > toDay(post.published) ? (
              <>
                {" · "}
                {t("updated")}{" "}
                <time dateTime={post.updated}>
                  {formatDate(post.updated, locale)}
                </time>
              </>
            ) : null}
          </p>
        </header>
        {post.cover?.url ? (
          <Image
            src={post.cover.url}
            alt={post.cover.alt || ""}
            width={1200}
            height={750}
            priority
            className="mt-10 h-auto w-full rounded-lg"
          />
        ) : null}
        {toc.length > 0 ? (
          <nav
            aria-label={t("contents")}
            className="mt-10 rounded-lg border border-zinc-200 dark:border-zinc-800 p-5 text-sm"
          >
            <p className="font-semibold">{t("contents")}</p>
            <ol className="mt-3 space-y-2">
              {toc.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="hover:underline">
                    {item.text}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        <div
          className="post-body mt-10"
          dangerouslySetInnerHTML={{ __html: renderBody(post, { images: true }) }}
        />
        <p className="mt-12 text-sm">
          <a
            href={`${siteConfig.rawUrl}/${locale}/blog/${post.slug}`}
            className="underline"
          >
            {t("raw")}
          </a>
        </p>
      </article>
    </div>
  );
}
