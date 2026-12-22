import { NextResponse, NextRequest } from "next/server";
import acceptLanguage from "accept-language";
import { fallbackLng, languages, cookieName } from "./app/i18n/settings";
import { siteConfig } from "./app/config/site";

acceptLanguage.languages(languages);

export const config = {
  matcher: ["/((?!api/|_next/|_vercel/|assets/|favicon.ico).*)"],
};

const hasFileExtension = (pathname: string) => /\.[a-z0-9]+$/i.test(pathname);

function detectLanguage(req: NextRequest) {
  // The cookie is client-controlled, so only a known locale is ever used.
  const cookieLng = req.cookies.get(cookieName)?.value;
  if (cookieLng && languages.includes(cookieLng)) return cookieLng;

  return (
    acceptLanguage.get(req.headers.get("Accept-Language") || "") || fallbackLng
  );
}

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const hostname = (req.headers.get("host") || "").split(":")[0];
  const firstSegment = pathname.split("/")[1];
  const hasLocale = languages.includes(firstSegment);

  // Text-only edition: same deployment, served from its own subdomain.
  if (hostname.startsWith(`${siteConfig.rawSubdomain}.`)) {
    const url = req.nextUrl.clone();
    const path = pathname === "/" ? `/${detectLanguage(req)}` : pathname;
    url.pathname = `/raw-site${path}`;
    return NextResponse.rewrite(url);
  }

  if (hasLocale) return NextResponse.next();

  if (
    firstSegment === "studio" ||
    // Root-level files: robots.txt, sitemap.xml, icons, fonts, manifest.
    hasFileExtension(pathname)
  ) {
    return NextResponse.next();
  }

  const url = req.nextUrl.clone();
  url.pathname = `/${detectLanguage(req)}${pathname}`.replace(/\/$/, "");

  // Temporary on purpose: the target depends on the visitor's language, and
  // browsers cache a permanent redirect even after the language is changed.
  const response = NextResponse.redirect(url, 307);
  response.headers.set("Vary", "Accept-Language, Cookie");
  return response;
}
