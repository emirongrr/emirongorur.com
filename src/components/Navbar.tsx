import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "../lib/i18n";
import { site, type Locale } from "../lib/site";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileMenu } from "./MobileMenu";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar({ locale, t }: { locale: Locale; t: Dictionary }) {
  const links = [
    { title: t.home, href: `/${locale}` },
    { title: t.about, href: `${site.mainUrl}/${locale}/about` },
  ];

  return (
    <header className="sticky top-0 z-30 border border-zinc-200 bg-white px-6 py-6 text-sm text-zinc-500 md:px-16 dark:border-zinc-800 dark:bg-black">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <Link href={`/${locale}`}>
          <Image
            src={site.logo}
            width={35}
            height={35}
            alt={t.home}
            className="dark:bg-white"
            priority
          />
        </Link>
        <nav className="mx-auto hidden md:block">
          <ul className="flex items-center gap-x-8">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-base text-black duration-300 hover:text-zinc-600 dark:text-white dark:hover:text-zinc-400"
                >
                  {link.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center justify-end gap-x-4">
          <LanguageSwitcher locale={locale} label={t.language} />
          <ThemeToggle label={t.theme} />
          <MobileMenu links={links} label={t.menu} />
        </div>
      </div>
    </header>
  );
}
