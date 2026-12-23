export const site = {
  name: "Emir Öngörür",
  url: "https://blog.emirongorur.com",
  // The portfolio publishes the same posts under /{lng}/blog/{slug}. Search
  // engines are pointed there, so the two copies do not compete.
  mainUrl: "https://www.emirongorur.com",
  x: "https://x.com/emirongorur",
  logo: "/assets/icon-512x512.png",
  avatar: "/assets/80769968.png",
  fallbackCover: "/api/og",
} as const;

export const locales = ["en", "tr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const localeCookie = "i18next";

export const isLocale = (value: string | undefined): value is Locale =>
  locales.includes(value as Locale);
