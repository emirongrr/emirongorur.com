import acceptLanguage from "accept-language";
import { NextResponse, type NextRequest } from "next/server";
import {
  defaultLocale,
  isLocale,
  localeCookie,
  locales,
  site,
} from "./lib/site";

acceptLanguage.languages([...locales]);

export const config = {
  matcher: ["/((?!api/|_next/|_vercel/|assets/|favicon.ico).*)"],
};

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const segment = pathname.split("/")[1];

  // Posts for both sites are edited in the Studio of the main site.
  if (segment === "studio") {
    return NextResponse.redirect(new URL(pathname, site.mainUrl), 307);
  }

  if (isLocale(segment) || /\.[a-z0-9]+$/i.test(pathname)) {
    return NextResponse.next();
  }

  const cookie = req.cookies.get(localeCookie)?.value;
  const locale = isLocale(cookie)
    ? cookie
    : (acceptLanguage.get(req.headers.get("Accept-Language") || "") ??
      defaultLocale);
  const url = req.nextUrl.clone();
  url.pathname = `/${locale}${pathname}`.replace(/\/$/, "");

  // Temporary on purpose: the target depends on the visitor's language.
  const response = NextResponse.redirect(url, 307);
  response.headers.set("Vary", "Accept-Language, Cookie");
  return response;
}
