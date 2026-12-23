import {
  PortableText,
  toPlainText,
  type PortableTextComponents,
} from "@portabletext/react";
import type { PortableTextBlock } from "@portabletext/types";
import type { ReactNode } from "react";
import { BiLinkExternal, BiPlus, BiSolidQuoteRight } from "react-icons/bi";
import { imageAttributes, type SanityImage as Source } from "../lib/image";
import type { Dictionary } from "../lib/i18n";
import { safeUrl, slugify, youtubeId } from "../lib/text";
import { CodeBlock } from "./CodeBlock";
import { SanityImage } from "./SanityImage";

const headingClass = {
  h2: "my-8 text-3xl font-bold lg:text-4xl",
  h3: "my-6 text-2xl font-semibold lg:text-3xl lg:font-bold",
  h4: "mb-2 mt-4 text-xl font-semibold",
};

const heading = (Tag: keyof typeof headingClass) =>
  function Heading({
    children,
    value,
  }: {
    children?: ReactNode;
    value: PortableTextBlock;
  }) {
    const id = slugify(toPlainText(value));
    return (
      <Tag
        id={id}
        className={`group relative scroll-mt-28 tracking-tight text-zinc-700 dark:text-zinc-100 ${headingClass[Tag]}`}
      >
        <a href={`#${id}`}>
          <span
            aria-hidden="true"
            className="absolute -left-5 top-1/2 hidden -translate-y-1/2 text-xl text-zinc-400 group-hover:sm:inline-block dark:text-zinc-500"
          >
            #
          </span>
          {children}
        </a>
      </Tag>
    );
  };

type TableValue = {
  caption?: string;
  table?: { rows?: { _key?: string; cells: string[] }[] };
};

function Table({ value }: { value: TableValue }) {
  const [head, ...rows] = value.table?.rows ?? [];
  if (!head) return null;

  return (
    <div className="my-6 overflow-x-auto" tabIndex={0}>
      <table className="w-full min-w-[34rem] border border-zinc-200 text-base dark:border-zinc-800">
        {value.caption ? (
          <caption className="my-1 text-lg font-medium">
            {value.caption}
          </caption>
        ) : null}
        <thead className="border-b border-zinc-200 bg-zinc-50 text-left dark:border-zinc-800 dark:bg-[#141414]">
          <tr className="divide-x divide-zinc-200 dark:divide-zinc-800">
            {head.cells.map((cell, index) => (
              <th
                key={index}
                scope="col"
                className="px-3 py-2 text-lg font-medium"
              >
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr
              key={row._key ?? index}
              className="divide-x divide-zinc-200 border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800"
            >
              {row.cells.map((cell, cellIndex) => (
                <td key={cellIndex} className="px-3 py-2 align-top">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function BodyImage({ value }: { value: Source }) {
  const sizes = "(min-width: 1280px) 52rem, calc(100vw - 3rem)";
  // An image block can be added in Studio before a file is uploaded.
  if (!imageAttributes(value, { sizes })) return null;

  return (
    <figure className="my-10">
      <SanityImage
        image={value}
        sizes={sizes}
        className="h-auto max-w-full rounded-sm"
      />
      {value.caption ? (
        <figcaption className="mt-4 text-center text-sm text-gray-500 dark:text-gray-400">
          {value.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

const components = (t: Dictionary): PortableTextComponents => ({
  types: {
    image: BodyImage,
    code: ({ value }) => <CodeBlock value={value} copyLabel={t.copy} />,
    customTable: Table,
    quiz: ({ value }: { value: { question?: string; answer?: string } }) => (
      <details className="group my-4 border-b border-zinc-200 pb-4 dark:border-zinc-800">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-x-2 text-lg text-zinc-700 dark:text-white">
          {value.question}
          <BiPlus
            aria-hidden="true"
            className="shrink-0 duration-100 group-open:rotate-45"
          />
        </summary>
        <p className="mt-2">{value.answer}</p>
      </details>
    ),
    youtube: ({ value }: { value: { url?: string; title?: string } }) => {
      const id = youtubeId(value.url);
      return id ? (
        <iframe
          className="my-10 aspect-video w-full rounded-sm"
          src={`https://www.youtube-nocookie.com/embed/${id}`}
          title={value.title || "YouTube"}
          loading="lazy"
          allow="encrypted-media; picture-in-picture; fullscreen"
        />
      ) : null;
    },
  },
  block: {
    normal: ({ children }) => <p className="mb-6 mt-2">{children}</p>,
    h2: heading("h2"),
    h3: heading("h3"),
    h4: heading("h4"),
    blockquote: ({ children }) => (
      <blockquote className="relative my-8 overflow-hidden rounded-md border border-zinc-200 p-4 pr-12 text-lg tracking-tight lg:py-6 lg:pl-6 dark:border-zinc-800">
        <BiSolidQuoteRight
          className="absolute -right-5 -top-7 -rotate-12 text-7xl text-zinc-200 dark:text-zinc-800"
          aria-hidden="true"
        />
        {children}
      </blockquote>
    ),
  },
  marks: {
    em: ({ children }) => <em className="font-medium italic">{children}</em>,
    strong: ({ children }) => (
      <strong className="font-bold text-zinc-700 dark:text-zinc-300">
        {children}
      </strong>
    ),
    link: ({ children, value }) => {
      const href = safeUrl(value?.href);
      return href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener"
          className="text-blue-500 hover:underline dark:text-blue-400"
        >
          {children} <BiLinkExternal className="inline" aria-hidden="true" />
        </a>
      ) : (
        <>{children}</>
      );
    },
    code: ({ children }) => (
      <code className="rounded-sm bg-secondary-bg px-1 py-[0.15rem] font-medium text-pink-500 dark:bg-primary-bg dark:text-zinc-200">
        {children}
      </code>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="ml-5 mt-5 list-[square]">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="ml-5 mt-5 list-decimal">{children}</ol>
    ),
  },
  listItem: ({ children }) => <li className="mb-4">{children}</li>,
});

export function PostBody({
  body,
  t,
}: {
  body: PortableTextBlock[];
  t: Dictionary;
}) {
  return (
    <div className="mt-8 break-words text-lg leading-relaxed tracking-tight text-zinc-600 dark:text-zinc-400">
      <PortableText value={body} components={components(t)} />
    </div>
  );
}
