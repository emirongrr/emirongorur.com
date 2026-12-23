"use client";

import { useState, type ReactNode } from "react";
import { BiSearchAlt, BiX } from "react-icons/bi";
import { TbMoodSadSquint } from "react-icons/tb";
import type { Dictionary } from "../lib/i18n";
import type { Locale } from "../lib/site";

type Item = { slug: string; text: string; card: ReactNode };
type Props = { items: Item[]; locale: Locale; t: Dictionary };

/** Search over cards that were already rendered on the server. */
export function PostExplorer({ items, locale, t }: Props) {
  const [term, setTerm] = useState("");
  const query = term.trim().toLocaleLowerCase(locale);
  const visible = items.filter((item) =>
    item.text.toLocaleLowerCase(locale).includes(query),
  );

  return (
    <section className="space-y-5">
      <div className="mb-6 flex flex-col items-center justify-between gap-3 sm:flex-row">
        <div className="flex items-center gap-2 px-1 text-xl font-medium">
          <h2 className="text-neutral-800 dark:text-neutral-200">
            {query ? (
              <>
                {t.search}: <span className="italic">{term}</span>
              </>
            ) : (
              t.latest
            )}
          </h2>
          <span
            aria-live="polite"
            className="rounded-full bg-neutral-300 px-2 py-1 text-xs text-neutral-900 dark:bg-neutral-700 dark:text-neutral-50"
          >
            {visible.length}
          </span>
        </div>
        <div className="relative w-full sm:w-auto">
          <BiSearchAlt
            size={18}
            aria-hidden="true"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            value={term}
            onChange={(event) => setTerm(event.target.value)}
            placeholder={t.searchPlaceholder}
            aria-label={t.search}
            className="w-full rounded-lg border-2 bg-white px-10 py-2 text-sm transition-all duration-300 dark:border-neutral-600 dark:bg-neutral-700"
          />
          {term ? (
            <button
              type="button"
              onClick={() => setTerm("")}
              aria-label={t.clearSearch}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            >
              <BiX size={20} />
            </button>
          ) : null}
        </div>
      </div>

      {visible.length > 0 ? (
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((item) => (
            <li key={item.slug}>{item.card}</li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-col items-center space-y-3 py-5 text-neutral-500">
          <TbMoodSadSquint size={48} aria-hidden="true" />
          <p>{t.empty}</p>
        </div>
      )}
    </section>
  );
}
