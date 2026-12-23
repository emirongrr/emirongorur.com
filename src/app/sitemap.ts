import type { MetadataRoute } from "next";
import { locales, site } from "../lib/site";

// Posts are listed in the sitemap of the main site, their canonical address.
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    locales.map((locale) => [locale, `${site.url}/${locale}`]),
  );
  return locales.map((locale) => ({
    url: languages[locale],
    alternates: { languages },
  }));
}
