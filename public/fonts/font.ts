import localFont from "next/font/local";

// Headings use the Bold cut. The Display cut (incognito_medium) draws some
// letters, such as "o" and "y", with notches that look like rendering errors.
export const incognito = localFont({
  src: [
    { path: "incognito_regular.woff2", weight: "400" },
    { path: "incognito_bold.woff2", weight: "600" },
  ],
  variable: "--incognito",
  display: "swap",
});

// Only code in blog posts needs it, so pages without code never download it.
export const gitlabmono = localFont({
  src: "gitlab-mono.woff2",
  weight: "400",
  variable: "--gitlabmono",
  display: "swap",
  preload: false,
});

// Inter is served from the repository, split by alphabet like Google Fonts does.
// Loading it from Google made the site fall back to Arial when Google was unreachable.
export const inter = localFont({
  src: "inter_latin.woff2",
  weight: "100 900",
  variable: "--inter",
  display: "swap",
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

export const interLatinExt = localFont({
  src: "inter_latin_ext.woff2",
  weight: "100 900",
  variable: "--inter-latin-ext",
  display: "swap",
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF",
    },
  ],
});

export const interGreek = localFont({
  src: "inter_greek.woff2",
  weight: "100 900",
  variable: "--inter-greek",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0370-0377, U+037A-037F, U+0384-038A, U+038C, U+038E-03A1, U+03A3-03FF",
    },
  ],
});
