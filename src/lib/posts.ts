import { cache } from "react";
import type { PortableTextBlock } from "@portabletext/types";
import type { SanityImage } from "./image";
import { sanityFetch } from "./sanity";
import type { Locale } from "./site";

export type PostSummary = {
  slug: string;
  title: string;
  description: string;
  published: string;
  updated: string;
  featured: boolean;
  tags: string[];
  cover: SanityImage | null;
  text: string;
  languages: Locale[];
};

export type Post = PostSummary & {
  canonicalLink: string | null;
  author: {
    name: string;
    photo: SanityImage | null;
    twitterUrl: string | null;
  } | null;
  body: PortableTextBlock[] | null;
};

// "languange" is spelled this way in the schema and in the stored documents.
const published = `_type == "Post" && isPublished == true && defined(slug.current)`;

const summary = `
  "slug": slug.current,
  title,
  "description": coalesce(description, ""),
  "published": coalesce(date, _createdAt),
  "updated": _updatedAt,
  "featured": featured == true,
  "tags": coalesce(tags, []),
  "cover": coverImage,
  "text": coalesce(pt::text(body), ""),
  "languages": *[${published} && slug.current == ^.slug.current].languange`;

export const getPosts = cache((locale: Locale) =>
  sanityFetch<PostSummary[]>(
    `*[${published} && languange == $locale] | order(coalesce(date, _createdAt) desc){${summary}}`,
    { locale },
  ),
);

export const getPost = cache((locale: Locale, slug: string) =>
  sanityFetch<Post | null>(
    `*[${published} && languange == $locale && slug.current == $slug][0]{${summary},
      canonicalLink,
      "author": author->{name, photo, twitterUrl},
      body
    }`,
    { locale, slug },
  ),
);

export const readingMinutes = ({ text }: PostSummary) =>
  Math.max(1, Math.round(text.split(/\s+/).length / 200));

export const formatDate = (date: string, locale: Locale) =>
  new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "en-US", {
    dateStyle: "long",
    timeZone: "Europe/Istanbul",
  }).format(new Date(date));

export const excerpt = (text: string, maxLength = 100) =>
  text.length <= maxLength
    ? text
    : `${text.slice(0, maxLength).replace(/\s+\S*$/, "")}...`;
