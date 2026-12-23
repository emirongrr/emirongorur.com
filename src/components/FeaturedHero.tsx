"use client";

import Link from "next/link";
import { useState } from "react";
import { BiChevronLeft, BiChevronRight, BiStar } from "react-icons/bi";
import { TbCalendarBolt } from "react-icons/tb";
import type { Dictionary } from "../lib/i18n";
import { excerpt, formatDate, type PostSummary } from "../lib/posts";
import type { Locale } from "../lib/site";
import { SanityImage } from "./SanityImage";

type Props = { posts: PostSummary[]; locale: Locale; t: Dictionary };

const buttonClass =
  "h-6 w-6 rounded-md bg-white text-black transition-all duration-300 hover:scale-105 hover:text-neutral-900";

export function FeaturedHero({ posts, locale, t }: Props) {
  const [index, setIndex] = useState(0);
  const post = posts.at(index);
  const move = (step: number) =>
    setIndex((current) => (current + step + posts.length) % posts.length);

  return (
    <section
      aria-label={t.featured}
      className="relative h-[400px] overflow-hidden rounded-xl border shadow-lg dark:border-neutral-700"
    >
      <SanityImage
        key={post?.slug}
        image={post?.cover}
        aspectRatio={2}
        sizes="(min-width: 1152px) 68rem, 100vw"
        priority
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-70" />

      {post ? (
        <div className="relative flex h-full flex-col justify-between gap-6 p-6 sm:p-8">
          <p className="flex w-fit items-center gap-x-1 rounded-full bg-lime-200 px-2.5 py-1.5 text-xs text-black">
            <BiStar size={16} aria-hidden="true" />
            {t.featured}
          </p>
          <div className="flex flex-col gap-6">
            <div className="flex flex-col space-y-2 text-white">
              <h2 className="text-2xl font-bold leading-normal">
                <Link
                  href={`/${locale}/${post.slug}`}
                  className="underline-offset-4 hover:underline"
                >
                  {post.title}
                </Link>
              </h2>
              <p className="hidden sm:block">{excerpt(post.description)}</p>
              <p className="flex items-center gap-1 pt-1 text-xs text-neutral-300">
                <TbCalendarBolt size={16} aria-hidden="true" />
                <time dateTime={post.published}>
                  {formatDate(post.published, locale)}
                </time>
              </p>
            </div>
            {posts.length > 1 ? (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => move(-1)}
                  className={buttonClass}
                  aria-label={t.previous}
                >
                  <BiChevronLeft size={24} />
                </button>
                <button
                  type="button"
                  onClick={() => move(1)}
                  className={buttonClass}
                  aria-label={t.next}
                >
                  <BiChevronRight size={24} />
                </button>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </section>
  );
}
