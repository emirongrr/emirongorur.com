"use client";
import { useTheme } from "next-themes";
import SunIcon from "../../assets/icons/sun";
import MoonIcon from "../../assets/icons/moon";

export default function Theme({ lng }: { lng: string }) {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "light" ? "dark" : "light")}
      className="-rotate-180 rounded-full border border-zinc-200 p-2 text-zinc-500 transition-transform duration-300 dark:rotate-0 dark:border-zinc-800"
      aria-label={lng === "tr" ? "Temayı değiştir" : "Toggle theme"}
    >
      {/* CSS picks the icon, so the button is in the first HTML and the
          navbar does not shift when JavaScript loads. */}
      <span className="dark:hidden">
        <SunIcon />
      </span>
      <span className="hidden dark:inline">
        <MoonIcon />
      </span>
    </button>
  );
}
