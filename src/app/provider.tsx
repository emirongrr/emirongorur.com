"use client";

import { ThemeProvider } from "next-themes";

// next-themes sets the theme with an inline script in the server HTML. When a
// language change re-renders the layout, React warns about that script, so the
// browser copy is marked as data: it has already run and must not run again.
const scriptProps =
  typeof window === "undefined" ? undefined : { type: "application/json" };

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      scriptProps={scriptProps}
    >
      {children}
    </ThemeProvider>
  );
}
