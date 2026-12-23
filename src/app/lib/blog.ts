import { cache } from "react";
import {
  escapeHTML,
  toHTML,
  uriLooksSafe,
  type PortableTextHtmlComponents,
} from "@portabletext/to-html";
import type { PortableTextBlock } from "sanity";
import { sanityFetch } from "../../sanity/lib/client";
import { imageAttributes, type SanityImage } from "../../sanity/lib/image";
import {
  postSlugsQuery,
  postsQuery,
  singlePostQuery,
} from "../../sanity/lib/sanity.query";
import type { Locale } from "../config/site";

/** Posts are written in Sanity Studio (/studio), one document per language. */
export type PostSummary = {
  slug: string;
  title: string;
  description: string;
  published: string;
  updated: string;
  tags: string[];
  words: number | null;
  cover: SanityImage | null;
  languages: string[];
};

export type Post = PostSummary & {
  canonicalLink: string | null;
  body: PortableTextBlock[] | null;
};

const tags = ["Post"];

export const getAllPosts = cache((lang: Locale) =>
  sanityFetch<PostSummary[]>({ query: postsQuery, qParams: { lang }, tags }),
);

export const getPostSlugs = cache(() =>
  sanityFetch<string[]>({ query: postSlugsQuery, tags }),
);

export const getPost = cache((slug: string, lang: Locale) =>
  sanityFetch<Post | null>({
    query: singlePostQuery,
    qParams: { slug, lang },
    tags,
  }),
);

export const readingMinutes = (post: PostSummary) =>
  Math.max(1, Math.round((post.words ?? 0) / 200));

const turkishLetters: Record<string, string> = {
  ç: "c",
  ğ: "g",
  ı: "i",
  ö: "o",
  ş: "s",
  ü: "u",
};

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[çğıöşü]/g, (letter) => turkishLetters[letter])
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const blockText = (block: unknown) =>
  ((block as { children?: { text?: string }[] }).children ?? [])
    .map((child) => child.text ?? "")
    .join("");

export const getToc = (post: Post) =>
  (post.body ?? [])
    .filter((block) => block.style === "h2")
    .map((block) => ({
      id: slugify(blockText(block)),
      text: blockText(block),
    }));

const link = (href: string, label: string) =>
  uriLooksSafe(href)
    ? `<a href="${escapeHTML(href)}" rel="noopener">${label}</a>`
    : label;

/** Width of the text column on a post page. */
export const POST_IMAGE_SIZES = "(min-width: 768px) 720px, calc(100vw - 3rem)";

function renderImage(image: SanityImage) {
  const attributes = imageAttributes(image, { sizes: POST_IMAGE_SIZES });
  if (!attributes) return "";
  const { srcSet, ...rest } = attributes;
  return Object.entries({ ...rest, srcset: srcSet, loading: "lazy" })
    .filter(([, value]) => value !== undefined)
    .map(([name, value]) => `${name}="${escapeHTML(String(value))}"`)
    .join(" ");
}

/** Renders a post body to HTML. All text from the CMS is escaped. */
export function renderBody(post: Post, options: { images: boolean }) {
  const heading =
    (tag: "h2" | "h3" | "h4") =>
    ({ children, value }: { children?: string; value: unknown }) =>
      `<${tag} id="${slugify(blockText(value))}">${children ?? ""}</${tag}>`;

  const components: Partial<PortableTextHtmlComponents> = {
    block: { h2: heading("h2"), h3: heading("h3"), h4: heading("h4") },
    marks: {
      link: ({ children, value }) => link(value?.href ?? "", children),
    },
    types: {
      image: ({ value }) => {
        const alt = escapeHTML(value.alt ?? "");
        const caption = escapeHTML(value.caption ?? "");
        const attributes = options.images ? renderImage(value) : "";
        if (!attributes) {
          return caption || alt ? `<p><em>${caption || alt}</em></p>` : "";
        }
        return `<figure><img ${attributes}>${caption ? `<figcaption>${caption}</figcaption>` : ""}</figure>`;
      },
      code: ({ value }) =>
        `<pre tabindex="0"><code>${escapeHTML(value.code ?? "")}</code></pre>`,
      customTable: ({ value }) => {
        const rows: { cells: string[] }[] = value.table?.rows ?? [];
        const row = (cells: string[], tag: string) =>
          `<tr>${cells.map((cell) => `<${tag}>${escapeHTML(cell)}</${tag}>`).join("")}</tr>`;
        const [head, ...rest] = rows;
        if (!head) return "";
        const caption = value.caption
          ? `<caption>${escapeHTML(value.caption)}</caption>`
          : "";
        // Scrollable region, so wide tables never stretch the page on mobile.
        return `<div class="table-scroll" tabindex="0"><table>${caption}<thead>${row(head.cells, "th")}</thead><tbody>${rest.map((r) => row(r.cells, "td")).join("")}</tbody></table></div>`;
      },
      quiz: ({ value }) =>
        `<details><summary>${escapeHTML(value.question ?? "")}</summary><p>${escapeHTML(value.answer ?? "")}</p></details>`,
      youtube: ({ value }) =>
        value.url
          ? `<p>${link(value.url, escapeHTML(value.title || "YouTube"))}</p>`
          : "",
    },
  };

  return toHTML(post.body ?? [], { components });
}

/** Calendar day (YYYY-MM-DD) in the author's time zone. */
export const toDay = (date: string) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul" }).format(
    new Date(date),
  );

export function formatDate(date: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "en-US", {
    dateStyle: "long",
    timeZone: "Europe/Istanbul",
  }).format(new Date(date));
}
