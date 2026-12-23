import { Navbar } from "@components/Navbar";
import { Analytics } from "@vercel/analytics/react";
import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import { Inter } from "next/font/google";
import { getDictionary } from "../../lib/i18n";
import { getLocale } from "../../lib/locale";
import { locales, site } from "../../lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin", "latin-ext"], display: "swap" });

type Props = { params: Promise<{ lng: string }> };

// Published changes appear within five minutes.
export const revalidate = 300;

export const generateStaticParams = () => locales.map((lng) => ({ lng }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = getLocale((await params).lng);
  const { title, description } = getDictionary(locale);

  return {
    metadataBase: new URL(site.url),
    title,
    description,
    authors: [{ name: site.name, url: site.mainUrl }],
    alternates: {
      canonical: `/${locale}`,
      languages: { en: "/en", tr: "/tr", "x-default": "/en" },
    },
    openGraph: {
      title,
      description,
      url: `/${locale}`,
      siteName: title,
      images: [{ url: site.fallbackCover, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", creator: "@emirongorur" },
  };
}

export default async function RootLayout({
  children,
  params,
}: Props & { children: React.ReactNode }) {
  const locale = getLocale((await params).lng);

  return (
    <html lang={locale} className="dark" suppressHydrationWarning>
      <body
        className={`${inter.className} bg-white text-zinc-700 dark:bg-zinc-900 dark:text-white`}
      >
        <ThemeProvider attribute="class" defaultTheme="dark">
          <Navbar locale={locale} t={getDictionary(locale)} />
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
