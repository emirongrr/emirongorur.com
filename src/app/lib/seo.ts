import type { Metadata } from "next";
import {
  Locale,
  RouteKey,
  routeLabels,
  routeMetadata,
  siteConfig,
} from "../config/site";
import { getNavigationItems } from "../config/navigation";
import { imageAttributes } from "../../sanity/lib/image";
import type { Post, PostSummary } from "./blog";

const ogLocales: Record<Locale, string> = { en: "en_US", tr: "tr_TR" };

export function getLocale(lng: string): Locale {
  return lng === "tr" ? "tr" : "en";
}

export function buildPageMetadata(lng: string, route: RouteKey): Metadata {
  const locale = getLocale(lng);
  const page = routeMetadata[locale][route];
  const canonical = `${siteConfig.url}${page.path}`;

  return {
    title: page.title,
    description: page.description,
    keywords: [...siteConfig.keywords],
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    alternates: {
      canonical,
      languages: {
        en: routeMetadata.en[route].path,
        tr: routeMetadata.tr[route].path,
        "x-default": routeMetadata.en[route].path,
      },
      types: {
        "application/rss+xml": `${siteConfig.url}/${locale}/rss.xml`,
      },
    },
    openGraph: {
      type: "website",
      locale: ogLocales[locale],
      alternateLocale: ogLocales[locale === "tr" ? "en" : "tr"],
      siteName: siteConfig.name,
      title: page.title,
      description: page.description,
      url: canonical,
      images: [
        {
          url: "/api/og",
          width: 1200,
          height: 630,
          alt: siteConfig.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: ["/api/og"],
      creator: "@emirongorur",
    },
  };
}

/** hreflang entries, only for the languages a post is published in. */
export function postLanguages(post: PostSummary): Record<string, string> {
  const url = (lng: string) => `${siteConfig.url}/${lng}/blog/${post.slug}`;
  const languages = ["en", "tr"].filter((l) => post.languages.includes(l));
  return {
    ...Object.fromEntries(languages.map((l) => [l, url(l)])),
    "x-default": url(languages[0]),
  };
}

export function buildPostMetadata(lng: string, post: Post): Metadata {
  const locale = getLocale(lng);
  const path = `/blog/${post.slug}`;
  const url = `${siteConfig.url}/${locale}${path}`;

  // Images come from the opengraph-image file next to the post page.
  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    alternates: {
      canonical: post.canonicalLink || url,
      languages: postLanguages(post),
      types: {
        "application/rss+xml": `${siteConfig.url}/${locale}/rss.xml`,
      },
    },
    openGraph: {
      type: "article",
      locale: ogLocales[locale],
      alternateLocale: ogLocales[locale === "tr" ? "en" : "tr"],
      siteName: siteConfig.name,
      title: post.title,
      description: post.description,
      url,
      publishedTime: post.published,
      modifiedTime: post.updated,
      authors: [siteConfig.url],
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      creator: "@emirongorur",
    },
  };
}

export function buildPostJsonLd(lng: string, post: PostSummary) {
  const locale = getLocale(lng);
  const url = `${siteConfig.url}/${locale}/blog/${post.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: url,
    url,
    headline: post.title,
    description: post.description,
    datePublished: post.published,
    dateModified: post.updated,
    inLanguage: locale,
    keywords: post.tags,
    image:
      imageAttributes(post.cover, { sizes: "100vw" })?.src ??
      `${siteConfig.url}/api/og`,
    author: {
      "@type": "Person",
      "@id": `${siteConfig.url}/#person`,
      name: siteConfig.name,
      url: siteConfig.url,
    },
    publisher: { "@id": `${siteConfig.url}/#person` },
  };
}

export function buildSiteJsonLd(lng: string) {
  const locale = getLocale(lng);
  const navigationItems = getNavigationItems(locale);

  return [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      name: siteConfig.name,
      alternateName: [siteConfig.domain, "Emir Ongorur"],
      url: siteConfig.url,
      inLanguage: locale,
      description: routeMetadata[locale].home.description,
      publisher: {
        "@id": `${siteConfig.url}/#person`,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": `${siteConfig.url}/#person`,
      name: siteConfig.name,
      alternateName: "Emir Ongorur",
      url: siteConfig.url,
      jobTitle: locale === "tr" ? "Bilgisayar Mühendisi" : "Computer Engineer",
      description: routeMetadata[locale].home.description,
      email: `mailto:${siteConfig.email}`,
      sameAs: [
        siteConfig.social.github,
        siteConfig.social.linkedin,
        siteConfig.social.x,
        siteConfig.social.farcaster,
      ],
      knowsAbout: [
        "Post-quantum cryptography",
        "Applied cryptography",
        "Ethereum",
        "Bitcoin",
        "Blockchain",
        "Consensus mechanisms",
        "Formal verification",
        "Lean 4",
        "Rust",
        "Distributed systems",
        "Zero-knowledge proofs",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "SiteNavigationElement",
      name: navigationItems.map((item) => item.title),
      url: navigationItems.map((item) => `${siteConfig.url}${item.href}`),
    },
  ];
}

export function buildBreadcrumbJsonLd(
  lng: string,
  route: RouteKey,
  post?: PostSummary,
) {
  const locale = getLocale(lng);
  const page = routeMetadata[locale][route];
  const labels = routeLabels[locale];

  const elements = [
    {
      "@type": "ListItem",
      position: 1,
      name: labels.home,
      item: `${siteConfig.url}/${locale}`,
    },
  ];

  if (route !== "home") {
    elements.push({
      "@type": "ListItem",
      position: 2,
      name: labels[route],
      item: `${siteConfig.url}${page.path}`,
    });
  }

  if (post) {
    elements.push({
      "@type": "ListItem",
      position: elements.length + 1,
      name: post.title,
      item: `${siteConfig.url}${page.path}/${post.slug}`,
    });
  }

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: elements,
  };
}
