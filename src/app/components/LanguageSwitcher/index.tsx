"use client";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { IoLanguage } from "react-icons/io5";
import { cookieName } from "../../i18n/settings";

// Read by src/proxy.ts to pick the language for URLs without a locale.
const rememberLanguage = (language: string) => {
  document.cookie = `${cookieName}=${language}; path=/; max-age=31536000; SameSite=Lax`;
};

const labels: Record<string, string> = { en: "English", tr: "Türkçe" };

interface LanguageSwitcherProps {
  languages: string[];
  currentLocale: string;
}

const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  languages,
  currentLocale,
}) => {
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleLanguageChange = (language: string) => {
    const newPath = `/${language}${pathname.slice(`/${currentLocale}`.length)}`;
    rememberLanguage(language);
    router.replace(newPath);
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className="relative inline-block text-left">
      <button
        onClick={toggleMenu}
        aria-label={currentLocale === "tr" ? "Dil seçimi" : "Language"}
        aria-haspopup="true"
        aria-expanded={isOpen ? "true" : "false"}
        className="inline-flex justify-center w-full rounded-md border text-zinc-400 dark:border-zinc-800 border-gray-300 shadow-sm px-4 py-2 dark:bg-black text-lg font-medium hover:bg-gray-50 focus:outline-none"
      >
        <IoLanguage />
      </button>
      {isOpen && (
        <div className="absolute right-0 w-36 rounded-md shadow-lg bg-white dark:bg-black ring-1 ring-black ring-opacity-5 focus:outline-none">
          <div className="py-1">
            {languages.map((language) => (
              <button
                key={language}
                onClick={() => handleLanguageChange(language)}
                className={`block px-4 py-2 text-sm w-full text-left ${
                  language === currentLocale
                    ? "bg-zinc-700 text-zinc-300"
                    : "text-zinc-700 hover:bg-zinc-100 dark:text-white dark:hover:bg-zinc-800"
                }`}
                lang={language}
              >
                {labels[language] ?? language.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;
