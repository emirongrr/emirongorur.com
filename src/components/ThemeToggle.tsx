"use client";

import { useTheme } from "next-themes";
import MoonIcon from "./icons/moon";
import SunIcon from "./icons/sun";

export function ThemeToggle({ label }: { label: string }) {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "light" ? "dark" : "light")}
      aria-label={label}
      className="-rotate-180 rounded-full border border-zinc-200 p-2 text-zinc-500 transition-transform duration-300 dark:rotate-0 dark:border-zinc-800"
    >
      {/* CSS picks the icon, so the server and the browser render the same. */}
      <span className="dark:hidden">
        <SunIcon />
      </span>
      <span className="hidden dark:inline">
        <MoonIcon />
      </span>
    </button>
  );
}
