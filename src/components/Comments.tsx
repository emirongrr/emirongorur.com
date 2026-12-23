"use client";

import Giscus from "@giscus/react";
import { useTheme } from "next-themes";
import type { Locale } from "../lib/site";

export function Comments({
  locale,
  repoId,
  categoryId,
}: {
  locale: Locale;
  repoId: string;
  categoryId: string;
}) {
  const { resolvedTheme } = useTheme();

  return (
    <Giscus
      repo="emirongrr/emirongorur.com"
      repoId={repoId}
      category="Announcements"
      categoryId={categoryId}
      mapping="title"
      reactionsEnabled="1"
      emitMetadata="0"
      inputPosition="bottom"
      theme={resolvedTheme === "light" ? "light" : "transparent_dark"}
      lang={locale}
      loading="lazy"
    />
  );
}
