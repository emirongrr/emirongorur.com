const turkishLetters: Record<string, string> = {
  ç: "c",
  ğ: "g",
  ı: "i",
  ö: "o",
  ş: "s",
  ü: "u",
};

export const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[çğıöşü]/g, (letter) => turkishLetters[letter])
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Links come from the CMS, so only ordinary protocols are allowed. */
export function safeUrl(href: unknown): string | null {
  if (typeof href !== "string") return null;
  if (/^(\/(?!\/)|#)/.test(href)) return href;
  return /^(https?:|mailto:)/i.test(href) ? href : null;
}

export function youtubeId(url: string | undefined): string | null {
  const match = url?.match(
    /(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/|v\/))([\w-]{11})/,
  );
  return match?.[1] ?? null;
}
