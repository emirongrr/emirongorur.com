"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import en from "../i18n/locales/en/blog.json";
import tr from "../i18n/locales/tr/blog.json";

export default function NotFound() {
  const locale = useParams().lng === "tr" ? "tr" : "en";
  const text = locale === "tr" ? tr : en;

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <div className="mx-auto max-w-3xl px-6 py-24">
        <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight">
          {text.notFoundTitle}
        </h1>
        <p className="mt-6 dark:text-zinc-300 text-zinc-600">
          {text.notFoundText}
        </p>
        <Link href={`/${locale}`} className="mt-8 inline-block underline">
          {text.home}
        </Link>
      </div>
    </div>
  );
}
