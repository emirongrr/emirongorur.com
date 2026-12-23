"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { getDictionary } from "../../lib/i18n";

export default function NotFound() {
  const locale = useParams().lng === "tr" ? "tr" : "en";
  const t = getDictionary(locale);

  return (
    <main className="mx-auto mt-24 min-h-[60vh] max-w-7xl px-6 md:px-16">
      <h1 className="mb-3 text-3xl font-black tracking-tight sm:text-6xl">
        {t.notFoundTitle}
      </h1>
      <p className="text-zinc-600 dark:text-zinc-400">{t.notFoundText}</p>
      <Link href={`/${locale}`} className="mt-8 inline-block underline">
        {t.backHome}
      </Link>
    </main>
  );
}
