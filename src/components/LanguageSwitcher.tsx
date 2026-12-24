"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { IoLanguage } from "react-icons/io5";
import { localeCookie, locales, type Locale } from "../lib/site";

function rememberLocale(locale: Locale) {
  document.cookie = `${localeCookie}=${locale}; path=/; max-age=31536000; samesite=lax`;
}

type Props = { locale: Locale; label: string };

export function LanguageSwitcher({ locale, label }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function change(next: Locale) {
    rememberLocale(next);
    router.replace(pathname.replace(/^\/[^/]+/, `/${next}`));
    setOpen(false);
  }

  return (
    <div ref={containerRef} className="relative inline-block text-left">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label={label}
        aria-expanded={open}
        className="inline-flex w-full justify-center rounded-md border border-gray-300 px-4 py-2 text-lg font-medium text-zinc-400 shadow-sm hover:bg-gray-50 dark:border-zinc-800 dark:bg-black"
      >
        <IoLanguage />
      </button>
      {open ? (
        <div className="absolute right-0 w-36 rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 dark:bg-black">
          {locales.map((item) => (
            <button
              key={item}
              type="button"
              lang={item}
              onClick={() => change(item)}
              className={`block w-full px-4 py-2 text-left text-sm ${
                item === locale
                  ? "bg-zinc-700 text-zinc-300"
                  : "text-zinc-700 hover:bg-zinc-200 dark:text-white dark:hover:bg-zinc-800"
              }`}
            >
              {item.toUpperCase()}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
