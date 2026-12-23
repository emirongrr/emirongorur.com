import Image from "next/image";
import Link from "next/link";
import { BsArrowRight } from "react-icons/bs";
import { HiOutlineClock } from "react-icons/hi";
import { TbCalendarBolt } from "react-icons/tb";
import type { Dictionary } from "../lib/i18n";
import {
  excerpt,
  formatDate,
  readingMinutes,
  type PostSummary,
} from "../lib/posts";
import { site, type Locale } from "../lib/site";
import { SanityImage } from "./SanityImage";

type Props = { post: PostSummary; locale: Locale; t: Dictionary };

export function PostCard({ post, locale, t }: Props) {
  return (
    <Link
      href={`/${locale}/${post.slug}`}
      className="group relative flex h-[400px] w-full flex-col overflow-hidden rounded-lg border shadow-sm dark:border-neutral-800"
    >
      <SanityImage
        image={post.cover}
        aspectRatio={1}
        sizes="(min-width: 1280px) 24rem, (min-width: 640px) 50vw, 100vw"
        className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-105 group-hover:blur-sm"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/70 to-black opacity-90" />

      <div className="relative flex h-full flex-col justify-between space-y-4 p-5">
        <ul className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full bg-neutral-900/50 px-2.5 py-1 font-mono text-xs text-neutral-400"
            >
              <span className="mr-1 font-semibold">#</span>
              {tag}
            </li>
          ))}
        </ul>

        <div>
          <div className="flex flex-col space-y-3">
            <h3 className="text-lg font-medium text-neutral-100 group-hover:underline group-hover:underline-offset-4">
              {post.title}
            </h3>
            <div className="flex items-center gap-1 text-neutral-400">
              <TbCalendarBolt size={14} aria-hidden="true" />
              <time dateTime={post.published} className="ml-0.5 text-xs">
                {formatDate(post.published, locale)}
              </time>
            </div>
            <p className="text-sm leading-relaxed text-neutral-400">
              {excerpt(post.description)}
            </p>
          </div>
          <div className="my-4 border-t border-neutral-700" />
          <div className="flex items-center justify-between gap-4 px-0.5 text-xs font-medium text-neutral-400">
            <Image
              src={site.avatar}
              alt={site.name}
              title={site.name}
              width={25}
              height={25}
              className="rotate-3 rounded-full border border-neutral-500"
            />
            <span className="flex items-center gap-1.5 group-hover:hidden">
              <HiOutlineClock size={14} aria-hidden="true" />
              {readingMinutes(post)} {t.minutes}
            </span>
            <span className="hidden items-center gap-1.5 group-hover:flex">
              {t.readMore}
              <BsArrowRight size={16} aria-hidden="true" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
